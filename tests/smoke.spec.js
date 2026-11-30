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

test('favicon is served as an ICO image', async ({ request }) => {
  const response = await request.get(origin + '/favicon.ico');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^image\/(x-icon|vnd\.microsoft\.icon)(?:;|$)/);
  expect((await response.body()).subarray(0, 4)).toEqual(Buffer.from([0, 0, 1, 0]));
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
