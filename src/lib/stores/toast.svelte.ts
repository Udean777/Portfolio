class ToastStore {
	message = $state<string | null>(null);
	private timer: ReturnType<typeof setTimeout> | null = null;

	show(text: string, duration = 2800) {
		this.message = text;
		if (this.timer) clearTimeout(this.timer);
		if (duration > 0) {
			this.timer = setTimeout(() => {
				this.message = null;
				this.timer = null;
			}, duration);
		}
	}

	dismiss() {
		if (this.timer) {
			clearTimeout(this.timer);
			this.timer = null;
		}
		this.message = null;
	}
}

export const toast = new ToastStore();
