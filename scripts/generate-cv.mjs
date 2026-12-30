// Builds both CV PDFs from cv-content.mjs and refreshes their cache keys in src/lib/cv.js.
// Requires Chrome or Chromium: CHROME=/path/to/chrome node scripts/generate-cv.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cvContent } from './cv-content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const chrome = process.env.CHROME || 'google-chrome';
const font = (await readFile(join(root, 'src/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2'))).toString('base64');
const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const list = (items) => (items.length ? `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : '');
const section = (title, body, name = '') => `<section class="${name}"><h2>${esc(title)}</h2>${body}</section>`;

const css = `
@font-face { font-family: Schibsted; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 400 900; }
@page { size: A4; margin: 15mm 0; }
@page :first { margin-top: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { padding: 0 17mm; color: #0d1b22; font: 11pt/1.45 Schibsted, sans-serif; font-variant-ligatures: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
header { margin: 0 -17mm 7mm; padding: 13mm 17mm 9mm; color: #edf4f6; background: #0a1218; }
h1 { font-size: 40pt; font-weight: 800; line-height: 1; letter-spacing: -1.2pt; }
.role { margin: 3mm 0 4mm; color: #4fd3e8; font-size: 15pt; font-weight: 600; line-height: 1.2; }
.contact { display: flex; flex-wrap: wrap; gap: 1mm 6mm; color: #c3d0d6; font-size: 10pt; }
section { margin-bottom: 6mm; }
h2 { margin-bottom: 2.5mm; color: #0b7285; font-size: 14.5pt; font-weight: 700; line-height: 1.2; break-after: avoid; }
article { margin-bottom: 3.6mm; break-inside: avoid; }
article:last-child { margin-bottom: 0; }
.row { display: flex; justify-content: space-between; gap: 6mm; }
h3 { font-size: 12pt; font-weight: 700; line-height: 1.35; }
.projects { break-before: page; }
.when { flex: none; color: #51636d; }
.sub { color: #51636d; }
ul { margin-top: 1mm; padding-left: 4.2mm; }
li { margin-bottom: 0.7mm; padding-left: 0.6mm; }
li::marker { color: #0b7285; }
.skill { display: grid; grid-template-columns: 46mm 1fr; margin-bottom: 1mm; }
.record { display: flex; justify-content: space-between; gap: 6mm; margin-bottom: 1.2mm; break-inside: avoid; }
strong { font-weight: 700; }`;

const render = (language, cv) => `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><title>CV Ricky Nugraha - ${esc(cv.role)}</title><style>${css}</style></head><body>
<header><h1>Ricky Nugraha</h1><p class="role">${esc(cv.role)}</p><div class="contact"><span>${esc(cv.location)}</span>${cv.contact.map(([label, url]) => `<a href="${esc(url)}">${esc(label)}</a>`).join(' ')}</div></header>
${section(cv.headings.summary, `<p>${esc(cv.summary)}</p>`)}
${section(cv.headings.skills, cv.skills.map(([name, items]) => `<p class="skill"><strong>${esc(name)}</strong> <span>${esc(items)}</span></p>`).join(''))}
${section(cv.headings.experience, cv.jobs.map((job) => `<article><div class="row"><h3>${esc(job.role)}</h3><span class="when">${esc(job.period)}</span></div><p class="sub">${esc(job.company)}</p>${list(job.points)}</article>`).join(''))}
${section(cv.headings.projects, cv.projects.map((project) => `<article><div class="row"><h3>${esc(project.name)}</h3><span class="when">${esc(project.type)}</span></div><p class="sub">${esc(project.tech)}</p>${list(project.points)}</article>`).join(''), 'projects')}
${section(cv.headings.education, cv.education.map(([school, study, period]) => `<div class="record"><p><strong>${esc(school)}</strong><br>${esc(study)}</p><span class="when">${esc(period)}</span></div>`).join(''))}
${section(cv.headings.training, cv.training.map(([name, issuer, year]) => `<div class="record"><p><strong>${esc(name)}</strong>, ${esc(issuer)}</p><span class="when">${esc(year)}</span></div>`).join(''))}
${section(cv.headings.languages, `<p>${esc(cv.languages)}</p>`)}
</body></html>`;

const work = await mkdtemp(join(tmpdir(), 'cv-'));
const cvModule = join(root, 'src/lib/cv.js');
let source = await readFile(cvModule, 'utf8');
for (const [language, cv] of Object.entries(cvContent)) {
  const html = join(work, `${language}.html`);
  const pdf = join(root, 'public', cv.file);
  await writeFile(html, render(language, cv));
  execFileSync(chrome, ['--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore' });
  const key = createHash('sha256').update(await readFile(pdf)).digest('hex').slice(0, 12);
  source = source.replace(new RegExp(`(/${cv.file.replace('.', '\\.')}\\?v=)\\w+`), `$1${key}`);
  console.log(cv.file, key);
}
await writeFile(cvModule, source);
// The older public link keeps serving the current Indonesian CV.
await copyFile(join(root, 'public', cvContent.id.file), join(root, 'public/cv-ricky-nugraha.pdf'));
await rm(work, { recursive: true });
