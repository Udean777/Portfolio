<script lang="ts">
	import { PROFILE } from '$lib/data/portfolio';
	import { toast } from '$lib/stores/toast.svelte';
	import NetraButton from '$lib/components/ui/NetraButton.svelte';

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			toast.show(`Copied ${PROFILE.email}`);
		} catch {
			toast.show(`Email: ${PROFILE.email}`);
		}
	}
</script>

<section class="netra-section scroll-reveal" id="contact" aria-labelledby="contact-heading">
	<div class="netra-section-head">
		<div>
			<p class="netra-section-kicker">04 / Contact</p>
			<h2 id="contact-heading" class="netra-section-title">Start a Conversation</h2>
		</div>
	</div>

	<div class="contact-panel netra-card">
		<div class="contact-primary">
			<p class="contact-lead">
				Open to freelance projects, product collaborations, and full-time or remote roles. Email is
				the fastest way to reach me.
			</p>

			<a class="email-display" href={`mailto:${PROFILE.email}`}>
				{PROFILE.email}
			</a>

			<div class="contact-actions">
				<NetraButton
					variant="primary"
					size="lg"
					href={`mailto:${PROFILE.email}`}
					label="Send an email"
					scramble={true}
				/>
				<NetraButton
					variant="outline"
					size="lg"
					onclick={copyEmail}
					label="Copy email address"
				/>
			</div>
		</div>

		<dl class="contact-meta">
			<div class="meta-row">
				<dt>Phone</dt>
				<dd><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></dd>
			</div>
			<div class="meta-row">
				<dt>Location</dt>
				<dd>{PROFILE.location}</dd>
			</div>
			<div class="meta-row">
				<dt>Timezone</dt>
				<dd>{PROFILE.timezone}</dd>
			</div>
			<div class="meta-row">
				<dt>Elsewhere</dt>
				<dd class="social-inline">
					<a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
					<span aria-hidden="true">·</span>
					<a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
				</dd>
			</div>
		</dl>
	</div>
</section>

<style>
	.contact-panel {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
		overflow: hidden;
	}

	.contact-primary {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.1rem;
		padding: 1.75rem;
		border-inline-end: 1px solid var(--border-subtle);
	}

	.contact-lead {
		max-inline-size: 48ch;
		font-size: var(--text-sm);
		line-height: 1.65;
		color: var(--ink-secondary);
	}

	.email-display {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 1.05rem + 1vw, 1.85rem);
		font-weight: 600;
		letter-spacing: -0.025em;
		color: var(--ink-primary);
		text-decoration: underline;
		text-decoration-color: var(--border-control);
		text-underline-offset: 0.25em;
		overflow-wrap: anywhere;
		transition: text-decoration-color var(--dur-fast) var(--ease-out);
	}

	.email-display:hover,
	.email-display:focus-visible {
		text-decoration-color: var(--ink-primary);
	}

	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-block-start: 0.25rem;
	}

	.contact-meta {
		display: flex;
		flex-direction: column;
		margin: 0;
		background: var(--surface-canvas);
	}

	.meta-row {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 1rem 1.35rem;
		border-block-start: 1px solid var(--border-subtle);
	}

	.meta-row:first-child {
		border-block-start: 0;
	}

	.meta-row dt {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.meta-row dd {
		margin: 0;
		font-size: var(--text-sm);
		color: var(--ink-primary);
	}

	.meta-row a {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.25rem;
		color: var(--ink-primary);
		text-decoration: underline;
		text-decoration-color: var(--border-control);
		text-underline-offset: 0.22em;
	}

	.meta-row a:hover,
	.meta-row a:focus-visible {
		text-decoration-color: var(--ink-primary);
	}

	.social-inline {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	@media (max-width: 54rem) {
		.contact-panel {
			grid-template-columns: 1fr;
		}
		.contact-primary {
			padding: 1.35rem;
			border-inline-end: 0;
			border-block-end: 1px solid var(--border-subtle);
		}
	}

	@media (max-width: 38rem) {
		.meta-row a {
			min-block-size: 2.75rem;
		}
	}
</style>
