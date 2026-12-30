// Builds both CV PDFs from cv-content.mjs and refreshes their cache keys in src/lib/cv.js.
// Requires Chrome or Chromium: CHROME=/path/to/chrome node scripts/generate-cv.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cvContent, cvVariants } from './cv-content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME || 'google-chrome';
const font = (await readFile(join(root, 'src/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2'))).toString('base64');
const photo = (await readFile(join(root, 'scripts/cv-photo.jpg'))).toString('base64');
const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const css = `
@font-face { font-family: Schibsted; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 400 900; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 210mm; color: #0d1b22; font: 11pt/1.42 Schibsted, sans-serif; font-variant-ligatures: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
/* Avoid positioned text: Chrome paints it last, which scrambles the PDF reading order for applicant tracking systems. */
/* Both pages share one axis: a tinted 62mm rail and the main column. */
.page { display: grid; grid-template-columns: 62mm 1fr; height: 297mm; overflow: hidden; background: linear-gradient(90deg, #edf3f5 62mm, #fff 62mm); }
.page + .page { break-before: page; }
.first { grid-template-rows: 66mm 1fr; }

header { display: grid; grid-template-columns: 73mm 1fr 51.4mm; grid-column: 1 / -1; padding-left: 14mm; color: #f2f7f8; background: #0a1218; }
h1 { font-size: 42pt; font-weight: 800; line-height: 0.98; letter-spacing: -1.4pt; }
h1 span { display: block; }
.role { margin-top: 5mm; color: #4fd3e8; font-size: 16pt; font-weight: 600; line-height: 1.2; }
.intro { padding-top: 13mm; }
.contact { padding-top: 14.5mm; color: #c9d6dc; font-size: 10pt; line-height: 1.3; }
.contact li { margin-bottom: 1.9mm; white-space: nowrap; }
header img { display: block; width: 51.4mm; height: 66mm; object-fit: cover; }

main { grid-column: 2; padding: 10mm 14mm 0 10mm; }
aside { grid-column: 1; grid-row: 2; padding: 10mm 8mm 0 14mm; font-size: 10.5pt; line-height: 1.45; }
h2 { color: #0b7285; font-size: 15pt; font-weight: 700; line-height: 1.2; letter-spacing: -0.2pt; }
main h2 { margin-bottom: 3mm; }
main section + section { margin-top: 8mm; }
.lead { font-size: 12pt; line-height: 1.45; }
article + article { margin-top: 5mm; }
h3 { font-size: 12.5pt; font-weight: 700; line-height: 1.3; }
.meta { display: flex; justify-content: space-between; gap: 5mm; color: #51636d; }
.points { margin-top: 1.4mm; }
.points li { margin-top: 0.9mm; padding-left: 4.4mm; background: radial-gradient(circle at 0.8mm 2.9mm, #19a3b8 0.72mm, transparent 0.78mm) no-repeat; }

aside section + section { margin-top: 7mm; }
aside h2 { margin-bottom: 2.5mm; font-size: 13pt; }
aside h3 { margin-top: 3.6mm; font-size: 10.5pt; }
aside h3:first-of-type { margin-top: 0; }

.second { grid-template-rows: auto; align-content: start; }
.band { display: contents; }
.band > .label, .band > .body { padding-top: 7mm; }
.label { grid-column: 1; padding-left: 14mm; padding-right: 8mm; }
.body { grid-column: 2; padding-left: 10mm; padding-right: 14mm; }
.title > .label { padding-top: 15mm; font-size: 1pt; }
.title h2 { font-size: 20pt; }
.title > .body { padding-top: 15mm; }
.label h3 { font-size: 13.5pt; }
.label p { margin-top: 0.6mm; color: #51636d; font-size: 10pt; }
.tech { color: #0b7285; font-weight: 600; }
.after > .label, .after > .body { padding-top: 13mm; }
.record { display: flex; justify-content: space-between; gap: 5mm; }
.record + .record { margin-top: 2.6mm; }
.record strong { display: block; font-weight: 600; }
.record span { color: #51636d; }
.when { flex: none; }
`;

