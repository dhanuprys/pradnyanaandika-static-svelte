<script lang="ts">
	import { Minus, Plus, X } from '@lucide/svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fly } from 'svelte/transition';
	import { resolve } from '$app/paths';
	import { getProductCategory } from '$cms';
	import { SITE_CONFIG } from '$cms/site';
	import ProductTile from '$lib/components/store/ProductTile.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { formatPrice } from '$lib/format';
	import { cart } from '$lib/stores/cart.svelte';

	let { isOpen, onClose }: { isOpen: boolean; onClose: () => void } = $props();

	const total = $derived(formatPrice(cart.totalPrice));

	// A native modal keeps focus inside, closes with Escape and restores focus after
	function openAsModal(dialog: HTMLDialogElement) {
		dialog.showModal();
		const closeFromBackdrop = (event: MouseEvent) => {
			if (event.target === dialog) dialog.close();
		};
		dialog.addEventListener('click', closeFromBackdrop);
		return () => dialog.removeEventListener('click', closeFromBackdrop);
	}

	function closeDrawer(event: Event) {
		(event.currentTarget as HTMLElement).closest('dialog')?.close();
	}

	function checkoutViaWhatsApp() {
		const summary = cart.items.map((item) => `- ${item.name} (${item.quantity}x)`).join('\n');
		const message = `Halo Andika, saya berminat untuk membeli produk berikut:\n\n${summary}\n\nTotal: ${total}\n\nMohon instruksi pembayarannya.`;
		window.open(`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank');
	}

	const stepperClass =
		'flex h-11 w-11 items-center justify-center transition-colors hover:text-blue disabled:opacity-40';
</script>

{#if isOpen}
	<dialog
		{@attach openAsModal}
		onclose={onClose}
		aria-labelledby="judul-keranjang"
		in:fly={{ x: 320, duration: prefersReducedMotion.current ? 0 : 200 }}
		class="fixed inset-y-0 right-0 left-auto h-dvh max-h-none w-full max-w-md bg-paper text-ink shadow-xl backdrop:bg-ink/40"
	>
		<div class="flex h-full flex-col">
			<div class="flex items-center justify-between py-4 pr-4 pl-6">
				<h2 id="judul-keranjang" class="text-2xl font-medium">Keranjang</h2>
				<button
					type="button"
					onclick={closeDrawer}
					aria-label="Tutup keranjang"
					class="flex h-11 w-11 items-center justify-center transition-colors hover:text-blue"
				>
					<X class="h-6 w-6" />
				</button>
			</div>

			{#if cart.items.length === 0}
				<div class="px-6 pt-10">
					<p class="text-xl font-medium">Keranjang Anda masih kosong.</p>
					<p class="mt-2 text-ink-soft">Pilih modul, template, atau kursus dari store.</p>
					<Button href={resolve('/store')} onclick={closeDrawer} class="mt-6">Buka store</Button>
				</div>
			{:else}
				<ul class="flex-1 overflow-y-auto px-6">
					{#each cart.items as item (item.id)}
						<li class="grid grid-cols-[6rem_minmax(0,1fr)] gap-5 border-t border-rule py-6">
							<ProductTile title={item.name} category={getProductCategory(item.id)} />
							<div>
								<h3 class="leading-snug font-medium">{item.name}</h3>
								<p class="mt-1 text-ink-soft">{formatPrice(item.price)}</p>
								<div class="mt-3 flex flex-wrap items-center justify-between gap-2">
									<div class="flex items-center rounded-lg bg-mist">
										<button
											type="button"
											onclick={() => cart.updateQuantity(item.id, -1)}
											disabled={item.quantity === 1}
											aria-label={`Kurangi jumlah ${item.name}`}
											class={stepperClass}
										>
											<Minus class="h-4 w-4" />
										</button>
										<span class="min-w-6 text-center font-medium tabular-nums">{item.quantity}</span
										>
										<button
											type="button"
											onclick={() => cart.updateQuantity(item.id, 1)}
											aria-label={`Tambah jumlah ${item.name}`}
											class={stepperClass}
										>
											<Plus class="h-4 w-4" />
										</button>
									</div>
									<button
										type="button"
										onclick={() => cart.remove(item.id)}
										aria-label={`Hapus ${item.name} dari keranjang`}
										class="min-h-11 text-ink-soft transition-colors hover:text-ink"
									>
										Hapus
									</button>
								</div>
							</div>
						</li>
					{/each}
				</ul>
				<div class="border-t border-rule px-6 py-6">
					<p class="flex items-baseline justify-between">
						<span>Total</span>
						<span class="text-2xl font-medium tracking-tight">{total}</span>
					</p>
					<Button onclick={checkoutViaWhatsApp} class="mt-5 w-full">Checkout via WhatsApp</Button>
					<p class="mt-3 text-sm text-ink-soft">
						Instruksi pembayaran dikirim lewat WhatsApp setelah pesanan diterima.
					</p>
				</div>
			{/if}
		</div>
	</dialog>
{/if}
