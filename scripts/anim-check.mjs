import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => { let p = path.join('dist', decodeURIComponent(req.url.split('?')[0])); if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); }).listen(0);
const base = `http://localhost:${server.address().port}`; const out = process.argv[2];
const b = await chromium.launch(); const r = [];
const ck = (n, ok, i = '') => r.push(`${ok ? 'PASS' : 'FAIL'} ${n} ${i}`);
const errs = [];
// motion on
let c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' }); let p = await c.newPage();
p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await p.goto(base + '/', { waitUntil: 'networkidle' });
await p.locator('.kn-flow__asks button').nth(1).click();
await p.waitForTimeout(100);
const early = await p.locator('.kn-flow .kn-node--lit').count(); const botEarly = await p.locator('.kn-flow .kn-bubble--bot').count();
await p.waitForTimeout(4200);
const late = await p.locator('.kn-flow .kn-node--lit').count(); const botLate = await p.locator('.kn-flow .kn-bubble--bot').count();
ck('flow animates step by step', early < late && botEarly === 0 && botLate === 1, `(lit ${early}->${late}, bot ${botEarly}->${botLate})`);
ck('pressed state follows click', (await p.locator('.kn-flow__asks button').nth(1).getAttribute('aria-pressed')) === 'true');
ck('reply text matches example', (await p.locator('.kn-flow .kn-bubble--bot').textContent()) === 'We are at 12 Main Street');
await p.locator('.kn-flow__replay').click(); await p.waitForTimeout(150);
ck('replay restarts', (await p.locator('.kn-flow .kn-bubble--bot').count()) === 0);
await p.waitForTimeout(1800);
await p.locator('.kn-demo').scrollIntoViewIfNeeded(); await p.screenshot({ path: out + '/f-demo.png' });
// reduced motion
const c2 = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p2 = await c2.newPage();
await p2.goto(base + '/', { waitUntil: 'networkidle' }); await p2.locator('.kn-flow__asks button').nth(2).click(); await p2.waitForTimeout(80);
ck('reduced motion: final state at once', (await p2.locator('.kn-flow .kn-bubble--bot').count()) === 1 && (await p2.locator('.kn-flow .kn-node--lit').count()) === 2);
// steps: marker link
await p.goto(base + '/getting-started/create-your-first-bot/', { waitUntil: 'networkidle' });
const li3 = p.locator('.kn-steps > ol > li').nth(3); await li3.scrollIntoViewIfNeeded(); await li3.hover(); await p.waitForTimeout(300);
ck('hover step pulses its marker', (await p.locator('.kn-marker[data-n="4"].kn-hot').count()) === 1);
await p.mouse.move(5, 5);
await p.evaluate(() => window.scrollTo(0, 1500)); await p.waitForTimeout(500);
ck('scroll marks a current step', (await p.locator('.kn-steps > ol > li[data-current]').count()) === 1);
await p.screenshot({ path: out + '/f-steps.png' });
// intent article demo
await p.goto(base + '/getting-started/add-an-intent/', { waitUntil: 'networkidle' }); await p.locator('.kn-flow').scrollIntoViewIfNeeded(); await p.waitForTimeout(4500);
ck('single example demo has no picker', (await p.locator('.kn-flow__asks').count()) === 0 && (await p.locator('.kn-flow .kn-bubble--bot').count()) === 1);
// hero chat + video card + filter
await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(6500);
ck('hero chat plays and rests with replay', (await p.locator('.kn-hchat .kn-bubble--bot').count()) === 3 && !(await p.locator('.kn-hchat [data-replay]').isHidden()), '');
await p.locator('.kn-grid').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
ck('cards revealed on scroll', (await p.locator('.kn-card.kn-in').count()) >= 3);
await p2.goto(base + '/', { waitUntil: 'networkidle' });
ck('reduced motion: hero chat static with 3 replies', (await p2.locator('.kn-hchat .kn-bubble--bot').count()) === 3);
ck('reduced motion: cards visible', (await p2.locator('.kn-card').first().evaluate((e) => getComputedStyle(e).opacity)) === '1');
await p.goto(base + '/videos/', { waitUntil: 'networkidle' });
await p.locator('[data-cat=actions]').first().click();
const vis = await p.locator('.kn-vcard:visible').count(); ck('filter hides others', vis > 0 && vis < (await p.locator('.kn-vcard').count()));
await p.locator('[data-cat=all]').click();
await p.locator('[data-play]').first().click(); await p.waitForTimeout(400);
ck('video card plays inline', (await p.locator('.kn-vcard video.is-in').count()) === 1);
await p.goto(base + '/actions/api-action/', { waitUntil: 'networkidle' }); await p.locator('.kn-shot').nth(2).scrollIntoViewIfNeeded(); await p.waitForTimeout(900);
ck('markers pop in', (await p.locator('.kn-shot.kn-in .kn-marker').count()) >= 1);
console.log(r.join('\n')); console.log('errors:', errs.length ? errs : 'none');
await b.close(); server.close();
