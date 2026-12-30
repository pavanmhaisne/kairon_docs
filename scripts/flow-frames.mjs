import { chromium } from 'playwright';
const [,, out, theme='dark'] = process.argv;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +(process.argv[4]||1280), height: 900 } });
await ctx.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
const p = await ctx.newPage(); await p.goto('http://localhost:4330/', { waitUntil: 'load' });
const f = p.locator('.kn-flow'); await f.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
await p.locator('.kn-flow__asks button').nth(2).click();
for (const [i, ms] of [[0, 900], [1, 900], [2, 2600]]) { await p.waitForTimeout(ms); await f.screenshot({ path: `${out}-${i}.png` }); }
await b.close();
