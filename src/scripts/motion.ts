// Scroll-in motion. Runs once per element. The `kn-js` class (set in <head>) hides elements
// before they are seen; with reduced motion the CSS never hides them.
const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-pop]');
if (targets.length) {
	const io = new IntersectionObserver(
		(entries) => {
			let i = 0;
			entries
				.filter((e) => e.isIntersecting)
				.forEach((e) => {
					const el = e.target as HTMLElement;
					el.style.setProperty('--i', String(Math.min(i++, 6)));
					el.classList.add('kn-in');
					io.unobserve(el);
					// After the pop-in, drop the per-marker delay so hover pulses respond at once.
					if (el.hasAttribute('data-pop')) setTimeout(() => el.setAttribute('data-pop-done', ''), 1200);
				});
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
	);
	targets.forEach((t) => io.observe(t));
}
