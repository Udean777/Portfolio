class HighlightStore {
	hoveredTech = $state<string | null>(null);
	selectedTech = $state<string>('All');
	selectedPlatform = $state<string>('All');
	searchQuery = $state<string>('');

	toggleTech(tech: string) {
		this.selectedTech = this.selectedTech === tech ? 'All' : tech;
	}

	resetFilters() {
		this.selectedTech = 'All';
		this.selectedPlatform = 'All';
		this.searchQuery = '';
	}
}

export const highlightStore = new HighlightStore();
