import Image from 'next/image';
import Link from 'next/link';
import ReleaseNav from '../release-nav';

// Header for the LA-MULANA sub-pages: same logos and locale switcher as the
// album header, plus a breadcrumb back to the album.
export default function LaMulanaCdHeader({ albumHref, albumTitle, current }) {
	const crumbs = [
		{ label: 'Discography', href: '/discography' },
		{ label: albumTitle, href: albumHref },
	];

	return (
		<header className="lm-cd-header">
			<ReleaseNav
				className="py-3"
				extraLogo={
					<Link
						href="https://bsky.app/profile/engamusica.bsky.social"
						target="_blank"
					>
						<Image
							src="/assets/enga-musica-logo.png"
							width={56}
							height={56}
							alt="Enga Musica"
							// Small and above the fold, but never the LCP:
							// keep it from competing with the product shot.
							loading="eager"
							fetchPriority="low"
						/>
					</Link>
				}
			/>

			<nav
				aria-label="Breadcrumb"
				className="lm-cd-breadcrumb lm-cd-mono"
			>
				<ol className="lm-cd-column">
					{crumbs.map(({ label, href }) => (
						<li key={href}>
							<Link href={href}>{label}</Link>
						</li>
					))}
					<li>
						<span aria-current="page">{current}</span>
					</li>
				</ol>
			</nav>
		</header>
	);
}
