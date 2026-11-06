<script lang="ts">
	import { highlightStore } from '$lib/stores/highlight.svelte';

	type StackItem = {
		name: string;
		url?: string;
	};

	type Project = {
		id: string;
		name: string;
		platform: 'Web' | 'Mobile';
		type: string;
		architecture: string;
		description: string;
		image: string;
		imageAlt: string;
		url: string;
		repo?: string;
		label: string;
		featured?: boolean;
		tags: string[];
		stack: StackItem[];
	};

	const projects: Project[] = [
		{
			id: 'vivnio',
			name: 'Vivnio.com',
			platform: 'Web',
			type: 'Web · Flagship Platform',
			architecture: 'Multi-tenant SSR & Reseller Domain Router',
			description:
				'A digital invitation platform built with SvelteKit. Vivnio supports wedding, khitan, birthday, graduation, and celebration templates with modal-based editing, real-time previews, rich styling controls, optimized font loading, responsive touch support, admin management, payment integration, and multi-domain routing for resellers.',
			image: '/images/vivnio.webp',
			imageAlt: 'Vivnio digital invitation platform interface preview',
			url: 'https://vivnio.com',
			label: 'Open vivnio.com',
			featured: true,
			tags: ['SvelteKit', 'Svelte', 'TypeScript', 'PostgreSQL', 'CSS', 'JavaScript'],
			stack: [
				{
					name: 'SvelteKit',
					url: 'https://github.com/a-new-1/proto-inv-4/search?l=svelte'
				},
				{
					name: 'TypeScript',
					url: 'https://github.com/a-new-1/proto-inv-4/search?l=typescript'
				},
				{
					name: 'PostgreSQL',
					url: 'https://github.com/a-new-1/proto-inv-4/search?l=plpgsql'
				},
				{
					name: 'JavaScript',
					url: 'https://github.com/a-new-1/proto-inv-4/search?l=javascript'
				},
				{
					name: 'CSS',
					url: 'https://github.com/a-new-1/proto-inv-4/search?l=css'
				}
			]
		},
		{
			id: 'taraya',
			name: 'Taraya',
			platform: 'Mobile',
			type: 'Mobile · AI Reflection App',
			architecture: 'Clean Architecture & Conversational Interpretation Engine',
			description:
				'Taraya is a personal self-reflection and exploration app that brings together tarot readings, birth chart astrology, horoscopes, numerology, and interactive AI chat in an approachable experience. Designed for symbolic introspection and entertainment, it lets users explore perspectives on personality, relationships, and life questions through birth data mapping and conversational AI interpretation.',
			image: '/images/taraya.webp',
			imageAlt: 'Taraya app monogram logo featuring an intertwined T and R with a star motif',
			url: 'https://play.google.com/store/apps/details?id=com.selayar.taraya_app&hl=id',
			label: 'Open Taraya on Google Play',
			tags: ['Flutter', 'Dart'],
			stack: [{ name: 'Flutter' }, { name: 'Dart' }]
		},
		{
			id: 'bareuang',
			name: 'Bareuang',
			platform: 'Mobile',
			type: 'Mobile · Local-First Finance',
			architecture: 'On-Device Storage & Consent-Gated Receipt OCR',
			description:
				"Most finance apps feel like cold, demanding spreadsheets. Bareuang turns that around with Financial Runway: a simple answer to how long your money will last at your current spending pattern. Core financial data stays local on the device. Optional receipt scanning sends photos to Bareuang's proxy and Google Gemini only after consent. Bareuang is guest-only, with no accounts, login, cloud sync, or multi-user profiles, and Reset Data clears the app's local data.",
			image: '/images/bareuang.webp',
			imageAlt: 'Bareuang financial runway mobile app preview',
			url: 'https://bareuang.vercel.app/',
			repo: 'https://github.com/Udean777/Bareuang',
			label: 'Open Bareuang release page',
			tags: ['Kotlin', 'Jetpack Compose', 'JavaScript', 'HTML', 'CSS'],
			stack: [
				{
					name: 'Kotlin',
					url: 'https://github.com/Udean777/Bareuang/search?l=kotlin'
				},
				{
					name: 'Jetpack Compose',
					url: 'https://github.com/Udean777/Bareuang/search?q=jetpack+compose'
				},
				{
					name: 'JavaScript',
					url: 'https://github.com/Udean777/Bareuang/search?l=javascript'
				}
			]
		},
		{
			id: 'fun-english',
			name: 'Fun English',
			platform: 'Mobile',
			type: 'Mobile · Interactive Learning',
			architecture: 'Audio-Visual Quiz State & Supabase Sync',
			description:
				'An interactive English-learning app for children, built with React Native and Expo. It teaches alphabets, numbers, body parts, and family vocabulary through drag-and-drop, word scramble, selection quizzes, and vocabulary matching. Leaderboards, profiles, text-to-speech, and progress tracking make practice more engaging, powered by Expo Router, NativeWind, Supabase, Expo Speech, Expo AV, and Reanimated.',
			image: '/images/fun-english.webp',
			imageAlt: 'Fun English mobile learning app screens for children',
			url: 'https://play.google.com/store/apps/details?id=com.editzproject.fun_english',
			label: 'Open Fun English on Google Play',
			tags: ['React Native', 'Expo', 'TypeScript', 'JavaScript'],
			stack: [
				{ name: 'React Native' },
				{ name: 'Expo' },
				{ name: 'TypeScript' },
				{ name: 'JavaScript' }
			]
		},
		{
			id: 'keycoach',
			name: 'Keycoach',
			platform: 'Web',
			type: 'Web · Deliberate Practice Tool',
			architecture: 'Spaced-Repetition Keystroke Scheduler',
			description:
				'A touch-typing coach that teaches your fingers instead of your eyes. Keycoach guides learners through 13 arcade-style stages, while spaced repetition drills the keys they actually miss.',
			image: '/images/keycoach.webp',
			imageAlt: 'Keycoach touch-typing trainer stage interface',
			url: 'https://keycoach.vercel.app/',
			repo: 'https://github.com/Udean777/Keycoach',
			label: 'Open keycoach.vercel.app',
			tags: ['SvelteKit', 'TypeScript'],
			stack: [
				{
					name: 'SvelteKit',
					url: 'https://github.com/Udean777/Keycoach/search?l=svelte'
				},
				{
					name: 'TypeScript',
					url: 'https://github.com/Udean777/Keycoach/search?l=typescript'
				}
			]
		},
		{
			id: 'henka-convert',
			name: 'Henka Convert',
			platform: 'Web',
			type: 'Web · Local-First Wasm Utility',
			architecture: 'Web Worker & WebAssembly In-Browser Pipeline',
			description:
				'A local-first file conversion workspace for images, PDFs, documents, spreadsheets, audio, and video. Built with SvelteKit, browser workers, and WebAssembly, Henka processes files on-device so their contents are never sent to a conversion server.',
			image: '/images/henka-convert.webp',
			imageAlt: 'Henka Convert local-first browser file converter workspace',
			url: 'https://henka-convert.vercel.app/',
			repo: 'https://github.com/Udean777/henka-convert',
			label: 'Open henka-convert.vercel.app',
			tags: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'WebAssembly'],
			stack: [
				{
					name: 'SvelteKit',
					url: 'https://github.com/Udean777/henka-convert/search?l=svelte'
				},
				{
					name: 'TypeScript',
					url: 'https://github.com/Udean777/henka-convert/search?l=typescript'
				},
				{
					name: 'WebAssembly',
					url: 'https://github.com/Udean777/henka-convert/search?q=wasm'
				}
			]
		}
	];

	let inspectedProjectId = $state<string>('taraya');
	let previewStatus = $state<'loading' | 'ready' | 'error'>('ready');

	const filteredProjects = $derived(
		projects.filter((project) => {
			const matchesPlatform =
				highlightStore.selectedPlatform === 'All' ||
				project.platform === highlightStore.selectedPlatform;
			const matchesTech =
				highlightStore.selectedTech === 'All' ||
				project.tags.some((t) => t.toLowerCase() === highlightStore.selectedTech.toLowerCase());
			const q = highlightStore.searchQuery.trim().toLowerCase();
			const matchesQuery =
				!q ||
				project.name.toLowerCase().includes(q) ||
				project.description.toLowerCase().includes(q) ||
				project.tags.some((t) => t.toLowerCase().includes(q));
			return matchesPlatform && matchesTech && matchesQuery;
		})
	);

	const activeInspectorProject = $derived(
		filteredProjects.find((p) => p.id === inspectedProjectId) ?? filteredProjects[0] ?? null
	);

	function selectForInspection(id: string, scrollStageIntoView = false) {
		if (inspectedProjectId !== id) {
			previewStatus = 'loading';
			inspectedProjectId = id;
		}
		if (scrollStageIntoView) {
			document.getElementById('inspector-stage')?.scrollIntoView({
				behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
					? 'auto'
					: 'smooth',
				block: 'nearest'
			});
		}
	}

	function handleTabKeydown(event: KeyboardEvent, currentIndex: number) {
		const count = filteredProjects.length;
		if (count <= 1) return;

		let nextIndex = -1;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			nextIndex = (currentIndex + 1) % count;
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			nextIndex = (currentIndex - 1 + count) % count;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = count - 1;
		}

		if (nextIndex !== -1) {
			event.preventDefault();
			const nextProject = filteredProjects[nextIndex];
			if (nextProject) {
				selectForInspection(nextProject.id);
				document.getElementById(`tab-${nextProject.id}`)?.focus();
			}
		}
	}

	function retryPreviewImage() {
		previewStatus = 'loading';
		const current = inspectedProjectId;
		inspectedProjectId = '';
		queueMicrotask(() => {
			inspectedProjectId = current;
		});
	}
