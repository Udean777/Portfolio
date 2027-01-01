import {
	siApple,
	siExpo,
	siFlutter,
	siJetpackcompose,
	siKotlin,
	siNodedotjs,
	siPostgresql,
	siReact,
	siSvelte,
	siSwift,
	siTailwindcss,
	siTypescript,
	siWebassembly
} from 'simple-icons';

export type ProjectCategory = 'all' | 'web' | 'mobile' | 'desktop';

export type ProjectLink = {
	url: string;
	label: string;
};

export type Project = {
	id: string;
	name: string;
	platformLabel: string;
	domainLabel: string;
	categories: Exclude<ProjectCategory, 'all'>[];
	featured?: 'primary' | 'secondary';
	mediaKind: 'screenshot' | 'icon';
	summary: string;
	details: string[];
	image: string;
	imageAlt: string;
	url: string;
	label: string;
	repo?: string;
	additionalLinks?: ProjectLink[];
	tags: string[];
};

export type ExperienceItem = {
	company: string;
	role: string;
	period: string;
	scope: string[];
	body: string;
};

export type TechItem = {
	name: string;
	path: string;
	color?: string;
};

export type TechGroup = {
	id: 'web' | 'mobile' | 'desktop';
	label: string;
	description: string;
	items: TechItem[];
};

export const PROFILE = {
	name: "Sajudin Ma'ruf",
	shortName: 'Sajudin',
	role: 'Fullstack & Mobile Developer',
	status: 'Open to work',
	experienceSummary: '3 years',
	currentFocus: 'Sendrift & Kovert',
	platforms: 'Web, Mobile, macOS',
	location: 'Deli Serdang, North Sumatra, Indonesia',
	timezone: 'UTC+7 (WIB)',
	email: 'sajudinmaruf@gmail.com',
	phone: '+62 851-7436-3671',
	phoneHref: 'tel:+6285174363671',
	github: 'https://github.com/Udean777',
	linkedin: 'https://linkedin.com/in/sajudin',
	avatar: '/images/sajudin-avatar.webp',
	avatarAlt: "Portrait of Sajudin Ma'ruf"
} as const;

