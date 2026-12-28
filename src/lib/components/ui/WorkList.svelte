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
	let { items }: { items: WorkItem[] } = $props();
</script>

<ol class="border-t border-rule">
	{#each items as item (item.id)}
		<li
			class="grid gap-x-8 gap-y-2 border-b border-rule py-7 md:grid-cols-[5rem_minmax(0,1fr)_12rem]"
		>
			<div class="text-ink-soft tabular-nums md:pt-0.5">{item.date}</div>
			<div class="max-w-2xl">
				<h3 class="text-xl leading-snug font-medium sm:text-2xl">{item.title}</h3>
				{#if item.description}
					<p class="mt-2 leading-relaxed text-ink-soft">{item.description}</p>
				{/if}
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
			<p class="text-ink-soft md:pt-0.5">{item.source}</p>
		</li>
	{/each}
</ol>
