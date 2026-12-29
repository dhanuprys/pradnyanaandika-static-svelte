<script lang="ts">
	let {
		label,
		options,
		value = $bindable()
	}: { label: string; options: { id: string; label: string }[]; value: string } = $props();
</script>

<div role="group" aria-label={label} class="flex flex-wrap gap-2">
	{#each options as option (option.id)}
		<button
			type="button"
			aria-pressed={value === option.id}
			onclick={() => (value = option.id)}
			class="min-h-11 rounded-lg px-4 font-medium transition-colors
			{value === option.id ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-rule'}"
		>
			{option.label}
		</button>
	{/each}
</div>
