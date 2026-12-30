// Checks internal links, media files and image alt text in dist/.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist';
const pages = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); } })(dist);
let bad = 0;
const ok = (u) => { u = u.split('#')[0].split('?')[0]; if (!u) return true; const p = join(dist, u); return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html'))); };
for (const pg of pages) {
	const h = readFileSync(pg, 'utf8');
	for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!ok(decodeURI(m[1]))) { bad++; console.log('BROKEN', pg.replace(dist, ''), m[1]); }
	for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) { bad++; console.log('NO ALT', pg.replace(dist, ''), m[0].slice(0, 80)); }
}
console.log(pages.length, 'pages,', bad, 'problems');
