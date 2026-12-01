const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } = require('node:fs');
const { buildSync } = require('esbuild');

const outputDir = 'hashed-assets';
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16);
const replace = (source, pattern, replacement, file) => {
  if (!pattern.test(source)) throw new Error(`Missing ${pattern} in ${file}`);
  return source.replace(pattern, replacement);
};

const { outputFiles: [bundle] } = buildSync({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  target: 'safari14.1',
  outfile: 'app.js',
  write: false,
});
const css = execFileSync(process.execPath, [
  require.resolve('tailwindcss/lib/cli.js'), '-i', 'src/tailwind.css', '--minify',
], { stdio: ['ignore', 'pipe', 'inherit'] });

const assets = [
  { name: 'app', extension: 'js', bytes: bundle.contents },
  { name: 'tailwind', extension: 'css', bytes: css },
].map(asset => ({ ...asset, file: `${asset.name}.${digest(asset.bytes)}.${asset.extension}` }));

const htmlFile = 'index.html';
const workerFile = 'sw.js';
let html = readFileSync(htmlFile, 'utf8');
let worker = readFileSync(workerFile, 'utf8');
for (const { name, extension, file } of assets) {
  const path = `/${outputDir}/${file}`;
  const url = `/(?:${outputDir}/)?${name}(?:\\.[a-f0-9]{16})?\\.${extension}`;
  const attribute = extension === 'js' ? 'src' : 'href';
  html = replace(html, new RegExp(`${attribute}="${url}"`), `${attribute}="${path}"`, htmlFile);
  worker = replace(worker, new RegExp(`'${url}'`), `'${path}'`, workerFile);
}
const revision = digest(assets.map(asset => asset.file).join(':'));
worker = replace(worker, /const CACHE = '(tt-cache-v\d+-hashed)(?:-[a-f0-9]{16})?';/,
  `const CACHE = '$1-${revision}';`, workerFile);

mkdirSync(outputDir, { recursive: true });
for (const { file, bytes } of assets) writeFileSync(`${outputDir}/${file}`, bytes);
writeFileSync(htmlFile, html);
writeFileSync(workerFile, worker);

const current = new Set(assets.map(asset => asset.file));
for (const file of readdirSync(outputDir)) {
  if (/^(?:app\.[a-f0-9]{16}\.js|tailwind\.[a-f0-9]{16}\.css)$/.test(file) && !current.has(file)) {
    rmSync(`${outputDir}/${file}`);
  }
}
for (const { name, extension } of assets) rmSync(`${name}.${extension}`, { force: true });
console.log('Built ' + assets.map(asset => `${outputDir}/${asset.file}`).join(' and '));
