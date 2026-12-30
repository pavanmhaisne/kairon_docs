// Calm dotted wave drawn on a canvas: columns of dots whose spread breathes like a message wave.
// Pauses when off screen or the tab is hidden. Reduced motion: one still frame.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

function start(cv: HTMLCanvasElement) {
	const ctx = cv.getContext('2d');
	if (!ctx) return;
	const hero = cv.dataset.dotwave === 'hero';
	let w = 0, h = 0, rgb = '47,69,197', raf = 0, visible = false, last = 0;
	const t0 = performance.now();

	const readColor = () => {
		const m = getComputedStyle(cv).color.match(/\d+/g);
		if (m) rgb = `${m[0]},${m[1]},${m[2]}`;
	};
	const size = () => {
		const dpr = Math.min(devicePixelRatio || 1, 2);
		w = cv.clientWidth;
		h = cv.clientHeight;
		cv.width = Math.round(w * dpr);
		cv.height = Math.round(h * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		draw(performance.now());
	};

	function draw(now: number) {
		const t = reduce.matches ? 2 : (now - t0) / 1000;
		const step = hero ? 10 : 9;
		const cols = Math.max(8, Math.round(w / step));
		const rows = hero ? 15 : 9;
		const r = hero ? 1.15 : 1;
		const span = h * (hero ? 0.4 : 0.42);
		ctx.clearRect(0, 0, w, h);
		// dots are grouped into a few opacity levels and filled in one path each: far fewer draw calls
		const levels = 6;
		const paths: Path2D[] = Array.from({ length: levels }, () => new Path2D());
		for (let i = 0; i < cols; i++) {
			const x = i / (cols - 1);
			// the spread pinches and opens as it travels along the width
			const env = 0.1 + 0.9 * Math.abs(Math.sin(Math.PI * x * (hero ? 1.1 : 1.6) - t * 0.32));
			for (let j = 0; j < rows; j++) {
				const v = (j / (rows - 1)) * 2 - 1;
				const y = h / 2 + v * env * span + Math.sin(t * 0.6 + i * 0.25) * 2;
				const a = (0.2 + 0.7 * (1 - Math.abs(v) * 0.7)) * (0.35 + 0.65 * env);
				const p = paths[Math.min(levels - 1, Math.floor(a * levels))];
				p.moveTo(x * w + r, y);
				p.arc(x * w, y, r, 0, 6.2832);
			}
		}
		paths.forEach((p, k) => {
			ctx.fillStyle = `rgba(${rgb},${((k + 0.5) / levels).toFixed(2)})`;
			ctx.fill(p);
		});
	}
	function loop(now: number) {
		raf = 0;
		if (!visible || document.hidden) return;
		if (now - last > 33) { last = now; draw(now); } // about 30 fps: calm, and cheap
		raf = requestAnimationFrame(loop);
	}
	const kick = () => { if (!raf && visible && !reduce.matches) raf = requestAnimationFrame(loop); };

	readColor();
	new ResizeObserver(size).observe(cv);
	new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(cv);
	document.addEventListener('visibilitychange', kick);
	new MutationObserver(() => { readColor(); draw(performance.now()); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
	size();
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-dotwave]').forEach(start);
