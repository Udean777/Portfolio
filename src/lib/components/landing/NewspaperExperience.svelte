<script lang="ts">
	const experiences = [
		{
			company: 'PT Arah Baru Selayar',
			role: 'Frontend & Mobile Developer',
			period: 'Jul 2025 to Present',
			scope: 'SvelteKit · Flutter · Clean Architecture',
			body: 'Translating UI/UX designs into responsive SvelteKit interfaces for digital invitations, marketing landing pages, and interactive dashboards. Establishing scalable Flutter foundations with Clean Architecture and Riverpod.'
		},
		{
			company: 'KitaKale ID',
			role: 'Freelance Mobile Developer',
			period: 'Oct 2023 to Aug 2025',
			scope: 'React Native · Flutter · Native Modules',
			body: 'Developing and maintaining mobile applications with React Native and Flutter, with attention to navigation, state management, native module integration, and release stability.'
		},
		{
			company: 'KitaKale ID',
			role: 'Web Content Writer',
			period: 'Jan 2023 to Jun 2023',
			scope: 'HTML Structure · JavaScript Documentation',
			body: 'Writing technical and web content with a firm grasp of HTML structure and the ability to explain core JavaScript concepts clearly.'
		}
	];
</script>

<section
	class="section experience-section scroll-reveal"
	id="experience"
	aria-labelledby="experience-heading"
>
	<div class="section-head">
		<p class="section-label">[MODULE 03 / ENGINEERING LEDGER]</p>
		<h2 id="experience-heading">Work history, in the order it happened.</h2>
	</div>

	<div class="ledger-table">
		{#each experiences as experience, index}
			<article class="ledger-row scroll-reveal">
				<div class="ledger-index">
					<span class="idx-badge">0{index + 1}</span>
					<span class="ledger-period">{experience.period}</span>
				</div>

				<div class="ledger-role">
					<h3>{experience.role}</h3>
					<p class="ledger-company">{experience.company}</p>
					<span class="ledger-scope">{experience.scope}</span>
				</div>

				<p class="ledger-body">{experience.body}</p>
			</article>
		{/each}
	</div>
</section>

<style>
	.ledger-table {
		margin-block-start: var(--space-xl);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: clip;
	}

	.ledger-row {
		position: relative;
		display: grid;
		grid-template-columns: minmax(10.5rem, 0.45fr) minmax(13rem, 0.75fr) minmax(0, 1.2fr);
		gap: clamp(var(--space-md), 3vw, var(--space-lg));
		padding: clamp(var(--space-md), 3vw, var(--space-lg));
		background: var(--color-paper);
		align-items: start;
		transition: background-color var(--dur-short) var(--ease-out);
	}

	.ledger-row:hover,
	.ledger-row:active {
		background: var(--color-paper-2);
	}

	.ledger-row:not(:last-child) {
		border-block-end: var(--rule-thin) solid var(--color-rule);
	}

	.ledger-index {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
		font-family: var(--font-mono);
		min-inline-size: 0;
	}

	.idx-badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: fit-content;
		padding: 0.15rem 0.5rem;
		border: var(--rule-thin) solid var(--color-accent);
		border-radius: var(--radius-control);
		font-size: var(--text-xs);
		font-weight: 600;
		color: var(--color-accent);
		translate: 0 0;
		transition:
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.ledger-row:hover .idx-badge,
	.ledger-row:active .idx-badge {
		background: var(--color-accent);
		color: var(--color-accent-ink);
	}

	@media (hover: hover) and (pointer: fine) {
		.ledger-row:hover .idx-badge {
			translate: 2px 0;
		}
	}

	.ledger-period {
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-ink-3);
		overflow-wrap: break-word;
	}

	.ledger-role {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		min-inline-size: 0;
	}

	.ledger-role h3 {
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.02em;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.ledger-row:hover .ledger-role h3 {
			translate: 2px 0;
		}
	}

	.ledger-company {
		font-weight: 600;
		color: var(--color-accent);
	}

	.ledger-scope {
		margin-block-start: var(--space-3xs);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
		overflow-wrap: break-word;
	}

	.ledger-body {
		max-inline-size: 58ch;
		color: var(--color-ink-2);
		font-size: var(--text-md);
		line-height: 1.65;
	}

	@media (max-width: 64rem) {
		.ledger-row {
			grid-template-columns: minmax(11rem, 0.55fr) minmax(0, 1.45fr);
		}
		.ledger-body {
			grid-column: 2;
		}
	}

	@media (max-width: 44rem) {
		.ledger-row {
			grid-template-columns: 1fr;
			gap: var(--space-xs);
		}
		.ledger-index {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			flex-wrap: wrap;
		}
		.ledger-body {
			grid-column: 1;
			margin-block-start: var(--space-3xs);
		}
	}
</style>
