<script lang="ts">
	function toggleDarkMode() {
		const dark = document.documentElement.classList.toggle('dark');
		localStorage.setItem('theme', dark ? 'dark' : 'light');
	}
</script>

<button type="button" aria-label="Toggle dark mode" class="icon-button" onclick={toggleDarkMode}>
	<svg
		width="22"
		height="22"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path class="dark:hidden" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
		<g class="hidden dark:block">
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
		</g>
	</svg>
</button>
