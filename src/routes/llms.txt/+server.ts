import { getAllInovasi, getAllPosts, getAllProducts } from '$cms';
import { ACADEMIC_PROFILES, absoluteUrl, SITE_CONFIG } from '$cms/site';
import { formatPrice } from '$lib/format';

export const prerender = true;

/** A short guide to the site for AI assistants, built from the CMS so its links stay correct */
export async function GET() {
	const [products, posts] = await Promise.all([getAllProducts(), getAllPosts()]);
	const link = (name: string, path: string, note: string) =>
		`- [${name}](${absoluteUrl(path)}): ${note}`;

	const text = `# ${SITE_CONFIG.author.name} | ${SITE_CONFIG.name}

> ${SITE_CONFIG.description}

## Halaman

${link('Beranda', '/', 'Perkenalan, bidang riset, dan riset pilihan.')}
${link('Tentang', '/about', 'Pendidikan, pengalaman mengajar, sertifikasi, dan penghargaan.')}
${link('Portofolio', '/portofolio', 'Penelitian, publikasi, inovasi, HKI, dan pengabdian.')}
${link('Store', '/store', 'Modul, template, video, dan rekaman webinar.')}
${link('Blog', '/blogs', 'Panduan penelitian, analisis data, dan penulisan ilmiah.')}
${link('Kontak', '/contact', 'WhatsApp, formulir pesan, dan pertanyaan umum.')}

## Profil akademik

- [Google Scholar](${ACADEMIC_PROFILES.scholar})
- [SINTA](${ACADEMIC_PROFILES.sinta})
- [ORCID](${ACADEMIC_PROFILES.orcid})

## Inovasi

${getAllInovasi()
	.map((item) => link(item.title, `/portofolio/inovasi/${item.id}`, item.description))
	.join('\n')}

## Produk

${products
	.map((item) =>
		link(
			item.name,
			`/store/${item.id}`,
			`${item.shortDescription} ${formatPrice(item.price, item.currency)}.`
		)
	)
	.join('\n')}
- [Daftar harga lengkap](${absoluteUrl('/pricing.md')})

## Tulisan

${posts
	.filter((post) => !post.metadata.noindex)
	.map((post) => link(post.metadata.title, `/blogs/${post.slug}`, post.metadata.description))
	.join('\n')}
`;

	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
