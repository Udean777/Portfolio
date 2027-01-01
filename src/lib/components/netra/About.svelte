<script lang="ts">
	import { TECH_GROUPS, type TechGroup } from '$lib/data/portfolio';

	let selectedGroup = $state<TechGroup['id']>('web');

	let activeGroup = $derived(
		TECH_GROUPS.find((group) => group.id === selectedGroup) ?? TECH_GROUPS[0]
	);
</script>

<section class="netra-section scroll-reveal" id="about" aria-labelledby="about-heading">
	<div class="netra-section-head">
		<div>
			<p class="netra-section-kicker">03 / Profile &amp; Stack</p>
			<h2 id="about-heading" class="netra-section-title">About</h2>
		</div>
	</div>

	<div class="about-grid">
		<div class="about-narrative netra-card">
			<div class="prose">
				<p>
					Fullstack Developer with 3 years of industry experience across Flutter, SvelteKit, and
					freelance React Native mobile development.
				</p>
				<p>
					Committed to building fast, reliable, user-focused applications across mobile, desktop,
					and web platforms, with additional core strengths in native Android (Kotlin, Jetpack
					Compose) and macOS development (Swift).
				</p>
			</div>

			<dl class="dossier-facts">
				<div>
					<dt>Education</dt>
					<dd>
						Information Technology, Universitas Pembangunan Panca Budi (2023 to present). Software
						Engineering, SMKN 1 Binjai (2020 to 2023).
					</dd>
				</div>
				<div>
					<dt>Core Strengths</dt>
					<dd>Teamwork, time management, technical writing, and cross-platform architecture.</dd>
				</div>
			</dl>
		</div>

		<div class="stack-card netra-card">
			<div class="stack-card-head">
				<div class="stack-head-copy">
					<h3 class="stack-title">Technical Stack</h3>
					<p class="stack-desc">{activeGroup.description}</p>
				</div>

				<div class="stack-tabs" role="tablist" aria-label="Technology platform categories">
					{#each TECH_GROUPS as group (group.id)}
						<button
							type="button"
							role="tab"
							id={`stack-tab-${group.id}`}
							aria-selected={selectedGroup === group.id}
							aria-controls={`stack-panel-${group.id}`}
							class="stack-tab"
							class:active={selectedGroup === group.id}
							onclick={() => (selectedGroup = group.id)}
						>
							{group.label}
						</button>
					{/each}
				</div>
			</div>

			<div
				class="stack-panel"
				role="tabpanel"
				id={`stack-panel-${activeGroup.id}`}
				aria-labelledby={`stack-tab-${activeGroup.id}`}
			>
				<ul class="tech-grid">
					{#each activeGroup.items as tech (tech.name)}
						<li class="tech-tile">
							<span class="tech-icon-wrap" aria-hidden="true">
								<svg
									viewBox="0 0 24 24"
									width="16"
									height="16"
									fill="currentColor"
									style={tech.color ? `color: ${tech.color}` : undefined}
								>
									<path d={tech.path} />
								</svg>
							</span>
							<span class="tech-name">{tech.name}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>

<style>
	.about-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		gap: var(--space-md);
		align-items: start;
	}

	.about-narrative {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		padding: 1.5rem;
	}

	.prose {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		font-size: var(--text-sm);
		line-height: 1.65;
		color: var(--ink-secondary);
	}

	.dossier-facts {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		margin: 0;
		padding-block-start: var(--space-md);
		border-block-start: 1px solid var(--border-subtle);
	}

	.dossier-facts dt {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-muted);
		margin-block-end: 0.2rem;
	}

	.dossier-facts dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.55;
		color: var(--ink-primary);
	}

	.stack-card {
		overflow: hidden;
	}

	.stack-card-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.85rem;
		padding: 1.25rem 1.35rem;
		border-block-end: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
	}

	.stack-head-copy {
		min-inline-size: 0;
		flex: 1 1 14rem;
	}

	.stack-title {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 600;
		color: var(--ink-primary);
	}

	.stack-desc {
		margin-block-start: 0.2rem;
		font-size: var(--text-xs);
		color: var(--ink-muted);
		line-height: 1.5;
	}

	.stack-tabs {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		padding: 3px;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		background: var(--surface-subtle);
	}

	.stack-tab {
		min-block-size: 2rem;
		padding-inline: 0.7rem;
		border: 0;
		border-radius: var(--radius-xs);
		background: transparent;
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-secondary);
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out),
			box-shadow var(--dur-fast) var(--ease-out);
	}

	.stack-tab:hover,
	.stack-tab:focus-visible {
		color: var(--ink-primary);
	}

	.stack-tab.active {
		background: var(--surface-card);
		color: var(--ink-primary);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
	}

	.stack-panel {
		padding: 1.25rem 1.35rem;
	}

	.tech-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr));
		gap: 0.6rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tech-tile {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.6rem 0.75rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		transition: border-color var(--dur-fast) var(--ease-out);
	}

	.tech-tile:hover {
		border-color: var(--border-control);
	}

	.tech-icon-wrap {
		display: grid;
		place-items: center;
		inline-size: 1.75rem;
		block-size: 1.75rem;
		border-radius: var(--radius-xs);
		border: 1px solid var(--border-subtle);
		background: var(--surface-card);
		color: var(--ink-primary);
		flex-shrink: 0;
	}

	.tech-name {
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-primary);
	}

	@media (max-width: 56rem) {
		.about-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 38rem) {
		.stack-tab {
			min-block-size: 2.5rem;
		}
	}
</style>
