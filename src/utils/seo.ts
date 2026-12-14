import { SITE } from '../config/site';

/** Datos estructurados de migas de pan (BreadcrumbList). */
export function breadcrumbs(items: { name: string; path: string }[]) {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((it, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: it.name,
			item: new URL(it.path, SITE.url).href,
		})),
	};
}
