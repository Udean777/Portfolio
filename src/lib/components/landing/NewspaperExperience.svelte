<script lang="ts">
	const experiences = [
		{
			company: 'Vivnio',
			role: 'Fullstack Developer',
			period: 'Nov 2023 to Nov 2026',
			scope: 'Full-time · 3 yrs 1 mo · SvelteKit · Responsive Design · Digital Invitations',
			body: 'Designed and built the website and digital invitations with a responsive layout.'
		},
		{
			company: 'KitaKale.ID',
			role: 'Mobile Developer',
			period: 'Oct 2023 to Aug 2025',
			scope: 'React Native · Flutter · Native Modules',
			body: 'Built and maintained React Native and Flutter apps, handling navigation, state management, native modules, and stable releases.'
		},
		{
			company: 'KitaKale.ID',
			role: 'Teach Lead',
			period: 'Sep 2023 to Jun 2024',
			scope: 'Mentoring · Mobile Development',
			body: 'Mentored the mobile development team.'
		},
		{
			company: 'KitaKale.ID',
			role: 'Web Content Writer',
			period: 'Jan 2023 to Jun 2024',
			scope: 'HTML Structure · JavaScript Documentation',
			body: 'Wrote technical and web content, explaining HTML structure and core JavaScript concepts clearly.'
		}
	];
</script>

<section class="content-section scroll-reveal" id="experience" aria-labelledby="experience-heading">
	<h2 id="experience-heading">Experience</h2>

	<ol class="timeline">
		{#each experiences as experience}
			<li>
				<p class="period">{experience.period}</p>

				<div class="entry">
					<h3>{experience.role} <span>· {experience.company}</span></h3>
					<p>{experience.body}</p>
					<p class="scope">{experience.scope}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>

<style>
	.timeline {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.timeline li {
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr);
		gap: var(--space-sm) var(--space-md);
		padding-block: var(--space-md);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
	}

	.timeline li:first-child {
		padding-block-start: 0;
		border-block-start: 0;
	}

	.period {
		padding-block-start: 0.2rem;
		color: var(--color-ink-3);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.entry h3 {
		font-size: var(--text-md);
		font-weight: 700;
		line-height: 1.3;
	}

	.entry h3 span {
		color: var(--color-ink-3);
		font-weight: 500;
	}

	.entry p {
		margin-block-start: var(--space-2xs);
		color: var(--color-ink-2);
		font-size: var(--text-sm);
	}

	.entry .scope {
		color: var(--color-ink-3);
		font-size: var(--text-xs);
	}

	@media (max-width: 40rem) {
		.timeline li {
			grid-template-columns: 1fr;
			gap: var(--space-2xs);
		}
	}
</style>
