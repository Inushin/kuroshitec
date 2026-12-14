import type { iconPaths } from '../components/IconPaths';

export interface Service {
	id: string;
	title: string;
	icon: keyof typeof iconPaths;
	summary: string;
	idealFor: string[];
	example?: { label: string; href: string };
}

export const services: Service[] = [
	{
		id: 'web',
		title: 'Páginas web y landing pages',
		icon: 'code',
		summary:
			'Tu negocio visible en internet con una web rápida, clara y pensada para que te contacten.',
		idealFor: [
			'Autónomos y pymes que todavía no tienen web',
			'Negocios con una web antigua que no se ve bien en el móvil',
		],
		example: { label: 'Landing Page Empresarial', href: '/proyectos/landing-page-empresarial-astro/' },
	},
	{
		id: 'gestion',
		title: 'Software de gestión a medida',
		icon: 'terminal-window',
		summary:
			'Herramientas internas que automatizan tareas repetitivas y centralizan tu información: producción, documentos, activos o paneles de datos.',
		idealFor: [
			'Empresas que gestionan procesos con hojas de cálculo',
			'Equipos que necesitan paneles de control con datos en tiempo real',
		],
		example: { label: 'Quimibérica', href: '/proyectos/quimiberica/' },
	},
	{
		id: 'movil',
		title: 'Aplicaciones móviles',
		icon: 'mobile',
		summary: 'Apps para Android e iOS, desde la idea y el diseño hasta su publicación y evolución.',
		idealFor: [
			'Emprendedores con una idea que quieren validar',
			'Empresas que quieren llevar su servicio al móvil de sus clientes o empleados',
		],
		example: { label: 'WorkingTracker', href: '/proyectos/working-tracker/' },
	},
	{
		id: 'escritorio',
		title: 'Aplicaciones de escritorio',
		icon: 'desktop',
		summary: 'Programas a medida para el puesto de trabajo, cuando una web o una app móvil se quedan cortas.',
		idealFor: ['Procesos internos que necesitan trabajar de forma local o sin conexión'],
	},
];

export const processSteps = [
	{
		title: 'Hablamos de tu idea',
		text: 'Nos cuentas qué necesitas y qué problema quieres resolver. Sin tecnicismos.',
	},
	{
		title: 'Propuesta y presupuesto',
		text: 'Te presentamos una propuesta ajustada a tus necesidades y a tu presupuesto, con alcance y plazos claros.',
	},
	{
		title: 'Desarrollo con seguimiento',
		text: 'Estás informado en todo momento, con reuniones periódicas para que nada quede en el aire.',
	},
	{
		title: 'Entrega y mejora continua',
		text: 'Publicamos el resultado y seguimos a tu lado para mejorarlo según lo que vayas necesitando.',
	},
];

export const faq = [
	{
		q: '¿Cuánto cuesta una web o una aplicación a medida?',
		a: 'Depende del alcance: no cuesta lo mismo una página sencilla que una aplicación de gestión con usuarios y datos. Tras escucharte te damos una propuesta con el alcance y el precio por escrito, para que sepas qué recibes antes de empezar.',
	},
	{
		q: '¿Cuánto se tarda en tenerlo listo?',
		a: 'Una página sencilla requiere bastante menos tiempo que una aplicación a medida. En la propuesta incluimos un calendario realista para cada fase, y lo revisamos contigo en las reuniones de seguimiento.',
	},
	{
		q: '¿Trabajáis solo en Burgos?',
		a: 'Estamos en Burgos, pero trabajamos en remoto con clientes de toda España. Si estás en la zona, también podemos reunirnos en persona.',
	},
	{
		q: '¿Qué necesito para empezar?',
		a: 'Solo una idea o un problema que quieras resolver. Si tienes ejemplos, referencias o documentos, ayudan, pero no son imprescindibles: te guiamos en el resto.',
	},
	{
		q: '¿Con quién voy a hablar durante el proyecto?',
		a: 'Con la misma persona que desarrolla tu proyecto. Sin intermediarios ni equipos cambiantes: la comunicación es directa y transparente.',
	},
];
