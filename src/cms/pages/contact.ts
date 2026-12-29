import { SITE_CONFIG } from '$cms/site';

export const contactConfig = {
	hero: {
		title: 'Hubungi Andika',
		description: 'Untuk kolaborasi penelitian, undangan pelatihan, atau pertanyaan tentang produk.'
	},
	cards: {
		email: {
			label: 'Email',
			value: SITE_CONFIG.contact.email,
			note: 'Respons dalam 1x24 jam'
		},
		whatsapp: {
			label: 'WhatsApp / Telp',
			value: SITE_CONFIG.contact.phone,
			url: SITE_CONFIG.contact.whatsappUrl,
			note: 'Senin - Jumat (08:00 - 17:00)'
		},
		location: {
			label: 'Lokasi akademik',
			value: 'Singaraja & Denpasar, Bali',
			note: 'Universitas Pendidikan Ganesha'
		}
	},
	form: {
		title: 'Kirim pesan',
		description:
			'Silakan isi formulir di bawah ini. Pesan Anda akan dibuka di WhatsApp dan siap untuk dikirim.',
		successTitle: 'Lanjutkan di WhatsApp',
		successMessage:
			'Pesan Anda sudah disiapkan. Tekan tombol kirim di WhatsApp agar pesan sampai kepada kami. Jika WhatsApp tidak terbuka, gunakan tombol di bawah ini.',
		openWhatsappText: 'Buka WhatsApp',
		subjects: [
			{ value: 'kolaborasi', label: 'Kerja Sama / Kolaborasi Penelitian' },
			{ value: 'narasumber', label: 'Permohonan Narasumber / Pelatihan' },
			{ value: 'store', label: 'Dukungan Produk Store' },
			{ value: 'pertanyaan', label: 'Pertanyaan Umum' }
		]
	}
};
