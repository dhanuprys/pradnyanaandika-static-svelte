<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, aside, children }: { title: string; aside?: Snippet; children: Snippet } = $props();
</script>

<section class="grid gap-10 pt-24 lg:grid-cols-2 lg:gap-16 lg:pt-32">
	<div class="lg:sticky lg:top-28 lg:self-start">
		<h2 class="text-4xl leading-tight font-medium tracking-[-0.03em] sm:text-5xl">{title}</h2>
		{#if aside}
			<div class="mt-4 max-w-md lg:mt-6">{@render aside()}</div>
		{/if}
	</div>
	<div class="min-w-0">{@render children()}</div>
</section>
