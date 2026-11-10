<section class="content-section scroll-reveal" id="about" aria-labelledby="about-heading">
	<h2 id="about-heading">About</h2>

	<div class="prose">
		<p>
			I build web and mobile software that holds up in daily use, from the interface down to the
			architecture.
		</p>
		<p>
			After 3 years of building for web and mobile, I work mainly in SvelteKit, TypeScript, React
			Native, Flutter, Kotlin with Jetpack Compose, and Swift. I like taking a clear brief and
			turning it into something fast and easy to maintain on browsers, phones, and the desktop.
		</p>
	</div>

	<dl class="facts">
		<div>
			<dt>Web</dt>
			<dd>SvelteKit, TypeScript, Tailwind CSS, WebAssembly, PostgreSQL</dd>
		</div>
		<div>
			<dt>Mobile</dt>
			<dd>React Native, Flutter, Kotlin with Jetpack Compose</dd>
		</div>
		<div>
			<dt>Desktop</dt>
			<dd>Swift, SwiftUI, AppKit</dd>
		</div>
		<div>
			<dt>Education</dt>
			<dd>
				Information Technology, Universitas Pembangunan Panca Budi (2023 to present). Software
				Engineering, SMKN 1 Binjai (2020 to 2023).
			</dd>
		</div>
		<div>
			<dt>Certifications</dt>
			<dd>Python, Dart, Flutter, Kotlin, and Android fundamentals</dd>
		</div>
	</dl>
</section>

<style>
	.prose {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		max-inline-size: var(--measure);
		color: var(--color-ink-2);
	}

	.facts {
		display: grid;
		grid-template-columns: minmax(7rem, 0.35fr) minmax(0, 1fr);
		gap: var(--space-xs) var(--space-md);
		margin: var(--space-xl) 0 0;
		padding-block-start: var(--space-md);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
		max-inline-size: 48rem;
	}

	.facts > div {
		display: grid;
		grid-template-columns: subgrid;
		grid-column: 1 / -1;
		align-items: baseline;
	}

	.facts dt {
		color: var(--color-ink-3);
		font-size: var(--text-sm);
	}

	.facts dd {
		margin: 0;
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	@media (max-width: 34rem) {
		.facts {
			grid-template-columns: 1fr;
		}
		.facts > div {
			grid-template-columns: 1fr;
			gap: var(--space-3xs);
		}
	}
</style>
