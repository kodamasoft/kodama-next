import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

import LaMulanaCdHeader from '../../../components/release/album/themes/la-mulana-cd-header';
import LaMulanaFooter from '../../../components/release/album/themes/la-mulana-footer';
import { lmFontVars } from '../../../components/release/album/themes/la-mulana-fonts';
import {
	LM_CD,
	LM_ALBUM_HREF,
	useLmCdCopy,
} from '../../../components/release/album/themes/la-mulana-cd';
import { getReleaseBySlug } from '../../../lib/api';

export default function LaMulanaCdPage({ album }) {
	const { locale } = useRouter();
	const getLocalized = (val) =>
		typeof val === 'object' && val !== null
			? val[locale] || val.en || Object.values(val)[0]
			: val;
	const copy = useLmCdCopy();
	const pageTitle = LM_CD.title + ' (CD) - KodamaSounds';

	return (
		<>
			<Head>
				<title>{pageTitle}</title>
				<link rel="shortcut icon" href="/favicons/favicon.ico" />
				<meta property="og:title" content={pageTitle} />
				<meta property="og:description" content={copy.description} />
				<meta property="og:image" content={LM_CD.image} />
				<meta property="og:type" content="website" />
				<meta name="theme-color" content={'#' + album.color} />
			</Head>

			<div className={`${lmFontVars} theme-la-mulana lm-cd-layout`}>
				<LaMulanaCdHeader
					albumHref={LM_ALBUM_HREF}
					albumTitle={getLocalized(album.title)}
					current={copy.breadcrumb}
				/>

				<main lang={copy.lang} className="lm-cd-page lm-cd-column">
					<Image
						src={LM_CD.image}
						alt={copy.imageAlt}
						width={LM_CD.imageWidth}
						height={LM_CD.imageHeight}
						sizes="(max-width: 960px) 100vw, 910px"
						// LCP element: preloaded and fetched ahead of the logos.
						priority
						fetchPriority="high"
						className="lm-cd-shot"
					/>

					<h1 className="lm-cd-pixel lm-cd-page__title">
						{LM_CD.title}
					</h1>

					<p className="lm-cd-mono lm-cd-page__text lm-cd-page__intro">
						{copy.intro}
					</p>

					<dl className="lm-cd-specs">
						{copy.specs.map(([label, value]) => (
							<div key={label} className="lm-cd-specs__row">
								<dt className="lm-cd-pixel">{label}</dt>
								<dd className="lm-cd-mono">{value}</dd>
							</div>
						))}
					</dl>

					<p className="lm-cd-mono lm-cd-page__text lm-cd-page__note">
						{copy.note}
					</p>

					{LM_CD.purchaseLink ? (
						<a
							href={LM_CD.purchaseLink}
							target="_blank"
							rel="noopener noreferrer"
							className="lm-cd-pixel lm-cd-buy"
						>
							{copy.purchase}
						</a>
					) : (
						<span
							className="lm-cd-pixel lm-cd-buy"
							aria-disabled="true"
						>
							{copy.purchaseDisabled}
						</span>
					)}

					<p className="lm-cd-mono lm-cd-page__text lm-cd-page__back">
						<Link href={LM_ALBUM_HREF}>{copy.back}</Link>
					</p>
				</main>

				<LaMulanaFooter
					slug={album.slug}
					title={album.title}
					footer_string={album.footer}
				/>
			</div>
		</>
	);
}

export async function getStaticProps() {
	const release = getReleaseBySlug('la-mulana');

	return {
		props: {
			album: {
				slug: release.slug,
				title: release.title,
				color: release.color,
				footer: release.footer || null,
			},
		},
	};
}
