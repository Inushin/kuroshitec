/**
 * Datos centrales del sitio. Todo lo que aparece en cabecera, pie, SEO,
 * datos estructurados y contacto sale de aquí: edítalo en un solo sitio.
 */
export const SITE = {
	name: 'KuroShi Tec',
	url: 'https://kuroshitec.com',
	lang: 'es',
	locale: 'es_ES',
	tagline: 'Desarrollo web y software a medida en Burgos',
	description:
		'Desarrollo web, aplicaciones móviles y software de gestión a medida para pymes y autónomos. Programadores en Burgos que trabajan en toda España.',
	email: 'info@kuroshitec.com',
	founder: 'Aitor Sobera Ortiz de Zárate',
	place: { locality: 'Burgos', region: 'Castilla y León', country: 'ES' },
	social: {
		github: 'https://github.com/Inushin',
		linkedin: 'https://www.linkedin.com/in/aitor-sobera-ortiz-de-zarate/',
	},

	/** Opcionales: si los rellenas, aparecen solos en la web (nav, pie, contacto). */
	whatsapp: '', // formato internacional sin "+" ni espacios. Ej.: '34600123456'
	bookingUrl: '', // Calendly, Cal.com, etc. para reservar una llamada

	/** Google Analytics 4. Solo se carga si el visitante acepta las cookies. */
	analyticsId: 'G-YJTGK74LQP',

	ogImage: '/og-default.png',

	/** Datos legales (LSSI-CE / RGPD). NIF y domicilio son opcionales: aparecen en las páginas legales cuando los rellenes. */
	legal: {
		titular: 'Aitor Sobera Ortiz de Zárate',
		nif: '',
		domicilio: '',
	},
} as const;

export const absoluteUrl = (path = '/') => new URL(path, SITE.url).href;
