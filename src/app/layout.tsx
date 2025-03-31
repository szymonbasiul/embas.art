import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: 'Marek Basiul - Artysta grafik',
	description:
		'Strona Marka Basiula - Artysty grafika, profesora Uniwersytetu Mikołaja Kopernika w Toruniu.',
	metadataBase: new URL('https://mbasiul.art'),
	openGraph: {
		title: 'Marek Basiul - Artysta grafik',
		description:
			'Strona Marka Basiula - Artysty grafika, profesora Uniwersytetu Mikołaja Kopernika w Toruniu.',
		url: 'https://mbasiul.art',
		type: 'website',
		locale: 'pl_PL',
		images: [
			{
				url: '/strona_d/batszeba-linoryt.jpg',
				width: 1200,
				height: 630,
				alt: 'Marek Basiul - Batszeba, linoryt, 2008',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Marek Basiul - Artysta grafik',
		description:
			'Strona Marka Basiula - Artysty grafika, profesora Uniwersytetu Mikołaja Kopernika w Toruniu.',
		images: ['/strona_d/batszeba-linoryt.jpg'],
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="pl">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta
					name="keywords"
					content="grafika, Marek Basiul, sztuka, linoryt, artysta, Toruń, wystawy, tradycja, UMK, Sztuki Piękne"
				/>
				<meta name="author" content="Marek Basiul" />
				<link rel="icon" href="/icon.jpg" />
				{/* JSON-LD dla osoby */}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'Person',
							name: 'Marek Basiul',
							jobTitle: 'Artysta grafik, profesor UMK',
							image: 'https://mbasiul.art/marekbasiul.jpg',
							url: 'https://mbasiul.art',
							sameAs: [
								'https://www.instagram.com/...',
								'https://www.linkedin.com/...',
							],
							worksFor: {
								'@type': 'EducationalOrganization',
								name: 'Uniwersytet Mikołaja Kopernika w Toruniu',
								url: 'https://www.umk.pl/',
							},
							knowsAbout: [
								'grafika',
								'sztuka',
								'linoryt',
								'projektowanie graficzne',
							],
						}),
					}}
				/>
			</head>
			<body className="w-full h-full antialiased bg-dark">{children}</body>
		</html>
	);
}
