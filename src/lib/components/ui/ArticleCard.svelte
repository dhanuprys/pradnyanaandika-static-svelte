<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';

	let {
		image,
		category,
		title,
		date,
		href = '/',
		class: className = ''
	}: {
		image: string;
		category: string;
		title: string;
		date: string;
		href?: string;
		class?: string;
	} = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a
	{href}
	class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl {className}"
>
	<div class="aspect-video w-full overflow-hidden bg-slate-100">
		<img
			src={image}
			alt={title}
			class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
		/>
	</div>
	<div class="flex flex-1 flex-col p-5">
		<div class="mb-3 flex items-center justify-between text-xs">
			<span class="rounded-md bg-blue-50 px-2.5 py-0.5 font-bold text-blue-700">{category}</span>
			<span class="text-slate-500 font-medium">{date}</span>
		</div>
		<h3
			class="mb-4 line-clamp-2 text-base leading-snug font-bold text-slate-900 transition-colors group-hover:text-blue-600 sm:text-lg"
		>
			{title}
		</h3>
		<div class="mt-auto flex items-center text-xs font-bold text-blue-600 sm:text-sm">
			Baca Artikel <ArrowRight
				class="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1"
			/>
		</div>
	</div>
</a>
