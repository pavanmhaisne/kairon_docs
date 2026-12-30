// Progress for the "Build your first bot" path. Stored in localStorage; no backend.
const KEY = 'kn-visited';
const read = (): string[] => {
	try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
const slugOf = () => location.pathname.replace(/^\/|\/$/g, '');
export function markVisited() {
	const done = read();
	const here = slugOf();
	if (!done.includes(here)) localStorage.setItem(KEY, JSON.stringify([...done, here]));
}
export function updateProgress() {
	requestAnimationFrame(() => requestAnimationFrame(applyProgress));
}
function applyProgress() {
	const done = read();
	document.querySelectorAll<HTMLElement>('[data-path]').forEach((el) => {
		const path: string[] = JSON.parse(el.dataset.path || '[]');
		const n = path.filter((s) => done.includes(s)).length;
		el.querySelector('[data-count]')!.textContent = `${n} of ${path.length} done`;
		const bar = el.querySelector<HTMLElement>('[role=progressbar]');
		bar?.setAttribute('aria-valuenow', String(n));
		el.querySelector<HTMLElement>('[data-fill]')!.style.width = `${(n / path.length) * 100}%`;
		el.querySelectorAll<HTMLElement>('[data-step]').forEach((s) => s.toggleAttribute('data-done', done.includes(s.dataset.step!)));
	});
}
