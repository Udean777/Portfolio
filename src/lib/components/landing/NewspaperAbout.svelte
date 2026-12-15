<script lang="ts">
	import {
		siApple,
		siExpo,
		siFlutter,
		siJetpackcompose,
		siKotlin,
		siNodedotjs,
		siPostgresql,
		siReact,
		siSvelte,
		siSwift,
		siTailwindcss,
		siTypescript,
		siWebassembly
	} from 'simple-icons';

	type TechItem = {
		name: string;
		path: string;
		color?: string;
	};

	const riverpodPath =
		'M3.5 15.6c2.6-2.8 5.4-4.2 8.5-4.2 2.4 0 4.2.8 6 1.7 1 .5 1.8.9 2.5 1.1-.9 2-2.7 3.6-5.2 4.3-2.3.7-4.7.4-7-.5-1.7-.7-3.3-1.6-4.8-2.4zm0-6.2C6.1 6.6 8.9 5.2 12 5.2c2.4 0 4.2.8 6 1.7 1 .5 1.8.9 2.5 1.1-.9 2-2.7 3.6-5.2 4.3-2.3.7-4.7.4-7-.5-1.7-.7-3.3-1.6-4.8-2.4z';

	const techGroups: { label: string; items: TechItem[] }[] = [
		{
			label: 'Web',
			items: [
				{ name: 'SvelteKit', path: siSvelte.path, color: '#FF3E00' },
				{ name: 'React.js', path: siReact.path, color: '#38BDF8' },
				{ name: 'TypeScript', path: siTypescript.path, color: '#3178C6' },
				{ name: 'Node.js', path: siNodedotjs.path, color: '#5FA04E' },
				{ name: 'Tailwind CSS', path: siTailwindcss.path, color: '#06B6D4' },
				{ name: 'WebAssembly', path: siWebassembly.path, color: '#654FF0' },
				{ name: 'PostgreSQL', path: siPostgresql.path, color: '#4169E1' }
			]
		},
		{
			label: 'Mobile',
			items: [
				{ name: 'Flutter', path: siFlutter.path, color: '#0284C7' },
				{ name: 'Riverpod', path: riverpodPath, color: '#2D8CFF' },
				{ name: 'React Native', path: siReact.path, color: '#38BDF8' },
				{ name: 'Expo', path: siExpo.path },
				{ name: 'Kotlin', path: siKotlin.path, color: '#7F52FF' },
				{ name: 'Jetpack Compose', path: siJetpackcompose.path, color: '#4285F4' }
			]
		},
		{
			label: 'Desktop',
			items: [
				{ name: 'Swift', path: siSwift.path, color: '#F05138' },
				{ name: 'SwiftUI', path: siSwift.path, color: '#0EA5E9' },
				{ name: 'AppKit', path: siApple.path },
				{ name: 'Compose Multiplatform', path: siJetpackcompose.path, color: '#4285F4' }
			]
		}
	];
</script>

<section class="content-section scroll-reveal" id="about" aria-labelledby="about-heading">
	<h2 id="about-heading">About</h2>

	<div class="prose">
		<p>
			Fullstack Developer with 5 years of combined industry experience—3 years specializing in
			Flutter and SvelteKit, and 2 years as a freelance React Native Mobile Developer.
		</p>
		<p>
			Committed to building seamless, user-centric applications across mobile, desktop, and web
			platforms, with additional core strengths in native Android (Kotlin, Jetpack Compose) and
			macOS development (Swift). Driven by continuous learning to deliver scalable, high-impact
			software solutions.
		</p>
	</div>

	<dl class="facts">
		{#each techGroups as group (group.label)}
			<div>
				<dt>{group.label}</dt>
				<dd>
					<ul class="tech-list">
						{#each group.items as tech (tech.name)}
							<li class="tech-pill">
								<svg
									class="tech-icon"
									viewBox="0 0 24 24"
									width="15"
									height="15"
									fill="currentColor"
									style={tech.color ? `color: ${tech.color}` : undefined}
									aria-hidden="true"
								>
									<path d={tech.path} />
								</svg>
								<span>{tech.name}</span>
							</li>
						{/each}
					</ul>
				</dd>
			</div>
		{/each}
		<div>
			<dt>Education</dt>
			<dd>
				Information Technology, Universitas Pembangunan Panca Budi (2023 to present). Software
				Engineering, SMKN 1 Binjai (2020 to 2023).
			</dd>
		</div>
		<div>
			<dt>Strengths</dt>
			<dd>Teamwork, time management, technical writing, and cross-platform architecture</dd>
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
		grid-template-columns: minmax(7rem, 0.28fr) minmax(0, 1fr);
		gap: var(--space-sm) var(--space-md);
		margin: var(--space-xl) 0 0;
		padding-block-start: var(--space-md);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
		max-inline-size: 52rem;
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

	.tech-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.tech-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.25rem 0.6rem;
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		color: var(--color-ink);
		font-size: var(--text-xs);
		line-height: 1.35;
		transition: border-color var(--dur-short) var(--ease-out);
	}

	.tech-pill:hover {
		border-color: var(--color-rule);
	}

	.tech-icon {
		inline-size: 0.92rem;
		block-size: 0.92rem;
		flex-shrink: 0;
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
