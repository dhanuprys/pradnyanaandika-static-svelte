<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, lead, children }: { title: string; lead?: string; children?: Snippet } = $props();
</script>

<header class="pt-14 lg:pt-20">
	<h1
		class="max-w-5xl text-5xl leading-[1.02] font-medium tracking-[-0.04em] sm:text-7xl lg:text-[5rem]"
	>
		{title}
	</h1>
	{#if lead}
		<p class="mt-7 max-w-2xl text-xl leading-relaxed text-ink-soft">{lead}</p>
	{/if}
	{@render children?.()}
</header>
