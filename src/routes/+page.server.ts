import type { PageServerLoad } from './$types';

const SITE_URL = 'https://sajudin.my.id';
const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;
const PROFILE_IMAGE = `${SITE_URL}/images/sajudin-avatar.webp`;

export const load: PageServerLoad = async () => {
	return {
		meta: {
			title: "Sajudin Ma'ruf | Fullstack & Mobile Developer",
			description:
				"Sajudin Ma'ruf is a Fullstack Developer with 5 years of combined experience in Flutter, SvelteKit, React Native, Kotlin, Jetpack Compose, and Swift. Open to work.",
			socialDescription:
				"Fullstack Developer with 5 years of combined experience across web, mobile, and macOS—specializing in Flutter, SvelteKit, React Native, Kotlin, and Swift.",
			url: `${SITE_URL}/`,
			imageAlt: "Sajudin Ma'ruf, Fullstack and Mobile Developer",
			imageWidth: '1200',
			imageHeight: '630',
			ogImage: OG_IMAGE,
			profileImage: PROFILE_IMAGE,
			profileImageAlt: "Sajudin Ma'ruf, Fullstack and Mobile Developer",
			publishedTime: '2024-01-01T00:00:00+07:00',
			modifiedTime: '2026-11-10T00:00:00+07:00',
			locale: 'en_US',
			siteName: "Sajudin Ma'ruf"
		}
	};
};
