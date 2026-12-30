import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const [,, path, out, ...idx] = process.argv;
const srv = null;

const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
await p.goto('http://localhost:4330' + path, { waitUntil: 'load' });
await p.addStyleTag({ content: '[data-pop] .kn-marker{opacity:1!important;transform:none!important}' });
const els = p.locator('.kn-shot');
console.log('shots', await els.count());
for (const i of idx) { await els.nth(+i).scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await els.nth(+i).screenshot({ path: `${out}-${i}.png` }); }
await b.close(); 
