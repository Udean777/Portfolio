<script lang="ts">
	import { PROFILE } from '$lib/data/portfolio';
</script>

<footer class="site-footer">
	<div class="footer-inner">
		<p class="footer-copy">© {new Date().getFullYear()} {PROFILE.name}</p>
		<div class="footer-right">
			<span>Built with SvelteKit</span>
			<span aria-hidden="true">·</span>
			<a href="#top">Back to top</a>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		border-block-start: 1px solid var(--border-subtle);
		background: var(--surface-card);
	}

	.footer-inner {
		max-inline-size: 1120px;
		margin-inline: auto;
		padding: 1.25rem clamp(1rem, 3vw, 2rem);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.25rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-muted);
	}

	.footer-right {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.footer-right a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		color: var(--ink-primary);
		text-decoration: underline;
		text-decoration-color: var(--border-control);
		text-underline-offset: 0.25em;
	}

	.footer-right a:hover,
	.footer-right a:focus-visible {
		text-decoration-color: var(--ink-primary);
	}
</style>
