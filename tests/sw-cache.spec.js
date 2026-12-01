const { once } = require('node:events');
const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { test, expect } = require('@playwright/test');
const { createSiteServer } = require('./site-server');
const firstUnit = require('../unit-data/B1-1.json');

let server;
let origin;
let cacheName;
let runtimeMax;
let workerSource;
let workerUpdate;
let serveLegacyUnit;

test.beforeAll(async () => {
  const site = createSiteServer().listeners('request')[0];
  // /runtime-N.txt 模拟任意多个不同的同源资源
  server = createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://127.0.0.1');
    if (pathname === '/sw.js' && workerUpdate) {
      response.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-cache' }).end(workerUpdate);
      return;
    }
    if (pathname === '/unit-data/B1-1.json' && serveLegacyUnit) {
      const { words, grammar, sentences, questions } = firstUnit;
      response.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ words, grammar, sentences, questions }));
      return;
    }
    if (/^\/runtime-\d+\.txt$/.test(pathname)) {
      response.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
      return;
    }
    site(request, response);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
  workerSource = readFileSync(join(__dirname, '..', 'sw.js'), 'utf8');
  cacheName = workerSource.match(/const CACHE = '([^']+)'/)[1];
  runtimeMax = Number(workerSource.match(/const RUNTIME_MAX_ENTRIES = (\d+)/)[1]);
});

test.afterEach(() => {
  workerUpdate = undefined;
  serveLegacyUnit = false;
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

test('a waiting update prompts each tab and reloads only the tab that accepts it', async ({ page, context }) => {
  await context.route((url) => url.origin !== origin, (route) => route.abort());
  await context.addInitScript(() => {
    sessionStorage.setItem('testLoads', Number(sessionStorage.getItem('testLoads')) + 1);
  });
  const loadCount = (tab) => tab.evaluate(() => Number(sessionStorage.getItem('testLoads')));
  const banner = (tab) => tab.getByRole('region', { name: '站点更新' });

  await page.goto(origin);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await expect(banner(page)).toBeHidden();
  const input = page.getByPlaceholder('请输入密码');
  await input.fill('123');
  await page.evaluate(() => { window.initialController = navigator.serviceWorker.controller; });

  const nextCache = cacheName + '-update-test';
  workerUpdate = workerSource.replace(cacheName, nextCache);
  await page.evaluate(async () => (await navigator.serviceWorker.ready).update().then(() => {}));
  await expect(banner(page)).toContainText('有新版本可用');
  expect(await page.evaluate(async () =>
    (await navigator.serviceWorker.ready).waiting?.state === 'installed' &&
    navigator.serviceWorker.controller === window.initialController
  )).toBe(true);
  await expect(input).toHaveValue('123');
  expect(await loadCount(page)).toBe(1);

  await banner(page).getByRole('button', { name: '稍后' }).click();
  await expect(banner(page)).toBeHidden();
  await expect(input).toHaveValue('123');

  const acceptingTab = await context.newPage();
  await acceptingTab.goto(origin);
  await expect(banner(acceptingTab)).toBeVisible();
  await Promise.all([
    acceptingTab.waitForEvent('framenavigated', (frame) => frame === acceptingTab.mainFrame()),
    banner(acceptingTab).getByRole('button', { name: '立即刷新' }).click(),
  ]);
  await expect(acceptingTab.getByPlaceholder('请输入密码')).toBeVisible();
  await acceptingTab.waitForFunction(async () =>
    navigator.serviceWorker.controller?.state === 'activated' && !(await navigator.serviceWorker.ready).waiting
  );
  expect(await acceptingTab.evaluate(() => caches.keys())).toEqual([nextCache]);
  await expect(banner(acceptingTab)).toBeHidden();
  expect(await loadCount(acceptingTab)).toBe(2);

  await page.waitForFunction(() => navigator.serviceWorker.controller !== window.initialController);
  await expect(banner(page)).toBeHidden();
  await expect(input).toHaveValue('123');
  expect(await loadCount(page)).toBe(1);
});

test('upgrading incompatible legacy unit data does not reload the tab', async ({ page, context, request }) => {
  await context.route((url) => url.origin !== origin, (route) => route.abort());
  serveLegacyUnit = true;
  workerUpdate = workerSource.replace(cacheName, 'tt-cache-v9-hashed-340f22a5e2e7b64d');
  await page.goto(origin);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  const input = page.getByPlaceholder('请输入密码');
  await input.fill('9999');

  serveLegacyUnit = false;
  workerUpdate = undefined;
  const unitPath = '/unit-data/B1-1.json';
  expect((await (await request.get(origin + unitPath)).json()).reading.qs).toBeDefined();
  expect(await page.evaluate(async path => {
    const response = await fetch(path + '?revision=10', { cache: 'reload' });
    return Boolean((await response.json()).reading);
  }, unitPath)).toBe(false);

  await page.evaluate(async () => {
    window.legacyController = navigator.serviceWorker.controller;
    await (await navigator.serviceWorker.ready).update();
  });
  await expect.poll(() => page.evaluate(() =>
    navigator.serviceWorker.controller !== window.legacyController &&
    navigator.serviceWorker.controller?.state === 'activated'
  )).toBe(true);
  await expect(input).toHaveValue('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  await expect(page.getByRole('heading', { name: '今天的自适应学习路线' })).toBeVisible();
  expect(await page.evaluate(() => caches.keys())).toEqual([cacheName]);
});
