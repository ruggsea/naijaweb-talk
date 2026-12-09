// Geometry audit: render the deck as Chrome prints it and report layout faults.
// Usage: node audit.js
const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME = process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'index.html') + '?print-pdf',
    { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => document.querySelectorAll('.pdf-page').length >= document.querySelectorAll('.slides>section').length,
    { timeout: 60000 });
  await page.emulateMediaType('print');

  const report = await page.evaluate(() => {
    const out = [];
    const pages = [...document.querySelectorAll('.pdf-page')];
    pages.forEach((pg, i) => {
      const sec = pg.querySelector('section');
      const pr = pg.getBoundingClientRect();
      const sr = sec.getBoundingClientRect();
      const wrap = sec.querySelector('.wrap');
      const wr = wrap ? wrap.getBoundingClientRect() : null;
      const issues = [];
      // wrap must fill the slide
      if (wr && Math.abs(wr.height - pr.height) > 2) {
        issues.push(`wrap ${Math.round(wr.height)}px, page ${Math.round(pr.height)}px`);
      }
      // elements outside the page
      sec.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.bottom > pr.bottom + 1 || r.right > pr.right + 1 || r.top < pr.top - 1) {
          const tag = el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '');
          issues.push(`outside: ${tag} (${Math.round(r.top - pr.top)}..${Math.round(r.bottom - pr.top)})`);
        }
      });
      // clipped text
      sec.querySelectorAll('p,h1,h2,h3,td,li,div').forEach(el => {
        const s = getComputedStyle(el);
        if (s.overflow === 'hidden' && el.scrollHeight > el.clientHeight + 2) {
          issues.push(`clipped: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`);
        }
      });
      // type under 13px, body under 18px
      const sizes = {};
      sec.querySelectorAll('*').forEach(el => {
        if (!el.textContent || !el.textContent.trim()) return;
        if (el.children.length) return;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 13 && !el.closest('.cite') && !el.closest('.folio')) issues.push(`type ${fs}px: "${el.textContent.trim().slice(0, 40)}"`);
        sizes[fs] = (sizes[fs] || 0) + 1;
      });
      const body = sec.querySelector('p,li,td');
      const bodyPx = body ? parseFloat(getComputedStyle(body).fontSize) : null;
      out.push({ slide: i + 1, bodyPx, issues: [...new Set(issues)] });
    });
    return out;
  });

  let bad = 0;
  for (const r of report) {
    if (r.issues.length) {
      bad++;
      console.log(`slide ${r.slide} (body ${r.bodyPx}px)`);
      r.issues.slice(0, 8).forEach(x => console.log('   ' + x));
    }
  }
  console.log(`\n${report.length} slides, ${bad} with findings`);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
