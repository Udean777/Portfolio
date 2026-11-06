<script lang="ts">
	let formData = $state({ name: '', email: '', message: '' });
	let errors = $state({ name: '', email: '', message: '' });
	let formStatus = $state<'idle' | 'sending' | 'error' | 'success'>('idle');

	function validate() {
		const nextErrors = { name: '', email: '', message: '' };
		if (!formData.name.trim()) {
			nextErrors.name = 'Enter your name so I know who is reaching out.';
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
			nextErrors.email = 'Enter a valid email address (for example, email@example.com).';
		}
		if (formData.message.trim().length < 10) {
			nextErrors.message = 'Write at least 10 characters describing your project or question.';
		}
		errors = nextErrors;
		return !nextErrors.name && !nextErrors.email && !nextErrors.message;
	}

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!validate()) {
			formStatus = 'error';
			return;
		}
		formStatus = 'sending';
		await new Promise((resolve) => setTimeout(resolve, 600));
		formStatus = 'success';
	}

	const mailtoHref = $derived(
		`mailto:sajudinmaruf@gmail.com?subject=${encodeURIComponent(
			`Project inquiry from ${formData.name || 'Portfolio Visitor'}`
		)}&body=${encodeURIComponent(`${formData.message}\n\nReply to: ${formData.email}`)}`
	);
</script>

<section
	class="section contact-section scroll-reveal"
	id="contact"
	aria-labelledby="contact-heading"
