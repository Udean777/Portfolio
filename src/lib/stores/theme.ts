import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Theme = 'dark' | 'light';

function getSystemTheme(): Theme {
	if (!browser) return 'light';
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride(): Theme | null {
	if (!browser) return null;
	try {
		const stored = localStorage.getItem('color-scheme') || localStorage.getItem('newspaper-theme');
		if (stored === 'dark' || stored === 'light') return stored;
	} catch {
		return null;
	}
	return null;
}

function resolveCurrentTheme(): Theme {
	return getStoredOverride() ?? getSystemTheme();
}

function createThemeStore() {
	const { subscribe, set } = writable<Theme>('light');

	function syncDOM(override: Theme | null) {
		if (!browser) return;
		const resolved = override ?? getSystemTheme();
		const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
		if (meta) {
			meta.content = override ?? 'light dark';
		}
		document.documentElement.setAttribute('data-theme', resolved);
		set(resolved);
	}

	function init() {
		if (!browser) return;
		syncDOM(getStoredOverride());

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleMediaChange = () => {
			if (!getStoredOverride()) {
				syncDOM(null);
			}
		};
		mediaQuery.addEventListener('change', handleMediaChange);

		const handleStorage = (event: StorageEvent) => {
			if (event.key === 'color-scheme' || event.key === null) {
				syncDOM(getStoredOverride());
			}
		};
		window.addEventListener('storage', handleStorage);
	}

	function toggle() {
		if (!browser) return;
		const currentRendered = resolveCurrentTheme();
		const target: Theme = currentRendered === 'dark' ? 'light' : 'dark';
		const system = getSystemTheme();

		try {
			localStorage.removeItem('newspaper-theme');
			if (target === system) {
				localStorage.removeItem('color-scheme');
				syncDOM(null);
			} else {
				localStorage.setItem('color-scheme', target);
				syncDOM(target);
			}
		} catch {
			syncDOM(target);
		}
	}

	return { subscribe, init, toggle };
}

export const themeStore = createThemeStore();
