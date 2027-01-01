<script lang="ts">
	import { EXPERIENCES } from '$lib/data/portfolio';
</script>

<section class="netra-section scroll-reveal" id="experience" aria-labelledby="experience-heading">
	<div class="netra-section-head">
		<div>
			<p class="netra-section-kicker">02 / Career Ledger</p>
			<h2 id="experience-heading" class="netra-section-title">Experience</h2>
			<p class="netra-section-lead">
				Shipping fullstack SaaS products, cross-platform POS apps, and developer curriculum.
			</p>
		</div>
	</div>

	<div class="ledger-card netra-card">
		<div class="ledger-header" aria-hidden="true">
			<span>Period</span>
			<span>Role &amp; Impact</span>
			<span>Scope</span>
		</div>

		<ol class="ledger-rows">
			{#each EXPERIENCES as item (`${item.company}-${item.role}`)}
				<li class="ledger-row">
					<p class="row-period">{item.period}</p>

					<div class="row-main">
						<h3 class="row-role">
							{item.role}
							<span class="row-company">@ {item.company}</span>
						</h3>
						<p class="row-body">{item.body}</p>
					</div>

					<ul class="row-scope" aria-label="Role scope">
						{#each item.scope as tag (tag)}
							<li>{tag}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.ledger-card {
		overflow: hidden;
	}

	.ledger-header {
		display: grid;
		grid-template-columns: 11.5rem minmax(0, 1.4fr) minmax(0, 0.75fr);
		gap: 1.5rem;
		padding: 0.75rem 1.25rem;
		border-block-end: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.ledger-rows {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.ledger-row {
		display: grid;
		grid-template-columns: 11.5rem minmax(0, 1.4fr) minmax(0, 0.75fr);
		gap: 1.5rem;
		align-items: start;
		padding: 1.35rem 1.25rem;
		border-block-start: 1px solid var(--border-subtle);
		transition: background-color var(--dur-fast) var(--ease-out);
	}

	.ledger-row:first-child {
		border-block-start: 0;
	}

	.ledger-row:hover {
		background: color-mix(in srgb, var(--surface-subtle) 45%, transparent);
	}

	.row-period {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-variant-numeric: tabular-nums;
		color: var(--ink-muted);
		padding-block-start: 0.15rem;
	}

	.row-role {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 600;
		line-height: 1.3;
		color: var(--ink-primary);
	}

	.row-company {
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 500;
		color: var(--ink-muted);
		margin-inline-start: 0.25rem;
	}

	.row-body {
		margin-block-start: 0.45rem;
		font-size: var(--text-sm);
		line-height: 1.6;
		color: var(--ink-secondary);
	}

	.row-scope {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.row-scope li {
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-xs);
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-secondary);
	}

	@media (max-width: 58rem) {
		.ledger-header {
			display: none;
		}
		.ledger-row {
			grid-template-columns: 1fr;
			gap: 0.65rem;
			padding: 1.2rem 1.1rem;
		}
	}
</style>
