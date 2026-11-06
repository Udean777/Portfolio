<script lang="ts">
	import { highlightStore } from '$lib/stores/highlight.svelte';

	const stackTools = [
		{
			name: 'All',
			category: 'All Domains',
			count: 6,
			projects: 'Vivnio.com, Taraya, Bareuang, Fun English, Keycoach, Henka Convert'
		},
		{
			name: 'SvelteKit',
			category: 'Web Framework',
			count: 3,
			projects: 'Vivnio.com, Keycoach, Henka Convert'
		},
		{
			name: 'TypeScript',
			category: 'Language',
			count: 4,
			projects: 'Vivnio.com, Fun English, Keycoach, Henka Convert'
		},
		{
			name: 'Flutter',
			category: 'Mobile SDK',
			count: 1,
			projects: 'Taraya'
		},
		{
			name: 'Dart',
			category: 'Language',
			count: 1,
			projects: 'Taraya'
		},
		{
			name: 'React Native',
			category: 'Mobile SDK',
			count: 1,
			projects: 'Fun English'
		},
		{
			name: 'Kotlin',
			category: 'Android Native',
			count: 1,
			projects: 'Bareuang'
		},
		{
			name: 'Jetpack Compose',
			category: 'Android UI',
			count: 1,
			projects: 'Bareuang'
		},
		{
			name: 'WebAssembly',
			category: 'Browser Compute',
			count: 1,
			projects: 'Henka Convert'
		},
		{
			name: 'PostgreSQL',
			category: 'Database',
			count: 1,
			projects: 'Vivnio.com'
		}
	];

	const activeToolMeta = $derived(
		stackTools.find((t) => t.name.toLowerCase() === highlightStore.selectedTech.toLowerCase()) ??
			stackTools[0]
	);

	function handleSelectTool(toolName: string) {
		if (toolName === 'All') {
			highlightStore.selectedTech = 'All';
		} else {
			highlightStore.toggleTech(toolName);
		}
	}

	function jumpToProjects() {
		document.getElementById('projects')?.scrollIntoView({
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
			block: 'start'
		});
	}
</script>

<section
	class="section stack-workbench scroll-reveal"
	id="stack"
	aria-labelledby="stack-heading"
>
	<div class="stack-header">
		<div class="section-head">
			<p class="section-label">[MODULE 01 / INTERACTIVE STACK MATRIX]</p>
			<h2 id="stack-heading">Select a technology to filter shipped projects below.</h2>
		</div>

		<div class="stack-status" aria-live="polite">
			{#key highlightStore.selectedTech}
				<div class="status-inner">
					{#if highlightStore.selectedTech === 'All'}
						<span class="status-text">Showing all 6 production projects across Web and Mobile.</span>
					{:else}
						<span class="status-text">
							Filtered by <strong>{highlightStore.selectedTech}</strong> ({activeToolMeta.projects})
						</span>
						<div class="status-actions">
							<button
								type="button"
								class="clear-chip"
								onclick={() => (highlightStore.selectedTech = 'All')}
							>
								Reset filter
							</button>
							<button type="button" class="jump-chip" onclick={jumpToProjects}>
								Inspect matching work ↓
							</button>
						</div>
					{/if}
				</div>
			{/key}
		</div>
	</div>

	<div class="stack-matrix" role="group" aria-label="Filter projects by technology">
		{#each stackTools as tool}
			{@const isSelected = highlightStore.selectedTech.toLowerCase() === tool.name.toLowerCase()}
			<button
				type="button"
				class="stack-cell"
				class:active={isSelected}
				aria-pressed={isSelected}
				onclick={() => handleSelectTool(tool.name)}
			>
				<span class="cell-top">
					<span class="cell-category">{tool.category}</span>
					<span class="cell-count">{tool.count} {tool.count === 1 ? 'project' : 'projects'}</span>
				</span>
				<span class="cell-name">{tool.name === 'All' ? 'All Technologies' : tool.name}</span>
			</button>
		{/each}
	</div>
</section>

<style>
	.stack-header {
		display: flex;
		justify-content: space-between;
		align-items: end;
		flex-wrap: wrap;
		gap: var(--space-md);
	}

	.stack-status {
		display: flex;
		align-items: center;
		padding: var(--space-xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-2);
		min-inline-size: 0;
		transition: border-color var(--dur-short) var(--ease-out);
	}

	.status-inner {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-sm);
		min-inline-size: 0;
	}

	@keyframes status-fade-in {
		from {
			opacity: 0;
			translate: 0 4px;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.status-inner {
			animation: status-fade-in var(--dur-short) var(--ease-out) both;
		}
	}

	.status-text {
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.status-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
	}

	.clear-chip,
	.jump-chip {
		min-block-size: 2.75rem;
		padding: var(--space-2xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		cursor: pointer;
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

	.jump-chip {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	.clear-chip:hover,
	.jump-chip:hover {
		background: var(--color-paper-3);
	}

	@media (hover: hover) and (pointer: fine) {
		.clear-chip:hover,
		.jump-chip:hover {
			translate: 0 -1px;
		}
	}

	.stack-matrix {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: var(--space-xs);
		margin-block-start: var(--space-lg);
	}

	.stack-cell {
		position: relative;
		overflow: clip;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		align-items: flex-start;
		gap: var(--space-xs);
		min-block-size: 4.75rem;
		min-inline-size: 0;
		padding: var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		text-align: start;
		cursor: pointer;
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

	.stack-cell::after {
		content: '';
		position: absolute;
		inset-inline: 0;
		inset-block-end: 0;
		block-size: 2px;
		background: var(--color-accent);
		scale: 0 1;
		transform-origin: inline-start;
		transition: scale var(--dur-standard) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}

	.stack-cell:hover,
	.stack-cell:focus-visible {
		border-color: var(--color-accent);
		background: var(--color-paper-3);
	}

	.stack-cell:hover::after,
	.stack-cell:focus-visible::after {
		scale: 1 1;
	}

	@media (hover: hover) and (pointer: fine) {
		.stack-cell:hover {
			translate: 0 -2px;
		}
	}

	.stack-cell:active {
		scale: 0.985;
	}

	.stack-cell.active {
		background: var(--color-accent);
		border-color: var(--color-accent);
		color: var(--color-accent-ink);
	}

	.cell-top {
		inline-size: 100%;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: var(--space-3xs) var(--space-xs);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.stack-cell.active .cell-top {
		color: var(--color-accent-ink);
	}

	.cell-count {
		font-weight: 600;
		white-space: nowrap;
	}

	.cell-name {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.015em;
		overflow-wrap: break-word;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.stack-cell:hover .cell-name {
			translate: 2px 0;
		}
	}
</style>
