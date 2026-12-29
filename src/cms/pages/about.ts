export interface TimelineItem {
	year: string;
	title: string;
	subtitle: string;
}

export interface ListItem {
	title: string;
	/** Issuer followed by the year in brackets, e.g. "Google (2023)" */
	subtitle: string;
}

export const aboutConfig = {
	paragraphs: [
		'Saya memiliki ketertarikan besar pada integrasi teknologi canggih dalam pendidikan, khususnya Artificial Intelligence, Virtual Reality, dan pembelajaran adaptif. Berbagai penelitian dan inovasi yang saya lakukan bertujuan untuk menciptakan pengalaman belajar yang lebih efektif, menarik, dan relevan dengan kebutuhan abad ke-21.',
		'Selain mengajar dan meneliti, saya aktif mengembangkan media pembelajaran digital, menulis artikel ilmiah, serta berbagi pengetahuan melalui pelatihan dan workshop bagi guru, dosen, dan praktisi pendidikan.'
	],

	education: [
		{
			year: '2020 – 2024',
			title: 'Doktor Teknologi Pendidikan',
			subtitle: 'Universitas Negeri Jakarta'
		},
		{
			year: '2016 – 2018',
			title: 'Magister Teknologi Pendidikan',
			subtitle: 'Universitas Negeri Jakarta'
		},
		{
			year: '2010 – 2014',
			title: 'Sarjana Pendidikan',
			subtitle: 'Universitas Pendidikan Ganesha'
		}
	] as TimelineItem[],

	experience: [
		{
			year: '2018 – Sekarang',
			title: 'Dosen Tetap',
			subtitle: 'Universitas Pendidikan Ganesha'
		},
		{
			year: '2016 – 2018',
			title: 'Dosen Luar Biasa',
			subtitle: 'Universitas Pendidikan Ganesha'
		},
		{
			year: '2015 – 2016',
			title: 'Asisten Dosen',
			subtitle: 'Universitas Pendidikan Ganesha'
		}
	] as TimelineItem[],

	certifications: [
		{
			title: 'AI for Education',
			subtitle: 'IBM SkillsBuild (2024)'
		},
		{
			title: 'Google Certified Educator Level 1 & 2',
			subtitle: 'Google (2023)'
		},
		{
			title: 'Virtual Reality for Learning',
			subtitle: 'Meta Learning (2023)'
		},
		{
			title: 'Instructional Design',
			subtitle: 'ATD (2022)'
		}
	] as ListItem[],

	achievements: [
		{
			title: 'Peneliti Terproduktif',
			subtitle: 'Universitas Pendidikan Ganesha (2023)'
		},
		{
			title: 'Penerima Hibah Penelitian Kompetitif',
			subtitle: 'Kemdikbudristek (2022)'
		},
		{
			title: 'Inovator Pembelajaran Digital',
			subtitle: 'LLDIKTI Wilayah VIII (2021)'
		}
	] as ListItem[]
};
