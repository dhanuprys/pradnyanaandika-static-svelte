<script lang="ts">
	import { resolve } from '$app/paths';
	import Terraces from '$lib/components/art/Terraces.svelte';
	import { reveal } from '$lib/motion';

	let { title, label = 'Hubungi Andika' }: { title: string; label?: string } = $props();
</script>

<section class="py-24 lg:py-32">
	<div
		{@attach reveal}
		data-motion
		class="relative isolate overflow-hidden rounded-xl bg-ink px-6 pt-14 pb-56 text-white sm:px-12 lg:px-16 lg:py-24"
	>
		<Terraces
			class="absolute right-0 bottom-0 -z-10 h-48 w-full mask-t-from-60% text-blue-pale/60 lg:h-full lg:w-2/5 lg:mask-t-from-100% lg:mask-l-from-50%"
		/>
		<h2
			class="max-w-4xl text-3xl leading-[1.08] font-medium tracking-[-0.03em] min-[22.5rem]:text-4xl sm:text-5xl lg:max-w-[58%] lg:text-6xl"
		>
			{title}
		</h2>
		<a
			href={resolve('/contact')}
			class="mt-10 inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-medium text-ink transition-colors hover:bg-blue-pale focus-visible:outline-white"
		>
			{label}
		</a>
	</div>
</section>
