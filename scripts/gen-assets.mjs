// One-off generator for public/ icons and the Open Graph card. Run: node scripts/gen-assets.mjs
// Requires a local Chrome (PW_CHANNEL=chrome) or `npx playwright install chromium`.
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';

const pub = new URL('../public/', import.meta.url).pathname;
const svg = await readFile(pub + 'favicon.svg', 'utf8');
const hero = (await readFile(new URL('../src/assets/img/hero.jpg', import.meta.url))).toString('base64');
const font = (await readFile(new URL('../src/assets/fonts/Geist-Variable.woff2', import.meta.url))).toString('base64');
const mono = (await readFile(new URL('../src/assets/fonts/GeistMono-Variable.woff2', import.meta.url))).toString('base64');

const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
const page = await browser.newPage();
for (const [name, size] of [['icon-512.png', 512], ['icon-192.png', 192], ['apple-touch-icon.png', 180], ['favicon-32.png', 32]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0;background:#0B0B0A}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await page.screenshot({ path: pub + name, omitBackground: false });
}
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>
@font-face{font-family:G;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:100 900}
html,body{margin:0;width:1200px;height:630px;background:#0B0B0A;color:#ECE7DE;font-family:G;overflow:hidden}
.i{position:absolute;right:0;top:0;width:78%;height:100%;object-fit:cover;object-position:60% 50%}
.f{position:absolute;inset:0;background:linear-gradient(90deg,#0B0B0A 25%,rgba(11,11,10,.8) 50%,rgba(11,11,10,.2) 80%),linear-gradient(0deg,#0B0B0A 0,rgba(11,11,10,0) 35%)}
.c{position:absolute;left:64px;top:70px}
.l{font-family:G;font-weight:600;font-size:30px;letter-spacing:-.04em;display:flex;align-items:center;gap:12px}
.l i{width:12px;height:12px;border-radius:50%;background:#4FD1A1;box-shadow:0 0 16px #4FD1A1}
h1{font-weight:500;font-size:118px;letter-spacing:-.045em;line-height:.92;margin:58px 0 0}
h1 span{-webkit-text-fill-color:transparent;-webkit-text-stroke:1.5px #ECE7DE}
p{font-family:M;font-size:15px;letter-spacing:.06em;text-transform:uppercase;color:#9A958B;margin:30px 0 0}
svg{position:absolute;left:0;bottom:0}
</style><img class="i" src="data:image/jpeg;base64,${hero}"><div class="f"></div>
<div class="c"><div class="l"><i></i>D3X</div><h1>Two paths.<br>One <span>release.</span></h1><p>Build · Grow · End-to-end deployment · Newcastle upon Tyne</p></div>
<svg width="1200" height="108" viewBox="0 0 1440 130"><path d="M0 30 H620 C760 30 800 70 900 70" stroke="#4FD1A1" stroke-width="2" fill="none"/><path d="M0 110 H620 C760 110 800 70 900 70" stroke="#C8B27E" stroke-width="2" fill="none"/><path d="M900 70 H1440" stroke="#ECE7DE" stroke-width="2.5" fill="none"/><circle cx="900" cy="70" r="8" fill="#ECE7DE"/></svg>`);
await page.waitForTimeout(300);
await page.screenshot({ path: pub + 'og.jpg', type: 'jpeg', quality: 86 });
await browser.close();
console.log('icons + og.jpg written');
