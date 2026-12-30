// Screenshot helper: node scripts/shoot.mjs <dist-dir> <outPrefix> <path> [width] [theme]
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const [dist, out, urlPath, width = '1440', theme = 'light'] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.pf_meta': 'application/octet-stream' };
const server = http.createServer((req, res) => {
	let p = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
	if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
	if (!fs.existsSync(p)) { res.writeHead(404); return res.end('nf'); }
	res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
	fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +width, height: 900 }, colorScheme: theme });
const page = await ctx.newPage();
await page.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
const errs = [];
page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(`http://localhost:${port}${urlPath}`, { waitUntil: 'networkidle' });
await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
await page.waitForTimeout(400);
await page.screenshot({ path: out, fullPage: process.argv[7] === 'full' });
console.log('errors:', errs.length ? errs : 'none');
await browser.close(); server.close();
