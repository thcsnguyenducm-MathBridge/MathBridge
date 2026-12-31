import fs from 'node:fs';

const required = [
  'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'service-worker.js', 'assets/pwa-icon.svg', 'assets/logo-thcs-tan-thanh.png',
  'data/content.json', 'data/ppct_2026_2027.json', 'data/vocabulary_by_lesson.json', 'data/sgk_sources.json'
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
const sgkSources = JSON.parse(fs.readFileSync('data/sgk_sources.json', 'utf8'));
if (sgkSources.books?.length !== 8 || sgkSources.books.some(book => !book.reader_url || !book.grade || !book.volume)) { console.error('Online textbook source registry is incomplete.'); process.exit(1); }

for (const file of ['/styles.css', '/app.js', '/manifest.webmanifest', '/assets/pwa-icon.svg', '/data/content.json', '/data/ppct_2026_2027.json', '/data/vocabulary_by_lesson.json', '/data/sgk_sources.json']) {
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

const ppct = JSON.parse(fs.readFileSync('data/ppct_2026_2027.json', 'utf8'));
const worksheetTopicPatterns = [
  /tập hợp|set|element/i, /phân số|fraction/i, /lũy thừa|power/i,
  /tỉ số lượng giác|trigonometric/i, /hệ hai phương trình|hệ phương trình|system/i,
  /phương trình bậc hai|viète|viet|quadratic/i, /phương trình|equation/i,
  /đơn thức|đa thức|biểu thức đại số|polynomial/i,
  /góc|tam giác|tứ giác|hình vuông|hình chữ nhật|triangle|angle/i,
  /chia hết|ước|bội|nguyên tố|divisib|factor|multiple/i,
  /số tự nhiên|số nguyên|số hữu tỉ|số thực|natural number|integer|rational number|real number|thứ tự|so sánh|ordering/i,
  /cộng|trừ|nhân|chia|phép tính|operations|arithmetic/i,
  /tỉ lệ|tỉ số|proportion|ratio/i, /hàm số|đồ thị|function|graph/i,
  /pythagore|pythagorean/i, /đường tròn|circle|hình tròn/i,
  /thống kê|xác suất|data|probability|statistics/i,
  /thập phân|decimal|số vô tỉ|căn bậc hai|căn thức|square root|cube root/i,
  /bất đẳng thức|inequalit/i,
  /đường thẳng song song|song song|parallel|euclid|tiên đề|định lí|chứng minh|proof/i,
  /điểm|đường thẳng|tia|đoạn thẳng|trung điểm|midpoint|line segment|ray/i,
  /đối xứng|symmetr/i,
  /hằng đẳng thức|identity|bình phương của một tổng|bình phương của một hiệu|lập phương|hiệu hai bình phương|tổng và hiệu hai lập phương/i,
  /phân thức đại số|rational expression/i,
  /hình thang|hình bình hành|tứ giác|hình hộp|hình lập phương|hình đồng dạng|đa giác đều|hình trụ|hình nón|hình cầu|quadrilateral|similarity|prism|cone|sphere/i,
  /cung tròn|hình quạt|vành khuyên|arc|sector/i,
  /thu thập|phân loại dữ liệu|biểu đồ|bảng tần số|tần số tương đối|frequency|chart|data/i,
  /biến cố|phép thử|không gian mẫu|kết quả có thể|xác suất|probability|random experiment/i,
  /luyện tập|ôn tập|kiểm tra|review|revision|practice/i,
  /cách ghi số|quy tắc dấu ngoặc|số la mã|giá trị chữ số|place value|roman numeral|bracket/i,
  /lãi kép|compound interest/i, /dân số|population|cơ cấu dân số/i,
  /geogebra|phần mềm|excel|vòng quay may mắn|hộp quà|chân đế lịch|thí nghiệm ngẫu nhiên|pha chế dung dịch|nồng độ|chiều cao và xác định khoảng cách|gen trội/i
];
const unsupportedWorksheetLessons = Object.entries(ppct).flatMap(([grade, data]) =>
  (data.lessons || []).filter(lesson => !worksheetTopicPatterns.some(pattern => pattern.test(lesson.title)))
    .map(lesson => `Grade ${grade}: ${lesson.title}`)
);
if (unsupportedWorksheetLessons.length) {
  console.error('Worksheet topic coverage is incomplete:', unsupportedWorksheetLessons.join('; '));
  process.exit(1);
}
console.log(`Verified worksheet topic coverage for ${Object.values(ppct).reduce((n, grade) => n + grade.lessons.length, 0)} PPCT entries across grades 6–9.`);
console.log('MathBridge static quality checks passed.');