</script>

<section class="section projects-section" id="projects" aria-labelledby="projects-heading">
	<div class="workbench-top">
		<div class="section-head">
			<p class="section-label">[MODULE 02 / PROJECT WORKBENCH &amp; INSPECTOR]</p>
			<h2 id="projects-heading">Six shipped applications across web and mobile.</h2>
		</div>

		<div class="workbench-toolbar" role="region" aria-label="Project workbench filters">
			<div class="platform-filter-group" role="group" aria-label="Filter by platform">
				{#each ['All', 'Web', 'Mobile'] as platform}
					<button
						type="button"
						class="toolbar-btn"
						class:active={highlightStore.selectedPlatform === platform}
						aria-pressed={highlightStore.selectedPlatform === platform}
						onclick={() => (highlightStore.selectedPlatform = platform)}
					>
						{platform === 'All' ? 'All Platforms' : platform}
					</button>
				{/each}
			</div>

			<div class="search-field">
				<label for="workbench-search" class="search-label">Search</label>
				<input
					id="workbench-search"
					type="search"
					placeholder="Project name or stack..."
					bind:value={highlightStore.searchQuery}
				/>
				{#if highlightStore.searchQuery}
					<button
						type="button"
						class="search-clear"
						onclick={() => (highlightStore.searchQuery = '')}
						aria-label="Clear search query"
					>
						Clear
					</button>
				{/if}
			</div>
		</div>
	</div>

	<div class="filter-summary-bar" aria-live="polite">
		<span class="summary-text">
			Showing <strong>{filteredProjects.length}</strong> of {projects.length} projects
			{#if highlightStore.selectedPlatform !== 'All'}
				in <strong>{highlightStore.selectedPlatform}</strong>
			{/if}
			{#if highlightStore.selectedTech !== 'All'}
				using <strong>{highlightStore.selectedTech}</strong>
			{/if}
			{#if highlightStore.searchQuery.trim()}
				matching <strong>"{highlightStore.searchQuery.trim()}"</strong>
			{/if}
		</span>
		{#if highlightStore.selectedPlatform !== 'All' || highlightStore.selectedTech !== 'All' || highlightStore.searchQuery.trim()}
			<button type="button" class="reset-link" onclick={() => highlightStore.resetFilters()}>
				Reset all filters
			</button>
		{:else}
			<span class="archive-span">ARCHIVE / 2023 TO PRESENT</span>
		{/if}
	</div>

	{#if filteredProjects.length === 0}
		<div class="workbench-empty-state" role="status">
			<p class="empty-code">[STATE: NO_MATCHING_PROJECTS]</p>
			<h3>No projects match this filter combination.</h3>
			<p>
				None of the 6 shipped projects combine
				<strong>{highlightStore.selectedPlatform}</strong> platform with
				<strong>{highlightStore.selectedTech}</strong>
				{#if highlightStore.searchQuery.trim()}
					and search term <strong>"{highlightStore.searchQuery.trim()}"</strong>
				{/if}. Reset the filters to inspect the full catalogue.
			</p>
			<button type="button" class="button-ink" onclick={() => highlightStore.resetFilters()}>
				Reset workbench filters
			</button>
		</div>
	{:else}
		{#if activeInspectorProject}
			<div
				class="inspector-stage scroll-reveal"
				id="inspector-stage"
				aria-label="Interactive project inspector"
			>
				<div class="inspector-selector" role="tablist" aria-label="Select a project to inspect">
					{#each filteredProjects as item, idx}
						{@const isCurrent = item.id === activeInspectorProject.id}
						<button
							type="button"
							role="tab"
							id="tab-{item.id}"
							tabindex={isCurrent ? 0 : -1}
							aria-selected={isCurrent}
							aria-controls="panel-{item.id}"
							class="selector-tab"
							class:selected={isCurrent}
							onclick={() => selectForInspection(item.id)}
							onkeydown={(event) => handleTabKeydown(event, idx)}
						>
							<span class="tab-num">0{idx + 1}</span>
							<span class="tab-title">{item.name}</span>
							<span class="tab-plat">{item.platform}</span>
						</button>
					{/each}
				</div>

				{#key activeInspectorProject.id}
					<div
						class="inspector-detail"
						role="tabpanel"
						id="panel-{activeInspectorProject.id}"
						aria-labelledby="tab-{activeInspectorProject.id}"
					>
						<div
							class="inspector-media"
							class:is-mobile-frame={activeInspectorProject.platform === 'Mobile'}
						>
							{#if previewStatus === 'loading'}
								<div class="media-status" role="status">
									<span>Loading preview asset for {activeInspectorProject.name}...</span>
								</div>
							{/if}
							{#if previewStatus === 'error'}
								<div class="media-status media-error" role="alert">
									<p>Preview image for {activeInspectorProject.name} could not be loaded.</p>
									<button type="button" class="toolbar-btn" onclick={retryPreviewImage}>
										Retry loading preview
									</button>
								</div>
							{:else}
								<img
									src={activeInspectorProject.image}
									alt={activeInspectorProject.imageAlt}
									width="1000"
									height="1000"
									onload={() => (previewStatus = 'ready')}
									onerror={() => (previewStatus = 'error')}
								/>
							{/if}
						</div>

						<div class="inspector-specs">
							<div class="spec-meta-row">
								<span class="spec-badge">{activeInspectorProject.type}</span>
								<span class="spec-arch">{activeInspectorProject.architecture}</span>
							</div>

							<h3>{activeInspectorProject.name}</h3>
							<p class="inspector-desc">{activeInspectorProject.description}</p>

							<div class="inspector-stack-row">
								<span class="stack-caption">Click a stack tag to filter matching projects:</span>
								<div class="stack-chips">
									{#each activeInspectorProject.tags as tag}
										<button
											type="button"
											class="tag-chip"
											class:active={highlightStore.selectedTech.toLowerCase() === tag.toLowerCase()}
											aria-pressed={highlightStore.selectedTech.toLowerCase() === tag.toLowerCase()}
											onclick={() => highlightStore.toggleTech(tag)}
										>
											{tag}
										</button>
									{/each}
								</div>
							</div>

							<div class="inspector-actions">
								<a
									class="button-ink"
									href={activeInspectorProject.url}
									target="_blank"
									rel="noopener noreferrer"
								>
									<span>{activeInspectorProject.label}</span>
									<span aria-hidden="true">↗</span>
								</a>
								{#if activeInspectorProject.repo}
									<a
										class="text-link"
										href={activeInspectorProject.repo}
										target="_blank"
										rel="noopener noreferrer"
									>
										<span>Inspect source repository</span>
										<span aria-hidden="true">↗</span>
									</a>
								{/if}
							</div>
						</div>
					</div>
				{/key}
			</div>
		{/if}

		<div class="catalogue-grid">
			{#each filteredProjects as project, index (project.id)}
				<article
					class="catalogue-item scroll-reveal"
					class:is-flagship={project.featured && filteredProjects.length > 1}
					class:is-mobile-card={project.platform === 'Mobile'}
					class:is-inspected={activeInspectorProject?.id === project.id}
				>
					<div class="item-meta">
						<div class="item-meta-title">
							<span class="project-number">0{index + 1}</span>
							<span class="project-type">{project.type}</span>
						</div>
						<button
							type="button"
							class="inspect-trigger"
							aria-pressed={activeInspectorProject?.id === project.id}
							onclick={() => selectForInspection(project.id, true)}
						>
							<span>{activeInspectorProject?.id === project.id ? 'Inspecting' : 'Inspect'}</span>
							<span aria-hidden="true">↑</span>
						</button>
					</div>

					<div class="item-body">
						<div class="item-image" class:mobile-thumb={project.platform === 'Mobile'}>
							<img
								src={project.image}
								alt={project.imageAlt}
								width="800"
								height="600"
								loading="lazy"
							/>
						</div>

						<div class="item-copy">
							<p class="item-arch">{project.architecture}</p>
							<h3>{project.name}</h3>
							<p class="item-description">{project.description}</p>

							<div class="project-stack" aria-label={`${project.name} technology stack`}>
								<span class="stack-caption">Stack</span>
								<div class="stack-values">
									{#each project.stack as technology}
										{#if technology.url}
											<a
												class="stack-value"
												href={technology.url}
												target="_blank"
												rel="noopener noreferrer"
											>
												<span>{technology.name}</span>
												<span aria-hidden="true">↗</span>
											</a>
										{:else}
											<span class="stack-value">{technology.name}</span>
										{/if}
									{/each}
								</div>
							</div>

							<div class="item-actions">
								<a class="item-link" href={project.url} target="_blank" rel="noopener noreferrer">
									<span>{project.label}</span>
									<span aria-hidden="true">↗</span>
								</a>
								{#if project.repo}
									<a
										class="item-link item-link-secondary"
										href={project.repo}
										target="_blank"
										rel="noopener noreferrer"
									>
										<span>View source on GitHub</span>
										<span aria-hidden="true">↗</span>
									</a>
								{/if}
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</section>

<style>
	.workbench-top {
		display: flex;
		justify-content: space-between;
		align-items: end;
		flex-wrap: wrap;
		gap: var(--space-lg);
	}

	.workbench-toolbar {
		display: flex;
		align-items: stretch;
		flex-wrap: wrap;
		gap: var(--space-sm);
		min-inline-size: 0;
	}

	.platform-filter-group {
		display: flex;
		flex-wrap: wrap;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		overflow: clip;
		background: var(--color-paper-2);
	}

	.toolbar-btn {
		flex: 1 1 auto;
		min-block-size: 2.75rem;
		padding: var(--space-2xs) var(--space-md);
		border: 0;
		border-inline-end: var(--rule-thin) solid var(--color-rule);
		background: transparent;
		color: var(--color-ink-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		cursor: pointer;
		white-space: nowrap;
		transition:
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out);
	}

	.toolbar-btn:last-child {
		border-inline-end: 0;
	}

	.toolbar-btn:hover {
		background: var(--color-paper-3);
		color: var(--color-ink);
	}

	.toolbar-btn.active {
		background: var(--color-accent);
		color: var(--color-accent-ink);
	}

	.search-field {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		padding-inline: var(--space-sm);
		min-block-size: 2.75rem;
		min-inline-size: 0;
		flex: 1 1 16rem;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
	}

	.search-label {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-ink-3);
		flex-shrink: 0;
	}

	/* 1rem (16px) prevents unwanted iOS Safari auto-zoom on focus */
	.search-field input {
		flex: 1;
		min-inline-size: 0;
		inline-size: 100%;
		border: 0;
		background: transparent;
		color: var(--color-ink);
		font-family: var(--font-body);
		font-size: 1rem;
		padding-block: var(--space-2xs);
	}

	.search-field input:focus {
		outline: none;
	}

	.search-field:focus-within {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
	}

	.search-clear {
		min-block-size: 2.25rem;
		padding-inline: var(--space-xs);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		cursor: pointer;
		flex-shrink: 0;
	}

	.filter-summary-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-md);
		margin-block-start: var(--space-lg);
		padding: var(--space-xs) var(--space-md);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-2);
	}

	.summary-text {
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.archive-span {
		color: var(--color-ink-3);
		letter-spacing: 0.05em;
	}

	.reset-link {
		min-block-size: 2.75rem;
		padding-inline: var(--space-xs);
		border: 0;
		background: transparent;
		color: var(--color-accent);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.3em;
		cursor: pointer;
	}

	.workbench-empty-state {
		margin-block-start: var(--space-lg);
		padding: clamp(var(--space-md), 4vw, var(--space-xl));
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-sm);
	}

	.empty-code {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-accent);
		font-weight: 600;
	}

	.workbench-empty-state h3 {
		font-size: var(--text-xl);
		font-weight: 700;
	}

	.workbench-empty-state p {
		max-inline-size: 56ch;
		color: var(--color-ink-2);
	}

	.inspector-stage {
		margin-block-start: var(--space-lg);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper-2);
		overflow: clip;
		scroll-margin-top: 5.25rem;
	}

	.inspector-selector {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr));
		border-block-end: var(--rule-thin) solid var(--color-rule);
		background: var(--color-paper);
	}

	.selector-tab {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		min-block-size: 3.15rem;
		min-inline-size: 0;
		padding: var(--space-xs) var(--space-sm);
		border: 0;
		border-inline-end: var(--rule-thin) solid var(--color-rule-subtle);
		border-block-end: var(--rule-thin) solid var(--color-rule-subtle);
		background: transparent;
		color: var(--color-ink-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		text-align: start;
		cursor: pointer;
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

	.selector-tab:hover,
	.selector-tab:focus-visible {
		background: var(--color-paper-2);
		color: var(--color-ink);
	}

	.selector-tab.selected {
		background: var(--color-accent);
		color: var(--color-accent-ink);
		font-weight: 600;
	}

	.tab-num {
		opacity: 0.8;
		flex-shrink: 0;
	}

	/* Full project title stays readable without ellipsis truncation */
	.tab-title {
		flex: 1;
		min-inline-size: 0;
		line-height: 1.25;
		overflow-wrap: break-word;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.selector-tab:hover:not(.selected) .tab-title {
			translate: 2px 0;
		}
	}

	.tab-plat {
		font-size: 0.72rem;
		text-transform: uppercase;
		padding: 0.1rem 0.4rem;
		border-radius: var(--radius-control);
		border: var(--rule-thin) solid currentColor;
		flex-shrink: 0;
	}

	.inspector-detail {
		display: grid;
		grid-template-columns: minmax(16rem, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(var(--space-md), 3.5vw, var(--space-xl));
		padding: clamp(var(--space-md), 3vw, var(--space-lg));
		align-items: center;
	}

	@keyframes inspector-swap {
		from {
			opacity: 0;
			translate: 0 0.5rem;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.inspector-detail {
			animation: inspector-swap var(--dur-standard) var(--ease-out) both;
		}
	}

	.inspector-media {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-md);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper);
		min-block-size: 15rem;
		min-inline-size: 0;
		overflow: clip;
		transition: border-color var(--dur-short) var(--ease-out);
	}

	.inspector-detail:hover .inspector-media {
		border-color: var(--color-accent);
	}

	.inspector-media img {
		display: block;
		inline-size: 100%;
		max-block-size: 18rem;
		object-fit: contain;
		border-radius: var(--radius-control);
		scale: 1;
		transition: scale var(--dur-long) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			scale: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.inspector-media:hover img {
			scale: 1.03;
		}
	}

	.inspector-media.is-mobile-frame img {
		max-inline-size: 14rem;
		max-block-size: 14rem;
		border-radius: 1.25rem;
	}

	.media-status {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		padding: var(--space-md);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-2);
		text-align: center;
	}

	.inspector-specs {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		min-inline-size: 0;
	}

	.spec-meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2xs) var(--space-sm);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.spec-badge {
		color: var(--color-accent);
		font-weight: 600;
		text-transform: uppercase;
	}

	.spec-arch {
		color: var(--color-ink-3);
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.inspector-specs h3 {
		font-size: clamp(1.65rem, 1.25rem + 1.8vw, 2.5rem);
		font-weight: 700;
		line-height: 1.08;
		letter-spacing: -0.028em;
	}

	.inspector-desc {
		max-inline-size: 62ch;
		color: var(--color-ink-2);
		font-size: var(--text-md);
		line-height: 1.65;
	}

	.inspector-stack-row {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding-block-start: var(--space-xs);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
	}

	.stack-chips {
		display: flex;
		flex-wrap: wrap;
		flex-wrap: balance;
		gap: var(--space-2xs);
	}

	.tag-chip {
		min-block-size: 2.75rem;
		padding: var(--space-2xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 500;
		cursor: pointer;
		translate: 0 0;
		scale: 1;
		transition:
			border-color var(--dur-short) var(--ease-out),
			background-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.tag-chip:hover,
	.tag-chip:focus-visible {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	@media (hover: hover) and (pointer: fine) {
		.tag-chip:hover {
			translate: 0 -1px;
		}
	}

	.tag-chip.active {
		background: var(--color-accent);
		border-color: var(--color-accent);
		color: var(--color-accent-ink);
		font-weight: 600;
	}

	.inspector-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: safe center;
		gap: var(--space-sm) var(--space-md);
		padding-block-start: var(--space-xs);
	}

	.catalogue-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-lg);
		margin-block-start: var(--space-xl);
	}

	.catalogue-item {
		display: flex;
		flex-direction: column;
		min-inline-size: 0;
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-card);
		background: var(--color-paper);
		overflow: clip;
		translate: 0 0;
		scale: 1;
		transition:
			border-color var(--dur-short) var(--ease-out),
			translate var(--dur-standard) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.catalogue-item:hover {
			border-color: var(--color-accent);
			translate: 0 -3px;
		}
	}

	.catalogue-item.is-inspected {
		border-color: var(--color-accent);
		border-width: var(--rule-heavy);
	}

	.catalogue-item.is-flagship {
		grid-column: 1 / -1;
	}

	.catalogue-item.is-flagship .item-body {
		display: grid;
		grid-template-columns: minmax(18rem, 0.95fr) minmax(0, 1.05fr);
		gap: var(--space-lg);
		align-items: center;
	}

	.item-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-sm);
		padding: var(--space-xs) var(--space-md);
		border-block-end: var(--rule-thin) solid var(--color-rule);
		background: var(--color-paper-2);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.item-meta-title {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: var(--space-xs);
		min-inline-size: 0;
		flex: 1 1 12rem;
	}

	.project-number {
		color: var(--color-ink-3);
		font-weight: 600;
		flex-shrink: 0;
	}

	/* Never truncate project type with ellipsis */
	.project-type {
		color: var(--color-accent);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		line-height: 1.35;
		min-inline-size: 0;
		overflow-wrap: break-word;
	}

	.inspect-trigger {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3xs);
		min-block-size: 2.75rem;
		padding: var(--space-3xs) var(--space-sm);
		border: var(--rule-thin) solid var(--color-rule);
		border-radius: var(--radius-control);
		background: var(--color-paper);
		color: var(--color-ink);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		cursor: pointer;
		flex-shrink: 0;
		translate: 0 0;
		scale: 1;
		transition:
			background-color var(--dur-short) var(--ease-out),
			border-color var(--dur-short) var(--ease-out),
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.inspect-trigger span[aria-hidden='true'] {
		display: inline-block;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.inspect-trigger:hover,
	.inspect-trigger:focus-visible {
		border-color: var(--color-accent);
		color: var(--color-accent);
		background: var(--color-paper-3);
	}

	.inspect-trigger:hover span[aria-hidden='true'],
	.inspect-trigger:focus-visible span[aria-hidden='true'],
	.inspect-trigger:active span[aria-hidden='true'] {
		translate: 0 -2px;
	}

	.inspect-trigger[aria-pressed='true'] {
		background: var(--color-accent);
		border-color: var(--color-accent);
		color: var(--color-accent-ink);
	}

	.item-body {
		padding: clamp(var(--space-sm), 2.5vw, var(--space-md));
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		flex: 1;
		min-inline-size: 0;
	}

	.item-image {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-sm);
		background: var(--color-paper-2);
		border: var(--rule-thin) solid var(--color-rule-subtle);
		border-radius: var(--radius-control);
		overflow: clip;
		transition: border-color var(--dur-short) var(--ease-out);
	}

	.catalogue-item:hover .item-image {
		border-color: var(--color-accent);
	}

	.item-image img {
		display: block;
		inline-size: 100%;
		max-block-size: 13rem;
		aspect-ratio: 16 / 9;
		object-fit: contain;
		scale: 1;
		transition: scale var(--dur-long) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			scale: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.catalogue-item:hover .item-image img {
			scale: 1.03;
		}
	}

	.item-image.mobile-thumb img {
		max-block-size: 10.5rem;
		aspect-ratio: 1 / 1;
		border-radius: 1rem;
	}

	.item-copy {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		flex: 1;
		min-inline-size: 0;
	}

	.item-arch {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-3);
	}

	.item-copy h3 {
		font-size: clamp(1.4rem, 1.15rem + 1vw, 1.95rem);
		font-weight: 700;
		line-height: 1.12;
		letter-spacing: -0.025em;
	}

	.item-description {
		color: var(--color-ink-2);
		font-size: var(--text-md);
		line-height: 1.65;
	}

	.project-stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-2xs);
		margin-block-start: auto;
		padding-block-start: var(--space-sm);
		border-block-start: var(--rule-thin) solid var(--color-rule-subtle);
	}

	.stack-caption {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--color-ink-3);
	}

	.stack-values {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2xs) var(--space-sm);
	}

	.stack-value {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3xs);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-ink-2);
		text-decoration: none;
		overflow-wrap: break-word;
		translate: 0 0;
		transition:
			color var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	a.stack-value span[aria-hidden='true'] {
		display: inline-block;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	a.stack-value:hover,
	a.stack-value:focus-visible {
		color: var(--color-accent);
		text-decoration: underline;
	}

	a.stack-value:hover span[aria-hidden='true'],
	a.stack-value:focus-visible span[aria-hidden='true'],
	a.stack-value:active span[aria-hidden='true'] {
		translate: 2px -2px;
	}

	.item-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: safe center;
		gap: var(--space-xs) var(--space-md);
		padding-block-start: var(--space-xs);
	}

	.item-link {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3xs);
		min-block-size: 2.75rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		text-decoration: underline;
		text-decoration-color: var(--color-accent);
		text-underline-offset: 0.35em;
		overflow-wrap: break-word;
		translate: 0 0;
		scale: 1;
		transition:
			color var(--dur-short) var(--ease-out),
			text-underline-offset var(--dur-short) var(--ease-out),
			translate var(--dur-short) var(--ease-spring),
			scale var(--dur-fast) var(--ease-out);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
			scale: none;
		}
	}

	.item-link span[aria-hidden='true'] {
		display: inline-block;
		translate: 0 0;
		transition: translate var(--dur-short) var(--ease-spring);
		@media (prefers-reduced-motion: reduce) {
			translate: none;
		}
	}

	.item-link:hover,
	.item-link:focus-visible {
		color: var(--color-accent);
		text-underline-offset: 0.5em;
	}

	.item-link:hover span[aria-hidden='true'],
	.item-link:focus-visible span[aria-hidden='true'],
	.item-link:active span[aria-hidden='true'] {
		translate: 2px -2px;
	}

	.item-link-secondary {
		color: var(--color-ink-2);
		font-weight: 500;
	}

	@media (max-width: 64rem) {
		.inspector-detail {
			grid-template-columns: 1fr;
		}
		.catalogue-item.is-flagship .item-body {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 50rem) {
		.catalogue-grid {
			grid-template-columns: 1fr;
		}
		.workbench-toolbar {
			inline-size: 100%;
		}
		.platform-filter-group {
			inline-size: 100%;
		}
	}

	@media (max-width: 28rem) {
		.inspector-actions {
			flex-direction: column;
			align-items: stretch;
		}
		.inspector-actions .button-ink,
		.inspector-actions .text-link {
			justify-content: center;
			inline-size: 100%;
		}
	}
</style>
