const { once } = require('node:events');
const { test, expect } = require('@playwright/test');
const { createSiteServer } = require('./site-server');

let server;
let origin;

test.beforeAll(async () => {
  server = createSiteServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});

test.afterAll(async () => {
  if (server?.listening) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('PWA manifest declares a stable identity and serves install images', async ({ request }) => {
  const response = await request.get(origin + '/manifest.json');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toBe('application/manifest+json');
  const manifest = await response.json();

  expect(manifest.id).toBe('/');
  expect(manifest.start_url).toBe('/');
  expect(manifest.icons.map(({ purpose, sizes }) => purpose + ' ' + sizes).sort()).toEqual([
    'any 192x192', 'any 512x512', 'maskable 192x192', 'maskable 512x512',
  ]);
  expect(new Set(manifest.icons.map(({ src }) => src)).size).toBe(manifest.icons.length);
  expect(manifest.screenshots.map(({ form_factor }) => form_factor).sort()).toEqual(['narrow', 'wide']);
  for (const screenshot of manifest.screenshots) {
    expect(screenshot.label.trim()).not.toBe('');
  }

  const start = await request.get(new URL(manifest.start_url, response.url()).href);
  expect(start.status()).toBe(200);
  for (const { src, type } of [...manifest.icons, ...manifest.screenshots]) {
    const url = new URL(src, response.url());
    expect(url.origin).toBe(origin);
    const asset = await request.get(url.href, { maxRedirects: 0 });
    expect(asset.status(), src).toBe(200);
    expect(asset.headers()['content-type'], src).toBe(type);
  }
});

test('homepage login opens Today’s Tasks without console or CSP errors', async ({ page, context }) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await context.route((url) => url.origin !== origin, (route) => route.abort());
  await page.addInitScript(() => {
    window.smokeCspViolations = [];
    document.addEventListener('securitypolicyviolation', (event) => {
      window.smokeCspViolations.push(event.violatedDirective + ': ' + event.blockedURI);
    });
  });

  const response = await page.goto(origin);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-security-policy']).toBeTruthy();
  await expect(page.getByRole('heading', { name: '糖糖提分通' })).toBeVisible();

  const password = page.getByPlaceholder('请输入密码');
  await password.fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  await expect(password).toBeHidden();
  await expect(page.getByRole('heading', { name: '今天的自适应学习路线' })).toBeVisible();
  await expect(page.getByText('今日总结 · 明日预告', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => window.smokeCspViolations), 'CSP violations').toEqual([]);
  expect(errors, 'Console and runtime errors').toEqual([]);
});
