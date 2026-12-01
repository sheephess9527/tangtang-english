// 糖糖提分通 Service Worker：离线可用 + 本地资源缓存
const CACHE = 'tt-cache-v6-unit-data-pwa-icons';
const NAVIGATION_TIMEOUT = 3000;
const UNIT_INDEX = '/unit-data/index.json';
const UNIT_FILE = /^\/unit-data\/[BS][1-4]-[1-5]\.json$/;

// 预缓存清单：页面 + 图标 + 预编译脚本和样式
const PRECACHE = [
    '/',
    '/index.html',
    '/app.js',
    '/tailwind.css',
    '/manifest.json',
    '/apple-touch-icon.png',
    '/icon-192.png',
    '/icon-512.png',
    '/icon-maskable-192.png',
    '/icon-maskable-512.png',
];
// 预缓存绕过并刷新 HTTP 缓存，页面按导航的 Accept 取：Cloudflare 只给 Accept 含 text/html 的请求注入统计信标，
// 两种响应 ETag 相同，默认 Accept 的预缓存请求会把 HTTP 缓存里的首页换成无信标版本，之后刷新 304 也拿不到信标
const precacheRequest = (u) => new Request(u, {
    cache: 'reload',
    headers: (u === '/' || u.endsWith('.html')) ? { Accept: 'text/html' } : {},
});

let unitFill;
function precacheUnits(cache) {
    if (!unitFill) {
        unitFill = fillMissingUnits(cache).finally(() => { unitFill = null; });
    }
    return unitFill;
}

async function fillMissingUnits(cache) {
    const cachedIndex = await cache.match(UNIT_INDEX);
    const response = cachedIndex || await fetch(precacheRequest(UNIT_INDEX));
    if (!response.ok) return;
    const keys = await response.clone().json();
    if (!Array.isArray(keys)) return;
    if (!cachedIndex) await cache.put(UNIT_INDEX, response);
    const cached = new Set((await cache.keys()).map(request => new URL(request.url).pathname));
    const missing = keys.map(key => '/unit-data/' + key + '.json')
        .filter(path => UNIT_FILE.test(path) && !cached.has(path));
    for (let i = 0; i < missing.length; i += 5) {
        await Promise.allSettled(missing.slice(i, i + 5).map(path => fetchUnit(cache, precacheRequest(path))));
    }
}

async function fetchUnit(cache, request) {
    const response = await fetch(request);
    if (response.ok && response.headers.get('Content-Type')?.includes('application/json')) {
        await cache.put(request, response.clone()).catch(() => {});
    }
    return response;
}

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then(async (cache) => {
            await Promise.allSettled(PRECACHE.map((u) => cache.add(precacheRequest(u))));
            await precacheUnits(cache).catch(() => {});
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    if (url.origin === self.location.origin && url.pathname === '/robots.txt') return;

    // 在线发音（有道）不走 SW：音频常带 Range 请求，缓存整包响应会让 Safari 播不出来
    if (url.hostname === 'dict.youdao.com') return;

    // Cloudflare Web Analytics 信标脚本不走 SW：SW 的 fetch 受 connect-src 约束，直通由页面 script-src 放行
    if (url.hostname === 'static.cloudflareinsights.com') return;

    if (url.origin !== self.location.origin) {
        // CDN 资源：缓存优先（URL 带版本号，内容不变），未命中再走网络并回填
        event.respondWith(
            caches.match(req).then((hit) => hit || fetch(req).then((res) => {
                const copy = res.clone();
                caches.open(CACHE).then((c) => c.put(req, copy));
                return res;
            }))
        );
    } else if (req.mode === 'navigate') {
        const network = fetch(req);
        event.waitUntil(network.then((res) => {
            if (!res.ok) return;
            const copy = res.clone();
            return caches.open(CACHE).then((cache) => Promise.allSettled([
                cache.put(req, copy),
                precacheUnits(cache),
            ]));
        }).catch(() => {}));

        const fallback = async () => {
            const hit = (await caches.match(req)) || (await caches.match('/')) || (await caches.match('/index.html'));
            if (!hit?.redirected) return hit;
            const { body, status, statusText, headers } = hit;
            return new Response(body, { status, statusText, headers });
        };
        let timer;
        const timeout = new Promise((resolve) => {
            timer = setTimeout(resolve, NAVIGATION_TIMEOUT);
        }).then(async () => (await fallback()) || network);

        event.respondWith(
            Promise.race([network, timeout])
                .catch(async () => (await fallback()) || Response.error())
                .finally(() => clearTimeout(timer))
        );
    } else if (UNIT_FILE.test(url.pathname)) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE);
            const hit = await cache.match(req);
            if (hit) return hit;
            return fetchUnit(cache, req);
        })());
    } else {
        // 本站其他资源：网络优先（保证更新及时），失败回退缓存
        event.respondWith(
            fetch(req).then((res) => {
                const copy = res.clone();
                caches.open(CACHE).then((c) => c.put(req, copy));
                return res;
            }).catch(() =>
                caches.match(req).then((hit) => hit || Response.error())
            )
        );
    }
});
