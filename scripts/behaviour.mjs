// Behaviour checks against the built site (dist). Prints PASS/FAIL lines.
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const dist = 'dist';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
	let p = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
	if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
	if (!fs.existsSync(p)) { p = path.join(dist, '404.html'); res.writeHead(404, { 'content-type': 'text/html' }); return fs.createReadStream(p).pipe(res); }
	res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
	fs.createReadStream(p).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const out = process.argv[2];
const browser = await chromium.launch();
const results = [];
const check = (name, ok, info = '') => results.push(`${ok ? 'PASS' : 'FAIL'} ${name} ${info}`);

// desktop
let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
let page = await ctx.newPage();
await page.goto(base + '/getting-started/add-an-intent/', { waitUntil: 'networkidle' });
await page.keyboard.press('Control+k');
await page.waitForSelector('dialog[open]', { timeout: 3000 }).then(() => check('Ctrl+K opens search', true)).catch(() => check('Ctrl+K opens search', false));
await page.keyboard.type('api action', { delay: 40 });
await page.waitForTimeout(1200);
const hits = await page.locator('dialog[open] .pagefind-ui__result, dialog[open] [class*=result]').count();
check('search returns results', hits > 0, `(${hits} nodes)`);
await page.screenshot({ path: out + '/t-search.png' });
await page.keyboard.press('Escape');
// zoom
await page.locator('.kn-shot__open').first().click();
await page.waitForTimeout(300);
check('screenshot zoom opens', await page.locator('dialog.kn-zoom[open]').count() === 1);
await page.screenshot({ path: out + '/t-zoom.png' });
await page.keyboard.press('Escape');
check('zoom closes with Esc', await page.locator('dialog.kn-zoom[open]').count() === 0);
// heading link copy
await page.locator('.sl-markdown-content .sl-anchor-link').first().click();
await page.waitForTimeout(200);
const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
check('heading link copies URL', clip.includes('/getting-started/add-an-intent/#'), clip);
check('toast shows', await page.locator('.kn-toast:not([hidden])').count() === 1);
// helpful
await page.locator('[data-vote=yes]').click();
check('helpful thanks shown', await page.locator('.kn-helpful__thanks:not([hidden])').count() === 1);
// progress
await page.goto(base + '/', { waitUntil: 'networkidle' });
check('progress counts visited', (await page.locator('.kn-path__count').textContent()).startsWith('1 of'), await page.locator('.kn-path__count').textContent());
// 404
const r = await page.goto(base + '/nope/', { waitUntil: 'networkidle' });
check('404 status + helpful content', r.status() === 404 && (await page.locator('.kn-notfound').count()) === 1);
await page.screenshot({ path: out + '/t-404.png' });
// overflow check
for (const u of ['/', '/topics/', '/videos/', '/getting-started/create-your-first-bot/', '/actions/api-action/']) {
	for (const w of [360, 768]) {
		const c2 = await browser.newContext({ viewport: { width: w, height: 800 } });
		const p2 = await c2.newPage();
		await p2.goto(base + u, { waitUntil: 'networkidle' });
		const over = await p2.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
		check(`no sideways scroll ${u} @${w}`, over <= 0, `(over by ${over})`);
		await c2.close();
	}
}
// mobile drawer
const mctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
const mp = await mctx.newPage();
await mp.goto(base + '/getting-started/create-your-first-bot/', { waitUntil: 'networkidle' });
await mp.locator('button.sl-menu-button').click();
await mp.waitForTimeout(400);
await mp.screenshot({ path: out + '/t-drawer.png' });
check('mobile drawer opens', await mp.locator('#starlight__sidebar').isVisible());
console.log(results.join('\n'));
await browser.close(); server.close();
