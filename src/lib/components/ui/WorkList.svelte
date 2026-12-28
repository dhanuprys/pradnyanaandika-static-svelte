<script lang="ts" module>
	export interface WorkItem {
		id: string;
		/** Year or date shown in the margin column */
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
		<li class="grid gap-x-8 gap-y-2 border-b border-rule py-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
			<div class="text-base text-ink-soft tabular-nums sm:pt-1">{item.date}</div>
			<div class="max-w-3xl">
				<h3 class="text-xl leading-snug font-semibold sm:text-2xl">{item.title}</h3>
				<p class="mt-2 text-base text-ink-soft">{item.source}</p>
				{#if item.description}
					<p class="mt-3 text-base leading-relaxed">{item.description}</p>
				{/if}
				{#if item.href}
					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a
						href={item.href}
						target={item.href.startsWith('http') ? '_blank' : undefined}
						rel={item.href.startsWith('http') ? 'noopener noreferrer external' : undefined}
						aria-label={`${item.linkLabel ?? 'Selengkapnya'}: ${item.title}`}
						class="mt-2 inline-flex min-h-11 items-center font-medium text-cloth underline underline-offset-4 hover:decoration-2"
					>
						{item.linkLabel ?? 'Selengkapnya'}
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{/if}
			</div>
		</li>
	{/each}
</ol>
