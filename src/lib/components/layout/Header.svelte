<script lang="ts">
	import CartDrawer from '$lib/components/store/CartDrawer.svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ShoppingCart, Menu, X } from '@lucide/svelte';
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import { scrollY } from 'svelte/reactivity/window';
	import { SITE_CONFIG } from '$cms/site';
	import { cart } from '$lib/stores/cart.svelte';
	import { cascade, pop } from '$lib/motion';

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

	// Reads the count, so it runs again whenever the cart changes
	function announceChange(badge: HTMLElement) {
		if (cart.totalItems > 0) pop(badge);
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape') isMenuOpen = false;
	}

	// The open menu covers the page, so close it when focus moves past the header
	function closeOnFocusLeave(event: FocusEvent & { currentTarget: HTMLElement }) {
		const next = event.relatedTarget;
		if (next instanceof Node && !event.currentTarget.contains(next)) isMenuOpen = false;
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

<header
	onfocusout={closeOnFocusLeave}
	class="sticky top-0 z-40 border-b bg-paper text-ink transition-colors
	{(scrollY.current ?? 0) > 8 || isMenuOpen ? 'border-rule' : 'border-transparent'}"
>
	<!-- Same two columns as the page, so the navigation starts where the content does -->
	<div
		class="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:gap-16 lg:px-8"
	>
		<a
			href={resolve('/')}
			onclick={() => (isMenuOpen = false)}
			class="flex min-h-11 items-center gap-2.5 justify-self-start"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
				<path d="M12 9l-4 8h8l-4-8z" />
			</svg>
			<span class="text-xl font-medium tracking-tight">Andika Academy</span>
		</a>

		<div class="flex items-center gap-1 md:gap-6 lg:justify-between">
			<nav class="hidden gap-6 md:flex xl:gap-8" aria-label="Navigasi utama">
				{#each navLinks as link (link.href)}
					<a
						href={resolve(link.href)}
						aria-current={isActive(link.href) ? 'page' : undefined}
						class="inline-flex min-h-11 items-center underline decoration-2 underline-offset-8 transition-colors
						{isActive(link.href)
							? 'text-ink decoration-blue'
							: 'text-ink-soft decoration-transparent hover:text-ink'}"
					>
						{link.name}
					</a>
				{/each}
			</nav>

			<div class="flex items-center gap-1">
				<button
					type="button"
					onclick={() => {
						isMenuOpen = false;
						isCartOpen = true;
					}}
					aria-label={cart.totalItems > 0
						? `Keranjang Belanja, ${cart.totalItems} item`
						: 'Keranjang Belanja'}
					class="relative -mr-2.5 flex h-11 w-11 items-center justify-center transition-colors hover:text-blue max-md:mr-0"
				>
					<ShoppingCart class="h-5.5 w-5.5" />
					{#if cart.totalItems > 0}
						<span
							{@attach announceChange}
							class="absolute top-0.5 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue px-1 text-xs font-medium text-white tabular-nums"
						>
							{cart.totalItems}
						</span>
					{/if}
				</button>

				<button
					type="button"
					class="-mr-2.5 flex h-11 w-11 items-center justify-center transition-colors hover:text-blue md:hidden"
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
	</div>

	{#if isMenuOpen}
		<nav
			id="menu-seluler"
			aria-label="Navigasi utama"
			class="absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col justify-between gap-10 overflow-y-auto bg-paper px-4 pt-6 pb-8 sm:px-6 md:hidden"
			transition:fade={{ duration: prefersReducedMotion.current ? 0 : 150 }}
		>
			<ul {@attach cascade}>
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={resolve(link.href)}
							onclick={() => (isMenuOpen = false)}
							aria-current={isActive(link.href) ? 'page' : undefined}
							class="flex min-h-16 items-center text-4xl font-medium tracking-[-0.03em]
							{isActive(link.href) ? 'text-blue' : ''}"
						>
							{link.name}
						</a>
					</li>
				{/each}
			</ul>
			<a
				href={SITE_CONFIG.contact.whatsappUrl}
				target="_blank"
				rel="noopener noreferrer external"
				class="inline-flex min-h-11 items-center text-ink-soft"
			>
				WhatsApp {SITE_CONFIG.contact.phone}
			</a>
		</nav>
	{/if}
</header>

<CartDrawer isOpen={isCartOpen} onClose={() => (isCartOpen = false)} />
