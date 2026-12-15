<script lang="ts">
	import { onMount } from 'svelte';
	import Nav from '$lib/components/landing/NewspaperNav.svelte';
	import Projects from '$lib/components/landing/NewspaperProjects.svelte';
	import Experience from '$lib/components/landing/NewspaperExperience.svelte';
	import About from '$lib/components/landing/NewspaperAbout.svelte';
	import Contact from '$lib/components/landing/NewspaperContact.svelte';
	import Footer from '$lib/components/landing/NewspaperFooter.svelte';

	let { data } = $props();
	const { meta } = data;
	const personId = `${meta.url}#person`;
	const websiteId = `${meta.url}#website`;
	const profilePageId = `${meta.url}#profile`;
	const primaryImageId = `${meta.url}#primaryimage`;

	onMount(() => {
		if (
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
			window.CSS?.supports?.('(animation-timeline: view()) and (animation-range: entry)')
		) {
			return;
		}

		const targets = document.querySelectorAll<HTMLElement>('.scroll-reveal');
		if (!targets.length) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.setAttribute('data-revealed', 'true');
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
		);

		targets.forEach((el) => {
			el.setAttribute('data-reveal-ready', 'true');
			observer.observe(el);
		});

		return () => observer.disconnect();
	});

	const personSchema = {
		'@type': 'Person',
		'@id': personId,
		name: "Sajudin Ma'ruf",
		alternateName: 'Sajudin',
		url: meta.url,
		image: {
			'@type': 'ImageObject',
			'@id': primaryImageId,
			url: meta.profileImage,
			contentUrl: meta.profileImage,
			width: 512,
			height: 512,
			caption: meta.profileImageAlt
		},
		jobTitle: 'Fullstack Developer',
		sameAs: ['https://github.com/Udean777', 'https://linkedin.com/in/sajudin'],
		knowsAbout: [
			'JavaScript',
			'TypeScript',
			'Node.js',
			'Svelte',
			'SvelteKit',
			'React.js',
			'React Native',
			'Flutter',
			'Riverpod',
			'Kotlin',
			'Jetpack Compose',
			'Swift',
			'Android Development',
			'macOS Development',
			'Web Development',
			'Mobile Development'
		],
		description:
			'Fullstack Developer with 5 years of combined experience specializing in Flutter, SvelteKit, React Native, native Android (Kotlin, Jetpack Compose), and macOS (Swift).'
	};

	const profilePageSchema = {
		'@type': 'ProfilePage',
		'@id': profilePageId,
		url: meta.url,
		name: meta.title,
		isPartOf: { '@id': websiteId },
		mainEntity: { '@id': personId },
		primaryImageOfPage: { '@id': primaryImageId },
		dateCreated: meta.publishedTime,
		dateModified: meta.modifiedTime
	};

	const websiteSchema = {
		'@type': 'WebSite',
		'@id': websiteId,
		name: "Sajudin Ma'ruf | Portfolio",
		url: meta.url,
		description: meta.description,
		publisher: { '@id': personId },
		inLanguage: 'en',
		datePublished: meta.publishedTime,
		dateModified: meta.modifiedTime
	};

	const structuredData = {
		'@context': 'https://schema.org',
		'@graph': [personSchema, profilePageSchema, websiteSchema]
	};
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	<link rel="canonical" href={meta.url} />
	<link rel="alternate" hreflang="en" href={meta.url} />
	<link rel="alternate" hreflang="x-default" href={meta.url} />
	<link rel="me" href="https://github.com/Udean777" />
	<link rel="me" href="https://www.linkedin.com/in/sajudin" />
	<link
		rel="preload"
		as="image"
		href="/images/sajudin-avatar.webp"
		fetchpriority="high"
		type="image/webp"
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content={meta.url} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.socialDescription} />
	<meta property="og:image" content={meta.ogImage} />
	<meta property="og:image:secure_url" content={meta.ogImage} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content={meta.imageWidth} />
	<meta property="og:image:height" content={meta.imageHeight} />
	<meta property="og:image:alt" content={meta.imageAlt} />
	<meta property="og:locale" content={meta.locale} />
	<meta property="og:site_name" content={meta.siteName} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@sajudin" />
	<meta name="twitter:creator" content="@sajudin" />
	<meta name="twitter:url" content={meta.url} />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.socialDescription} />
	<meta name="twitter:image" content={meta.ogImage} />
	<meta name="twitter:image:alt" content={meta.imageAlt} />
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`}
</svelte:head>

<div class="page" id="top">
	<a href="#main-content" class="skip-link">Skip to main content</a>
	<div class="layout">
		<Nav />
		<main id="main-content" tabindex="-1">
			<Projects />
			<Experience />
			<About />
			<Contact />
			<Footer />
		</main>
	</div>
</div>

<style>
	.page {
		max-inline-size: 920px;
		min-block-size: 100dvh;
		margin-inline: auto;
		padding-inline: clamp(1.25rem, 4vw, 2.5rem);
		background: var(--color-paper);
		color: var(--color-ink);
	}

	main {
		min-inline-size: 0;
		padding-block: var(--space-lg);
	}
</style>
