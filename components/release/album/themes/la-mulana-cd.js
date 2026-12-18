import { useRouter } from 'next/router';

// Shared data for the LA-MULANA -Songs of the 8th Child- EX physical release.
// Used by both the announcement modal on the album page and the CD page.

export const LM_CD = {
	href: '/releases/la-mulana/cd',
	image: '/assets/discography/products/KSEM-0002/cd.png',
	imageWidth: 2048,
	imageHeight: 1197,
	title: 'LA-MULANA -Songs of the 8th Child- EX',
	releaseDate: 'January 2027',
	// Store URL for the purchase button; set to null to show a disabled
	// button (copy.purchaseDisabled) instead.
	purchaseLink: 'https://kodamasounds.bandcamp.com/',
};

// The CD pages always link back to the LA-MULANA album, never to a slug
// passed in from elsewhere. next/link adds the locale prefix (/jp) itself.
export const LM_ALBUM_HREF = '/releases/la-mulana';

// Localized copy, keyed by Next.js locale. `lang` is the BCP 47 tag put on
// the translated elements: the site locale is "jp", but :lang() selectors
// and screen readers need "ja".
const COPY = {
	en: {
		lang: 'en',
		imageAlt: LM_CD.title + ' 2-CD set with obi strip',
		close: 'Close',
		modalTitle: 'Limited 2-CD expanded edition coming soon!',
		modalText: `${LM_CD.title} arrives on physical disc in ${LM_CD.releaseDate} as a limited-edition 2-CD set.`,
		modalButton: 'View the CD release details',
		breadcrumb: 'CD Edition',
		description:
			'Limited 2-CD expanded edition of LA-MULANA -Songs of the 8th Child-, with 9 newly arranged tracks and a 16-page booklet.',
		intro: 'Return to the ruins with the complete edition of Songs of the 8th Child. This 2-CD set expands the album with 9 newly arranged tracks, and comes with a 16-page booklet of liner notes, illustrations, and commentary from the artists and special guests.',
		specs: [
			['Title', LM_CD.title],
			['Circle', 'KodamaSounds & Enga Musica'],
			[
				'Format',
				'2CD (Jewel Case) | 16-Page Booklet | Digital Download Included',
			],
			['Release Date', LM_CD.releaseDate],
			['Catalog', 'KSEM-0002~3'],
			['Price', 'JPY ¥3,000'],
		],
		note: 'Additional details and the complete tracklist will be announced soon.',
		// The CD is not on sale yet, so the label must not read as a purchase;
		// switch to 'Purchase on Bandcamp' once sales open.
		purchase: 'Coming soon on Bandcamp',
		purchaseDisabled: 'Purchase (coming soon)',
		back: 'Back to the main page',
	},
	jp: {
		lang: 'ja',
		imageAlt: 'Songs of the 8th Child EX 2枚組CD（帯付き）',
		close: '閉じる',
		modalTitle: '『LA-MULANA -Songs of the 8th Child-』完全版が登場！',
		modalText:
			'新規アレンジ9曲を追加したCD2枚組に、ライナーノーツやイラスト、アーティストおよびゲストによるコメントを収録した全16ページのブックレットを同梱。',
		modalButton: 'CDの詳細はこちら',
		breadcrumb: 'CD版',
		description:
			'『LA-MULANA -Songs of the 8th Child-』の完全版が登場。新規アレンジ9曲を追加したCD2枚組に、全16ページのブックレットを同梱。',
		intro: '『LA-MULANA -Songs of the 8th Child-』の完全版が登場。本2枚組CDには、9曲の新規アレンジを追加収録しています。アーティストやゲスト陣によるライナーノーツやイラスト、コメントを掲載した全16ページのブックレットも付属します。',
		specs: [
			['タイトル', LM_CD.title],
			['サークル', 'KodamaSounds & Enga Musica'],
			['仕様', 'CD2枚組、16ページブックレット、ダウンロードコード付き'],
			['発売日', '2027年1月'],
			['品番', 'KSEM-0002~3'],
			['価格', '3,000円'],
		],
		note: '詳細情報および全収録曲は、後日公開予定です。',
		purchase: '購入（近日発売）',
		purchaseDisabled: '購入（近日発売）',
		back: 'トップページへ戻る',
	},
};

export function useLmCdCopy() {
	const { locale } = useRouter();
	return COPY[locale] || COPY.en;
}
