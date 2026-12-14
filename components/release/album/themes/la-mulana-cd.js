// Shared data for the LA-MULANA -Songs of the 8th Child- EX physical release.
// Used by both the announcement modal on the album page and the CD page.

export const LM_CD = {
	href: '/releases/la-mulana/cd',
	image: '/assets/discography/products/KSEM-0002/cd.png',
	imageWidth: 2048,
	imageHeight: 1197,
	title: 'LA-MULANA -Songs of the 8th Child- EX',
	circle: 'KodamaSounds & Enga Musica',
	format: '2-Disc CD Set in Standard Jewel Case with 16-Page Booklet and Obi Strip',
	releaseDate: 'January 2027',
	catalog: 'KSEM-0002~3',
	price: 'JPY ¥3,000',
	// Store URL for the purchase button; set to null to show a disabled
	// "Purchase (coming soon)" button instead.
	purchaseLink: 'https://kodamasounds.bandcamp.com/',
	// Label of the store button. The CD is not on sale yet, so it must not
	// read as a purchase; switch to 'Purchase on Bandcamp' once sales open.
	purchaseLabel: 'Coming soon on Bandcamp',
};

// The CD pages always link back to the LA-MULANA album, never to a slug
// passed in from elsewhere. next/link adds the locale prefix (/jp) itself.
export const LM_ALBUM_HREF = '/releases/la-mulana';
