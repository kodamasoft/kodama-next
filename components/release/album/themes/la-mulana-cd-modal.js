import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { lmFontVars } from './la-mulana-fonts';
import { LM_CD } from './la-mulana-cd';

// Bump this key to show the modal again to visitors who already closed it.
const STORAGE_KEY = 'lm-cd-modal-dismissed-v1';

export default function LaMulanaCdModal() {
	const dialogRef = useRef(null);

	// The <dialog> is rendered closed on the server and opened with
	// showModal() after mount, which gives us the top layer, ::backdrop,
	// focus trapping and Escape-to-close for free.
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog || dialog.open) return;
		let dismissed = false;
		try {
			dismissed = sessionStorage.getItem(STORAGE_KEY) === '1';
		} catch (e) {
			// Storage can be blocked (private mode); just show the modal.
		}
		if (dismissed) return;
		dialog.showModal();
		// Focus the dialog itself so screen readers announce it without drawing
		// a focus ring on the close button.
		dialog.focus();
	}, []);

	const close = () => dialogRef.current?.close();

	// Fires for every way of closing (button, Escape, backdrop, links).
	const onClose = () => {
		try {
			sessionStorage.setItem(STORAGE_KEY, '1');
		} catch (e) {
			// Ignore: the modal will simply show again next visit.
		}
	};

	// A click whose target is the <dialog> itself landed on the backdrop,
	// since all visible content lives in the inner wrapper.
	const onBackdropClick = (e) => {
		if (e.target === e.currentTarget) close();
	};

	return (
		<dialog
			ref={dialogRef}
			tabIndex={-1}
			aria-labelledby="lm-cd-modal-title"
			onClose={onClose}
			onClick={onBackdropClick}
			className={`${lmFontVars} lm-cd-modal`}
		>
			<div className="lm-cd-modal__frame">
				<button
					type="button"
					onClick={close}
					aria-label="Close"
					className="lm-cd-modal__close"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 18 18"
						aria-hidden="true"
					>
						<path
							d="M2 2 L16 16 M16 2 L2 16"
							stroke="currentColor"
							strokeWidth="1.6"
						/>
					</svg>
				</button>

				<Link href={LM_CD.href} onClick={close} className="block">
					<Image
						src={LM_CD.image}
						alt={LM_CD.title + ' CD set'}
						width={LM_CD.imageWidth}
						height={LM_CD.imageHeight}
						sizes="(max-width: 700px) 100vw, 600px"
						// Inside a closed <dialog>, a lazy image would wait
						// for showModal(); fetch it right away instead. No
						// `priority` preload: the dialog may stay closed.
						loading="eager"
						fetchPriority="high"
						className="lm-cd-shot"
					/>
				</Link>

				<h2
					id="lm-cd-modal-title"
					className="lm-cd-pixel lm-cd-modal__title"
				>
					Limited 2-CD expanded edition coming soon!
				</h2>

				<p className="lm-cd-mono lm-cd-modal__text">
					{LM_CD.title} arrives on physical disc in{' '}
					{LM_CD.releaseDate} as a limited-edition 2-CD set.
				</p>

				<Link
					href={LM_CD.href}
					onClick={close}
					className="lm-cd-outline-btn"
				>
					View the CD release details
				</Link>
			</div>
		</dialog>
	);
}