const points = (items) => (items.length ? `<ul class="points">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '');
const h = (cv) => Object.fromEntries(Object.entries(cv.headings).map(([key, value]) => [key, `<h2>${esc(value)}</h2>`]));

const render = (language, cv) => `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><title>CV Ricky Nugraha - ${esc(cv.role)}</title><style>${css}</style></head><body>
<div class="page first">
<header><div class="intro"><h1><span>Ricky </span><span>Nugraha</span></h1><p class="role">${esc(cv.role)}</p></div><ul class="contact">${cv.contact.map(([label, url]) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('')}<li>${esc(cv.location)}</li></ul><img src="data:image/jpeg;base64,${photo}" alt="Ricky Nugraha"></header>
<aside>
<section>${h(cv).skills}${cv.skills.map(([name, items]) => `<h3>${esc(name)}</h3><p>${esc(items)}</p>`).join('')}</section>
<section>${h(cv).languages}<p>${cv.languages.split(', ').map(esc).join('<br>')}</p></section>
</aside>
<main>
<section>${h(cv).summary}<p class="lead">${esc(cv.summary)}</p></section>
<section>${h(cv).experience}${cv.jobs.map((job) => `<article><h3>${esc(job.role)}</h3><p class="meta"><span>${esc(job.company)}</span> <span class="when">${esc(job.period)}</span></p>${points(job.points)}</article>`).join('')}</section>
</main>
</div>
<div class="page second">
<div class="band title"><div class="label"></div><div class="body">${h(cv).projects}</div></div>
${cv.projects.map((project) => `<div class="band"><div class="label"><h3>${esc(project.name)}</h3><p>${esc(project.type)}</p></div><div class="body"><p class="tech">${esc(project.tech)}</p>${points(project.points)}</div></div>`).join('')}
<div class="band after"><div class="label">${h(cv).education}</div><div class="body">${cv.education.map(([school, study, period]) => `<div class="record"><p><strong>${esc(school)}</strong><span>${esc(study)}</span></p><span class="when">${esc(period)}</span></div>`).join('')}</div></div>
<div class="band after"><div class="label">${h(cv).training}</div><div class="body">${cv.training.map(([name, issuer, year]) => `<div class="record"><p><strong>${esc(name)}</strong><span>${esc(issuer)}</span></p><span class="when">${esc(year)}</span></div>`).join('')}</div></div>
</div>
</body></html>`;

const work = await mkdtemp(join(tmpdir(), 'cv-'));
const cvModule = join(root, 'src/lib/cv.js');
let source = await readFile(cvModule, 'utf8');
const print = async (language, cv, folder) => {
  const html = join(work, cv.file.replace('.pdf', '.html'));
  const pdf = join(root, folder, cv.file);
  await writeFile(html, render(language, cv));
  if (process.env.KEEP_HTML) await copyFile(html, join(process.env.KEEP_HTML, cv.file.replace('.pdf', '.html')));
  execFileSync(chrome, ['--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore' });
  console.log(pdf);
  return pdf;
};

for (const [language, cv] of Object.entries(cvContent)) {
  const pdf = await print(language, cv, 'public');
  const key = createHash('sha256').update(await readFile(pdf)).digest('hex').slice(0, 12);
  source = source.replace(new RegExp(`(/${cv.file.replace('.', '\\.')}\\?v=)\\w+`), `$1${key}`);
}
await mkdir(join(root, 'cv-variants'), { recursive: true });
for (const [language, cv] of Object.entries(cvVariants)) await print(language, cv, 'cv-variants');
await writeFile(cvModule, source);
// The older public link keeps serving the current Indonesian CV.
await copyFile(join(root, 'public', cvContent.id.file), join(root, 'public/cv-ricky-nugraha.pdf'));
await rm(work, { recursive: true });
