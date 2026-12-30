import { getCollection } from 'astro:content';
import { categories } from '../data/site';

/** Articles grouped by category, ordered by `sidebar.order` then title. */
export async function articlesByCategory() {
	const docs = await getCollection('docs');
	return categories.map((c) => ({
		...c,
		articles: docs
			.filter((d) => d.id.startsWith(c.id + '/'))
			.sort((a, b) => (a.data.sidebar?.order ?? 999) - (b.data.sidebar?.order ?? 999) || a.data.title.localeCompare(b.data.title))
			.map((d) => ({ id: d.id, title: d.data.title, description: d.data.description })),
	}));
}
