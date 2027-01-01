<script lang="ts">
	import type { Project } from '$lib/data/portfolio';
	import NetraButton from './NetraButton.svelte';

	let {
		project,
		onclose
	}: {
		project: Project | null;
		onclose: () => void;
	} = $props();

	let closeButtonEl = $state<HTMLButtonElement | null>(null);

	$effect(() => {
		if (!project) return;

		const previousActive = document.activeElement as HTMLElement | null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		queueMicrotask(() => closeButtonEl?.focus());

		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onclose();
			}
		};

		window.addEventListener('keydown', handleKeydown);

		return () => {
			window.removeEventListener('keydown', handleKeydown);
			document.body.style.overflow = previousOverflow;
			previousActive?.focus?.();
		};
	});
</script>

{#if project}
	<div class="drawer-root" role="presentation">
		<button
			type="button"
			class="drawer-overlay"
			aria-label="Close project details"
			tabindex="-1"
			onclick={onclose}
		></button>

		<div
			class="drawer-panel"
			role="dialog"
			aria-modal="true"
			aria-labelledby="drawer-project-title"
		>
			<header class="drawer-header">
				<div class="drawer-header-meta">
					<span class="drawer-kicker">{project.platformLabel}</span>
					<span class="drawer-sep" aria-hidden="true">/</span>
					<span class="drawer-domain">{project.domainLabel}</span>
				</div>
				<button
					bind:this={closeButtonEl}
					type="button"
					class="drawer-close"
					onclick={onclose}
					aria-label="Close project drawer"
				>
					<svg
						viewBox="0 0 24 24"
						width="18"
						height="18"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M18 6 6 18M6 6l12 12" />
					</svg>
				</button>
			</header>

			<div class="drawer-body">
				<div class="drawer-card media-card">
					{#if project.mediaKind === 'screenshot'}
						<div class="screenshot-frame">
							<img src={project.image} alt={project.imageAlt} width="800" height="500" />
						</div>
					{:else}
						<div class="emblem-stage">
							<img src={project.image} alt={project.imageAlt} width="128" height="128" />
						</div>
					{/if}
				</div>

				<div class="drawer-card">
					<h2 id="drawer-project-title" class="drawer-title">{project.name}</h2>
					<p class="drawer-summary">{project.summary}</p>
				</div>

				<div class="drawer-card">
					<h3 class="drawer-subhead">Key Details</h3>
					<ul class="detail-list">
						{#each project.details as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</div>

				<div class="drawer-card">
					<h3 class="drawer-subhead">Stack</h3>
					<ul class="tag-list">
						{#each project.tags as tag (tag)}
							<li>{tag}</li>
						{/each}
					</ul>
				</div>

				<div class="drawer-card">
					<h3 class="drawer-subhead">Links</h3>
					<div class="drawer-actions">
						<NetraButton
							variant="primary"
							size="md"
							href={project.url}
							target="_blank"
							rel="noopener noreferrer"
							label={`Open ${project.label}`}
							scramble={true}
						/>
						{#each project.additionalLinks ?? [] as link (link.url)}
							<NetraButton
								variant="outline"
								size="md"
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								label={link.label}
							/>
						{/each}
						{#if project.repo}
							<NetraButton
								variant="secondary"
								size="md"
								href={project.repo}
								target="_blank"
								rel="noopener noreferrer"
								label="View Source"
							/>
						{/if}
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	.drawer-root {
		position: fixed;
		inset: 0;
		z-index: 70;
		display: flex;
		justify-content: flex-end;
	}

	.drawer-overlay {
		position: fixed;
		inset: 0;
		border: 0;
		padding: 0;
		background: var(--overlay-bg);
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
		animation: overlay-fade var(--dur-short) var(--ease-out) both;
	}

	/* Netra Drawer: floating 8px from right edge, white cards on neutral-50 12px apart */
	.drawer-panel {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		inline-size: min(480px, calc(100vw - 16px));
		block-size: calc(100dvh - 16px);
		margin: 8px;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		background: var(--surface-canvas);
		box-shadow: var(--shadow-popover);
		overflow: hidden;
		animation: drawer-slide var(--dur-standard) var(--ease-out) both;
	}

	.drawer-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		min-block-size: 3.25rem;
		padding: 0.5rem 0.625rem 0.5rem 1.25rem;
		background: var(--surface-card);
		border-block-end: 1px solid var(--border-subtle);
		flex-shrink: 0;
	}

	.drawer-header-meta {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-muted);
		min-inline-size: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.drawer-kicker {
		color: var(--ink-primary);
		font-weight: 500;
	}

	.drawer-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		border: 1px solid transparent;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--ink-secondary);
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}

	.drawer-close:hover,
	.drawer-close:focus-visible {
		background: var(--surface-subtle);
		color: var(--ink-primary);
	}

	.drawer-body {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 12px;
		overflow-y: auto;
		overscroll-behavior: contain;
		flex: 1;
	}

	.drawer-card {
		background: var(--surface-card);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.125rem;
		box-shadow: var(--shadow-card);
	}

	.media-card {
		padding: 0.75rem;
	}

	.screenshot-frame {
		border-radius: var(--radius-sm);
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		aspect-ratio: 16 / 10;
	}

	.screenshot-frame img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: cover;
		object-position: top center;
	}

	.emblem-stage {
		display: grid;
		place-items: center;
		min-block-size: 10.5rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		padding: 1.5rem;
	}

	.emblem-stage img {
		inline-size: 5rem;
		block-size: 5rem;
		object-fit: contain;
	}

	.drawer-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--ink-primary);
	}

	.drawer-summary {
		margin-block-start: 0.5rem;
		font-size: var(--text-sm);
		color: var(--ink-secondary);
		line-height: 1.65;
	}

	.drawer-subhead {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-muted);
		margin-block-end: 0.65rem;
	}

	.detail-list {
		margin: 0;
		padding-inline-start: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: var(--text-sm);
		color: var(--ink-secondary);
		line-height: 1.55;
	}

	.tag-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tag-list li {
		padding: 0.3rem 0.65rem;
		border-radius: var(--radius-xs);
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-primary);
	}

	.drawer-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	@keyframes overlay-fade {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes drawer-slide {
		from {
			opacity: 0;
			translate: 1.5rem 0;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (max-width: 40rem) {
		.drawer-panel {
			inline-size: calc(100vw - 16px);
			block-size: min(86dvh, calc(100dvh - 16px));
			margin-block-start: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.drawer-overlay,
		.drawer-panel {
			animation: none;
		}
	}
</style>
