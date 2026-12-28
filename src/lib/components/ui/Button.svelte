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
		/** The foil variants are for use on cloth-colored surfaces only */
		variant?: 'primary' | 'outline' | 'foil' | 'foil-outline';
		class?: string;
		children: Snippet;
		[key: string]: unknown;
	} = $props();

	const baseClasses =
		'inline-flex min-h-11 items-center justify-center gap-2 rounded-xs border px-5 py-2.5 text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';

	const variantClasses = {
		primary: 'border-cloth bg-cloth text-white hover:border-cloth-dark hover:bg-cloth-dark',
		outline: 'border-ink-soft bg-paper text-ink hover:border-cloth hover:bg-board',
		foil: 'border-foil bg-foil text-ink hover:border-white hover:bg-white focus-visible:outline-foil',
		'foil-outline':
			'border-foil text-foil hover:border-white hover:text-white focus-visible:outline-foil'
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
