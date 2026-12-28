<script lang="ts">
	import CartDrawer from '$lib/components/store/CartDrawer.svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ShoppingCart, Menu, X } from '@lucide/svelte';
	import { slide } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import { cart } from '$lib/stores/cart.svelte';

	const navLinks = [
		{ name: 'Tentang', href: '/about' },
		{ name: 'Portofolio', href: '/portofolio' },
		{ name: 'Store', href: '/store' },
		{ name: 'Blog', href: '/blogs' },
		{ name: 'Kontak', href: '/contact' }
	] as const;

	let isMenuOpen = $state(false);
	let isCartOpen = $state(false);

	function isActive(href: string) {
		return page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	}
</script>

<header class="sticky top-0 z-40 border-b border-rule bg-paper text-ink">
	<div class="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
		<a href={resolve('/')} class="flex min-h-11 items-center gap-2.5">
			<svg class="h-7 w-7 text-cloth" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
				<path d="M12 9l-4 8h8l-4-8z" />
			</svg>
			<span class="font-display text-xl font-semibold">Andika Academy</span>
		</a>

		<div class="flex items-center gap-1 md:gap-6">
			<nav class="hidden gap-7 md:flex" aria-label="Navigasi utama">
				{#each navLinks as link (link.href)}
					<a
						href={resolve(link.href)}
						aria-current={isActive(link.href) ? 'page' : undefined}
						class="inline-flex min-h-11 items-center text-base underline-offset-8 hover:text-cloth hover:underline
						{isActive(link.href) ? 'font-medium text-cloth underline decoration-2' : ''}"
					>
						{link.name}
					</a>
				{/each}
			</nav>

			<button
				type="button"
				onclick={() => (isCartOpen = true)}
				aria-label={cart.totalItems > 0
					? `Keranjang Belanja, ${cart.totalItems} item`
					: 'Keranjang Belanja'}
				class="flex min-h-11 min-w-11 items-center justify-center gap-1.5 hover:text-cloth"
			>
				<ShoppingCart class="h-5 w-5" />
				{#if cart.totalItems > 0}
					<span class="text-base font-semibold tabular-nums">{cart.totalItems}</span>
				{/if}
			</button>

			<button
				type="button"
				class="flex h-11 w-11 items-center justify-center hover:text-cloth md:hidden"
				onclick={() => (isMenuOpen = !isMenuOpen)}
				aria-expanded={isMenuOpen}
				aria-controls="menu-seluler"
				aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
			>
				{#if isMenuOpen}
					<X class="h-6 w-6" />
				{:else}
					<Menu class="h-6 w-6" />
				{/if}
			</button>
		</div>
	</div>

	{#if isMenuOpen}
		<nav
			id="menu-seluler"
			aria-label="Navigasi utama"
			class="border-t border-rule px-4 py-2 md:hidden"
			transition:slide={{ duration: prefersReducedMotion.current ? 0 : 200 }}
		>
			{#each navLinks as link (link.href)}
				<a
					href={resolve(link.href)}
					onclick={() => (isMenuOpen = false)}
					aria-current={isActive(link.href) ? 'page' : undefined}
					class="flex min-h-12 items-center text-lg
					{isActive(link.href) ? 'font-medium text-cloth underline underline-offset-4' : ''}"
				>
					{link.name}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<CartDrawer isOpen={isCartOpen} onClose={() => (isCartOpen = false)} />
