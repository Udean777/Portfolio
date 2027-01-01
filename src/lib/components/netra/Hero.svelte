<script lang="ts">
	import { PROFILE } from '$lib/data/portfolio';
	import { toast } from '$lib/stores/toast.svelte';
	import NetraButton from '$lib/components/ui/NetraButton.svelte';

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			toast.show(`Copied ${PROFILE.email}`);
		} catch {
			toast.show(`Email: ${PROFILE.email}`);
		}
	}
</script>

<section class="hero" aria-labelledby="hero-heading">
	<div class="hero-copy">
		<div class="status-pill">
			<span class="status-dot" aria-hidden="true"></span>
			<span>{PROFILE.status}</span>
			<span class="pill-sep" aria-hidden="true">·</span>
			<span class="pill-loc">{PROFILE.timezone}</span>
		</div>

		<h1 id="hero-heading" class="hero-title">
			{PROFILE.name}
		</h1>

		<p class="hero-subtitle">
			Fullstack &amp; Mobile Developer building fast, reliable applications across web, mobile, and
			native desktop.
		</p>

		<p class="hero-bio">
			3 years of experience specializing in Flutter and SvelteKit, 2 years as a freelance React
			Native developer, and native strengths in Android (Kotlin, Jetpack Compose) and macOS (Swift).
			Currently focused on <a href="#project-sendrift">Sendrift</a> and
			<a href="#project-henka-convert">Kovert</a>.
		</p>

		<div class="hero-actions">
			<NetraButton variant="primary" size="lg" href="#contact" label="Get in touch" scramble={true} />
			<NetraButton variant="outline" size="lg" onclick={copyEmail} label="Copy email" />
			<NetraButton
				variant="ghost"
				size="lg"
				href={PROFILE.github}
				target="_blank"
				rel="noopener noreferrer"
				label="GitHub"
			/>
		</div>
	</div>

	<aside class="profile-card netra-card" aria-label="Developer overview">
		<div class="profile-head">
			<img
				class="profile-avatar"
				src={PROFILE.avatar}
				alt={PROFILE.avatarAlt}
				width="512"
				height="512"
				fetchpriority="high"
			/>
			<div class="profile-id">
				<p class="profile-name">{PROFILE.name}</p>
				<p class="profile-role">{PROFILE.role}</p>
			</div>
		</div>

		<dl class="spec-grid">
			<div class="spec-cell">
				<dt>Experience</dt>
				<dd>{PROFILE.experienceSummary}</dd>
			</div>
			<div class="spec-cell">
				<dt>Current Focus</dt>
				<dd>{PROFILE.currentFocus}</dd>
			</div>
			<div class="spec-cell">
				<dt>Platforms</dt>
				<dd>{PROFILE.platforms}</dd>
			</div>
			<div class="spec-cell">
				<dt>Based In</dt>
				<dd>Deli Serdang, ID</dd>
			</div>
		</dl>
	</aside>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
		align-items: start;
		gap: var(--space-xl);
		padding-block: var(--space-2xl) var(--space-2xl);
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		min-inline-size: 0;
	}

	.status-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.3rem 0.7rem;
		border-radius: var(--radius-xs);
		border: 1px solid var(--border-subtle);
		background: var(--surface-card);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-primary);
		box-shadow: var(--shadow-card);
	}

	.status-dot {
		inline-size: 0.5rem;
		block-size: 0.5rem;
		border-radius: 9999px;
		background: var(--status-live);
		flex-shrink: 0;
	}

	.pill-sep,
	.pill-loc {
		color: var(--ink-muted);
	}

	.hero-title {
		margin-block-start: var(--space-md);
		font-family: var(--font-display);
		font-size: var(--text-display);
		font-weight: 700;
		line-height: 1.04;
		letter-spacing: -0.035em;
		color: var(--ink-primary);
	}

	.hero-subtitle {
		margin-block-start: 0.85rem;
		max-inline-size: 46ch;
		font-size: var(--text-lg);
		font-weight: 500;
		line-height: 1.4;
		letter-spacing: -0.015em;
		color: var(--ink-primary);
	}

	.hero-bio {
		margin-block-start: 0.85rem;
		max-inline-size: 56ch;
		font-size: var(--text-sm);
		line-height: 1.65;
		color: var(--ink-secondary);
	}

	.hero-bio a {
		color: var(--ink-primary);
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: var(--border-strong);
		text-underline-offset: 0.22em;
		transition: text-decoration-color var(--dur-fast) var(--ease-out);
	}

	.hero-bio a:hover,
	.hero-bio a:focus-visible {
		text-decoration-color: var(--ink-primary);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		margin-block-start: var(--space-lg);
	}

	.profile-card {
		overflow: hidden;
	}

	.profile-head {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 1.15rem 1.25rem;
		border-block-end: 1px solid var(--border-subtle);
	}

	.profile-avatar {
		inline-size: 3.75rem;
		block-size: 3.75rem;
		aspect-ratio: 1 / 1;
		border-radius: var(--radius-md);
		object-fit: cover;
		border: 1px solid var(--border-subtle);
		flex-shrink: 0;
	}

	.profile-id {
		min-inline-size: 0;
	}

	.profile-name {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 600;
		line-height: 1.25;
		color: var(--ink-primary);
	}

	.profile-role {
		margin-block-start: 0.15rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.spec-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		margin: 0;
		background: var(--border-subtle);
		gap: 1px;
	}

	.spec-cell {
		background: var(--surface-card);
		padding: 0.95rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.spec-cell dt {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.spec-cell dd {
		margin: 0;
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--ink-primary);
	}

	@media (max-width: 60rem) {
		.hero {
			grid-template-columns: 1fr;
			gap: var(--space-lg);
			padding-block: var(--space-xl);
		}
	}

	@media (max-width: 34rem) {
		.spec-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
