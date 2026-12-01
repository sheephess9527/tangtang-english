const { createHash } = require('node:crypto');
const { once } = require('node:events');
const { test, expect } = require('@playwright/test');
const { createSiteServer } = require('./site-server');
const unitKeys = require('../unit-data/index.json');
const firstUnit = require('../unit-data/B1-1.json');
const secondUnit = require('../unit-data/B1-2.json');
const thirdUnit = require('../unit-data/B1-3.json');
const reviewUnit = require('../unit-data/S4-5.json');

let server;
let origin;
const unavailable = new Set();

test.beforeAll(async () => {
  server = createSiteServer(path => unavailable.has(path));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});

test.afterAll(async () => {
  if (server?.listening) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test.afterEach(() => unavailable.clear());

test('hashed bundles are immutable while the page and worker revalidate', async ({ request }) => {
  const shell = await request.get(origin + '/');
  for (const response of [shell, await request.get(origin + '/index.html'), await request.get(origin + '/sw.js')]) {
    expect(response.status()).toBe(200);
    expect(response.headers()['cache-control']).toBe('no-cache');
  }
  const html = await shell.text();
  for (const [pattern, type] of [
    [/src="(\/hashed-assets\/app\.([a-f0-9]{16})\.js)"/, 'text/javascript'],
    [/href="(\/hashed-assets\/tailwind\.([a-f0-9]{16})\.css)"/, 'text/css'],
  ]) {
    const match = html.match(pattern);
    expect(match).not.toBeNull();
    const [, path, digest] = match;
    const response = await request.get(origin + path);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe(type);
    expect(response.headers()['cache-control']).toBe('public, max-age=31536000, immutable');
    expect(createHash('sha256').update(await response.body()).digest('hex')).toMatch(new RegExp('^' + digest));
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

test('favicon is served as an ICO image', async ({ request }) => {
  const response = await request.get(origin + '/favicon.ico');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^image\/(x-icon|vnd\.microsoft\.icon)(?:;|$)/);
  expect((await response.body()).subarray(0, 4)).toEqual(Buffer.from([0, 0, 1, 0]));
});

test.describe('with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('homepage explains how to enable JavaScript', async ({ page }) => {
    await page.goto(origin);
    await expect(page.getByRole('heading', { name: '糖糖提分通需要 JavaScript' })).toBeVisible();
    await expect(page.getByText(/启用 JavaScript 后刷新页面.*换用新版浏览器/)).toBeVisible();
  });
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
  const csp = response.headers()['content-security-policy'];
  expect(csp).toBeTruthy();
  const scriptSrc = csp.split(';').map((directive) => directive.trim()).find((directive) => directive.startsWith('script-src '));
  expect(scriptSrc).toContain('https://static.cloudflareinsights.com');
  expect(scriptSrc).not.toContain("'unsafe-inline'");
  expect(csp).toContain('https://cloudflareinsights.com');
  await expect(page.getByRole('heading', { name: '糖糖提分通' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '糖糖提分通需要 JavaScript' })).toBeHidden();

  const password = page.getByPlaceholder('请输入密码');
  await password.fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  await expect(password).toBeHidden();
  await expect(page.getByRole('heading', { name: '今天的自适应学习路线' })).toBeVisible();
  await expect(page.getByText('今日总结 · 明日预告', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => window.smokeCspViolations), 'CSP violations').toEqual([]);
  expect(errors, 'Console and runtime errors').toEqual([]);
});

test.describe('with service workers disabled', () => {
  test.use({ serviceWorkers: 'block' });

  test('unit content is loaded only on demand and a failed request can be retried', async ({ page }) => {
    const requests = [];
    let fail = true;
    await page.route('**/unit-data/*.json', (route) => {
      const file = new URL(route.request().url()).pathname.split('/').pop();
      requests.push(file);
      if (file === 'B1-1.json' && fail) {
        fail = false;
        return route.fulfill({ status: 503 });
      }
      return route.continue();
    });

    await page.goto(origin);
    await expect(page.getByRole('heading', { name: '糖糖提分通' })).toBeVisible();
    expect(requests).toEqual([]);
    await page.getByPlaceholder('请输入密码').fill('9999');
    await page.getByRole('button', { name: '进入学习' }).click();
    await expect(page.getByRole('alert')).toContainText('单元内容加载失败');
    await page.getByRole('button', { name: '重试', exact: true }).click();
    await expect(page.getByRole('heading', { name: '今天的自适应学习路线' })).toBeVisible();
    expect(requests).toEqual(['B1-1.json', 'B1-1.json']);

    const sidebar = page.locator('aside');
    await sidebar.getByRole('button', { name: '核心笔记', exact: true }).click();
    await expect(page.getByText(firstUnit.msg, { exact: true })).toBeVisible();
    await sidebar.getByRole('combobox').nth(1).selectOption('2');
    await expect(page.getByText(secondUnit.msg, { exact: true })).toBeVisible();
    await sidebar.getByRole('combobox').nth(1).selectOption('1');
    await expect(page.getByText(firstUnit.msg, { exact: true })).toBeVisible();
    expect(requests).toEqual(['B1-1.json', 'B1-1.json', 'B1-2.json']);
  });
});

test('unopened units, cross-unit review and original mistake options work offline', async ({ page, context }) => {
  const srsWord = reviewUnit.words.find((word) => word.ex);
  const question = secondUnit.questions[0];
  await page.addInitScript(({ word, question }) => {
    localStorage.setItem('tt_all_users_v2', JSON.stringify({
      baba: {
        vocab: { ['S4-5::' + word]: { box: 1, seen: 1, due: 1 } },
        mistakes: [{
          id: 1, unitKey: 'B1-2', q: question.q, rat: question.rat,
          correctOpt: question.opts[question.ans], wrongOpt: question.opts[(question.ans + 1) % 4],
        }],
      },
    }));
  }, { word: srsWord.w, question });

  await page.goto(origin);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const cachedUnits = await page.evaluate(async () => {
    const all = await Promise.all((await caches.keys()).map(async key => (await caches.open(key)).keys()));
    return all.flat().map(request => new URL(request.url).pathname).filter(path => path.startsWith('/unit-data/') && !path.endsWith('/index.json'));
  });
  expect(cachedUnits.sort()).toEqual(unitKeys.map(key => '/unit-data/' + key + '.json').sort());

  await context.setOffline(true);
  await page.reload();
  await page.getByPlaceholder('请输入密码').fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  await expect(page.getByText('复习 1 个到期旧词')).toBeVisible();
  await page.getByRole('button', { name: '去复习', exact: true }).click();
  await expect(page.locator('main').getByText(srsWord.w, { exact: true })).toBeVisible();
  await expect(page.locator('main').getByRole('button', { name: srsWord.m, exact: true })).toBeVisible();

  await page.locator('aside').getByRole('button', { name: '今日任务', exact: true }).click();
  await page.getByRole('button', { name: '去回炉', exact: true }).click();
  await expect(page.getByText(question.q, { exact: true })).toBeVisible();
  for (const option of question.opts) {
    await expect(page.locator('main').getByRole('button', { name: option, exact: true })).toBeVisible();
  }

  const sidebar = page.locator('aside');
  await sidebar.getByRole('button', { name: '语法填空', exact: true }).click();
  await sidebar.getByRole('combobox').nth(1).selectOption('3');
  await sidebar.getByRole('button', { name: '重点练习', exact: true }).click();
  await page.getByRole('button', { name: '记住了，开始做题' }).click();
  await expect(page.locator('main')).toContainText('1 / 20');
  await expect(page.locator('main').getByText('AI生成', { exact: true })).toBeVisible();
  await sidebar.getByRole('button', { name: '核心笔记', exact: true }).click();
  await expect(page.getByText(thirdUnit.msg, { exact: true })).toBeVisible();
});

test('an online navigation repairs a missed precache before the unopened unit is used offline', async ({ page, context }) => {
  const unitPath = '/unit-data/B1-3.json';
  const cached = () => page.evaluate(async path => Boolean(await caches.match(path)), unitPath);
  unavailable.add(unitPath);

  await page.goto(origin);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  expect(await cached()).toBe(false);

  unavailable.delete(unitPath);
  await page.reload();
  await expect.poll(cached).toBe(true);

  await context.setOffline(true);
  await page.reload();
  await page.getByPlaceholder('请输入密码').fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  const sidebar = page.locator('aside');
  await sidebar.getByRole('button', { name: '核心笔记', exact: true }).click();
  await sidebar.getByRole('combobox').nth(1).selectOption('3');
  await expect(page.getByText(thirdUnit.msg, { exact: true })).toBeVisible();
});

test('missing optional units do not block core learning or locally saved mistakes offline', async ({ page, context }) => {
  unavailable.add('/unit-data/S4-5.json');
  unavailable.add('/unit-data/B1-3.json');
  const word = reviewUnit.words.find(item => item.ex).w;
  const activeQuestion = reviewUnit.questions[0];
  const clearedQuestion = thirdUnit.questions[0];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(({ word, activeQuestion, clearedQuestion }) => {
    const mistake = (id, unitKey, question, cleared) => ({
      id, unitKey, cleared, q: question.q, rat: question.rat,
      correctOpt: question.opts[question.ans], wrongOpt: question.opts[(question.ans + 1) % 4],
    });
    localStorage.setItem('tt_all_users_v2', JSON.stringify({
      baba: {
        vocab: { ['S4-5::' + word]: { box: 1, seen: 1, due: 1 } },
        mistakes: [
          mistake(1, 'S4-5', activeQuestion, false),
          mistake(2, 'B1-3', clearedQuestion, true),
        ],
      },
    }));
  }, { word, activeQuestion, clearedQuestion });

  await page.goto(origin);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await page.getByPlaceholder('请输入密码').fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();
  await expect(page.getByRole('heading', { name: '今天的自适应学习路线' })).toBeVisible();

  const sidebar = page.locator('aside');
  const main = page.locator('main');
  await sidebar.getByRole('button', { name: '核心笔记', exact: true }).click();
  await expect(main.getByText(firstUnit.msg, { exact: true })).toBeVisible();
  await sidebar.getByRole('button', { name: '单词闯关', exact: true }).click();
  await expect(main.getByText('记忆等级', { exact: true })).toBeVisible();

  await sidebar.getByRole('button', { name: '进度', exact: true }).click();
  await expect(main.getByRole('heading', { name: '学习进度' })).toBeVisible();
  await sidebar.getByRole('button', { name: '错题库', exact: true }).click();
  await expect(main.getByRole('heading', { name: '错题库' })).toBeVisible();
  await expect(main.getByText(clearedQuestion.q, { exact: true })).toBeVisible();
  await sidebar.getByRole('combobox').nth(1).selectOption('3');
  await main.getByRole('button', { name: /练到期错题/ }).click();
  await expect(main.getByText(activeQuestion.q, { exact: true })).toBeVisible();
  await expect(main.getByRole('button', { name: activeQuestion.opts[activeQuestion.ans], exact: true })).toBeVisible();
  await expect(main.getByRole('alert')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('the daily route keeps overdue reviews pending until their unit becomes available', async ({ page, context }) => {
  const unitPath = '/unit-data/S4-5.json';
  unavailable.add(unitPath);
  const word = reviewUnit.words.find(item => item.ex);
  await page.addInitScript(word => {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    localStorage.setItem('tt_all_users_v2', JSON.stringify({
      baba: {
        vocab: { ['S4-5::' + word]: { box: 1, seen: 1, due: 1 } },
        checkins: {
          [today]: { vocab: 5, grammarFill: 1, cards: 8, cloze: 1, seven: 1, reading: 1, listening: 1, writingTrain: 1, chunks: 1, summary: 1 },
        },
      },
    }));
  }, word.w);

  await page.goto(origin);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await page.getByPlaceholder('请输入密码').fill('9999');
  await page.getByRole('button', { name: '进入学习' }).click();

  const main = page.locator('main');
  const review = main.locator('.card-lg').filter({ hasText: '复习 1 个到期旧词' });
  const retry = review.getByRole('button', { name: '联网后重试' });
  await expect(retry).toBeVisible();
  await expect(review).toContainText('1 个词的单元尚未加载');
  await expect(review).not.toContainText('今天无需做');
  await expect(main.getByText('5 / 6', { exact: true })).toBeVisible();
  await expect(main.getByRole('heading', { name: /今日学习路线全部完成/ })).toHaveCount(0);

  unavailable.delete(unitPath);
  await context.setOffline(false);
  await retry.click();
  await review.getByRole('button', { name: '去复习', exact: true }).click();
  await main.getByRole('button', { name: '拼写', exact: true }).click();
  const answer = main.getByPlaceholder('在这里输入单词…');
  await answer.fill(word.w);
  await answer.press('Enter');
  await expect(main.getByText('Correct', { exact: true })).toBeVisible();
  await main.getByRole('button', { name: '完成本组', exact: true }).click();
  await page.locator('aside').getByRole('button', { name: '今日任务', exact: true }).click();
  await expect(main.getByRole('heading', { name: /今日学习路线全部完成/ })).toBeVisible();
});
