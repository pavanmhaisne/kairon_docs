import { chromium } from 'playwright';
const [,, out, theme='dark', w='1440'] = process.argv;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: 900 } });
await ctx.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
const p = await ctx.newPage(); await p.goto('http://localhost:4330/', { waitUntil: 'load' });
await p.addStyleTag({ content: '[data-reveal]{opacity:1!important;transform:none!important}' });
await p.locator('.kn-grid').screenshot({ path: out }); await b.close();