export const PROJECTS: Project[] = [
	{
		id: 'sendrift',
		name: 'Sendrift',
		platformLabel: 'Multiplatform',
		domainLabel: 'Peer-to-peer sharing',
		categories: ['web', 'mobile', 'desktop'],
		featured: 'primary',
		mediaKind: 'icon',
		summary:
			'Share files, photos, notes, and links between Android, desktop, and browsers over the local network or with encrypted private invitations. Every transfer needs recipient approval, with no account or cloud file storage required.',
		details: [
			'Transfers files, photos, notes, and links across Android, desktop, and web browsers.',
			'Supports local-network discovery as well as encrypted private invitations.',
			'Requires explicit recipient approval before any transfer begins, with zero cloud file storage.'
		],
		image: '/images/sendrift-icon.webp',
		imageAlt: 'Sendrift application emblem',
		url: 'https://sendrift.pages.dev',
		label: 'Website',
		repo: 'https://github.com/Udean777/Sendrift',
		additionalLinks: [
			{ url: 'https://sendrift.pages.dev/app', label: 'Web app' },
			{ url: 'https://github.com/Udean777/Sendrift/releases/latest', label: 'Download' }
		],
		tags: ['Kotlin Multiplatform', 'Compose', 'WebRTC']
	},
	{
		id: 'henka-convert',
		name: 'Kovert',
		platformLabel: 'Web',
		domainLabel: 'Local-first file conversion',
		categories: ['web'],
		featured: 'secondary',
		mediaKind: 'icon',
		summary:
			'Browser-based file lab for images, PDFs, documents, data tables, audio, and video. Conversion runs locally with browser workers and WebAssembly, so selected files stay on your device.',
		details: [
			'Handles images, PDFs, documents, structured tables, audio, and video directly in the browser.',
			'Executes conversion pipelines inside Web Workers and WebAssembly without server uploads.',
			'Designed for fast, private local-first utility workflows.'
		],
		image: '/images/kovert-icon.webp',
		imageAlt: 'Kovert application emblem',
		url: 'https://kovert.pages.dev/',
		label: 'Live app',
		repo: 'https://github.com/Udean777/henka-convert',
		tags: ['SvelteKit', 'TypeScript', 'WebAssembly']
	},
	{
		id: 'vivnio',
		name: 'Vivnio.com',
		platformLabel: 'Web',
		domainLabel: 'Digital invitations',
		categories: ['web'],
		mediaKind: 'screenshot',
		summary:
			'Digital invitation platform with real-time modal editing, multi-domain reseller routing, payment integration, and responsive templates.',
		details: [
			'Real-time modal editing workflow for customizing event invitations.',
			'Multi-domain reseller routing backed by SvelteKit and PostgreSQL.',
			'Integrated online payment flows and responsive invitation templates.'
		],
		image: '/images/vivnio.webp',
		imageAlt: 'Vivnio digital invitation platform interface preview',
		url: 'https://vivnio.com',
		label: 'vivnio.com',
		tags: ['SvelteKit', 'TypeScript', 'PostgreSQL']
	},
	{
		id: 'harmonotch',
		name: 'Harmonotch',
		platformLabel: 'Desktop',
		domainLabel: 'macOS notch companion',
		categories: ['desktop'],
		mediaKind: 'icon',
		summary:
			'Turns the MacBook notch into a local-only control surface for prayer schedules, battery telemetry, synced lyrics, and AI CLI quotas.',
		details: [
			'Built natively for macOS with Swift, SwiftUI, and AppKit.',
			'Surfaces prayer schedules, battery telemetry, synced lyrics, and AI CLI quotas directly in the notch.',
			'Runs strictly locally with no external cloud account needed.'
		],
		image: '/images/harmonotch.webp',
		imageAlt: 'Harmonotch macOS companion icon',
		url: 'https://harmonotch-web.vercel.app',
		label: 'Website',
		repo: 'https://github.com/Udean777/Harmonotch',
		tags: ['Swift', 'SwiftUI', 'AppKit']
	},
	{
		id: 'keycoach',
		name: 'Keycoach',
		platformLabel: 'Web',
		domainLabel: 'Touch-typing trainer',
		categories: ['web'],
		mediaKind: 'screenshot',
		summary:
			'13-stage touch-typing coach powered by spaced repetition that drills the specific keys you actually miss.',
		details: [
			'Structured into 13 progressive stages for building touch-typing muscle memory.',
			'Uses spaced repetition to focus practice on keys with higher error rates.',
			'Lightweight browser app built with SvelteKit and TypeScript.'
		],
		image: '/images/keycoach.webp',
		imageAlt: 'Keycoach touch-typing trainer stage interface',
		url: 'https://keycoach.vercel.app/',
		label: 'Live app',
		repo: 'https://github.com/Udean777/Keycoach',
		tags: ['SvelteKit', 'TypeScript']
	},
	{
		id: 'bareuang',
		name: 'Bareuang',
		platformLabel: 'Mobile',
		domainLabel: 'Local-first finance',
		categories: ['mobile'],
		mediaKind: 'screenshot',
		summary:
			'Guest-only personal finance app centered on Financial Runway, keeping data on-device with optional Gemini receipt scanning.',
		details: [
			'Tracks personal spending through a clear Financial Runway model.',
			'Keeps all financial records locally on-device with guest-only usage.',
			'Offers optional receipt scanning powered by Gemini on native Android.'
		],
		image: '/images/bareuang.webp',
		imageAlt: 'Bareuang financial runway mobile app preview',
		url: 'https://bareuang.vercel.app/',
		label: 'Release page',
		repo: 'https://github.com/Udean777/Bareuang',
		tags: ['Kotlin', 'Jetpack Compose']
	},
	{
		id: 'taraya',
		name: 'Taraya',
		platformLabel: 'Mobile',
		domainLabel: 'AI reflection app',
		categories: ['mobile'],
		mediaKind: 'icon',
		summary:
			'Personal reflection app combining tarot, birth chart mapping, numerology, and conversational AI interpretation.',
		details: [
			'Combines tarot readings, birth chart mapping, and numerology in one mobile experience.',
			'Provides conversational AI interpretation built with Flutter and Dart.',
			'Published on Google Play Store.'
		],
		image: '/images/taraya.webp',
		imageAlt: 'Taraya app monogram emblem',
		url: 'https://play.google.com/store/apps/details?id=com.selayar.taraya_app&hl=id',
		label: 'Google Play',
		tags: ['Flutter', 'Dart']
	},
	{
		id: 'fun-english',
		name: 'Fun English',
		platformLabel: 'Mobile',
		domainLabel: 'Interactive learning',
		categories: ['mobile'],
		mediaKind: 'screenshot',
		summary:
			'Children’s English learning app with drag-and-drop vocabulary games, speech synthesis, leaderboards, and progress tracking.',
		details: [
			'Interactive drag-and-drop vocabulary games designed for children.',
			'Includes speech synthesis pronunciation, leaderboards, and progress tracking.',
			'Built with React Native, Expo, and TypeScript, published on Google Play.'
		],
		image: '/images/fun-english.webp',
		imageAlt: 'Fun English mobile learning app screens',
		url: 'https://play.google.com/store/apps/details?id=com.editzproject.fun_english',
		label: 'Google Play',
		tags: ['React Native', 'Expo', 'TypeScript']
	}
];

