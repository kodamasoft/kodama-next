import Link from 'next/link';
import { lmFontVars } from './la-mulana-fonts';
import { LM_CD } from './la-mulana-cd';

const PS2P = "var(--font-press-start-2p, 'Press Start 2P', monospace)"; // eslint-disable-line quotes

export default function LaMulanaCallToAction() {
	return (
		<div
			className={lmFontVars}
			style={{
				background: '#252525',
				borderTop: '1px solid #333',
				borderBottom: '1px solid #111',
				textAlign: 'center',
				padding: '1rem 2rem',
				display: 'flex',
				flexWrap: 'wrap',
				alignItems: 'center',
				justifyContent: 'center',
				gap: '1rem 2rem',
			}}
		>
			<span
				style={{
					fontFamily: PS2P,
					fontSize: '0.6rem',
					letterSpacing: '0.25em',
					color: '#888',
					textTransform: 'uppercase',
				}}
			>
				Available June 27th
			</span>

			{/* Permanent entry point to the CD page, for visitors who closed
			    the announcement dialog. */}
			<Link
				href={LM_CD.href}
				className="lm-cd-outline-btn lm-cd-cta-link"
			>
				2-CD edition: coming {LM_CD.releaseDate} &gt;
			</Link>
		</div>
	);
}
