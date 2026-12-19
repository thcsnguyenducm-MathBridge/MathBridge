import fs from 'node:fs';
import path from 'node:path';

const required = [
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'service-worker.js',
  'assets/pwa-icon.svg',
  'assets/logo-thcs-tan-thanh.png',
  'data/content.json',
  'data/ppct_2026_2027.json',
  'data/vocabulary_by_lesson.json'
];

const missing = required.filter(file => !fs.existsSync(file));
if (missing.length) {
  console.error('Missing required project files:', missing.join(', '));
  process.exit(1);
}

const html = fs.readFileSync('index.html', 'utf8');
const sw = fs.readFileSync('service-worker.js', 'utf8');
const app = fs.readFileSync('app.js', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));

for (const file of ['/styles.css', '/app.js', '/manifest.webmanifest', '/assets/pwa-icon.svg', '/data/content.json', '/data/ppct_2026_2027.json', '/data/vocabulary_by_lesson.json']) {
  if (!sw.includes(file)) {
    console.error('Service worker shell is missing:', file);
    process.exit(1);
  }
}
if (!html.includes('app.js') || !html.includes('styles.css')) {
  console.error('Main HTML does not reference app.js and styles.css.');
  process.exit(1);
}
if (!manifest.start_url || !manifest.scope || !Array.isArray(manifest.icons) || !manifest.icons.length) {
  console.error('Web app manifest is incomplete.');
  process.exit(1);
}
for (const icon of manifest.icons) {
  const file = icon.src.replace(/^\//, '');
  if (!fs.existsSync(file)) {
    console.error('Manifest icon does not exist:', icon.src);
    process.exit(1);
  }
}
for (const token of ['downloadHtmlDocx', "name+'.docx'", 'function xzip', 'function xtable']) {
  if (!app.includes(token)) {
    console.error('DOCX export implementation check failed:', token);
    process.exit(1);
  }
}
for (const file of ['data/content.json', 'data/ppct_2026_2027.json', 'data/vocabulary_by_lesson.json']) {
  JSON.parse(fs.readFileSync(file, 'utf8'));
}
console.log('MathBridge static quality checks passed.');
