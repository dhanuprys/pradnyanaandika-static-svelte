<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href = undefined,
		type = 'button',
		variant = 'primary',
		class: className = '',
		children,
		...rest
	}: {
		href?: string;
		type?: 'button' | 'submit' | 'reset';
		variant?: 'primary' | 'secondary' | 'text';
		class?: string;
		children: Snippet;
		[key: string]: unknown;
	} = $props();

	const baseClasses =
		'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';

	const variantClasses = {
		primary: 'bg-blue px-6 text-white hover:bg-blue-dark',
		secondary: 'bg-mist px-6 text-ink hover:bg-rule',
		text: 'px-2 text-ink hover:text-blue'
	};

	let classes = $derived(`${baseClasses} ${variantClasses[variant]} ${className}`);
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a {href} class={classes} {...rest}>
		{@render children()}
	</a>
{:else}
	<button {type} class={classes} {...rest}>
		{@render children()}
	</button>
{/if}
