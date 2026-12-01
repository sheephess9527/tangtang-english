const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { join } = require('node:path');
const unitKeys = require('../unit-data/index.json');

const assets = {
  '/index.html': 'text/html; charset=utf-8',
  '/app.js': 'text/javascript',
  '/tailwind.css': 'text/css',
  '/sw.js': 'text/javascript',
  '/manifest.json': 'application/manifest+json',
  '/favicon.ico': 'image/x-icon',
  '/apple-touch-icon.png': 'image/png',
  '/icon-192.png': 'image/png',
  '/icon-512.png': 'image/png',
  '/icon-maskable-192.png': 'image/png',
  '/icon-maskable-512.png': 'image/png',
  '/screenshot-mobile.webp': 'image/webp',
  '/screenshot-desktop.webp': 'image/webp',
  '/unit-data/index.json': 'application/json',
  ...Object.fromEntries(unitKeys.map((key) => ['/unit-data/' + key + '.json', 'application/json'])),
};

function createSiteServer(isUnavailable = () => false) {
  const root = join(__dirname, '..');
  const [rule, ...headerLines] = readFileSync(join(root, '_headers'), 'utf8').trim().split(/\r?\n/);
  if (rule !== '/*' || headerLines.some((line) => !/^\s+[\w-]+:/.test(line))) {
    throw new Error('Smoke server expects one /* rule in _headers');
  }
  const headers = Object.fromEntries(headerLines.map((line) => {
    const colon = line.indexOf(':');
    return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
  }));
  const files = new Map(Object.entries(assets).map(([path, type]) => [
    path, { type, body: readFileSync(join(root, path.slice(1))) },
  ]));

  return createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://127.0.0.1');
    if (isUnavailable(pathname)) {
      response.writeHead(503, headers).end();
      return;
    }
    const file = files.get(pathname === '/' ? '/index.html' : pathname);
    if (!file) {
      response.writeHead(404, headers).end();
      return;
    }
    response.writeHead(200, { ...headers, 'Content-Type': file.type }).end(file.body);
  });
}

module.exports = { createSiteServer };
