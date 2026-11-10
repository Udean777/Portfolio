<script lang="ts">
	type Project = {
		id: string;
		name: string;
		type: string;
		description: string;
		image: string;
		imageAlt: string;
		url: string;
		label: string;
		repo?: string;
		tags: string[];
	};

	const projects: Project[] = [
		{
			id: 'vivnio',
			name: 'Vivnio.com',
			type: 'Web · Digital invitations',
			description:
				'A digital invitation platform built with SvelteKit. Vivnio supports wedding, khitan, birthday, graduation, and celebration templates with modal-based editing, real-time previews, rich styling controls, optimized font loading, responsive touch support, admin management, payment integration, and multi-domain routing for resellers.',
			image: '/images/vivnio.webp',
			imageAlt: 'Vivnio digital invitation platform interface preview',
			url: 'https://vivnio.com',
			label: 'Open vivnio.com',
			tags: ['SvelteKit', 'TypeScript', 'PostgreSQL', 'CSS']
		},
		{
			id: 'harmonotch',
			name: 'Harmonotch',
			type: 'Desktop · macOS notch companion',
			description:
				'A macOS menu bar and notch companion written in Swift. It turns the MacBook camera notch into a control surface for prayer times, battery health, media playback with synced lyrics, AI CLI quota tracking, and brightness or volume sliders. Prayer schedules and battery telemetry are computed on device, with no accounts, analytics, or tracking servers.',
			image: '/images/harmonotch.webp',
			imageAlt: 'Harmonotch app icon with a gold crescent and star between dark arches',
			url: 'https://harmonotch-web.vercel.app',
			label: 'Open the Harmonotch site',
			repo: 'https://github.com/Udean777/Harmonotch',
			tags: ['Swift', 'SwiftUI', 'AppKit']
		},
		{
			id: 'taraya',
			name: 'Taraya',
			type: 'Mobile · AI reflection app',
			description:
				'Taraya is a personal self-reflection and exploration app that brings together tarot readings, birth chart astrology, horoscopes, numerology, and interactive AI chat in an approachable experience. Designed for symbolic introspection and entertainment, it lets users explore perspectives on personality, relationships, and life questions through birth data mapping and conversational AI interpretation.',
			image: '/images/taraya.webp',
			imageAlt: 'Taraya app monogram logo featuring an intertwined T and R with a star motif',
			url: 'https://play.google.com/store/apps/details?id=com.selayar.taraya_app&hl=id',
			label: 'Open Taraya on Google Play',
			tags: ['Flutter', 'Dart']
		},
		{
			id: 'bareuang',
			name: 'Bareuang',
			type: 'Mobile · Local-first finance',
			description:
				"Most finance apps feel like cold, demanding spreadsheets. Bareuang turns that around with Financial Runway: a simple answer to how long your money will last at your current spending pattern. Core financial data stays local on the device. Optional receipt scanning sends photos to Bareuang's proxy and Google Gemini only after consent. Bareuang is guest-only, with no accounts, login, cloud sync, or multi-user profiles, and Reset Data clears the app's local data.",
			image: '/images/bareuang.webp',
			imageAlt: 'Bareuang financial runway mobile app preview',
			url: 'https://bareuang.vercel.app/',
			label: 'Open the Bareuang release page',
			repo: 'https://github.com/Udean777/Bareuang',
			tags: ['Kotlin', 'Jetpack Compose', 'JavaScript']
		},
		{
			id: 'fun-english',
			name: 'Fun English',
			type: 'Mobile · Interactive learning',
			description:
				'An interactive English-learning app for children, built with React Native and Expo. It teaches alphabets, numbers, body parts, and family vocabulary through drag-and-drop, word scramble, selection quizzes, and vocabulary matching. Leaderboards, profiles, text-to-speech, and progress tracking make practice more engaging, powered by Expo Router, NativeWind, Supabase, Expo Speech, Expo AV, and Reanimated.',
			image: '/images/fun-english.webp',
			imageAlt: 'Fun English mobile learning app screens for children',
			url: 'https://play.google.com/store/apps/details?id=com.editzproject.fun_english',
			label: 'Open Fun English on Google Play',
			tags: ['React Native', 'Expo', 'TypeScript']
		},
		{
			id: 'keycoach',
			name: 'Keycoach',
			type: 'Web · Deliberate practice tool',
			description:
				'A touch-typing coach that teaches your fingers instead of your eyes. Keycoach guides learners through 13 arcade-style stages, while spaced repetition drills the keys they actually miss.',
			image: '/images/keycoach.webp',
			imageAlt: 'Keycoach touch-typing trainer stage interface',
			url: 'https://keycoach.vercel.app/',
			label: 'Open keycoach.vercel.app',
			repo: 'https://github.com/Udean777/Keycoach',
			tags: ['SvelteKit', 'TypeScript']
		},
		{
			id: 'henka-convert',
			name: 'Henka Convert',
			type: 'Web · Local-first file conversion',
			description:
				'A local-first file conversion workspace for images, PDFs, documents, spreadsheets, audio, and video. Built with SvelteKit, browser workers, and WebAssembly, Henka processes files on-device so their contents are never sent to a conversion server.',
			image: '/images/henka-convert.webp',
			imageAlt: 'Henka Convert local-first browser file converter workspace',
			url: 'https://henka-convert.vercel.app/',
			label: 'Open henka-convert.vercel.app',
			repo: 'https://github.com/Udean777/henka-convert',
			tags: ['SvelteKit', 'TypeScript', 'WebAssembly']
		}
	];
