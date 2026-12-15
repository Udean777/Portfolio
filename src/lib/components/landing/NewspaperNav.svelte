<script lang="ts">
	import { onMount } from 'svelte';
	import { siGithub } from 'simple-icons';
	import { themeStore } from '$lib/stores/theme';

	let theme = $state<'dark' | 'light'>('light');
	let activeSection = $state('projects');
	let isScrolled = $state(false);

	const navItems = [
		{ id: 'projects', label: 'Projects' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'about', label: 'About' },
		{ id: 'contact', label: 'Contact' }
	];

	const linkedinPath =
		'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

	onMount(() => {
		const unsubscribe = themeStore.subscribe((value) => (theme = value));

		let frame = 0;

		const updateScrollState = () => {
			frame = 0;
			isScrolled = window.scrollY > 12;

			const marker = Math.max(120, window.innerHeight * 0.28);
			let current = navItems[0].id;

			for (const item of navItems) {
				const section = document.getElementById(item.id);
				if (section && section.getBoundingClientRect().top <= marker) {
					current = item.id;
				}
			}

			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
				current = navItems[navItems.length - 1].id;
			}

			activeSection = current;
		};

		const scheduleUpdate = () => {
			if (!frame) frame = requestAnimationFrame(updateScrollState);
		};

		updateScrollState();
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', scheduleUpdate, { passive: true });

		return () => {
			unsubscribe();
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
		};
	});
</script>

