import fs from 'node:fs';

const required = [
  'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'service-worker.js', 'assets/pwa-icon.svg', 'assets/logo-thcs-tan-thanh.png',
  'data/content.json', 'data/ppct_2026_2027.json', 'data/vocabulary_by_lesson.json'
];
const missing = required.filter(file => !fs.existsSync(file));
if (missing.length) {
  console.error('Missing required project files:', missing.join(', '));
  process.exit(1);
}

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const sw = fs.readFileSync('service-worker.js', 'utf8');
const app = fs.readFileSync('app.js', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
const content = JSON.parse(fs.readFileSync('data/content.json', 'utf8'));
const vocabulary = JSON.parse(fs.readFileSync('data/vocabulary_by_lesson.json', 'utf8'));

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
if (!/<meta[^>]+name=["']viewport["'][^>]+width=device-width/i.test(html) || !/<html[^>]+lang=["']vi["']/i.test(html)) {
  console.error('Mobile viewport or Vietnamese document language metadata is missing.');
  process.exit(1);
}
if (!/@media\s*\(max-width:\s*720px\)/.test(css) || !css.includes('safe-area-inset')) {
  console.error('Mobile responsive or safe-area styles are missing.');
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
for (const token of ['downloadHtmlDocx', 'function xzip', 'function xtable', '.docx']) {
  if (!app.includes(token)) {
    console.error('DOCX export implementation check failed:', token);
    process.exit(1);
  }
}

const expectedLessons = { '6': 43, '7': 37, '8': 39, '9': 32 };
let lessonTotal = 0;
let vocabularyRows = 0;
let missingExamples = 0;
for (const [grade, expected] of Object.entries(expectedLessons)) {
  const lessons = content.grades?.[grade]?.chapters?.flatMap(chapter => chapter.lessons || []) || [];
  const vocabLessons = vocabulary.grades?.[grade]?.lessons || [];
  if (lessons.length !== expected || vocabLessons.length !== expected) {
    console.error(`Grade ${grade}: expected ${expected} curriculum and vocabulary lessons; found ${lessons.length} and ${vocabLessons.length}.`);
    process.exit(1);
  }
  lessonTotal += vocabLessons.length;
  for (const lesson of vocabLessons) {
    const rows = lesson.vocabulary_rows || [];
    if (Number(lesson.vocabulary_count) !== rows.length) {
      console.error(`Grade ${grade}, ${lesson.lesson}: vocabulary_count does not match vocabulary_rows.`);
      process.exit(1);
    }
    vocabularyRows += rows.length;
    missingExamples += rows.filter(row => !String(row.example || '').trim()).length;
  }
}
if (lessonTotal !== 151 || missingExamples) {
  console.error(`Vocabulary integrity check failed: ${lessonTotal} lessons, ${missingExamples} missing examples.`);
  process.exit(1);
}
if (!Array.isArray(content.dictionary) || content.dictionary.length !== 1035) {
  console.error(`Expected 1,035 dictionary rows; found ${content.dictionary?.length ?? 0}.`);
  process.exit(1);
}
const missingIPA = content.dictionary.filter(row => !String(row.ipa || '').trim()).length;
console.log(`Verified ${lessonTotal} lessons, ${vocabularyRows} lesson-vocabulary rows, and ${content.dictionary.length} dictionary rows.`);
if (missingIPA) console.warn(`IPA review still required: ${missingIPA} dictionary rows have no verified IPA.`);
console.log('MathBridge static quality checks passed.');
