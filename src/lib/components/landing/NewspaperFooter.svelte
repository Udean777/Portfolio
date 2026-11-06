<footer class="workbench-colophon">
	<div class="colophon-main">
		<div class="colophon-brand">
			<p class="colophon-name">Sajudin Ma'ruf</p>
			<p class="colophon-role">Frontend &amp; Mobile Developer · Deli Serdang, Indonesia</p>
		</div>

		<a class="top-button" href="#hero">
			<span>Back to top</span>
			<span aria-hidden="true">↑</span>
		</a>
	</div>

	<div class="colophon-bottom">
		<span>WORKBENCH EDITION · BUILT WITH SVELTEKIT 5</span>
		<span>© {new Date().getFullYear()} SAJUDIN MA'RUF</span>
		<div class="colophon-links">
			<a href="mailto:sajudinmaruf@gmail.com">Email</a>
			<a href="https://github.com/Udean777" target="_blank" rel="noopener noreferrer">GitHub</a>
			<a href="https://linkedin.com/in/sajudin" target="_blank" rel="noopener noreferrer"
				>LinkedIn</a
			>
		</div>
	</div>
</footer>

<style>
	.workbench-colophon {
		max-inline-size: 1320px;
		margin-inline: auto;
		padding: var(--space-xl) clamp(1rem, 3.5vw, 2.75rem) var(--space-lg);
		border-block-start: var(--rule-thin) solid var(--color-rule);
	}

	.colophon-main {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-md);
	}

	.colophon-brand {
		min-inline-size: 0;
	}

	.colophon-name {
		font-family: var(--font-display);
		font-size: clamp(1.65rem, 1.25rem + 1.8vw, 2.5rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}

	.colophon-role {
		margin-block-start: var(--space-3xs);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
		text-transform: uppercase;
		letter-spacing: 0.04em;
		overflow-wrap: break-word;
	}

	.top-button {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2xs);
		min-block-size: 2.75rem;
		padding: var(--space-xs) var(--space-md);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		text-decoration: none;
		color: var(--color-accent);
		translate: 0 0;
		scale: 1;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.top-button span[aria-hidden='true'] {
		display: inline-block;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.top-button:hover,
	.top-button:focus-visible {
		border-color: var(--color-accent);
		background: var(--color-paper-3);
	}

	@media (hover: hover) and (pointer: fine) {
		.top-button:hover {
			translate: 0 -2px;
		}
	}

	.top-button:hover span[aria-hidden='true'],
	.top-button:focus-visible span[aria-hidden='true'],
	.top-button:active span[aria-hidden='true'] {
		translate: 0 -2px;
	}

	.colophon-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-md);
		margin-block-start: var(--space-lg);
		padding-block-start: var(--space-sm);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.colophon-bottom > span {
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.colophon-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-sm);
	}

	.colophon-links a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		padding-inline: var(--space-2xs);
		text-decoration: underline;
		text-underline-offset: 0.3em;
		color: var(--color-ink-2);
		font-weight: 500;
		translate: 0 0;
		transition:
			color var(--dur-short) var(--ease-out),
			text-underline-offset var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.colophon-links a:hover,
	.colophon-links a:focus-visible {
		color: var(--color-accent);
		text-underline-offset: 0.45em;
	}

	@media (hover: hover) and (pointer: fine) {
		.colophon-links a:hover {
			translate: 0 -1px;
		}
	}

	@media (max-width: 42rem) {
		.workbench-colophon {
			padding-inline: 1rem;
		}
		.colophon-bottom {
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
