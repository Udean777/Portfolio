<script lang="ts">
	import { toast } from '$lib/stores/toast.svelte';
</script>

<div class="toast-region" aria-live="polite" aria-atomic="true">
	{#if toast.message}
		<div class="netra-toast" role="status">
			<svg
				viewBox="0 0 24 24"
				width="15"
				height="15"
				fill="none"
				stroke="currentColor"
				stroke-width="2.2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M20 6 9 17l-5-5" />
			</svg>
			<span>{toast.message}</span>
			<button
				type="button"
				class="toast-close"
				onclick={() => toast.dismiss()}
				aria-label="Dismiss notification"
			>
				<svg
					viewBox="0 0 24 24"
					width="14"
					height="14"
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
		</div>
	{/if}
</div>

<style>
	.toast-region {
		position: fixed;
		inset-block-start: 1rem;
		inset-inline: 1rem;
		z-index: 80;
		display: flex;
		justify-content: center;
		pointer-events: none;
	}

	.netra-toast {
		pointer-events: auto;
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		max-inline-size: min(26rem, 100%);
		padding: 0.625rem 0.75rem 0.625rem 0.9rem;
		border-radius: var(--radius-md);
		background: var(--cta-bg);
		color: var(--cta-ink);
		font-size: var(--text-xs);
		font-weight: 500;
		box-shadow: var(--shadow-popover);
		animation: toast-slide-in var(--dur-short) var(--ease-out) both;
	}

	.toast-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 1.5rem;
		block-size: 1.5rem;
		border: 0;
		border-radius: var(--radius-xs);
		background: transparent;
		color: inherit;
		opacity: 0.72;
		transition: opacity var(--dur-fast) var(--ease-out);
	}

	.toast-close:hover,
	.toast-close:focus-visible {
		opacity: 1;
	}

	@keyframes toast-slide-in {
		from {
			opacity: 0;
			translate: 0 -0.65rem;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.netra-toast {
			animation: none;
		}
	}
</style>
