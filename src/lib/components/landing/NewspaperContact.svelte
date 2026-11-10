<section class="content-section scroll-reveal" id="contact" aria-labelledby="contact-heading">
	<h2 id="contact-heading">Contact</h2>

	<p class="lead">
		I'm open to freelance work, product collaborations, and full-time or remote roles. Email is the
		fastest way to reach me.
	</p>

	<p class="email-row">
		<a class="email" href="mailto:sajudinmaruf@gmail.com">
			sajudinmaruf@gmail.com
			<span aria-hidden="true">↗</span>
		</a>
	</p>

	<dl class="details">
		<div>
			<dt>Phone</dt>
			<dd><a href="tel:+6285174363671">+62 851-7436-3671</a></dd>
		</div>
		<div>
			<dt>Location</dt>
			<dd>Deli Serdang, North Sumatra, Indonesia (UTC+7)</dd>
		</div>
		<div>
			<dt>Elsewhere</dt>
			<dd>
				<a href="https://github.com/Udean777" target="_blank" rel="noopener noreferrer">GitHub</a>
				·
				<a href="https://linkedin.com/in/sajudin" target="_blank" rel="noopener noreferrer"
					>LinkedIn</a
				>
			</dd>
		</div>
	</dl>
</section>

<style>
	.lead {
		max-inline-size: var(--measure);
		color: var(--color-ink-2);
	}

	.email-row {
		margin-block: var(--space-md);
	}

	.email {
		display: inline-flex;
		align-items: baseline;
		gap: var(--space-2xs);
		padding-block: 0.25rem;
		color: var(--color-ink);
		font-family: var(--font-display);
		font-size: clamp(1.35rem, 1.1rem + 1.2vw, 2rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.22em;
		overflow-wrap: anywhere;
		transition:
			color var(--dur-short) var(--ease-out),
			text-underline-offset var(--dur-short) var(--ease-out);
	}

	.email span {
		font-size: var(--text-lg);
		transition: translate var(--dur-short) var(--ease-out);
	}

	.email:hover,
	.email:focus-visible {
		color: var(--color-accent);
		text-underline-offset: 0.32em;
	}

	.email:hover span,
	.email:focus-visible span {
		translate: 2px -2px;
	}

	.details {
		display: grid;
		grid-template-columns: minmax(7rem, 0.35fr) minmax(0, 1fr);
		gap: var(--space-xs) var(--space-md);
		margin: 0;
		padding-block-start: var(--space-md);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
		max-inline-size: 40rem;
	}

	.details > div {
		display: grid;
		grid-template-columns: subgrid;
		grid-column: 1 / -1;
		align-items: baseline;
	}

	.details dt {
		color: var(--color-ink-3);
		font-size: var(--text-sm);
	}

	.details dd {
		margin: 0;
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	.details a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.75rem;
		margin-block: -0.7rem;
		color: var(--color-ink-2);
		text-underline-offset: 0.25em;
		transition: color var(--dur-short) var(--ease-out);
	}

	.details a:hover,
	.details a:focus-visible {
		color: var(--color-accent);
	}

	@media (max-width: 34rem) {
		.details {
			grid-template-columns: 1fr;
		}
		.details > div {
			grid-template-columns: 1fr;
			gap: var(--space-3xs);
		}
	}
</style>
