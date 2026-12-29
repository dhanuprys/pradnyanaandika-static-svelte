<script lang="ts">
	import { resolve } from '$app/paths';
	import { ACADEMIC_PROFILES, SITE_CONFIG, siteConfig, socialsConfig } from '$cms/site';

	const profiles = [
		{ name: 'Google Scholar', url: ACADEMIC_PROFILES.scholar },
		{ name: 'SINTA', url: ACADEMIC_PROFILES.sinta },
		{ name: 'ORCID', url: ACADEMIC_PROFILES.orcid }
	];
	const linkClass =
		'inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink sm:pointer-fine:min-h-9';
</script>

<footer class="border-t border-rule bg-paper text-ink">
	<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
		<div class="grid gap-10 lg:grid-cols-[2fr_3fr]">
			<div class="max-w-md">
				<p class="text-lg font-semibold tracking-tight">Andika Academy</p>
				<p class="mt-3 leading-relaxed text-ink-soft">{siteConfig.brand.description}</p>
				<address class="mt-5 not-italic">
					<a href="mailto:{siteConfig.contact.email}" class={linkClass}>
						{siteConfig.contact.email}
					</a><br />
					<a
						href={SITE_CONFIG.contact.whatsappUrl}
						target="_blank"
						rel="noopener noreferrer external"
						class={linkClass}>WhatsApp {siteConfig.contact.phone}</a
					><br />
					<span class="text-ink-soft">{siteConfig.contact.address}</span>
				</address>
			</div>

			<div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
				<nav aria-label="Navigasi footer">
					<h2 class="mb-2 text-base font-medium tracking-normal">Halaman</h2>
					<ul>
						{#each siteConfig.navigation as link (link.href)}
							<li><a href={resolve(link.href as '/')} class={linkClass}>{link.name}</a></li>
						{/each}
					</ul>
				</nav>
				{#each [{ title: 'Profil akademik', links: profiles }, { title: 'Media sosial', links: socialsConfig }] as group (group.title)}
					<div>
						<h2 class="mb-2 text-base font-medium tracking-normal">{group.title}</h2>
						<ul>
							{#each group.links as link (link.url)}
								<li>
									<a
										href={link.url}
										target="_blank"
										rel="noopener noreferrer external"
										class={linkClass}>{link.name}</a
									>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</div>
		<p class="mt-12 text-sm text-ink-soft">&copy; {new Date().getFullYear()} Andika Academy</p>
	</div>
</footer>
