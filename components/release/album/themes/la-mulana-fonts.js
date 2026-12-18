import { DotGothic16, Press_Start_2P, Share_Tech_Mono } from 'next/font/google';

export const pressStart2P = Press_Start_2P({
	subsets: ['latin'],
	weight: ['400'],
	variable: '--font-press-start-2p',
});

export const shareTechMono = Share_Tech_Mono({
	subsets: ['latin'],
	weight: ['400'],
	variable: '--font-share-tech-mono',
});

// Pixel font with kana/kanji, for Japanese copy (the two fonts above are
// Latin-only). Not preloaded: the self-hosted files are split by
// unicode-range, so browsers only fetch them when Japanese text renders.
export const dotGothic16 = DotGothic16({
	subsets: ['latin'],
	weight: ['400'],
	variable: '--font-dotgothic16',
	preload: false,
});

export const lmFontVars = `${pressStart2P.variable} ${shareTechMono.variable} ${dotGothic16.variable}`;
