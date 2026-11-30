// 糖糖提分通 Service Worker：离线可用 + 本地资源缓存
const CACHE = 'tt-cache-v4-capped';
const NAVIGATION_TIMEOUT = 3000;
// 运行时缓存上限（不含预缓存清单里的路径），超出时删最早写入的条目
const RUNTIME_MAX_ENTRIES = 30;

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
];
const PRECACHE_PATHS = new Set(PRECACHE);
// 预缓存绕过并刷新 HTTP 缓存，页面按导航的 Accept 取：Cloudflare 只给 Accept 含 text/html 的请求注入统计信标，
// 两种响应 ETag 相同，默认 Accept 的预缓存请求会把 HTTP 缓存里的首页换成无信标版本，之后刷新 304 也拿不到信标
const precacheRequest = (u) => new Request(u, {
    cache: 'reload',
    headers: (u === '/' || u.endsWith('.html')) ? { Accept: 'text/html' } : {},
});
// 缓存键去掉查询串和 #：静态站内容不随查询串变化，避免 ?utm=… 之类把同一文件存成无数份
const cacheKey = (url) => url.origin + url.pathname;

const trimRuntime = async (cache) => {
    const runtime = (await cache.keys()).filter((r) => !PRECACHE_PATHS.has(new URL(r.url).pathname));
    const excess = runtime.length - RUNTIME_MAX_ENTRIES;
    if (excess > 0) await Promise.all(runtime.slice(0, excess).map((r) => cache.delete(r)));
};
const putRuntime = async (url, res) => {
    if (!res.ok) return;
    const cache = await caches.open(CACHE);
    await cache.put(cacheKey(url), res);
    await trimRuntime(cache);
};

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) => Promise.allSettled([
            ...PRECACHE.map((u) => cache.add(precacheRequest(u))),
        ])).then(() => self.skipWaiting())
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

    // 跨域请求一律不走 SW：本站运行时只有两类——有道在线发音（音频常带 Range 请求，缓存整包会让 Safari 播不出来）
    // 和 Cloudflare Web Analytics 信标脚本（SW 的 fetch 受 connect-src 约束，直通由页面 script-src 放行）
    if (url.origin !== self.location.origin) return;

    if (url.pathname === '/robots.txt') return;

    if (req.mode === 'navigate') {
        const network = fetch(req);
        event.waitUntil(network.then((res) => putRuntime(url, res.clone())).catch(() => {}));

        const fallback = async () => {
            const hit = (await caches.match(cacheKey(url))) || (await caches.match('/')) || (await caches.match('/index.html'));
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
    } else {
        // 本站其他资源：网络优先（保证更新及时），失败回退缓存
        const network = fetch(req);
        event.waitUntil(network.then((res) => putRuntime(url, res.clone())).catch(() => {}));
        event.respondWith(
            network.catch(() => caches.match(cacheKey(url)).then((hit) => hit || Response.error()))
        );
    }
});