export const CATEGORY_META: Record<
	ProjectCategory,
	{ label: string; title: string; subtitle: string }
> = {
	all: {
		label: 'All',
		title: 'Project Directory',
		subtitle: 'Shipped web platforms, mobile apps, and native desktop utilities.'
	},
	web: {
		label: 'Web',
		title: 'Web Platforms & Tools',
		subtitle: 'SvelteKit applications, local-first WebAssembly tools, and browser clients.'
	},
	mobile: {
		label: 'Mobile',
		title: 'Mobile Applications',
		subtitle: 'Cross-platform and native Android apps built with Kotlin, Flutter, and React Native.'
	},
	desktop: {
		label: 'Desktop',
		title: 'Desktop & Multiplatform',
		subtitle: 'Native macOS utilities and cross-device software running close to the OS.'
	}
};

export const EXPERIENCES: ExperienceItem[] = [
	{
		company: 'PT Arah Baru Selayar',
		role: 'Fullstack Developer',
		period: 'Jun 2024 – Nov 2026',
		scope: ['SvelteKit', 'Flutter', 'Riverpod', 'SaaS', 'Landing Pages'],
		body: 'Built and maintained SaaS web and mobile applications, created digital invitation template designs and landing page implementations, and developed an astrology/zodiac app using Flutter and Riverpod.'
	},
	{
		company: 'PT. KitaKale.id',
		role: 'Freelance Mobile Developer',
		period: 'Oct 2023 – Aug 2025',
		scope: ['React Native', 'Expo', 'Android & iOS', 'POS'],
		body: 'Engineered two cross-platform Point of Sale (POS) apps from scratch with React Native and Expo for Android and iOS, covering real-time inventory management, checkout workflows, daily sales reporting, and reusable UI/state architecture.'
	},
	{
		company: 'PT. KitaKale.id',
		role: 'Freelance Curriculum Creator',
		period: 'Jan 2023 – Jun 2024',
		scope: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Technical Writing'],
		body: 'Authored and maintained core web development courses covering HTML, CSS, JavaScript, and Node.js with the content team, creating hands-on coding challenges, practical projects, and beginner-friendly technical tutorials.'
	}
];

const riverpodPath =
	'M3.5 15.6c2.6-2.8 5.4-4.2 8.5-4.2 2.4 0 4.2.8 6 1.7 1 .5 1.8.9 2.5 1.1-.9 2-2.7 3.6-5.2 4.3-2.3.7-4.7.4-7-.5-1.7-.7-3.3-1.6-4.8-2.4zm0-6.2C6.1 6.6 8.9 5.2 12 5.2c2.4 0 4.2.8 6 1.7 1 .5 1.8.9 2.5 1.1-.9 2-2.7 3.6-5.2 4.3-2.3.7-4.7.4-7-.5-1.7-.7-3.3-1.6-4.8-2.4z';

export const TECH_GROUPS: TechGroup[] = [
	{
		id: 'web',
		label: 'Web',
		description: 'Fullstack web applications, local-first WASM tools, and relational backends.',
		items: [
			{ name: 'SvelteKit', path: siSvelte.path, color: '#FF3E00' },
			{ name: 'React.js', path: siReact.path, color: '#0EA5E9' },
			{ name: 'TypeScript', path: siTypescript.path, color: '#3178C6' },
			{ name: 'Node.js', path: siNodedotjs.path, color: '#5FA04E' },
			{ name: 'Tailwind CSS', path: siTailwindcss.path, color: '#06B6D4' },
			{ name: 'WebAssembly', path: siWebassembly.path, color: '#654FF0' },
			{ name: 'PostgreSQL', path: siPostgresql.path, color: '#4169E1' }
		]
	},
	{
		id: 'mobile',
		label: 'Mobile',
		description: 'Production Android and cross-platform apps with native feel and offline storage.',
		items: [
			{ name: 'Flutter', path: siFlutter.path, color: '#0284C7' },
			{ name: 'Riverpod', path: riverpodPath, color: '#2D8CFF' },
			{ name: 'React Native', path: siReact.path, color: '#0EA5E9' },
			{ name: 'Expo', path: siExpo.path },
			{ name: 'Kotlin', path: siKotlin.path, color: '#7F52FF' },
			{ name: 'Jetpack Compose', path: siJetpackcompose.path, color: '#4285F4' }
		]
	},
	{
		id: 'desktop',
		label: 'Desktop',
		description: 'Native macOS utilities and multiplatform desktop targets.',
		items: [
			{ name: 'Swift', path: siSwift.path, color: '#F05138' },
			{ name: 'SwiftUI', path: siSwift.path, color: '#0EA5E9' },
			{ name: 'AppKit', path: siApple.path },
			{ name: 'Compose Multiplatform', path: siJetpackcompose.path, color: '#4285F4' }
		]
	}
];
