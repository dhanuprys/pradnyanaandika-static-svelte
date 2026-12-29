export function formatPrice(price: number, currency = 'IDR') {
	return new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency,
		maximumFractionDigits: 0
	}).format(price);
}

export function formatDate(date: string) {
	return new Date(date).toLocaleDateString('id-ID', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		// Dates are stored without a time, so keep them from shifting a day
		timeZone: 'UTC'
	});
}

/** Split "Kemendikbudristek (2024)" into its text and year */
export function splitYear(text: string) {
	const match = text.match(/^(.*?)\s*\((\d{4})\)$/);
	return { text: match?.[1] ?? text, year: match?.[2] ?? '' };
}
