<script lang="ts">
	import { ArrowUp } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fade } from 'svelte/transition';

	let isVisible = $state(false);

	function handleScroll() {
		if (typeof window !== 'undefined') {
			isVisible = window.scrollY > 300;
		}
	}

	function scrollToTop() {
		if (typeof window !== 'undefined') {
			window.scrollTo({ top: 0, behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
		}
	}

	onMount(() => {
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

{#if isVisible}
	<button
		onclick={scrollToTop}
		transition:fade={{ duration: 200 }}
		class="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-xs border border-ink-soft bg-paper text-ink transition-colors hover:border-cloth hover:text-cloth"
		aria-label="Kembali ke atas"
	>
		<ArrowUp class="h-6 w-6" />
	</button>
{/if}
