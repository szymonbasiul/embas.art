import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Galeria | Marek Basiul',
	description:
		'Odkryj galerię grafik Marka Basiula – małe i duże formy, exlibrisy oraz cykl Facie ad faciem. Sprawdź wyjątkowe linoryty.',
	openGraph: {
		title: 'Galeria | Marek Basiul',
		description:
			'Odkryj galerię grafik Marka Basiula – małe i duże formy, exlibrisy oraz cykl Facie ad faciem. Sprawdź wyjątkowe linoryty.',
		url: 'https://mbasiul.art/galeria',
		type: 'website',
		images: [
			{
				url: '/strona_m/zrodlo-albo-lzy-samsona-linoryt.jpg',
				width: 1200,
				height: 630,
				alt: "Grafika 'Źródło albo łzy Samsona' – linoryt Marka Basiula",
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Galeria | Marek Basiul',
		description:
			'Odkryj galerię grafik Marka Basiula – małe i duże formy, exlibrisy oraz cykl Facie ad faciem. Sprawdź wyjątkowe linoryty.',
		images: ['/strona_m/zrodlo-albo-lzy-samsona-linoryt.jpg'],
	},
	robots: {
		index: true,
		follow: true,
	},
};

const galleryLinks = [
	{
		title: 'Małe formy',
		path: '/galeria/male',
		imageSrc: '/strona_m/zrodlo-albo-lzy-samsona-linoryt.jpg',
		width: 400,
		height: 250,
	},
	{
		title: 'Duże formy',
		path: '/galeria/duze',
		imageSrc: '/strona_d/batszeba-linoryt.jpg',
		width: 400,
		height: 250,
	},
	{
		title: 'Exlibrisy',
		path: '/galeria/exlibris',
		imageSrc: '/strona_ex/trojkacik-mse-linoryt-tloczony.jpg',
		width: 400,
		height: 250,
	},
	{
		title: 'cykl Facie ad faciem',
		path: '/galeria/wielkoformatowe',
		imageSrc:
			'/strona_w/wenus-z-csw-albo-fragmenty-wiekszych-calosci-2-linoryt.jpg',
		width: 400,
		height: 250,
	},
];

const Gallery: React.FC = () => {
	return (
		<section id="galeria" className="bg-dark text-beigeLight py-16">
			<div className="max-w-7xl mx-auto p-6 bg-dark bg-opacity-90">
				<h2 className="text-3xl md:text-4xl font-bold text-center uppercase drop-shadow-lg mb-6">
					Galeria
				</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
					{galleryLinks.map((link, index) => (
						<div
							key={index}
							className="gallery-card bg-white overflow-hidden transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl group rounded-lg"
						>
							<Link href={link.path}>
								<div className="relative block h-full">
									<Image
										src={link.imageSrc}
										alt={link.title}
										className="w-full h-64 object-cover object-center sm:h-80 md:h-96"
										width={link.width}
										height={link.height}
										quality={80}
										loading="lazy"
									/>

									<div className="absolute inset-0 bg-black bg-opacity-50 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
										<span className="text-xl font-bold text-beigeLight uppercase tracking-widest">
											Zobacz
										</span>
									</div>

									<div className="p-4">
										<h3 className="text-xl font-semibold text-dark text-center z-20">
											{link.title}
										</h3>
									</div>
								</div>
							</Link>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Gallery;
