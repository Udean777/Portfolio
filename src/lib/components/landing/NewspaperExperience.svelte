<script lang="ts">
	const experiences = [
		{
			company: 'PT Arah Baru Selayar',
			role: 'Fullstack Developer',
			period: 'Jun 2024 – Nov 2026',
			scope: 'SvelteKit · Flutter · Riverpod · SaaS · Landing Pages',
			body: 'Built and maintained SaaS web and mobile applications, created digital invitation template designs and landing page implementations, and developed an astrology/zodiac app using Flutter and Riverpod.'
		},
		{
			company: 'PT. KitaKale.id',
			role: 'Freelance Mobile Developer',
			period: 'Oct 2023 – Aug 2025',
			scope: 'React Native · Expo · Android & iOS · POS',
			body: 'Engineered two cross-platform Point of Sale (POS) apps from scratch with React Native and Expo for Android and iOS, covering real-time inventory management, checkout workflows, daily sales reporting, and reusable UI/state architecture.'
		},
		{
			company: 'PT. KitaKale.id',
			role: 'Freelance Curriculum Creator',
			period: 'Jan 2023 – Jun 2024',
			scope: 'HTML · CSS · JavaScript · Node.js · Technical Writing',
			body: 'Authored and maintained core web development courses covering HTML, CSS, JavaScript, and Node.js with the content team, creating hands-on coding challenges, practical projects, and beginner-friendly technical tutorials.'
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
		font-family: var(--font-body);
		font-size: var(--text-md);
		font-weight: 600;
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
