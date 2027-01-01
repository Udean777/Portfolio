<script lang="ts">
	import {
		CATEGORY_META,
		PROJECTS,
		type Project,
		type ProjectCategory
	} from '$lib/data/portfolio';
	import NetraButton from '$lib/components/ui/NetraButton.svelte';

	let {
		oninspect
	}: {
		oninspect: (project: Project) => void;
	} = $props();

	const categoryKeys: ProjectCategory[] = ['all', 'web', 'mobile', 'desktop'];
	let activeCategory = $state<ProjectCategory>('all');

	const featuredProjects = PROJECTS.filter((p) => p.featured);

	let filteredProjects = $derived.by(() => {
		const category = activeCategory;
		if (category === 'all') return PROJECTS;
		return PROJECTS.filter((project) => project.categories.includes(category));
	});

	function countFor(category: ProjectCategory): number {
		if (category === 'all') return PROJECTS.length;
		return PROJECTS.filter((project) => project.categories.includes(category)).length;
	}
</script>

<section class="netra-section" id="work" aria-labelledby="work-heading">
	<div class="netra-section-head">
		<div>
			<p class="netra-section-kicker">01 / Selected Work</p>
			<h2 id="work-heading" class="netra-section-title">Featured Projects</h2>
			<p class="netra-section-lead">
				Current focus on Sendrift and Kovert, built for private cross-device sharing and local-first
				file conversion.
			</p>
		</div>
	</div>

	<!-- Featured Focus Pair (Sendrift & Kovert) -->
	<div class="featured-pair">
		{#each featuredProjects as project (project.id)}
			<article
				class="feature-card netra-card"
				class:is-primary={project.featured === 'primary'}
				id="project-{project.id}"
			>
				<div class="feature-stage">
					<div class="stage-grid" aria-hidden="true"></div>
					<div class="emblem-box">
						<img
							src={project.image}
							alt={project.imageAlt}
							width="112"
							height="112"
							loading={project.featured === 'primary' ? 'eager' : 'lazy'}
						/>
					</div>
				</div>

				<div class="feature-body">
					<div class="card-meta-row">
						<span class="meta-badge">{project.platformLabel}</span>
						<span class="meta-domain">{project.domainLabel}</span>
					</div>

					<h3 class="feature-title">
						<a href={project.url} target="_blank" rel="noopener noreferrer">{project.name}</a>
					</h3>

					<p class="card-summary">{project.summary}</p>

					<div class="feature-footer">
						<ul class="mono-tags" aria-label="Technologies used">
							{#each project.tags as tag (tag)}
								<li>{tag}</li>
							{/each}
						</ul>

						<div class="card-actions">
							<NetraButton
								variant="primary"
								size="sm"
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								label={project.label}
								scramble={true}
							/>
							{#each project.additionalLinks ?? [] as link (link.url)}
								<NetraButton
									variant="outline"
									size="sm"
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									label={link.label}
								/>
							{/each}
							{#if project.repo}
								<NetraButton
									variant="ghost"
									size="sm"
									href={project.repo}
									target="_blank"
									rel="noopener noreferrer"
									label="GitHub"
								/>
							{/if}
							<NetraButton
								variant="secondary"
								size="sm"
								onclick={() => oninspect(project)}
								label="Inspect"
							/>
						</div>
					</div>
				</div>
			</article>
		{/each}
	</div>

	<!-- Complete Project Directory with Netra Segmented Filter -->
	<div class="directory-block" aria-labelledby="directory-heading">
		<div class="directory-toolbar">
			<div>
				<h3 id="directory-heading" class="directory-title">
					{CATEGORY_META[activeCategory].title}
				</h3>
				<p class="directory-sub">{CATEGORY_META[activeCategory].subtitle}</p>
			</div>

			<div class="segmented-filter" role="group" aria-label="Filter projects by platform">
				{#each categoryKeys as key (key)}
					<button
						type="button"
						class="filter-tab"
						class:active={activeCategory === key}
						aria-pressed={activeCategory === key}
						onclick={() => (activeCategory = key)}
					>
						<span>{CATEGORY_META[key].label}</span>
						<span class="tab-count">{countFor(key)}</span>
					</button>
				{/each}
			</div>
		</div>

		{#if filteredProjects.length === 0}
			<div class="empty-state netra-card">
				<p>No projects match this filter.</p>
				<NetraButton
					variant="outline"
					size="sm"
					onclick={() => (activeCategory = 'all')}
					label="Show all projects"
				/>
			</div>
		{:else}
			<ul class="directory-grid">
				{#each filteredProjects as project (project.id)}
					<li class="dir-card netra-card">
						<div class="dir-card-head">
							<div class="dir-thumb" class:is-shot={project.mediaKind === 'screenshot'}>
								<img
									src={project.image}
									alt={project.imageAlt}
									width={project.mediaKind === 'screenshot' ? 160 : 48}
									height={project.mediaKind === 'screenshot' ? 100 : 48}
									loading="lazy"
								/>
							</div>
							<div class="dir-title-wrap">
								<span class="dir-platform">{project.platformLabel}</span>
								<h4>
									<a href={project.url} target="_blank" rel="noopener noreferrer">
										{project.name}
									</a>
								</h4>
							</div>
						</div>

						<p class="dir-summary">{project.summary}</p>

						<div class="dir-footer">
							<span class="dir-tags">{project.tags.join(' · ')}</span>
							<div class="dir-links">
								<a
									class="dir-link"
									href={project.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									{project.label}
								</a>
								<button
									type="button"
									class="dir-inspect"
									onclick={() => oninspect(project)}
									aria-label={`Inspect ${project.name} details`}
								>
									Details
								</button>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>

<style>
	/* Featured Focus Pair (Sendrift & Kovert) */
	.featured-pair {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		gap: var(--space-md);
	}

	.feature-card {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		transition: border-color var(--dur-fast) var(--ease-out);
	}

	.feature-card:hover {
		border-color: var(--border-control);
	}

	.feature-stage {
		position: relative;
		display: grid;
		place-items: center;
		min-block-size: 12.5rem;
		padding: 1.75rem;
		background: var(--surface-canvas);
		border-block-end: 1px solid var(--border-subtle);
		overflow: hidden;
	}

	.stage-grid {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(circle, var(--border-control) 1px, transparent 1px);
		background-size: 16px 16px;
		opacity: 0.48;
		mask-image: radial-gradient(circle at center, black 25%, transparent 82%);
	}

	.emblem-box {
		position: relative;
		display: grid;
		place-items: center;
		inline-size: 5.5rem;
		block-size: 5.5rem;
		border-radius: var(--radius-lg);
		border: 1px solid var(--border-subtle);
		background: var(--surface-card);
		box-shadow: var(--shadow-card);
		padding: 0.9rem;
	}

	.emblem-box img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
	}

	.feature-body {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 1.35rem 1.5rem;
		flex: 1;
		min-inline-size: 0;
	}

	.card-meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.meta-badge {
		display: inline-flex;
		align-items: center;
		padding: 0.18rem 0.55rem;
		border-radius: var(--radius-xs);
		background: var(--surface-subtle);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
		color: var(--ink-primary);
	}

	.meta-domain {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-muted);
	}

	.feature-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.15;
	}

	.feature-title a,
	.dir-title-wrap h4 a {
		color: var(--ink-primary);
		text-decoration: none;
	}

	.feature-title a:hover,
	.dir-title-wrap h4 a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	.card-summary {
		font-size: var(--text-sm);
		color: var(--ink-secondary);
		line-height: 1.6;
	}

	.mono-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.mono-tags li {
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-canvas);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--ink-secondary);
	}

	.feature-footer {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		margin-block-start: auto;
		padding-block-start: 0.9rem;
		border-block-start: 1px solid var(--border-subtle);
	}

	.card-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
	}

	/* Directory Toolbar & Grid */
	.directory-block {
		margin-block-start: var(--space-2xl);
		padding-block-start: var(--space-xl);
		border-block-start: 1px solid var(--border-subtle);
	}

	.directory-toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-md);
		margin-block-end: var(--space-lg);
	}

	.directory-title {
		font-family: var(--font-display);
		font-size: var(--text-xl);
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--ink-primary);
	}

	.directory-sub {
		margin-block-start: 0.25rem;
		font-size: var(--text-sm);
		color: var(--ink-secondary);
	}

	.segmented-filter {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 2px;
		padding: 3px;
		border-radius: var(--radius-md);
		background: var(--surface-subtle);
		border: 1px solid var(--border-subtle);
	}

	.filter-tab {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-block-size: 2.25rem;
		padding: 0 0.75rem;
		border: 0;
		border-radius: var(--radius-xs);
		background: transparent;
		color: var(--ink-secondary);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		font-weight: 500;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out),
			box-shadow var(--dur-fast) var(--ease-out);
	}

	.filter-tab:hover,
	.filter-tab:focus-visible {
		color: var(--ink-primary);
	}

	.filter-tab.active {
		background: var(--surface-card);
		color: var(--ink-primary);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
	}

	.tab-count {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
	}

	.directory-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.9rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.dir-card {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 1.1rem;
		transition: border-color var(--dur-fast) var(--ease-out);
	}

	.dir-card:hover {
		border-color: var(--border-control);
	}

	.dir-card-head {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.dir-thumb {
		display: grid;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		padding: 0.35rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
		background: var(--surface-canvas);
		flex-shrink: 0;
		overflow: hidden;
	}

	.dir-thumb.is-shot {
		padding: 0;
	}

	.dir-thumb img {
		inline-size: 100%;
		block-size: 100%;
		object-fit: contain;
	}

	.dir-thumb.is-shot img {
		object-fit: cover;
		object-position: top center;
	}

	.dir-title-wrap {
		min-inline-size: 0;
	}

	.dir-platform {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--ink-muted);
	}

	.dir-title-wrap h4 {
		font-family: var(--font-display);
		font-size: var(--text-md);
		font-weight: 600;
		line-height: 1.25;
	}

	.dir-summary {
		font-size: var(--text-xs);
		line-height: 1.6;
		color: var(--ink-secondary);
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.dir-footer {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		margin-block-start: auto;
		padding-block-start: 0.7rem;
		border-block-start: 1px solid var(--border-subtle);
	}

	.dir-tags {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--ink-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.dir-links {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.dir-link {
		display: inline-flex;
		align-items: center;
		min-block-size: 2.25rem;
		font-size: var(--text-xs);
		font-weight: 500;
		color: var(--ink-primary);
		text-decoration: underline;
		text-decoration-color: var(--border-control);
		text-underline-offset: 0.25em;
	}

	.dir-link:hover,
	.dir-link:focus-visible {
		text-decoration-color: var(--ink-primary);
	}

	.dir-inspect {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-block-size: 2.25rem;
		padding-inline: 0.65rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-xs);
		background: var(--surface-canvas);
		color: var(--ink-primary);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			border-color var(--dur-fast) var(--ease-out);
	}

	.dir-inspect:hover,
	.dir-inspect:focus-visible {
		background: var(--surface-subtle);
		border-color: var(--border-control);
	}

	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		padding: 2.5rem 1.5rem;
		text-align: center;
		font-size: var(--text-sm);
		color: var(--ink-secondary);
	}

	@media (max-width: 64rem) {
		.directory-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 52rem) {
		.featured-pair {
			grid-template-columns: 1fr;
		}
		.feature-stage {
			min-block-size: 10.5rem;
		}
		.feature-body {
			padding: 1.25rem;
		}
	}

	@media (max-width: 38rem) {
		.directory-grid {
			grid-template-columns: 1fr;
		}
		.filter-tab,
		.dir-link,
		.dir-inspect {
			min-block-size: 2.75rem;
		}
	}
</style>