>
	<div class="section-head">
		<p class="section-label">[MODULE 05 / DISPATCH &amp; CONTACT DESK]</p>
		<h2 id="contact-heading">Have a web or mobile project worth building?</h2>
	</div>

	<div class="contact-workbench">
		<div class="contact-channels">
			<p class="contact-lead">
				Open to freelance commissions, product collaborations, and remote engineering roles. Send a
				note through the form or reach out directly via email.
			</p>

			<ul class="channel-list" role="list">
				<li>
					<a class="channel-card" href="mailto:sajudinmaruf@gmail.com">
						<span class="channel-type">Direct Email</span>
						<span class="channel-val">sajudinmaruf@gmail.com</span>
					</a>
				</li>
				<li>
					<a
						class="channel-card"
						href="https://github.com/Udean777"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span class="channel-type">GitHub Profile</span>
						<span class="channel-val">github.com/Udean777 ↗</span>
					</a>
				</li>
				<li>
					<a
						class="channel-card"
						href="https://linkedin.com/in/sajudin"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span class="channel-type">LinkedIn Network</span>
						<span class="channel-val">linkedin.com/in/sajudin ↗</span>
					</a>
				</li>
			</ul>
		</div>

		<div class="form-panel scroll-reveal">
			{#if formStatus === 'success'}
				<div class="state-box success-box" role="status" aria-live="polite">
					<p class="section-label">[DISPATCH_STATUS: READY]</p>
					<h3>Your inquiry is prepared.</h3>
					<p>
						Thank you, <strong>{formData.name}</strong>. You can launch your email client with the
						pre-filled message below or send another note.
					</p>
					<div class="success-actions">
						<a class="button-ink" href={mailtoHref}>
							<span>Open in email client</span>
							<span aria-hidden="true">↗</span>
						</a>
						<button
							type="button"
							class="reset-btn"
							onclick={() => {
								formStatus = 'idle';
								formData = { name: '', email: '', message: '' };
								errors = { name: '', email: '', message: '' };
							}}
						>
							Clear and write another note
						</button>
					</div>
				</div>
			{:else}
				<form onsubmit={submit} novalidate>
					{#if formStatus === 'error' && (errors.name || errors.email || errors.message)}
						<div class="error-banner" role="alert">
							<strong>Please review the highlighted fields before sending:</strong>
							<span>Check the required inputs below and submit again.</span>
						</div>
					{/if}

					<div class="field-group">
						<label for="contact-name">Your Name</label>
						<input
							id="contact-name"
							name="name"
							type="text"
							autocomplete="name"
							required
							placeholder="Your Name"
							bind:value={formData.name}
							aria-invalid={errors.name ? 'true' : undefined}
							aria-describedby={errors.name ? 'contact-name-error' : undefined}
						/>
						{#if errors.name}
							<small id="contact-name-error" role="alert">{errors.name}</small>
						{/if}
					</div>

					<div class="field-group">
						<label for="contact-email">Email Address</label>
						<input
							id="contact-email"
							name="email"
							type="email"
							autocomplete="email"
							required
							placeholder="email@example.com"
							bind:value={formData.email}
							aria-invalid={errors.email ? 'true' : undefined}
							aria-describedby={errors.email ? 'contact-email-error' : undefined}
						/>
						{#if errors.email}
							<small id="contact-email-error" role="alert">{errors.email}</small>
						{/if}
					</div>

					<div class="field-group">
						<label for="contact-message">Project Context or Message</label>
						<span id="contact-message-hint" class="field-hint">
							Include your timeline, platform (Web or Mobile), or question (minimum 10 characters).
						</span>
						<textarea
							id="contact-message"
							name="message"
							rows="5"
							required
							placeholder="Drop your message here..."
							bind:value={formData.message}
							aria-invalid={errors.message ? 'true' : undefined}
							aria-describedby={errors.message
								? 'contact-message-hint contact-message-error'
								: 'contact-message-hint'}
						></textarea>
						{#if errors.message}
							<small id="contact-message-error" role="alert">{errors.message}</small>
						{/if}
					</div>

					<div class="form-footer">
						<button class="button-ink" type="submit" disabled={formStatus === 'sending'}>
							{formStatus === 'sending' ? 'Preparing inquiry...' : 'Prepare project inquiry'}
						</button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</section>

<style>
	.contact-workbench {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(18rem, 1.1fr);
		gap: clamp(var(--space-lg), 5vw, var(--space-2xl));
		margin-block-start: var(--space-xl);
		align-items: start;
	}

	.contact-channels {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		min-inline-size: 0;
	}

	.contact-lead {
		font-size: var(--text-md);
		color: var(--color-ink-2);
		line-height: 1.65;
		max-inline-size: 48ch;
	}

	.channel-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.channel-card {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-sm);
		min-block-size: 3.25rem;
		min-inline-size: 0;
		padding: var(--space-sm) var(--space-md);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		text-decoration: none;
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

	.channel-card:hover,
	.channel-card:focus-visible {
		border-color: var(--color-accent);
		background: var(--color-paper-3);
	}

	@media (hover: hover) and (pointer: fine) {
		.channel-card:hover {
			translate: 3px 0;
		}
	}

	.channel-card:active {
		scale: 0.99;
	}

	.channel-type {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-ink-3);
	}

	.channel-val {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		color: var(--color-accent);
		min-inline-size: 0;
		overflow-wrap: anywhere;
	}

	.form-panel {
		min-inline-size: 0;
		padding: clamp(var(--space-md), 3.5vw, var(--space-lg));
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
	}

	form {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
	}

	.error-banner {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		padding: var(--space-sm);
		border: var(--rule-heavy) solid var(--color-accent);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.field-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		min-inline-size: 0;
	}

	label {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-ink);
	}

	.field-hint {
		font-size: var(--text-xs);
		color: var(--color-ink-3);
		line-height: 1.45;
	}

	/* 1rem (16px) prevents mobile browsers from zooming in on focus */
	input,
	textarea {
		inline-size: 100%;
		min-block-size: 2.85rem;
		padding: var(--space-xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		color: var(--color-ink);
		font-family: var(--font-body);
		font-size: 1rem;
		line-height: 1.5;
		resize: vertical;
		transition: border-color var(--dur-short) var(--ease-out);
	}

	input::placeholder,
	textarea::placeholder {
		color: var(--color-ink-3);
		opacity: 0.85;
	}

	input:hover,
	textarea:hover {
		border-color: var(--color-ink-2);
	}

	input[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border-width: var(--rule-heavy);
		border-color: var(--color-accent);
	}

	small {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--color-accent);
	}

	.form-footer {
		padding-block-start: var(--space-2xs);
	}

	.state-box {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.state-box h3 {
		font-size: var(--text-xl);
		font-weight: 700;
	}

	.state-box p {
		color: var(--color-ink-2);
	}

	.success-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-sm);
		padding-block-start: var(--space-xs);
	}

	.reset-btn {
		min-block-size: 2.75rem;
		padding: var(--space-xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		cursor: pointer;
	}

	@media (max-width: 56rem) {
		.contact-workbench {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 28rem) {
		.form-footer .button-ink {
			inline-size: 100%;
		}
	}
</style>
