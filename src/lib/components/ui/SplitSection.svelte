<script lang="ts">
	import type { Snippet } from 'svelte';
	import RicePlant, { type RiceStage } from '$lib/components/art/RicePlant.svelte';
	import { reveal } from '$lib/motion';

	let {
		title,
		stage,
		aside,
		children
	}: { title: string; stage?: RiceStage; aside?: Snippet; children: Snippet } = $props();
</script>

<section class="grid gap-10 pt-24 lg:grid-cols-2 lg:gap-16 lg:pt-32">
	<div
		class={[
			'lg:sticky lg:top-28 lg:self-start',
			stage && 'grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 min-[24rem]:gap-x-6 lg:block'
		]}
	>
		<div>
			<h2
				{@attach reveal}
				data-motion
				class="text-3xl leading-tight font-medium tracking-[-0.03em] min-[22.5rem]:text-4xl sm:text-5xl"
			>
				{title}
			</h2>
			{#if aside}
				<div {@attach reveal} data-motion class="mt-4 max-w-md lg:mt-6">{@render aside()}</div>
			{/if}
		</div>
		{#if stage}
			<RicePlant {stage} class="w-20 min-[24rem]:w-28 sm:w-40 lg:mt-10 lg:w-72" />
		{/if}
	</div>
	<div class="min-w-0">{@render children()}</div>
</section>
