<script lang="ts">
	import { onMount } from 'svelte';
	import { themeStore } from '$lib/stores/theme';

	let menuOpen = $state(false);
	let menuClosing = $state(false);
	let mobileDrawerEl: HTMLElement | null = null;
	let supportsDisplayTransition: boolean | undefined;
	let theme = $state<'dark' | 'light'>('light');
	let activeSection = $state<string>('');
	let isProgrammaticScroll = false;
	let scrollDebounceTimer: ReturnType<typeof setTimeout> | null = null;

	function canTransitionDisplay(): boolean {
		if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
		if (
			typeof window === 'undefined' ||
			!window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
			!document.body
		) {
			return false;
		}
		const probe = document.createElement('div');
		probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
		document.body.appendChild(probe);
		getComputedStyle(probe).display;
		probe.style.display = 'none';
		supportsDisplayTransition = getComputedStyle(probe).display === 'block';
		probe.remove();
		return supportsDisplayTransition;
	}

	async function closeMenu() {
		if (!menuOpen && !menuClosing) return;
		if (canTransitionDisplay()) {
			menuClosing = false;
			menuOpen = false;
			return;
		}
		menuClosing = true;
		if (mobileDrawerEl) {
			const animations = mobileDrawerEl.getAnimations();
			if (animations.length > 0) {
				await Promise.race([
					Promise.allSettled(animations.map((a) => a.finished)),
					new Promise((r) => setTimeout(r, 400))
				]);
			}
		}
		if (menuClosing) {
			menuClosing = false;
			menuOpen = false;
		}
	}

	function toggleMenu() {
		if (menuOpen && !menuClosing) {
			closeMenu();
		} else {
			menuClosing = false;
			menuOpen = true;
		}
	}

	const navItems = [
		{ id: 'stack', index: '01', label: 'Stack', mobileLabel: 'Stack Filter' },
		{ id: 'projects', index: '02', label: 'Projects', mobileLabel: 'Project Workbench' },
		{ id: 'experience', index: '03', label: 'Experience', mobileLabel: 'Experience Log' },
		{ id: 'about', index: '04', label: 'Profile', mobileLabel: 'Developer Profile' },
		{ id: 'contact', index: '05', label: 'Contact', mobileLabel: 'Contact Desk' }
	];

	function releaseProgrammaticScroll() {
		isProgrammaticScroll = false;
		if (scrollDebounceTimer) {
			clearTimeout(scrollDebounceTimer);
			scrollDebounceTimer = null;
		}
	}

	function lockProgrammaticScroll(targetId: string) {
		activeSection = targetId;
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		isProgrammaticScroll = true;
		if (scrollDebounceTimer) clearTimeout(scrollDebounceTimer);
		scrollDebounceTimer = setTimeout(releaseProgrammaticScroll, prefersReducedMotion ? 60 : 1000);
	}

	onMount(() => {
		const unsubscribe = themeStore.subscribe((value) => (theme = value));

		const sectionIds = navItems.map((item) => item.id);
		const observer = new IntersectionObserver(
			(entries) => {
				if (isProgrammaticScroll) return;

				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{ rootMargin: '-20% 0px -65% 0px', threshold: 0 }
		);

		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}

		const handleScroll = () => {
			if (isProgrammaticScroll) {
				if (scrollDebounceTimer) clearTimeout(scrollDebounceTimer);
				scrollDebounceTimer = setTimeout(releaseProgrammaticScroll, 150);
				return;
			}
			if (window.scrollY < 100 && activeSection !== '') {
				activeSection = '';
			}
		};

		const handleScrollEnd = () => {
			if (isProgrammaticScroll) {
				requestAnimationFrame(() => {
					releaseProgrammaticScroll();
				});
			}
		};

		const handleManualInput = () => {
			if (isProgrammaticScroll) {
				releaseProgrammaticScroll();
			}
		};

		const handleDocumentAnchorClick = (event: MouseEvent) => {
			const anchor = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]');
			if (!anchor) return;
			const href = anchor.getAttribute('href');
			if (!href) return;
			const targetId = href.slice(1);
			if (targetId === 'top' || targetId === '') {
				lockProgrammaticScroll('');
			} else if (sectionIds.includes(targetId)) {
				lockProgrammaticScroll(targetId);
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('scrollend', handleScrollEnd, { passive: true });
		window.addEventListener('wheel', handleManualInput, { passive: true });
		window.addEventListener('touchmove', handleManualInput, { passive: true });
		document.addEventListener('click', handleDocumentAnchorClick);

		return () => {
			unsubscribe();
			observer.disconnect();
			releaseProgrammaticScroll();
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('scrollend', handleScrollEnd);
			window.removeEventListener('wheel', handleManualInput);
			window.removeEventListener('touchmove', handleManualInput);
			document.removeEventListener('click', handleDocumentAnchorClick);
		};
	});

	function scrollTo(id: string) {
		closeMenu();
		const target = document.getElementById(id);
		if (!target) return;

		lockProgrammaticScroll(id);
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		target.scrollIntoView({
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
			block: 'start'
		});
		history.replaceState(null, '', `#${id}`);
	}

	function scrollToTop(event: MouseEvent) {
		event.preventDefault();
		closeMenu();
		lockProgrammaticScroll('');
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({
			top: 0,
			behavior: prefersReducedMotion ? 'auto' : 'smooth'
		});
		history.replaceState(null, '', window.location.pathname);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) {
			closeMenu();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="status-strip">
	<span class="coord-tag">[IDN / DELI SERDANG · 03.55° N]</span>
	<span class="workspace-tag">WORKBENCH INSPECTOR · REV {new Date().getFullYear()}</span>
</div>

<header class="workbench-header">
	<div class="header-bar">
		<div class="brand-cell">
			<a class="wordmark" href="/" aria-label="Sajudin Ma'ruf home" onclick={scrollToTop}>
				Sajudin Ma'ruf
			</a>
			<span class="role-tag">Frontend &amp; Mobile Developer</span>
		</div>

		<nav class="desktop-nav" aria-label="Primary">
			{#each navItems as item}
				<a
					href="#{item.id}"
					class:active={activeSection === item.id}
					aria-current={activeSection === item.id ? 'location' : undefined}
					onclick={(event) => {
						event.preventDefault();
						scrollTo(item.id);
					}}
				>
					<span class="nav-idx">{item.index}</span>
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>

		<div class="header-controls">
			<button
				type="button"
				class="control-btn theme-btn"
				onclick={() => themeStore.toggle()}
				aria-pressed={theme === 'dark'}
			>
				<span class="swatch-indicator" aria-hidden="true"></span>
				<span class="visually-hidden">
					{theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
				</span>
				<span class="theme-short" aria-hidden="true">
					{theme === 'dark' ? 'Light' : 'Dark'}
				</span>
			</button>

			<button
				type="button"
				class="control-btn menu-btn"
				class:open={menuOpen && !menuClosing}
				onclick={toggleMenu}
				aria-expanded={menuOpen && !menuClosing}
				aria-controls="mobile-nav-drawer"
			>
				<span class="menu-bars" aria-hidden="true"><span></span><span></span></span>
				<span>{menuOpen && !menuClosing ? 'Close' : 'Menu'}</span>
			</button>
		</div>
	</div>

	<nav
		bind:this={mobileDrawerEl}
		id="mobile-nav-drawer"
		class="mobile-nav"
		aria-label="Mobile"
		hidden={!menuOpen}
		data-closing={menuClosing ? '' : undefined}
	>
		{#each navItems as item}
			<a
				href="#{item.id}"
				class:active={activeSection === item.id}
				aria-current={activeSection === item.id ? 'location' : undefined}
				onclick={(event) => {
					event.preventDefault();
					scrollTo(item.id);
				}}
			>
				<span class="nav-idx">{item.index}</span>
				<span>{item.mobileLabel}</span>
			</a>
		{/each}
	</nav>
</header>

<style>
	.status-strip {
		max-inline-size: 1320px;
		margin-inline: auto;
		padding: var(--space-2xs) clamp(1rem, 3.5vw, 2.75rem);
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-md);
		border-block-end: var(--rule-thin) solid var(--color-rule-subtle);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
		letter-spacing: 0.04em;
	}

	.coord-tag,
	.workspace-tag {
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.workbench-header {
		position: sticky;
		inset-block-start: 0;
		z-index: 40;
		border-block-end: var(--rule-thin) solid var(--color-rule);
		background: var(--color-paper);
		transition: background-color var(--dur-short) var(--ease-out);
	}

	.header-bar {
		max-inline-size: 1320px;
		margin-inline: auto;
		padding: var(--space-xs) clamp(1rem, 3.5vw, 2.75rem);
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--space-md);
	}

	.brand-cell {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
		flex-wrap: wrap;
		min-inline-size: 0;
	}

	.wordmark {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 1rem + 1vw, 1.65rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		text-decoration: none;
		color: var(--color-ink);
		white-space: nowrap;
		translate: 0 0;
		scale: 1;
		transition:
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.wordmark:hover {
		color: var(--color-accent);
	}

	.role-tag {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
		padding-inline-start: var(--space-sm);
		border-inline-start: var(--rule-thin) solid var(--color-rule);
		white-space: nowrap;
	}

	.desktop-nav {
		display: flex;
		justify-content: center;
		align-items: safe center;
		flex-wrap: wrap;
		flex-wrap: balance;
		gap: var(--space-3xs);
		min-inline-size: 0;
	}

	.desktop-nav a {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-3xs);
		min-block-size: 2.75rem;
		padding-inline: var(--space-xs);
		border-radius: var(--radius-control);
		border: var(--rule-thin) solid transparent;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		text-decoration: none;
		color: var(--color-ink-2);
		white-space: nowrap;
		translate: 0 0;
		scale: 1;
		transition:
			background-color var(--dur-short) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.desktop-nav a::after {
		content: '';
		position: absolute;
		inset-inline: var(--space-xs);
		inset-block-end: 0.25rem;
		block-size: 2px;
		background: var(--color-accent);
		scale: 0 1;
		transform-origin: center;
		transition: scale var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}

	.desktop-nav a:hover,
	.desktop-nav a:focus-visible {
		background: var(--color-paper-2);
		color: var(--color-accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.desktop-nav a:hover {
			translate: 0 -1px;
		}
		.desktop-nav a:hover::after {
			scale: 1 1;
		}
	}

	.desktop-nav a.active {
		background: var(--color-paper-2);
		border-color: var(--color-accent);
		color: var(--color-ink);
		font-weight: 600;
	}

	.desktop-nav a.active::after {
		scale: 1 1;
	}

	.nav-idx {
		color: var(--color-accent);
		font-weight: 600;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.desktop-nav a:hover .nav-idx {
			translate: 0 -1px;
		}
	}

	.header-controls {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.control-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2xs);
		min-block-size: 2.75rem;
		min-inline-size: 2.75rem;
		padding: var(--space-2xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		cursor: pointer;
		white-space: nowrap;
		translate: 0 0;
		scale: 1;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.control-btn:hover,
	.control-btn:focus-visible {
		border-color: var(--color-accent);
		color: var(--color-accent);
		background: var(--color-paper-3);
	}

	@media (hover: hover) and (pointer: fine) {
		.control-btn:hover {
			translate: 0 -1px;
		}
	}

	.swatch-indicator {
		inline-size: 0.65rem;
		block-size: 0.65rem;
		border-radius: 50%;
		background: var(--color-accent);
		border: var(--rule-thin) solid currentColor;
		flex-shrink: 0;
		rotate: 0deg;
		scale: 1;
		transition:
			rotate var(--dur-standard) var(--ease-spring),
			scale var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			rotate: none;
			scale: none;
		}
	}

	.theme-btn:hover .swatch-indicator,
	.theme-btn:active .swatch-indicator {
		rotate: 180deg;
		scale: 1.15;
	}

	.menu-btn {
		display: none;
	}

	.menu-btn.open {
		background: var(--color-ink);
		color: var(--color-paper);
		border-color: var(--color-ink);
	}

	.menu-bars {
		display: grid;
		inline-size: 0.9rem;
		gap: 0.24rem;
	}

	.menu-bars span {
		display: block;
		block-size: 1.5px;
		background: currentColor;
		transition: transform var(--dur-short) var(--ease-out);
	}

	.menu-btn.open .menu-bars span:first-child {
		transform: translateY(0.13rem) rotate(45deg);
	}

	.menu-btn.open .menu-bars span:last-child {
		transform: translateY(-0.13rem) rotate(-45deg);
	}

	.mobile-nav {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: var(--space-xs);
		padding: var(--space-sm) clamp(1rem, 3.5vw, 2.75rem) var(--space-md);
		border-block-start: var(--rule-thin) solid var(--color-rule);
		background: var(--color-paper-2);
		opacity: 1;
		translate: 0 0;
		transition:
			display var(--dur-standard),
			opacity var(--dur-standard) var(--ease-out),
			translate var(--dur-standard) var(--ease-out);
		transition-behavior: allow-discrete;
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			transition-duration: 0.1s;
		}
	}

	@starting-style {
		.mobile-nav {
			opacity: 0;
			translate: 0 -0.5rem;
		}
	}

	.mobile-nav:where([hidden], [data-closing]) {
		opacity: 0;
		translate: 0 -0.5rem;
	}

	.mobile-nav[hidden] {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		@starting-style {
			.mobile-nav {
				translate: none;
			}
		}
		.mobile-nav:where([hidden], [data-closing]) {
			translate: none;
		}
	}

	.mobile-nav a {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		min-block-size: 3rem;
		padding: var(--space-xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		text-decoration: none;
		min-inline-size: 0;
		overflow-wrap: break-word;
		translate: 0 0;
		scale: 1;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.mobile-nav a:hover,
	.mobile-nav a.active {
		border-color: var(--color-accent);
		color: var(--color-accent);
		background: var(--color-paper-3);
	}

	.mobile-nav a:active {
		scale: 0.985;
	}

	@media (max-width: 72rem) {
		.role-tag {
			display: none;
		}
	}

	@media (max-width: 54rem) {
		.desktop-nav {
			display: none;
		}
		.header-bar {
			grid-template-columns: minmax(0, 1fr) auto;
		}
		.menu-btn {
			display: inline-flex;
		}
	}

	@media (max-width: 34rem) {
		.status-strip {
			padding-inline: 1rem;
		}
		.workspace-tag {
			display: none;
		}
		.header-bar {
			padding-inline: 1rem;
		}
		.mobile-nav {
			padding-inline: 1rem;
		}
	}
</style>