<header class="sticky-nav" class:scrolled={isScrolled}>
	<div class="nav-inner">
		<a class="brand" href="#top" aria-label="Sajudin Ma'ruf — Back to top">
			<img
				class="portrait"
				src="/images/sajudin-avatar.webp"
				alt="Sajudin Ma'ruf"
				width="512"
				height="512"
				fetchpriority="high"
			/>
			<span class="brand-name">Sajudin Ma'ruf</span>
		</a>

		<nav class="section-nav" aria-label="Primary">
			<ul>
				{#each navItems as item (item.id)}
					<li>
						<a
							href="#{item.id}"
							class:active={activeSection === item.id}
							aria-current={activeSection === item.id ? 'location' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="utilities">
			<a
				class="icon-action"
				href="https://github.com/Udean777"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
			>
				<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
					<path d={siGithub.path} />
				</svg>
				<span class="action-label">GitHub</span>
			</a>
			<a
				class="icon-action"
				href="https://linkedin.com/in/sajudin"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="LinkedIn"
			>
				<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
					<path d={linkedinPath} />
				</svg>
				<span class="action-label">LinkedIn</span>
			</a>
			<button
				type="button"
				class="theme-toggle"
				onclick={() => themeStore.toggle()}
				aria-pressed={theme === 'dark'}
				aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
			>
				{#if theme === 'dark'}
					<svg
						viewBox="0 0 24 24"
						width="15"
						height="15"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
					</svg>
				{:else}
					<svg
						viewBox="0 0 24 24"
						width="15"
						height="15"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{/if}
				<span class="action-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
			</button>
		</div>
	</div>
</header>

<section class="intro" aria-label="Introduction">
	<div class="intro-pattern" aria-hidden="true"></div>
	<p class="eyebrow">
		<span class="status-dot" aria-hidden="true"></span>
		<span>Fullstack Developer · 5 yrs combined experience · Open to work</span>
	</p>
	<h1>Sajudin Ma'ruf</h1>
	<p class="bio">
		Building user-centric applications across web, mobile, and desktop—with 3 years specializing in
		Flutter and SvelteKit, 2 years as a freelance React Native developer, and native strengths in
		Android (Kotlin, Jetpack Compose) and macOS (Swift). Currently focused on
		<a href="#project-sendrift">Sendrift</a> and <a href="#project-vivnio">Vivnio</a>.
	</p>
</section>

<style>
	.sticky-nav {
		position: sticky;
		inset-block-start: 0;
		z-index: 40;
		margin-inline: calc(-1 * clamp(1.25rem, 4vw, 2.5rem));
		padding-inline: clamp(1.25rem, 4vw, 2.5rem);
		padding-block: 0.55rem;
		background: color-mix(in srgb, var(--color-paper) 88%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-block-end: var(--rule-thin) solid transparent;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out);
	}

	.sticky-nav.scrolled {
		border-block-end-color: var(--color-rule-subtle);
	}

	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-block-size: 2.4rem;
		color: var(--color-ink);
		text-decoration: none;
		flex-shrink: 0;
	}

	.portrait {
		inline-size: 2.15rem;
		block-size: 2.15rem;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		object-position: center;
		border-radius: 0.45rem;
		border: var(--rule-thin) solid var(--color-rule-subtle);
		flex-shrink: 0;
	}

	.brand-name {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.section-nav ul {
		display: flex;
		align-items: center;
		gap: 0.2rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.section-nav a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: 2.15rem;
		padding: 0.25rem 0.65rem;
		border-radius: 999px;
		color: var(--color-ink-3);
		font-size: var(--text-sm);
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition:
			color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out);
	}

	.section-nav a:hover,
	.section-nav a:focus-visible {
		color: var(--color-ink);
		background: var(--color-paper-2);
	}

	.section-nav a.active {
		color: var(--color-ink);
		background: var(--color-paper-2);
		box-shadow: inset 0 0 0 1px var(--color-rule-subtle);
	}

	.utilities {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		flex-shrink: 0;
	}

	.icon-action,
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		min-block-size: 2.15rem;
		padding: 0.2rem 0.5rem;
		border: var(--rule-thin) solid transparent;
		border-radius: 999px;
		background: none;
		color: var(--color-ink-3);
		font-size: var(--text-xs);
		font-family: var(--font-mono);
		text-decoration: none;
		cursor: pointer;
		transition:
			color var(--dur-short) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out);
	}

	.icon-action:hover,
	.icon-action:focus-visible,
	.theme-toggle:hover,
	.theme-toggle:focus-visible {
		color: var(--color-ink);
		background: var(--color-paper-2);
	}

	.theme-toggle {
		border-color: var(--color-rule-subtle);
		color: var(--color-ink-2);
	}

	.theme-toggle:hover,
	.theme-toggle:focus-visible {
		border-color: var(--color-rule);
	}

	.intro {
		position: relative;
		isolation: isolate;
		padding-block: var(--space-xl) var(--space-lg);
		border-block-end: var(--rule-thin) solid var(--color-rule-subtle);
	}

	.intro-pattern {
		position: absolute;
		inset: 0 -1rem;
		z-index: -1;
		pointer-events: none;
		opacity: 0.45;
		background-image:
			radial-gradient(circle, var(--color-rule) 1px, transparent 1px),
			linear-gradient(120deg, transparent 48%, var(--color-rule-subtle) 49%, transparent 50%);
		background-size:
			22px 22px,
			100% 100%;
		mask-image: radial-gradient(ellipse 75% 90% at 85% 25%, black 15%, transparent 75%);
	}

	.eyebrow {
		display: inline-flex;
		align-items: flex-start;
		gap: var(--space-2xs);
		color: var(--color-ink-3);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.45;
	}

	.status-dot {
		inline-size: 0.45rem;
		block-size: 0.45rem;
		margin-block-start: 0.38rem;
		border-radius: 50%;
		background: var(--color-accent);
		flex-shrink: 0;
	}

	h1 {
		margin-block-start: var(--space-xs);
		font-size: clamp(2.1rem, 1.4rem + 2.4vw, 3.25rem);
		font-weight: 400;
		letter-spacing: -0.025em;
		line-height: 1.08;
	}

	.bio {
		margin-block-start: var(--space-sm);
		max-inline-size: 58ch;
		color: var(--color-ink-2);
		font-size: var(--text-md);
		line-height: 1.65;
	}

	.bio a {
		color: var(--color-ink);
		text-decoration: underline;
		text-decoration-color: var(--color-rule);
		text-underline-offset: 0.22em;
		transition:
			color var(--dur-short) var(--ease-out),
			text-decoration-color var(--dur-short) var(--ease-out);
	}

	.bio a:hover,
	.bio a:focus-visible {
		color: var(--color-accent);
		text-decoration-color: var(--color-accent);
	}

	@media (max-width: 48rem) {
		.sticky-nav {
			padding-block: 0.45rem 0.4rem;
		}

		.nav-inner {
			flex-wrap: wrap;
			row-gap: 0.4rem;
			column-gap: var(--space-xs);
		}

		.portrait {
			inline-size: 2rem;
			block-size: 2rem;
		}

		.action-label {
			display: none;
		}

		.icon-action,
		.theme-toggle {
			inline-size: 2.15rem;
			block-size: 2.15rem;
			padding: 0;
			border-color: var(--color-rule-subtle);
			background: var(--color-paper-2);
			color: var(--color-ink-2);
		}

		.section-nav {
			order: 3;
			flex-basis: 100%;
			padding-block-start: 0.4rem;
			border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
		}

		.section-nav ul {
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 0.25rem;
		}

		.section-nav a {
			inline-size: 100%;
			min-block-size: 2.05rem;
			padding: 0.2rem 0.35rem;
			font-size: var(--text-xs);
		}

		.intro {
			padding-block: var(--space-lg) var(--space-md);
		}

		.bio {
			font-size: var(--text-sm);
		}
	}
</style>