</script>

<section class="content-section scroll-reveal" id="projects" aria-labelledby="projects-heading">
	<h2 id="projects-heading">Projects</h2>

	<ul class="project-list">
		{#each projects as project (project.id)}
			<li class="project">
				<div class="thumb">
					<img src={project.image} alt={project.imageAlt} width="800" height="600" loading="lazy" />
				</div>

				<div class="copy">
					<p class="meta">{project.type}</p>
					<h3>
						<a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
					</h3>
					<p class="description">{project.description}</p>
					<p class="stack">{project.tags.join(' · ')}</p>

					<p class="links">
						<a href={project.url} target="_blank" rel="noopener noreferrer">
							{project.label}
							<span aria-hidden="true">↗</span>
						</a>
						{#if project.repo}
							<a href={project.repo} target="_blank" rel="noopener noreferrer">
								Source
								<span aria-hidden="true">↗</span>
							</a>
						{/if}
					</p>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	.project-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.project {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 13rem) minmax(0, 1fr);
		gap: var(--space-md);
		padding: var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper);
		translate: 0 0;
		transition:
			border-color var(--dur-short) var(--ease-out),
			translate var(--dur-standard) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.project:hover {
			border-color: var(--color-accent);
			translate: 0 -2px;
		}
	}

	.thumb {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-2xs);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		overflow: clip;
	}

	.thumb img {
		inline-size: 100%;
		aspect-ratio: 4 / 3;
		object-fit: contain;
		scale: 1;
		transition: scale var(--dur-long) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			scale: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.project:hover .thumb img {
			scale: 1.02;
		}
	}

	.copy {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
		min-inline-size: 0;
		padding-block: var(--space-2xs);
	}

	.meta,
	.stack {
		color: var(--color-ink-3);
		font-size: var(--text-xs);
	}

	.copy h3 {
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.2;
	}

	.copy h3 a {
		color: var(--color-ink);
		text-decoration: none;
		transition: color var(--dur-short) var(--ease-out);
	}

	/* whole card is the title target */
	.copy h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}

	.copy h3 a:hover,
	.copy h3 a:focus-visible {
		color: var(--color-accent);
	}

	.description {
		color: var(--color-ink-2);
		font-size: var(--text-sm);
		line-height: 1.6;
	}

	.links {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-md);
		margin-block-start: auto;
		padding-block-start: var(--space-2xs);
	}

	.links a {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-3xs);
		min-inline-size: 0;
		min-block-size: 2.75rem;
		overflow-wrap: anywhere;
		color: var(--color-ink-2);
		font-size: var(--text-sm);
		text-underline-offset: 0.3em;
		transition: color var(--dur-short) var(--ease-out);
	}

	.links a span {
		transition: translate var(--dur-short) var(--ease-out);
	}

	.links a:hover,
	.links a:focus-visible {
		color: var(--color-accent);
	}

	.links a:hover span,
	.links a:focus-visible span {
		translate: 2px -2px;
	}

	@media (max-width: 48rem) {
		.project {
			grid-template-columns: 4.5rem minmax(0, 1fr);
			gap: var(--space-xs);
			padding: var(--space-2xs);
			align-items: start;
		}

		.thumb {
			padding: var(--space-3xs);
			align-self: start;
		}

		.thumb img {
			inline-size: 4.5rem;
			block-size: 4.5rem;
			aspect-ratio: 1;
		}

		.copy {
			gap: var(--space-3xs);
			padding-block: 0;
		}

		.copy h3 {
			font-size: var(--text-md);
		}

		.description {
			display: -webkit-box;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 2;
			line-clamp: 2;
			overflow: hidden;
			line-height: 1.5;
		}

		.stack {
			display: none;
		}

		.links {
			gap: var(--space-3xs) var(--space-sm);
			margin-block-start: -0.35rem;
			padding-block-start: 0;
		}

		.links a {
			font-size: var(--text-xs);
		}
	}
</style>
