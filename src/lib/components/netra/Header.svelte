<script lang="ts">
	import { onMount } from 'svelte';
	import { siGithub } from 'simple-icons';
	import { themeStore } from '$lib/stores/theme';
	import { PROFILE } from '$lib/data/portfolio';

	let theme = $state<'dark' | 'light'>('light');
	let activeSection = $state('work');
	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);

	const navItems = [
		{ id: 'work', label: 'Work' },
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
			isScrolled = window.scrollY > 8;

			const marker = Math.max(120, window.innerHeight * 0.28);
			let current = navItems[0].id;

			for (const item of navItems) {
				const section = document.getElementById(item.id);
				if (section && section.getBoundingClientRect().top <= marker) {
					current = item.id;
				}
			}

			if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
				current = navItems[navItems.length - 1].id;
			}

			activeSection = current;
		};

		const scheduleUpdate = () => {
			if (!frame) frame = requestAnimationFrame(updateScrollState);
		};

		const handleKeydown = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && mobileMenuOpen) {
				mobileMenuOpen = false;
			}
		};

		updateScrollState();
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', scheduleUpdate, { passive: true });
		window.addEventListener('keydown', handleKeydown);

		return () => {
			unsubscribe();
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', scheduleUpdate);
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<header class="topbar" class:scrolled={isScrolled}>
	<div class="topbar-inner">
		<a class="brand" href="#top" aria-label="Sajudin Ma'ruf, back to top">
			<span class="brand-mark" aria-hidden="true">S</span>
			<span class="brand-text">
				<span class="brand-name">{PROFILE.name}</span>
				<span class="brand-path">/ portfolio</span>
			</span>
		</a>

		<nav class="desktop-nav" aria-label="Primary">
			<ul class="segmented-track">
				{#each navItems as item (item.id)}
					<li>
						<a
							href="#{item.id}"
							class="seg-link"
							class:active={activeSection === item.id}
							aria-current={activeSection === item.id ? 'location' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="topbar-actions">
			<a
				class="icon-btn desktop-only"
				href={PROFILE.github}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub profile"
			>
				<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
					<path d={siGithub.path} />
				</svg>
			</a>
			<a
				class="icon-btn desktop-only"
				href={PROFILE.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="LinkedIn profile"
			>
				<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
					<path d={linkedinPath} />
				</svg>
			</a>
			<button
				type="button"
				class="icon-btn"
				onclick={() => themeStore.toggle()}
				aria-pressed={theme === 'dark'}
				aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			>
				{#if theme === 'dark'}
					<svg
						viewBox="0 0 24 24"
						width="16"
						height="16"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
						/>
					</svg>
				{:else}
					<svg
						viewBox="0 0 24 24"
						width="16"
						height="16"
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
			</button>

			<button
				type="button"
				class="menu-trigger"
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav-sheet"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				<svg
					viewBox="0 0 24 24"
					width="16"
					height="16"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					{#if mobileMenuOpen}
						<path d="M18 6 6 18M6 6l12 12" />
					{:else}
						<path d="M4 7h16M4 12h16M4 17h16" />
					{/if}
				</svg>
				<span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
			</button>
		</div>
	</div>

	{#if mobileMenuOpen}
		<nav id="mobile-nav-sheet" class="mobile-sheet" aria-label="Mobile navigation">
			<ul class="mobile-links">
				{#each navItems as item (item.id)}
					<li>
						<a
							href="#{item.id}"
							class:active={activeSection === item.id}
							aria-current={activeSection === item.id ? 'location' : undefined}
							onclick={() => (mobileMenuOpen = false)}
						>
							<span>{item.label}</span>
							<span class="mobile-index" aria-hidden="true">#{item.id}</span>
						</a>
					</li>
				{/each}
			</ul>
			<div class="mobile-social">
				<a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
				<a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
				<a href={`mailto:${PROFILE.email}`}>Email</a>
			</div>
		</nav>
	{/if}
</header>

<style>
	.topbar {
		position: sticky;
		inset-block-start: 0;
		z-index: 40;
		background: color-mix(in srgb, var(--surface-card) 88%, transparent);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		border-block-end: 1px solid var(--border-subtle);
		transition: background-color var(--dur-short) var(--ease-out);
	}

	.topbar.scrolled {
		background: color-mix(in srgb, var(--surface-card) 94%, transparent);
	}

	.topbar-inner {
		max-inline-size: 1120px;
		margin-inline: auto;
		padding-inline: clamp(1rem, 3vw, 2rem);
		min-block-size: 3.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		min-block-size: 2.75rem;
		text-decoration: none;
		color: var(--ink-primary);
		flex-shrink: 0;
	}

	.brand-mark {
		display: grid;
		place-items: center;
		inline-size: 1.875rem;
		block-size: 1.875rem;
		border-radius: var(--radius-sm);
		background: var(--cta-bg);
		color: var(--cta-ink);
		font-family: var(--font-display);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.brand-text {
		display: inline-flex;
		align-items: baseline;
		gap: 0.45rem;
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: var(--text-sm);
		font-weight: 600;
		letter-spacing: -0.015em;
	}

	.brand-path {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.segmented-track {
		display: flex;
		align-items: center;
		gap: 2px;
		margin: 0;
		padding: 3px;
		list-style: none;
		background: var(--surface-subtle);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
	}

	.seg-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: 2rem;
		padding: 0 0.75rem;
		border-radius: var(--radius-xs);
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-secondary);
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out),
			box-shadow var(--dur-fast) var(--ease-out);
	}

	.seg-link:hover,
	.seg-link:focus-visible {
		color: var(--ink-primary);
	}

	.seg-link.active {
		background: var(--surface-card);
		color: var(--ink-primary);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
	}

	.topbar-actions {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-shrink: 0;
	}

	.icon-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.35rem;
		block-size: 2.35rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: var(--surface-card);
		color: var(--ink-secondary);
		text-decoration: none;
		transition:
			border-color var(--dur-fast) var(--ease-out),
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}

	.icon-btn:hover,
	.icon-btn:focus-visible {
		border-color: var(--border-strong);
		background: var(--surface-subtle);
		color: var(--ink-primary);
	}

	.menu-trigger {
		display: none;
		align-items: center;
		gap: 0.4rem;
		min-block-size: 2.75rem;
		padding-inline: 0.75rem;
		border: 1px solid var(--border-control);
		border-radius: var(--radius-sm);
		background: var(--surface-card);
		color: var(--ink-primary);
		font-size: var(--text-xs);
		font-weight: 500;
	}

	.menu-trigger:hover,
	.menu-trigger:focus-visible {
		background: var(--surface-subtle);
	}

	.mobile-sheet {
		border-block-start: 1px solid var(--border-subtle);
		background: var(--surface-card);
		padding: 0.75rem clamp(1rem, 3vw, 2rem) 1rem;
	}

	.mobile-links {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mobile-links a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-block-size: 2.75rem;
		padding-inline: 0.75rem;
		border-radius: var(--radius-sm);
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--ink-secondary);
		text-decoration: none;
	}

	.mobile-links a.active,
	.mobile-links a:hover {
		background: var(--surface-subtle);
		color: var(--ink-primary);
	}

	.mobile-index {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.mobile-social {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-block-start: 0.75rem;
		padding-block-start: 0.75rem;
		border-block-start: 1px solid var(--border-subtle);
	}

	.mobile-social a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		padding-inline: 0.85rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		background: var(--surface-canvas);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-primary);
		text-decoration: none;
	}

	@media (max-width: 50rem) {
		.desktop-nav,
		.desktop-only,
		.brand-path {
			display: none;
		}

		.icon-btn {
			inline-size: 2.75rem;
			block-size: 2.75rem;
		}

		.menu-trigger {
			display: inline-flex;
		}
	}
</style>
