<script lang="ts">
	import type { Snippet } from 'svelte';
	import { intro } from '$lib/motion';

	let {
		title,
		lead,
		art,
		children
	}: { title: string; lead?: string; art?: Snippet; children?: Snippet } = $props();
</script>

<header
	{@attach intro}
	data-motion
	data-hero
	class={['pt-14 lg:pt-20', art && 'grid items-end gap-10 lg:grid-cols-2 lg:gap-16']}
>
	<div>
		<h1
			class="max-w-5xl text-5xl leading-[1.02] font-medium tracking-[-0.04em] sm:text-7xl lg:text-[5rem]"
		>
			{title}
		</h1>
		{#if lead}
			<p class="mt-7 max-w-2xl text-xl leading-relaxed text-ink-soft">{lead}</p>
		{/if}
		{@render children?.()}
	</div>
	{@render art?.()}
</header>
