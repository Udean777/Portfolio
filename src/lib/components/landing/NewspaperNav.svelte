<script lang="ts">
	import { onMount } from 'svelte';
	import { themeStore } from '$lib/stores/theme';

	let theme = $state<'dark' | 'light'>('light');
	let activeSection = $state('about');

	const navItems = [
		{ id: 'about', label: 'About' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'projects', label: 'Projects' },
		{ id: 'contact', label: 'Contact' }
	];

	onMount(() => {
		const unsubscribe = themeStore.subscribe((value) => (theme = value));

		let frame = 0;

		const updateActiveSection = () => {
			frame = 0;
			const marker = window.innerHeight * 0.35;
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
			if (!frame) frame = requestAnimationFrame(updateActiveSection);
		};

		updateActiveSection();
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

<header class="sidebar scroll-reveal">
	<div class="identity">
		<img
			class="portrait"
			src="/images/sajudin-2.webp"
			alt="Sajudin Ma'ruf"
			width="750"
			height="1000"
			fetchpriority="high"
		/>
		<div class="identity-copy">
			<h1>Sajudin Ma'ruf</h1>
			<p class="role">Fullstack &amp; Mobile Developer</p>
		</div>
	</div>

	<p class="tagline">Web platforms, mobile apps, and macOS tools for everyday use.</p>

	<p class="availability">
		<span class="availability-dot" aria-hidden="true"></span>
		Open to work · Deli Serdang, Indonesia
	</p>

	<nav class="section-nav" aria-label="Sections">
		<ul>
			{#each navItems as item}
				<li>
					<a
						href="#{item.id}"
						class:active={activeSection === item.id}
						aria-current={activeSection === item.id ? 'location' : undefined}
					>
						<span class="marker" aria-hidden="true"></span>
						<span>{item.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="sidebar-footer">
		<ul class="socials" aria-label="Elsewhere">
			<li>
				<a href="https://github.com/Udean777" target="_blank" rel="noopener noreferrer">GitHub</a>
			</li>
			<li>
				<a href="https://linkedin.com/in/sajudin" target="_blank" rel="noopener noreferrer"
					>LinkedIn</a
				>
			</li>
			<li><a href="mailto:sajudinmaruf@gmail.com">Email</a></li>
		</ul>

		<button
			type="button"
			class="theme-toggle"
			onclick={() => themeStore.toggle()}
			aria-pressed={theme === 'dark'}
		>
			{theme === 'dark' ? 'Light mode' : 'Dark mode'}
		</button>
	</div>
</header>

<style>
	.sidebar {
		display: flex;
		flex-direction: column;
		gap: clamp(1.5rem, 3vh, 2.25rem);
		padding-block: clamp(2.5rem, 8vh, 4.5rem);
		min-inline-size: 0;
	}

	.identity {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		min-inline-size: 0;
	}

	.portrait {
		inline-size: 3.5rem;
		block-size: 3.5rem;
		object-fit: cover;
		border-radius: var(--radius-card);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		flex-shrink: 0;
	}

	.identity-copy {
		min-inline-size: 0;
	}

	h1 {
		font-size: clamp(1.6rem, 1.3rem + 1vw, 2.1rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}

	.role {
		margin-block-start: var(--space-3xs);
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	.tagline {
		max-inline-size: 30ch;
		color: var(--color-ink);
		font-size: var(--text-lg);
		line-height: 1.45;
		text-wrap: pretty;
	}

	.availability {
		display: flex;
		align-items: center;
		gap: var(--space-2xs);
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	.availability-dot {
		inline-size: 0.5rem;
		block-size: 0.5rem;
		border-radius: 50%;
		background: var(--color-accent);
		flex-shrink: 0;
	}

	.section-nav ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.section-nav a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2xs);
		min-block-size: 2.75rem;
		color: var(--color-ink-3);
		font-size: var(--text-sm);
		text-decoration: none;
		transition: color var(--dur-short) var(--ease-out);
	}

	.section-nav a:hover,
	.section-nav a:focus-visible,
	.section-nav a.active {
		color: var(--color-ink);
	}

	.marker {
		inline-size: 1.25rem;
		block-size: 1px;
		background: var(--color-accent);
		scale: 0 1;
		transform-origin: left center;
		transition: scale var(--dur-standard) var(--ease-out);
	}

	.section-nav a:hover .marker,
	.section-nav a:focus-visible .marker,
	.section-nav a.active .marker {
		scale: 1 1;
	}

	.sidebar-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs) var(--space-md);
	}

	.socials {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-sm);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.socials a,
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--color-ink-2);
		font-size: var(--text-sm);
		text-decoration: none;
		cursor: pointer;
		transition: color var(--dur-short) var(--ease-out);
	}

	.socials a:hover,
	.socials a:focus-visible,
	.theme-toggle:hover,
	.theme-toggle:focus-visible {
		color: var(--color-accent);
	}

	@media (min-width: 64.0625rem) {
		.sidebar {
			position: sticky;
			inset-block-start: 0;
			max-block-size: 100dvh;
			justify-content: space-between;
		}

		.section-nav ul {
			flex-direction: column;
			gap: 0;
		}
	}
</style>
