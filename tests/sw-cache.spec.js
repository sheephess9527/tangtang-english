const { once } = require('node:events');
const { createServer } = require('node:http');
const { test, expect } = require('@playwright/test');
const { createSiteServer } = require('./site-server');

let server;
let origin;
let cacheName;
let runtimeMax;

test.beforeAll(async () => {
  const site = createSiteServer().listeners('request')[0];
  // /runtime-N.txt 模拟任意多个不同的同源资源
  server = createServer((request, response) => {
    if (/^\/runtime-\d+\.txt$/.test(new URL(request.url, 'http://127.0.0.1').pathname)) {
      response.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
      return;
    }
    site(request, response);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
  const source = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'sw.js'), 'utf8');
  cacheName = source.match(/const CACHE = '([^']+)'/)[1];
  runtimeMax = Number(source.match(/const RUNTIME_MAX_ENTRIES = (\d+)/)[1]);
});

test.afterAll(async () => {
  if (server?.listening) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('service worker normalizes query strings and caps runtime cache', async ({ page, context }) => {
  await context.route((url) => url.origin !== origin, (route) => route.abort());
  await page.goto(origin);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  const scriptPath = await page.locator('script[src^="/hashed-assets/"]').getAttribute('src');
  const stylesheetPath = await page.locator('link[href^="/hashed-assets/"]').getAttribute('href');

  const cachedPaths = () => page.evaluate(async (name) => {
    const cache = await caches.open(name);
    return (await cache.keys()).map((r) => new URL(r.url).pathname + new URL(r.url).search);
  }, cacheName);

  await expect.poll(async () => (await cachedPaths()).filter((p) => p.startsWith('/unit-data/')).length).toBe(36);
  expect(await cachedPaths()).toEqual(expect.arrayContaining([scriptPath, stylesheetPath]));

  await page.goto(origin + '/?utm_source=test');
  await page.evaluate(async (path) => {
    for (let i = 0; i < 20; i++) await fetch(path + '?v=' + i);
  }, scriptPath);
  const total = runtimeMax + 15;
  await page.evaluate(async (n) => {
    for (let i = 0; i < n; i++) await fetch('/runtime-' + i + '.txt');
  }, total);

  await expect.poll(async () => (await cachedPaths()).filter((p) => p.startsWith('/runtime-')).length)
    .toBe(runtimeMax);
  const paths = await cachedPaths();
  expect(paths.filter((p) => p.includes('?')), 'no query-string keys').toEqual([]);
  expect(paths.filter((p) => p === scriptPath)).toHaveLength(1);
  for (const p of ['/', '/index.html', scriptPath, stylesheetPath, '/manifest.json']) expect(paths).toContain(p);
  expect(paths).toContain('/runtime-' + (total - 1) + '.txt');
  expect(paths).not.toContain('/runtime-0.txt');
  expect(paths.filter((p) => p.startsWith('/unit-data/')), 'unit data is not evicted').toHaveLength(36);
});
