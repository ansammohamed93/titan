import puppeteer from 'puppeteer-core';
import { mkdir, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const [site, mode = 'stills', startArg = '0', countArg = '30'] = process.argv.slice(2);
const out = resolve(process.env.HERO_OUT || `captures/${site}`);
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true,
  args: ['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars'] });
async function open(lang, theme, w, h) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_')) console.error(m.text()); });
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument((s, l, t) => { localStorage.setItem(`${s}:lang`, l); localStorage.setItem(`${s}:theme`, t); }, site, lang, theme);
  await page.goto(`http://localhost:${process.env.HERO_PORT || 4178}/${site}/?cap=1${mode === 'video' ? '&q=0.51' : ''}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof window.__heroSetProgress === 'function');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  if (errors.length) throw new Error(errors.join('\n'));
  return page;
}
const draw = (page, p, intro = 3, t = 0) => page.evaluate((...args) => window.__heroSetProgress(...args), p, intro, t);
try {
  if (mode === 'video') {
    const page = await open('ar', 'light', 1440, 900);
    const fps = Number(process.env.HERO_FPS || 24);
    for (let n = +startArg; n < +startArg + +countArg; n++) {
      const t = n / fps;
      const s = Math.max(0, Math.min(1, (t - 3.15) / 7.65));
      await draw(page, s * s * (3 - 2 * s), Math.max(0, t - .45), t);
      await page.screenshot({ path: `${out}/f${String(n).padStart(4, '0')}.jpg`, quality: 92 });
      if (n % 24 === 0) console.log(site, 'frame', n);
    }
  } else {
    const jobs = mode === 'quick' ? [['ar','light',1440,900],['en','light',390,844]] : ['ar','en'].flatMap((l) => ['light','dark'].flatMap((t) => [[l,t,1440,900],[l,t,390,844]]));
    for (const [lang, theme, w, h] of jobs) {
      const positions = mode === 'quick' ? [0] : w === 1440 && theme === 'light' ? [0,.48,1] : [0];
      const target = p => `${out}/${site}-${lang}-${theme}-${w}-${Math.round(p*100)}.png`;
      if (process.env.HERO_RESUME && (await Promise.all(positions.map(p => access(target(p)).then(()=>true,()=>false)))).every(Boolean)) continue;
      const page = await open(lang, theme, w, h);
      const info = await page.evaluate(() => ({ dir: document.documentElement.dir, theme: document.documentElement.dataset.theme, w: innerWidth, horizontal: document.documentElement.scrollWidth, art: document.querySelector('.lh__art').getBoundingClientRect().toJSON(), copy: document.querySelector('.lh__copy').getBoundingClientRect().toJSON() }));
      if (info.dir !== (lang === 'ar' ? 'rtl' : 'ltr') || info.theme !== theme) throw new Error(JSON.stringify(info));
      console.log(`${site} ${lang} ${theme} ${w}: copy bottom ${Math.round(info.copy.bottom)}, art bottom ${Math.round(info.art.bottom)}, page width ${info.horizontal}`);
      for (const p of (mode === 'quick' ? [0] : w === 1440 && theme === 'light' ? [0,.48,1] : [0])) {
        await draw(page, p);
        await page.screenshot({ path: `${out}/${site}-${lang}-${theme}-${w}-${Math.round(p*100)}.png` });
      }
      await page.close();
    }
  }
} finally { await browser.close(); }
