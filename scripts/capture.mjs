import puppeteer from "puppeteer-core";
import fs from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

const base = process.env.BASE || "http://localhost:4173/titan";
const out = process.argv[2] || "/tmp/shots";
fs.mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--force-device-scale-factor=1"],
});

async function shoot({ name, path = "/", w, h, scroll = 0, selector, lang = "ar", theme = "light", full = false }) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h });
  page.on("pageerror", (e) => console.log("PAGE ERROR:", String(e)));
  page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE:", m.text().slice(0, 160)); });
  await page.evaluateOnNewDocument((l, t) => {
    localStorage.setItem("titan:lang", l);
    localStorage.setItem("titan:theme", t);
  }, lang, theme);
  await page.goto(`${base}${path}`, { waitUntil: "networkidle2" });
  await page.evaluate(async () => { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 3000))]); });
  await delay(400);
  if (selector) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90);
    }, selector);
  } else if (scroll) {
    await page.evaluate((y) => window.scrollTo(0, y), scroll);
  }
  await delay(900);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: full });
  const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, h: document.body.scrollHeight }));
  console.log(name, JSON.stringify(info));
  await page.close();
}

const H = 900, W = 1440, MW = 390, MH = 844;
const heroH = () => 0;

const plan = [
  { name: "d-hero", w: W, h: H, scroll: 1400 },
  { name: "d-programs", w: W, h: H, selector: ".programs" },
  { name: "d-plan", w: W, h: H, selector: ".plan" },
  { name: "d-coaches", w: W, h: H, selector: ".coaches" },
  { name: "d-members", w: W, h: H, selector: ".members" },
  { name: "d-program-page", w: W, h: H, path: "/programs/strength", scroll: 500 },
  { name: "m-hero", w: MW, h: MH, scroll: 700 },
  { name: "m-programs", w: MW, h: MH, selector: ".programs" },
  { name: "m-plan", w: MW, h: MH, selector: ".plan" },
  { name: "m-coach-page", w: MW, h: MH, path: "/coaches/karim", scroll: 300 },
];
for (const shot of plan) await shoot(shot);
await browser.close();
