import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Proyectos del portfolio. `img` admite una imagen local (optimizada) o una URL. */
const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().transform((s) => s.trim()),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			img: image().or(z.url()),
			img_alt: z.string().optional(),
			/** Opcional: tu papel en el proyecto (se muestra en su ficha). */
			role: z.string().optional(),
		}),
});

/** Guías y artículos orientados a SEO. El nombre del archivo es la URL: /<slug>/ */
const guias = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
	schema: z.object({
		title: z.string(),
		seoTitle: z.string().optional(),
		description: z.string(),
		publishDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.url().optional(),
		heroAlt: z.string().optional(),
	}),
});

export const collections = { work, guias };
