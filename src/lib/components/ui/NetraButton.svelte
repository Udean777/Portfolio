<script lang="ts">
	import type { Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
	type Size = 'sm' | 'md' | 'lg';

	let {
		variant = 'primary',
		size = 'md',
		href,
		target,
		rel,
		type = 'button',
		label,
		scramble = false,
		ariaLabel,
		disabled = false,
		onclick,
		children,
		trailing
	}: {
		variant?: Variant;
		size?: Size;
		href?: string;
		target?: string;
		rel?: string;
		type?: 'button' | 'submit' | 'reset';
		label?: string;
		scramble?: boolean;
		ariaLabel?: string;
		disabled?: boolean;
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
		trailing?: Snippet;
	} = $props();

	let scrambledText = $state<string | null>(null);
	let rafId = 0;

	const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	const LOWER = 'abcdefghijklmnopqrstuvwxyz';

	function randomChar(ch: string): string {
		if (ch >= 'a' && ch <= 'z') return LOWER[Math.floor(Math.random() * LOWER.length)];
		if (ch >= 'A' && ch <= 'Z') return UPPER[Math.floor(Math.random() * UPPER.length)];
		return ch;
	}

	function handlePointerEnter(e: PointerEvent) {
		if (!scramble || !label || e.pointerType === 'touch' || disabled) return;
		if (typeof window === 'undefined') return;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

		cancelAnimationFrame(rafId);
		const chars = [...label];
		const maxIdx = Math.max(1, chars.length - 1);
		const thresholds = chars.map((_, idx) => (idx / maxIdx) * 0.6 + Math.random() * 0.4);
		const start = performance.now();
		const duration = 380;
		let lastTick = -Infinity;

		const step = (now: number) => {
			const progress = (now - start) / duration;
			if (progress >= 1) {
				scrambledText = null;
				return;
			}
			if (now - lastTick >= 38) {
				lastTick = now;
				scrambledText = chars
					.map((ch, idx) => (ch.trim() === '' || progress >= thresholds[idx] ? ch : randomChar(ch)))
					.join('');
			}
			rafId = requestAnimationFrame(step);
		};

		rafId = requestAnimationFrame(step);
	}

	function handlePointerLeave() {
		if (rafId) {
			cancelAnimationFrame(rafId);
			rafId = 0;
		}
		scrambledText = null;
	}
</script>

{#if href}
	<a
		class="netra-btn variant-{variant} size-{size}"
		{href}
		{target}
		{rel}
		aria-label={ariaLabel}
		onpointerenter={handlePointerEnter}
		onpointerleave={handlePointerLeave}
		{onclick}
	>
		{#if label}
			<span class="label-wrap">
				<span class:invisible-text={scrambledText !== null}>{label}</span>
				{#if scrambledText !== null}
					<span class="scramble-layer" aria-hidden="true">{scrambledText}</span>
				{/if}
			</span>
		{:else if children}
			{@render children()}
		{/if}
		{#if trailing}
			{@render trailing()}
		{/if}
	</a>
{:else}
	<button
		class="netra-btn variant-{variant} size-{size}"
		{type}
		{disabled}
		aria-label={ariaLabel}
		onpointerenter={handlePointerEnter}
		onpointerleave={handlePointerLeave}
		{onclick}
	>
		{#if label}
			<span class="label-wrap">
				<span class:invisible-text={scrambledText !== null}>{label}</span>
				{#if scrambledText !== null}
					<span class="scramble-layer" aria-hidden="true">{scrambledText}</span>
				{/if}
			</span>
		{:else if children}
			{@render children()}
		{/if}
		{#if trailing}
			{@render trailing()}
		{/if}
	</button>
{/if}

<style>
	.netra-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		flex-shrink: 0;
		border: 1px solid transparent;
		font-family: var(--font-sans);
		font-weight: 500;
		line-height: 1;
		text-decoration: none;
		white-space: nowrap;
		user-select: none;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out),
			transform var(--dur-fast) var(--ease-out);
	}

	.netra-btn:active:not(:disabled) {
		transform: translateY(1px);
	}

	.netra-btn:disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	/* Netra size + matching radius scale (touch-safe minimums on mobile) */
	.size-sm {
		min-block-size: 2.25rem;
		padding-inline: 0.75rem;
		border-radius: var(--radius-sm);
		font-size: var(--text-xs);
	}

	.size-md {
		min-block-size: 2.5rem;
		padding-inline: 1rem;
		border-radius: var(--radius-md);
		font-size: var(--text-sm);
	}

	.size-lg {
		min-block-size: 2.75rem;
		padding-inline: 1.25rem;
		border-radius: var(--radius-lg);
		font-size: var(--text-sm);
	}

	@media (pointer: coarse) {
		.size-sm,
		.size-md {
			min-block-size: 2.75rem;
		}
	}

	/* Netra variants */
	.variant-primary {
		background: var(--cta-bg);
		border-color: var(--cta-bg);
		color: var(--cta-ink);
	}

	.variant-primary:hover:not(:disabled),
	.variant-primary:focus-visible:not(:disabled) {
		background: var(--cta-hover);
		border-color: var(--cta-hover);
	}

	.variant-secondary {
		background: var(--surface-subtle);
		border-color: transparent;
		color: var(--ink-primary);
	}

	.variant-secondary:hover:not(:disabled),
	.variant-secondary:focus-visible:not(:disabled) {
		background: var(--surface-hover);
	}

	.variant-outline {
		background: var(--surface-card);
		border-color: var(--border-control);
		color: var(--ink-primary);
	}

	.variant-outline:hover:not(:disabled),
	.variant-outline:focus-visible:not(:disabled) {
		border-color: var(--border-strong);
		background: var(--surface-subtle);
	}

	.variant-ghost {
		background: transparent;
		border-color: transparent;
		color: var(--ink-secondary);
	}

	.variant-ghost:hover:not(:disabled),
	.variant-ghost:focus-visible:not(:disabled) {
		background: var(--surface-subtle);
		color: var(--ink-primary);
	}

	.label-wrap {
		position: relative;
		display: inline-block;
	}

	.invisible-text {
		color: transparent;
	}

	.scramble-layer {
		position: absolute;
		inset: 0;
		overflow: hidden;
		white-space: pre;
	}

	@media (prefers-reduced-motion: reduce) {
		.netra-btn {
			transition: none;
		}
		.netra-btn:active:not(:disabled) {
			transform: none;
		}
	}
</style>
