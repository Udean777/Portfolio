<script lang="ts">
	import { onMount } from 'svelte';
	import { flip } from 'svelte/animate';

	type Category = 'all' | 'web' | 'mobile' | 'desktop';

	type Project = {
		id: string;
		name: string;
		type: string;
		categories: Exclude<Category, 'all'>[];
		featured?: boolean;
		summary: string;
		image: string;
		imageAlt: string;
		url: string;
		label: string;
		repo?: string;
		additionalLinks?: { url: string; label: string }[];
		tags: string[];
	};

	const projects: Project[] = [
		{
			id: 'sendrift',
			name: 'Sendrift',
			type: 'Multiplatform · Peer-to-peer sharing',
			categories: ['web', 'mobile', 'desktop'],
			featured: true,
			summary:
				'Share files, photos, notes, and links between Android, desktop, and browsers over the local network or with encrypted private invitations. Every transfer needs recipient approval; no account or cloud file storage is required.',
			image: '/images/sendrift-icon.webp',
			imageAlt: 'Sendrift app logo',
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
			id: 'vivnio',
			name: 'Vivnio.com',
			type: 'Web · Digital invitations',
			categories: ['web'],
			summary:
				'Digital invitation platform with real-time modal editing, multi-domain reseller routing, payment integration, and responsive templates.',
			image: '/images/vivnio.webp',
			imageAlt: 'Vivnio digital invitation platform interface preview',
			url: 'https://vivnio.com',
			label: 'vivnio.com',
			tags: ['SvelteKit', 'TypeScript', 'PostgreSQL']
		},
		{
			id: 'harmonotch',
			name: 'Harmonotch',
			type: 'Desktop · macOS notch companion',
			categories: ['desktop'],
			summary:
				'Turns the MacBook notch into a local-only control surface for prayer schedules, battery telemetry, synced lyrics, and AI CLI quotas.',
			image: '/images/harmonotch.webp',
			imageAlt: 'Harmonotch app icon with a gold crescent and star between dark arches',
			url: 'https://harmonotch-web.vercel.app',
			label: 'Website',
			repo: 'https://github.com/Udean777/Harmonotch',
			tags: ['Swift', 'SwiftUI', 'AppKit']
		},
		{
			id: 'henka-convert',
			name: 'Kovert',
			type: 'Web · Local-first file conversion',
			categories: ['web'],
			featured: true,
			summary:
				'A browser-based file lab for images, PDFs, documents, data tables, audio, and video. Conversion runs locally with browser workers and WebAssembly, so selected files stay on your device.',
			image: '/images/kovert-icon.webp',
			imageAlt: 'Kovert app logo',
			url: 'https://kovert.pages.dev/',
			label: 'Live app',
			repo: 'https://github.com/Udean777/henka-convert',
			tags: ['SvelteKit', 'TypeScript', 'WebAssembly']
		},
		{
			id: 'keycoach',
			name: 'Keycoach',
			type: 'Web · Touch-typing trainer',
			categories: ['web'],
			summary:
				'13-stage touch-typing coach powered by spaced repetition that drills the specific keys you actually miss.',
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
			type: 'Mobile · Local-first finance',
			categories: ['mobile'],
			summary:
				'Guest-only personal finance app centered on Financial Runway, keeping data on-device with optional Gemini receipt scanning.',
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
			type: 'Mobile · AI reflection app',
			categories: ['mobile'],
			summary:
				'Personal reflection app combining tarot, birth chart mapping, numerology, and conversational AI interpretation.',
			image: '/images/taraya.webp',
			imageAlt: 'Taraya app monogram logo featuring an intertwined T and R with a star motif',
			url: 'https://play.google.com/store/apps/details?id=com.selayar.taraya_app&hl=id',
			label: 'Google Play',
			tags: ['Flutter', 'Dart']
		},
		{
			id: 'fun-english',
			name: 'Fun English',
			type: 'Mobile · Interactive learning',
			categories: ['mobile'],
			summary:
				'Children’s English learning app with drag-and-drop vocabulary games, speech synthesis, leaderboards, and progress tracking.',
			image: '/images/fun-english.webp',
			imageAlt: 'Fun English mobile learning app screens for children',
			url: 'https://play.google.com/store/apps/details?id=com.editzproject.fun_english',
			label: 'Google Play',
			tags: ['React Native', 'Expo', 'TypeScript']
		}
	];

	const categoryMeta: Record<Category, { label: string; title: string; subtitle: string }> = {
		all: {
			label: 'All',
			title: 'All Projects',
			subtitle: 'Web platforms, mobile apps, and native desktop utilities built for daily use.'
		},
		web: {
			label: 'Web',
			title: 'Web Platforms & Tools',
			subtitle: 'SvelteKit applications, local-first WebAssembly utilities, and browser clients.'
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

	const categoryKeys: Category[] = ['all', 'web', 'mobile', 'desktop'];

	let activeCategory = $state<Category>('all');
	let reducedMotion = $state(false);

	onMount(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onChange = (e: MediaQueryListEvent) => (reducedMotion = e.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const sendrift = projects[0];
	const secondaryFeatured = projects.filter((p) => p.featured && p.id !== 'sendrift');

	let filteredProjects = $derived.by(() => {
		const category = activeCategory;
		if (category === 'all') return projects;
		return projects.filter((project) => project.categories.includes(category));
	});

	function countFor(category: Category): number {
		if (category === 'all') return projects.length;
		return projects.filter((project) => project.categories.includes(category)).length;
	}
</script>

<section class="content-section" id="projects" aria-labelledby="selected-heading">
	<div class="selected-block">
		<div class="block-head">
			<h2 id="selected-heading">Selected Work</h2>
			<p class="block-note">Current focus: Sendrift &amp; Kovert</p>
		</div>

		<article class="spotlight" id="project-sendrift">
			<div class="spotlight-media">
				<div class="poster-frame">
					<img
						src={sendrift.image}
						alt={sendrift.imageAlt}
						width="512"
						height="512"
						loading="eager"
					/>
				</div>
			</div>

			<div class="spotlight-body">
				<p class="eyebrow-tag">Featured · {sendrift.type}</p>
				<h3>
					<a href={sendrift.url} target="_blank" rel="noopener noreferrer">{sendrift.name}</a>
				</h3>
				<p class="summary">{sendrift.summary}</p>
				<p class="stack">{sendrift.tags.join(' · ')}</p>

				<div class="link-row">
					<a href={sendrift.url} target="_blank" rel="noopener noreferrer">
						{sendrift.label} <span aria-hidden="true">↗</span>
					</a>
					{#each sendrift.additionalLinks ?? [] as link (link.url)}
						<a href={link.url} target="_blank" rel="noopener noreferrer">
							{link.label} <span aria-hidden="true">↗</span>
						</a>
					{/each}
					{#if sendrift.repo}
						<a href={sendrift.repo} target="_blank" rel="noopener noreferrer">
							GitHub <span aria-hidden="true">↗</span>
						</a>
					{/if}
				</div>
			</div>
		</article>

		<div class="secondary-grid">
			{#each secondaryFeatured as project (project.id)}
				<article class="feature-card" id="project-{project.id}">
					<div class="card-top">
						<div class="mini-thumb">
							<img
								src={project.image}
								alt={project.imageAlt}
								width="240"
								height="180"
								loading="lazy"
							/>
						</div>
						<div class="card-heading">
							<p class="meta">{project.type}</p>
							<h3>
								<a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
							</h3>
						</div>
					</div>
					<p class="summary">{project.summary}</p>
					<div class="card-footer">
						<span class="stack">{project.tags.join(' · ')}</span>
						<div class="link-row compact">
							<a href={project.url} target="_blank" rel="noopener noreferrer">
								{project.label} <span aria-hidden="true">↗</span>
							</a>
							{#if project.repo}
								<a href={project.repo} target="_blank" rel="noopener noreferrer">
									Source <span aria-hidden="true">↗</span>
								</a>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>

	<div class="catalog-block" aria-labelledby="catalog-heading">
		<div class="catalog-banner" data-category={activeCategory}>
			<div class="pattern-layer pattern-all" class:visible={activeCategory === 'all'} aria-hidden="true"></div>
			<div class="pattern-layer pattern-web" class:visible={activeCategory === 'web'} aria-hidden="true"></div>
			<div class="pattern-layer pattern-mobile" class:visible={activeCategory === 'mobile'} aria-hidden="true"></div>
			<div class="pattern-layer pattern-desktop" class:visible={activeCategory === 'desktop'} aria-hidden="true"></div>

			<div class="catalog-header-copy">
				{#key activeCategory}
					<h2 id="catalog-heading" class="reveal-title">{categoryMeta[activeCategory].title}</h2>
					<p class="reveal-sub">{categoryMeta[activeCategory].subtitle}</p>
				{/key}
			</div>

			<div class="filter-bar" role="group" aria-label="Filter projects by platform">
				{#each categoryKeys as key (key)}
					<button
						type="button"
						class="filter-pill"
						class:active={activeCategory === key}
						aria-pressed={activeCategory === key}
						onclick={() => (activeCategory = key)}
					>
						<span>{categoryMeta[key].label}</span>
						<span class="count">{countFor(key)}</span>
					</button>
				{/each}
			</div>
		</div>

		<ul class="catalog-grid">
			{#each filteredProjects as project (project.id)}
				<li
					class="catalog-item"
					animate:flip={{ duration: reducedMotion ? 0 : 280 }}
				>
					<div class="item-icon">
						<img
							src={project.image}
							alt={project.imageAlt}
							width="160"
							height="120"
							loading="lazy"
						/>
					</div>

					<div class="item-body">
						<div class="item-title-row">
							<h3>
								<a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
							</h3>
							<span class="item-type">{project.type.split(' · ')[0]}</span>
						</div>

						<p class="item-summary">{project.summary}</p>

						<div class="item-meta">
							<span class="stack">{project.tags.join(' · ')}</span>
							<span class="item-links">
								<a href={project.url} target="_blank" rel="noopener noreferrer">
									{project.label} <span aria-hidden="true">↗</span>
								</a>
								{#if project.repo}
									<a href={project.repo} target="_blank" rel="noopener noreferrer">
										Source <span aria-hidden="true">↗</span>
									</a>
								{/if}
							</span>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.selected-block {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.block-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-2xs) var(--space-md);
	}

	.block-head h2 {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: 400;
		letter-spacing: -0.015em;
	}

	.block-note {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.spotlight {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
		gap: var(--space-md);
		padding: var(--space-md);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
	}

	.spotlight-media {
		display: flex;
		align-items: stretch;
		min-inline-size: 0;
	}

	.poster-frame {
		position: relative;
		display: grid;
		place-items: center;
		inline-size: 100%;
		min-block-size: 13.5rem;
		padding: var(--space-md);
		border-radius: var(--radius-control);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		background:
			radial-gradient(circle at 50% 45%, var(--color-paper-2), var(--color-paper) 75%);
		overflow: hidden;
	}

	.poster-frame img {
		inline-size: 5.75rem;
		block-size: 5.75rem;
		object-fit: contain;
		transition: transform var(--dur-standard) var(--ease-out);
	}

	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.poster-frame:hover img {
			transform: scale(1.04);
		}
	}

	.spotlight-body {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: var(--space-2xs);
		min-inline-size: 0;
	}

	.eyebrow-tag,
	.meta,
	.stack {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.eyebrow-tag {
		color: var(--color-accent);
	}

	.spotlight-body h3,
	.card-heading h3,
	.item-title-row h3 {
		font-family: var(--font-body);
		font-weight: 600;
		line-height: 1.25;
	}

	.spotlight-body h3 {
		font-size: var(--text-xl);
		letter-spacing: -0.02em;
	}

	.spotlight-body h3 a,
	.card-heading h3 a,
	.item-title-row h3 a {
		color: var(--color-ink);
		text-decoration: none;
		transition: color var(--dur-short) var(--ease-out);
	}

	.spotlight-body h3 a:hover,
	.spotlight-body h3 a:focus-visible,
	.card-heading h3 a:hover,
	.card-heading h3 a:focus-visible,
	.item-title-row h3 a:hover,
	.item-title-row h3 a:focus-visible {
		color: var(--color-accent);
	}

	.summary {
		color: var(--color-ink-2);
		font-size: var(--text-sm);
		line-height: 1.6;
	}

	.link-row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-sm);
		margin-block-start: var(--space-2xs);
	}

	.link-row.compact {
		margin-block-start: 0;
	}

	.link-row a,
	.item-links a {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
		min-block-size: 2.25rem;
		color: var(--color-ink);
		font-size: var(--text-xs);
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: var(--color-rule);
		text-underline-offset: 0.25em;
		transition:
			color var(--dur-short) var(--ease-out),
			text-decoration-color var(--dur-short) var(--ease-out);
	}

	.link-row a:hover,
	.link-row a:focus-visible,
	.item-links a:hover,
	.item-links a:focus-visible {
		color: var(--color-accent);
		text-decoration-color: var(--color-accent);
	}

	.secondary-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		gap: var(--space-sm);
	}

	.feature-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding: var(--space-md);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-card);
		background: var(--color-paper);
		transition: border-color var(--dur-short) var(--ease-out);
	}

	.feature-card:hover {
		border-color: var(--color-rule);
	}

	.card-top {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.mini-thumb {
		display: grid;
		place-items: center;
		inline-size: 3.25rem;
		block-size: 3.25rem;
		padding: 0.3rem;
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		flex-shrink: 0;
	}

	.mini-thumb img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
	}

	.card-heading h3 {
		font-size: var(--text-md);
	}

	.card-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2xs);
		margin-block-start: auto;
		padding-block-start: var(--space-2xs);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
	}

	/* Categorized Catalog (Anthony Fu style + category-reactive abstract patterns) */
	.catalog-block {
		margin-block-start: var(--space-2xl);
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.catalog-banner {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-md);
		padding: var(--space-md);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: hidden;
	}

	.pattern-layer {
		position: absolute;
		inset: 0;
		z-index: -1;
		opacity: 0;
		pointer-events: none;
		transition: opacity 320ms var(--ease-out);
		mask-image: linear-gradient(110deg, transparent 5%, black 55%, black 100%);
	}

	.pattern-layer.visible {
		opacity: 0.55;
	}

	.pattern-all {
		background-image: radial-gradient(circle, var(--color-rule) 1.25px, transparent 1.25px);
		background-size: 18px 18px;
	}

	.pattern-web {
		background-image:
			linear-gradient(to right, var(--color-rule) 1px, transparent 1px),
			linear-gradient(to bottom, var(--color-rule) 1px, transparent 1px);
		background-size: 22px 22px;
	}

	.pattern-mobile {
		background-image: repeating-linear-gradient(
			90deg,
			var(--color-rule) 0 1px,
			transparent 1px 14px
		);
	}

	.pattern-desktop {
		background-image: repeating-linear-gradient(
			0deg,
			var(--color-rule) 0 1px,
			transparent 1px 12px
		);
	}

	.catalog-header-copy {
		min-inline-size: 0;
		max-inline-size: 38ch;
	}

	.catalog-header-copy h2 {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: 400;
		line-height: 1.15;
	}

	.catalog-header-copy p {
		margin-block-start: var(--space-3xs);
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	@media (prefers-reduced-motion: no-preference) {
		.reveal-title {
			animation: text-print-reveal 220ms var(--ease-out) both;
		}

		.reveal-sub {
			animation: fade-slide 240ms var(--ease-out) both;
		}

		@keyframes text-print-reveal {
			from {
				clip-path: inset(0 100% 0 0);
			}
			to {
				clip-path: inset(0 0 0 0);
			}
		}

		@keyframes fade-slide {
			from {
				opacity: 0;
				translate: 0 4px;
			}
			to {
				opacity: 1;
				translate: 0 0;
			}
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.pattern-layer {
			transition: none;
		}
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3xs);
	}

	.filter-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-block-size: 2.35rem;
		padding: 0.25rem 0.75rem;
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: 999px;
		background: var(--color-paper);
		color: var(--color-ink-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		cursor: pointer;
		transition:
			background-color var(--dur-short) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out);
	}

	.filter-pill:hover,
	.filter-pill:focus-visible {
		border-color: var(--color-ink);
		color: var(--color-ink);
	}

	.filter-pill.active {
		background: var(--color-ink);
		border-color: var(--color-ink);
		color: var(--color-paper);
	}

	.filter-pill .count {
		opacity: 0.65;
		font-size: 0.72rem;
	}

	.catalog-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-xs);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.catalog-item {
		display: flex;
		align-items: flex-start;
		gap: var(--space-sm);
		padding: var(--space-sm);
		border: var(--rule-thin) solid transparent;
		border-radius: var(--radius-card);
		background: transparent;
		transition:
			background-color var(--dur-short) var(--ease-out),
			border-color var(--dur-short) var(--ease-out);
	}

	.catalog-item:hover {
		background: var(--color-paper-2);
		border-color: var(--color-rule-subtle);
	}

	.item-icon {
		display: grid;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		padding: 0.25rem;
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		flex-shrink: 0;
		margin-block-start: 0.1rem;
	}

	.item-icon img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
	}

	.item-body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		min-inline-size: 0;
		flex: 1;
	}

	.item-title-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-xs);
	}

	.item-title-row h3 {
		font-size: var(--text-md);
	}

	.item-type {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--color-ink-3);
		flex-shrink: 0;
	}

	.item-summary {
		color: var(--color-ink-2);
		font-size: var(--text-sm);
		line-height: 1.5;
	}

	.item-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.25rem var(--space-sm);
		margin-block-start: 0.2rem;
	}

	.item-links {
		display: inline-flex;
		gap: var(--space-xs);
	}

	.item-links a {
		min-block-size: 1.75rem;
	}

	@media (max-width: 48rem) {
		.spotlight {
			grid-template-columns: 1fr;
			padding: var(--space-sm);
			gap: var(--space-sm);
		}

		.poster-frame {
			min-block-size: 9.5rem;
			padding: var(--space-sm);
		}

		.poster-frame img {
			inline-size: 4.5rem;
			block-size: 4.5rem;
		}

		.secondary-grid,
		.catalog-grid {
			grid-template-columns: 1fr;
		}

		.feature-card {
			padding: var(--space-sm);
		}

		.catalog-block {
			margin-block-start: var(--space-xl);
		}

		.catalog-banner {
			padding: var(--space-sm);
			gap: var(--space-sm);
		}

		.filter-bar {
			inline-size: 100%;
		}

		.filter-pill {
			min-block-size: 2.15rem;
			padding: 0.2rem 0.65rem;
		}

		.catalog-item {
			border-color: var(--color-rule-subtle);
			background: var(--color-paper);
			padding: var(--space-xs) var(--space-sm);
		}
	}
</style>
