<script lang="ts">
	let cardEl: HTMLElement | null = null;
	let isTilting = $state(false);
	let rx = $state(0);
	let ry = $state(0);
	let imgTx = $state(0);
	let imgTy = $state(0);
	let sheenX = $state(50);
	let sheenY = $state(25);

	function prefersReducedMotion(): boolean {
		return (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function updateTiltFromPoint(clientX: number, clientY: number, maxDeg: number) {
		if (!cardEl || prefersReducedMotion()) return;
		const rect = cardEl.getBoundingClientRect();
		if (!rect.width || !rect.height) return;

		const nx = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
		const ny = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

		rx = Number(((0.5 - ny) * (maxDeg * 2)).toFixed(2));
		ry = Number(((nx - 0.5) * (maxDeg * 2)).toFixed(2));
		imgTx = Number(((nx - 0.5) * -6).toFixed(2));
		imgTy = Number(((ny - 0.5) * -6).toFixed(2));
		sheenX = Math.round(nx * 100);
		sheenY = Math.round(ny * 100);
		isTilting = true;
	}

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		updateTiltFromPoint(event.clientX, event.clientY, 5.5);
	}

	function handlePointerDown(event: PointerEvent) {
		if (event.pointerType === 'touch') {
			updateTiltFromPoint(event.clientX, event.clientY, 3.5);
		}
	}

	function resetTilt() {
		isTilting = false;
		rx = 0;
		ry = 0;
		imgTx = 0;
		imgTy = 0;
		sheenX = 50;
		sheenY = 25;
	}
</script>

<section class="hero-workbench" id="hero" aria-labelledby="hero-heading">
	<div class="hero-spec-bar">
		<span>[MODULE 00 / OVERVIEW]</span>
		<span>ROLE: FRONTEND &amp; MOBILE DEVELOPER · PT ARAH BARU SELAYAR</span>
	</div>

	<div class="hero-canvas">
		<div class="hero-primary">
			<h1 id="hero-heading" tabindex="-1">
				Building responsive web platforms and mobile apps for everyday use.
			</h1>
			<p class="hero-lead">
				I am Sajudin Ma'ruf, a Frontend and Mobile Developer based in Deli Serdang, Indonesia. I
				translate product requirements into reliable SvelteKit web applications, local-first browser
				tools, and cross-platform mobile releases on Google Play.
			</p>

			<div class="hero-actions">
				<a class="button-ink" href="#projects">
					<span>Inspect 6 shipped projects</span>
					<span aria-hidden="true">↓</span>
				</a>
				<a class="text-link" href="#contact">Open contact desk</a>
			</div>

			<dl class="spec-readout" aria-label="Core engineering domains">
				<div class="spec-cell">
					<dt>Web Architecture</dt>
					<dd>SvelteKit, TypeScript, Tailwind CSS, WebAssembly</dd>
				</div>
				<div class="spec-cell">
					<dt>Mobile Runtime</dt>
					<dd>Flutter, Dart, React Native, Kotlin, Jetpack Compose</dd>
				</div>
				<div class="spec-cell">
					<dt>Current Focus</dt>
					<dd>Production UI systems &amp; Clean Architecture mobile apps</dd>
				</div>
			</dl>
		</div>

		<aside
			bind:this={cardEl}
			class="hero-inspector-card"
			class:is-tilting={isTilting}
			aria-label="Developer portrait and verification links"
			style="--rx: {rx}deg; --ry: {ry}deg; --img-tx: {imgTx}px; --img-ty: {imgTy}px; --sheen-x: {sheenX}%; --sheen-y: {sheenY}%;"
			onpointermove={handlePointerMove}
			onpointerdown={handlePointerDown}
			onpointerup={resetTilt}
			onpointerleave={resetTilt}
			onpointercancel={resetTilt}
		>
			<div class="card-sheen" aria-hidden="true"></div>
			<div class="inspector-card-head">
				<span>PORTRAIT_REF</span>
				<span>SAJUDIN_MARUF.WEBP</span>
			</div>
			<figure class="portrait-frame">
				<img
					src="/images/sajudin-2.webp"
					alt="Sajudin Ma'ruf, Frontend and Mobile Developer"
					width="750"
					height="1000"
					fetchpriority="high"
				/>
				<figcaption>
					<span>Deli Serdang, North Sumatra</span>
					<span>750 × 1000 PX</span>
				</figcaption>
			</figure>
			<div class="inspector-links">
				<a href="https://github.com/Udean777" target="_blank" rel="noopener noreferrer">
					<span>GitHub / Udean777</span>
					<span aria-hidden="true">↗</span>
				</a>
				<a href="https://linkedin.com/in/sajudin" target="_blank" rel="noopener noreferrer">
					<span>LinkedIn / sajudin</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</aside>
	</div>
</section>

<style>
	.hero-workbench {
		max-inline-size: 1320px;
		margin-inline: auto;
		padding: var(--space-lg) clamp(1rem, 3.5vw, 2.75rem) var(--space-2xl);
	}

	.hero-spec-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-md);
		padding-block-end: var(--space-xs);
		border-block-end: var(--rule-thin) solid var(--color-rule);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		letter-spacing: 0.04em;
		color: var(--color-ink-3);
	}

	.hero-spec-bar span {
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.hero-canvas {
		display: grid;
		grid-template-columns: minmax(0, 1.45fr) minmax(18rem, 0.55fr);
		gap: clamp(var(--space-lg), 4vw, var(--space-2xl));
		align-items: start;
		margin-block-start: var(--space-xl);
	}

	.hero-primary {
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
		min-inline-size: 0;
	}

	.hero-primary h1 {
		max-inline-size: 18ch;
		font-family: var(--font-display);
		font-size: var(--text-display);
		font-weight: 700;
		line-height: 1.03;
		letter-spacing: -0.032em;
		text-wrap: balance;
	}

	.hero-lead {
		max-inline-size: 60ch;
		font-size: clamp(1.0625rem, 0.98rem + 0.45vw, 1.25rem);
		line-height: 1.65;
		color: var(--color-ink-2);
	}

	.hero-actions {
		display: flex;
		align-items: safe center;
		flex-wrap: wrap;
		gap: var(--space-sm) var(--space-md);
		padding-block-start: var(--space-3xs);
	}

	.spec-readout {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		margin-block: var(--space-xs) 0;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: clip;
	}

	.spec-cell {
		position: relative;
		padding: var(--space-sm) var(--space-md);
		display: flex;
		flex-direction: column;
		gap: var(--space-3xs);
		min-inline-size: 0;
		border-block-end: var(--rule-thin) solid var(--color-rule-subtle);
		border-inline-end: var(--rule-thin) solid var(--color-rule-subtle);
		transition: background-color var(--dur-short) var(--ease-out);
	}

	.spec-cell::before {
		content: '';
		position: absolute;
		inset-block-start: 0;
		inset-inline: 0;
		block-size: 2px;
		background: var(--color-accent);
		scale: 0 1;
		transform-origin: inline-start;
		transition: scale var(--dur-standard) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}
	}

	.spec-cell:hover,
	.spec-cell:active {
		background: var(--color-paper-3);
	}

	.spec-cell:hover::before,
	.spec-cell:active::before {
		scale: 1 1;
	}

	.spec-cell dt {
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
		.spec-cell:hover dt {
			translate: 2px 0;
		}
	}

	.spec-cell dd {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
		color: var(--color-ink-2);
	}

	.hero-inspector-card {
		--rx: 0deg;
		--ry: 0deg;
		--img-tx: 0px;
		--img-ty: 0px;
		--sheen-x: 50%;
		--sheen-y: 25%;
		position: relative;
		container: portrait-card / inline-size;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: clip;
		min-inline-size: 0;
		translate: 0 0;
		scale: 1;
		transform: perspective(960px) rotateX(var(--rx)) rotateY(var(--ry));
		transform-style: preserve-3d;
		box-shadow: 0 0 0 0 transparent;
		transition:
			transform 420ms var(--ease-spring),
			translate var(--dur-standard) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			box-shadow var(--dur-standard) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
			transform: none;
			transition: border-color var(--dur-short) var(--ease-out);
		}
	}

	.hero-inspector-card.is-tilting {
		border-color: var(--color-accent);
		box-shadow: 0 18px 34px -16px rgba(11, 17, 16, 0.28);
		transition:
			transform 85ms linear,
			translate var(--dur-short) var(--ease-out),
			scale var(--dur-fast) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			box-shadow var(--dur-standard) var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.hero-inspector-card:hover {
			border-color: var(--color-accent);
			translate: 0 -3px;
			box-shadow: 0 18px 34px -16px rgba(11, 17, 16, 0.28);
		}
	}

	.card-sheen {
		position: absolute;
		inset: 0;
		z-index: 2;
		pointer-events: none;
		opacity: 0;
		background: radial-gradient(
			circle at var(--sheen-x) var(--sheen-y),
			rgba(255, 255, 255, 0.22) 0%,
			rgba(255, 255, 255, 0) 62%
		);
		transition: opacity var(--dur-standard) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			display: none;
		}
	}

	.hero-inspector-card.is-tilting .card-sheen {
		opacity: 1;
	}

	.inspector-card-head {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-xs);
		padding: var(--space-2xs) var(--space-sm);
		border-block-end: var(--rule-thin) solid var(--color-rule);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.portrait-frame {
		margin: 0;
		padding: var(--space-sm);
		background: var(--color-paper);
		overflow: clip;
	}

	.portrait-frame img {
		display: block;
		inline-size: 100%;
		aspect-ratio: 3 / 4;
		object-fit: cover;
		border-radius: var(--radius-control);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		translate: var(--img-tx) var(--img-ty);
		scale: 1;
		transition:
			translate 120ms linear,
			scale var(--dur-long) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.hero-inspector-card.is-tilting .portrait-frame img {
		scale: 1.03;
	}

	@media (hover: hover) and (pointer: fine) {
		.hero-inspector-card:hover .portrait-frame img {
			scale: 1.03;
		}
	}

	.portrait-frame figcaption {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--space-3xs) var(--space-xs);
		padding-block-start: var(--space-xs);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	/* Default to stacked links so narrow sidebars never clip text; switch to 2 columns when wide */
	.inspector-links {
		display: grid;
		grid-template-columns: 1fr;
		border-block-start: var(--rule-thin) solid var(--color-rule);
	}

	.inspector-links a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		min-block-size: 2.85rem;
		padding: var(--space-xs) var(--space-sm);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		text-decoration: none;
		color: var(--color-ink);
		background: var(--color-paper-2);
		min-inline-size: 0;
		overflow-wrap: break-word;
		translate: 0 0;
		scale: 1;
		transition:
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.inspector-links a span[aria-hidden='true'] {
		display: inline-block;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.inspector-links a:first-child {
		border-block-end: var(--rule-thin) solid var(--color-rule);
	}

	.inspector-links a:hover,
	.inspector-links a:focus-visible {
		background: var(--color-paper-3);
		color: var(--color-accent);
	}

	.inspector-links a:hover span[aria-hidden='true'],
	.inspector-links a:focus-visible span[aria-hidden='true'],
	.inspector-links a:active span[aria-hidden='true'] {
		translate: 2px -2px;
	}

	@keyframes hero-entry {
		from {
			opacity: 0;
			translate: 0 0.85rem;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.hero-spec-bar {
			animation: hero-entry var(--dur-standard) var(--ease-out) both;
		}
		.hero-primary {
			animation: hero-entry var(--dur-long) var(--ease-out) 60ms both;
		}
		.hero-inspector-card {
			animation: hero-entry var(--dur-long) var(--ease-out) 130ms both;
		}
	}

	@container portrait-card (inline-size > 23rem) {
		.inspector-links {
			grid-template-columns: 1fr 1fr;
		}
		.inspector-links a:first-child {
			border-block-end: 0;
			border-inline-end: var(--rule-thin) solid var(--color-rule);
		}
	}

	@media (max-width: 64rem) {
		.hero-canvas {
			grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.85fr);
		}
	}

	@media (max-width: 46rem) {
		.hero-workbench {
			padding-inline: 1rem;
			padding-block: var(--space-md) var(--space-xl);
		}
		.hero-canvas {
			grid-template-columns: 1fr;
			gap: var(--space-xl);
			margin-block-start: var(--space-md);
		}
		.hero-inspector-card {
			max-inline-size: 26rem;
		}
	}

	@media (max-width: 28rem) {
		.hero-actions {
			flex-direction: column;
			align-items: stretch;
		}
		.hero-actions .button-ink,
		.hero-actions .text-link {
			justify-content: center;
			inline-size: 100%;
		}
	}
</style>
