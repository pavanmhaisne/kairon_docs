import { chromium } from 'playwright';
const [,, out, theme='dark', w='1440'] = process.argv;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: 900 } });
await ctx.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
const p = await ctx.newPage(); await p.goto('http://localhost:4330'+(process.argv[5]||'/'), { waitUntil: 'load' });
await p.mouse.move(900, 500); await p.waitForTimeout(2500); await p.screenshot({ path: out }); 
const ms = await p.evaluate(() => new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; performance.now() - t0 < 1000 ? requestAnimationFrame(f) : r(n); }; f(); }));
console.log('fps', ms); await b.close();
