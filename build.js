const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');

const FILES_TO_COPY = [
  'index.html',
  'about.html',
  'contact.html',
  'shipping.html',
  'returns.html',
  'terms.html',
  'privacy.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'index.md'
];

const DIRS_TO_COPY = [
  'assets',
  '.well-known'
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of FILES_TO_COPY) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, file));
  }
}

for (const dir of DIRS_TO_COPY) {
  const src = path.join(ROOT, dir);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(DIST, dir), { recursive: true });
  }
}

console.log('Built static storefront into dist/ successfully.');
