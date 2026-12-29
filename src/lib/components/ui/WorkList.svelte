<script lang="ts" module>
	export interface WorkItem {
		id: string;
		/** Year or date shown in the first column */
		date: string;
		title: string;
		/** Funder, journal, registration number or partner */
		source: string;
		description?: string;
		href?: string;
		linkLabel?: string;
	}
</script>

<script lang="ts">
	import { reveal } from '$lib/motion';

	let { items, wideDates = false }: { items: WorkItem[]; wideDates?: boolean } = $props();
</script>

<div class="@container">
	<ol class="border-t border-rule">
		{#each items as item (item.id)}
			<li
				{@attach reveal}
				data-motion
				class="grid gap-x-8 gap-y-2 border-b border-rule py-7
				{wideDates ? '@lg:grid-cols-[7.5rem_minmax(0,1fr)]' : '@lg:grid-cols-[5rem_minmax(0,1fr)]'}"
			>
				<div class="text-ink-soft tabular-nums @lg:pt-0.5">{item.date}</div>
				<div class="max-w-2xl">
					<h3 class="text-xl leading-snug font-medium text-pretty sm:text-2xl">{item.title}</h3>
					{#if item.description}
						<p class="mt-2 leading-relaxed text-ink-soft">{item.description}</p>
					{/if}
					<p class="mt-2 text-ink-soft">{item.source}</p>
					{#if item.href}
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<a
							href={item.href}
							target={item.href.startsWith('http') ? '_blank' : undefined}
							rel={item.href.startsWith('http') ? 'noopener noreferrer external' : undefined}
							aria-label={`${item.linkLabel ?? 'Selengkapnya'}: ${item.title}`}
							class="mt-1 inline-flex min-h-11 items-center font-medium transition-colors hover:text-blue"
						>
							{item.linkLabel ?? 'Selengkapnya'}
						</a>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					{/if}
				</div>
			</li>
		{/each}
	</ol>
</div>
