<footer class="site-footer">
	<p>© {new Date().getFullYear()} Sajudin Ma'ruf</p>
	<p>Built with SvelteKit · <a href="#top">Back to top</a></p>
</footer>

<style>
	.site-footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--space-2xs) var(--space-md);
		padding-block: var(--space-lg);
		color: var(--color-ink-3);
		font-size: var(--text-xs);
	}

	.site-footer a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		color: var(--color-ink-2);
		text-underline-offset: 0.3em;
		transition: color var(--dur-short) var(--ease-out);
	}

	.site-footer a:hover,
	.site-footer a:focus-visible {
		color: var(--color-accent);
	}
</style>
