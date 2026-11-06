<section class="section about-section scroll-reveal" id="about" aria-labelledby="about-heading">
	<div class="section-head">
		<p class="section-label">[MODULE 04 / DEVELOPER PROFILE &amp; SPECIFICATIONS]</p>
		<h2 id="about-heading">A developer who reads the room before writing the code.</h2>
	</div>

	<div class="dossier-grid">
		<div class="dossier-narrative">
			<p>
				I build functional, responsive software across web and mobile. My work moves between
				interface craft, application architecture, and the practical details that make an
				application dependable in daily use.
			</p>
			<p>
				My day-to-day practice is rooted in SvelteKit, TypeScript, Flutter, React Native, and
				Kotlin. I enjoy turning a clear product brief into a fast, maintainable application on both
				browsers and handheld devices.
			</p>

			<div class="education-cards" aria-label="Academic background">
				<div class="edu-cell scroll-reveal">
					<span class="fact-label">Higher Education · 2023 to Present</span>
					<strong>Bachelor of Information Technology</strong>
					<span>Universitas Pembangunan Panca Budi Medan</span>
				</div>
				<div class="edu-cell scroll-reveal">
					<span class="fact-label">Vocational Study · 2020 to 2023</span>
					<strong>Software Engineering Major</strong>
					<span>SMKN 1 Binjai</span>
				</div>
			</div>
		</div>

		<dl class="dossier-specs scroll-reveal" aria-label="Developer specifications">
			<div class="spec-row">
				<dt>Core Stack</dt>
				<dd>SvelteKit, TypeScript, JavaScript, Flutter, Dart, React Native, Kotlin</dd>
			</div>
			<div class="spec-row">
				<dt>Architecture &amp; Tooling</dt>
				<dd>Clean Architecture, Riverpod, Jetpack Compose, WebAssembly, PostgreSQL, Git</dd>
			</div>
			<div class="spec-row">
				<dt>Spoken Languages</dt>
				<dd>Indonesian (native), English (professional working proficiency)</dd>
			</div>
			<div class="spec-row">
				<dt>Base Coordinates</dt>
				<dd>Deli Serdang, North Sumatra, Indonesia (UTC+7)</dd>
			</div>
		</dl>
	</div>
</section>

<style>
	.dossier-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(17rem, 0.75fr);
		gap: clamp(var(--space-lg), 5vw, var(--space-2xl));
		margin-block-start: var(--space-xl);
		align-items: start;
	}

	.dossier-narrative {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		font-size: clamp(1.0625rem, 0.98rem + 0.35vw, 1.22rem);
		line-height: 1.65;
		color: var(--color-ink);
		min-inline-size: 0;
	}

	.dossier-narrative p + p {
		color: var(--color-ink-2);
	}

	.education-cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: var(--space-md);
		margin-block-start: var(--space-sm);
	}

	.edu-cell {
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		min-inline-size: 0;
		padding: var(--space-md);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		translate: 0 0;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out),
			translate var(--dur-standard) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.edu-cell:hover,
	.edu-cell:active {
		border-color: var(--color-accent);
		background: var(--color-paper-3);
	}

	@media (hover: hover) and (pointer: fine) {
		.edu-cell:hover {
			translate: 0 -2px;
		}
	}

	.edu-cell strong {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 700;
		line-height: 1.25;
		overflow-wrap: break-word;
	}

	.edu-cell span:last-child {
		font-size: var(--text-sm);
		color: var(--color-ink-2);
		overflow-wrap: break-word;
	}

	.dossier-specs {
		margin: 0;
		min-inline-size: 0;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: clip;
	}

	.spec-row {
		padding: var(--space-md);
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		min-inline-size: 0;
		transition: background-color var(--dur-short) var(--ease-out);
	}

	.spec-row:hover,
	.spec-row:active {
		background: var(--color-paper-3);
	}

	.spec-row:not(:last-child) {
		border-block-end: var(--rule-thin) solid var(--color-rule);
	}

	.spec-row dt {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-accent);
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.spec-row:hover dt {
			translate: 2px 0;
		}
	}

	.spec-row dd {
		margin: 0;
		font-size: var(--text-sm);
		color: var(--color-ink-2);
		line-height: 1.55;
	}

	@media (max-width: 60rem) {
		.dossier-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
