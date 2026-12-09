// Renders the reveal.js deck to PDF with a real browser session.
// reveal's ?print-pdf layout needs requestAnimationFrame ticks, which
// Chrome's --print-to-pdf one-shot mode does not produce reliably.
const puppeteer = require('puppeteer-core');
const path = require('path');

const CHROME = process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('page error:', e.message));

  const url = 'file://' + path.join(__dirname, 'index.html') + '?print-pdf';
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  await page.waitForFunction(
    () => document.querySelectorAll('.pdf-page').length >= document.querySelectorAll('.slides>section').length,
    { timeout: 60000 }
  );
  const pages = await page.evaluate(() => document.querySelectorAll('.pdf-page').length);

  await page.emulateMediaType('print');
  await page.pdf({
    path: path.join(__dirname, 'out', 'naijaweb-deck.pdf'),
    width: '1600px', height: '900px',
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    printBackground: true,
    preferCSSPageSize: false,
  });

  console.log(`rendered ${pages} slides -> out/naijaweb-deck.pdf`);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
