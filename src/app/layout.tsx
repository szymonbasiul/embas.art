import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from 'next/font/google';
import MotionProvider from '@/components/MotionProvider';
import CookieNotice from '@/components/CookieNotice';
import ScrollTop from '@/components/ScrollTop';
import './globals.css';

const display = Cormorant_Garamond({
	subsets: ['latin', 'latin-ext'],
	weight: ['300', '400', '500'],
	style: ['normal', 'italic'],
	variable: '--font-display',
	display: 'swap',
});

const sans = Manrope({
	subsets: ['latin', 'latin-ext'],
	variable: '--font-sans',
	display: 'swap',
});

const mono = IBM_Plex_Mono({
	subsets: ['latin', 'latin-ext'],
	weight: ['400', '500'],
	variable: '--font-mono',
	display: 'swap',
});

const description =
	'Marek Basiul — artysta grafik, linorytnik, profesor Uniwersytetu Mikołaja Kopernika w Toruniu. Linoryty, druk pusty, druk transferowy, exlibrisy.';

export const metadata: Metadata = {
	metadataBase: new URL('https://mbasiul.art'),
	title: {
		default: 'Marek Basiul — Artysta grafik',
		template: '%s | Marek Basiul',
	},
	description,
	keywords: [
		'Marek Basiul',
		'grafika',
		'linoryt',
		'druk wypukły',
		'druk transferowy',
		'exlibris',
		'artysta',
		'Toruń',
		'UMK',
		'Wydział Sztuk Pięknych',
	],
	authors: [{ name: 'Marek Basiul' }],
	openGraph: {
		title: 'Marek Basiul — Artysta grafik',
		description,
		url: 'https://mbasiul.art',
		type: 'website',
		locale: 'pl_PL',
		images: [
			{
				url: '/og.jpg',
				width: 1200,
				height: 630,
				alt: 'Marek Basiul, Facie ad faciem I, linoryt, druk transferowy, 2006',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Marek Basiul — Artysta grafik',
		description,
		images: ['/og.jpg'],
	},
	robots: { index: true, follow: true },
};

export const viewport: Viewport = {
	themeColor: '#0f0e0d',
	width: 'device-width',
	initialScale: 1,
};

const jsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: 'Marek Basiul',
	jobTitle: 'Artysta grafik, profesor UMK',
	image: 'https://mbasiul.art/prace/site/portret-900.webp',
	url: 'https://mbasiul.art',
	email: 'mailto:embas@wp.pl',
	worksFor: {
		'@type': 'EducationalOrganization',
		name: 'Uniwersytet Mikołaja Kopernika w Toruniu',
		url: 'https://www.umk.pl/',
	},
	knowsAbout: ['grafika', 'linoryt', 'druk wypukły', 'exlibris'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang="pl"
			className={`${display.variable} ${sans.variable} ${mono.variable}`}
		>
			<body className="grain">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<MotionProvider>
					{children}
					<ScrollTop />
					<CookieNotice />
				</MotionProvider>
			</body>
		</html>
	);
}
