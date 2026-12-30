// Every page x 360/768/1440 x light/dark: no sideways scroll, no console errors, no broken images.
import { chromium } from 'playwright';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist'; const base = 'http://localhost:4330';
const paths = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === 'index.html') paths.push('/' + p.replace(dist, '').replace(/^\//, '').replace('index.html', '')); } })(dist);
const b = await chromium.launch(); let bad = 0, n = 0;
for (const theme of ['light', 'dark']) for (const w of [360, 768, 1440]) {
	const ctx = await b.newContext({ viewport: { width: w, height: 800 }, colorScheme: theme });
	await ctx.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
	const p = await ctx.newPage(); const errs = [];
	p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)));
	for (const path of paths) {
		n++; errs.length = 0;
		await p.goto(base + path, { waitUntil: 'load' });
		await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
		const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length, theme: document.documentElement.dataset.theme }));
		if (r.over > 1 || r.broken || errs.length || r.theme !== theme) { bad++; console.log('FAIL', theme, w, path, JSON.stringify(r), errs.slice(0, 2)); }
	}
	await ctx.close();
}
console.log(n, 'page loads,', bad, 'problems'); await b.close();
