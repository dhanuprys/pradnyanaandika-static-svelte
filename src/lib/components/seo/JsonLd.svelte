<script lang="ts">
	let { items }: { items: object[] } = $props();

	// Escaping "<" keeps a closing tag inside the text from ending the block early
	const json = $derived(
		JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${json}${'<'}/script>`}
</svelte:head>
