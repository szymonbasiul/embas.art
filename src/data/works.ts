import dimensions from './dimensions.json';

export type Work = {
	/** ścieżka bazowa w public/prace, np. "male/tors-h-linoryt" */
	id: string;
	title: string;
	technique: string;
	year?: string;
	w: number;
	h: number;
};

export type Portfolio = {
	slug: string;
	numeral: string;
	title: string;
	lead: string;
	description: string;
	cover: string;
	works: Work[];
};

const dims = dimensions as Record<string, { w: number; h: number }>;

function w(
	id: string,
	title: string,
	technique: string,
	year?: string
): Work {
	const d = dims[id];
	if (!d) throw new Error(`Brak wymiarów dla ${id} — uruchom "npm run images"`);
	return { id, title, technique, year, w: d.w, h: d.h };
}

export const imageSrc = (id: string, size: 900 | 2000 = 900) =>
	`/prace/${id}-${size}.webp`;

export const imageSrcSet = (id: string) =>
	`${imageSrc(id, 900)} 900w, ${imageSrc(id, 2000)} 2000w`;

export const portfolios: Portfolio[] = [
	{
		slug: 'male',
		numeral: 'I',
		title: 'Małe formy',
		lead: 'Druk pusty, światło w ciemności',
		description:
			'Kameralne linoryty, w których obraz buduje nie tylko farba, lecz także relief papieru: tłoczenia, druk pusty, faktura wydobyta z matrycy.',
		cover: 'male/zrodlo-albo-lzy-samsona-linoryt',
		works: [
			w('male/e-albo-i-nie-linoryt', 'E. albo i nie', 'linoryt', '2003'),
			w('male/gdy-sie-konczy-dzien-linoryt', 'Gdy się kończy dzień', 'linoryt, druk pusty', '1992'),
			w('male/lux-in-tenebris-1a', 'Lux in tenebris Ia', 'linoryt', '2016'),
			w('male/lux-in-tenebris-1', 'Lux in tenebris I', 'linoryt, druk pusty', '2016'),
			w('male/lux-in-tenebris-2', 'Lux in tenebris II', 'linoryt, druk pusty', '2016'),
			w('male/lux-in-tenebris-3', 'Lux in tenebris III', 'linoryt barwny, druk pusty', '2016'),
			w('male/lux-in-tenebris-5', 'Lux in tenebris V', 'linoryt, druk pusty', '2017'),
			w('male/zrodlo-albo-lzy-samsona-linoryt', 'Źródło albo łzy Samsona', 'linoryt, druk pusty', '2003'),
			w('male/tors-h-linoryt', 'Tors H.', 'linoryt, druk pusty', '2002'),
			w('male/wielkie-czarne-slonce-albo-zeppelin-2', 'Wielkie czarne słońce albo Zeppelin II', 'linoryt, druk pusty', '1994'),
		],
	},
	{
		slug: 'duze',
		numeral: 'II',
		title: 'Duże formy',
		lead: 'Interiory, exteriory, ciało',
		description:
			'Linoryty o dużym formacie: raster, rysa dłuta i ślad narzędzia zapisują przestrzeń zewnętrzną i intymny, wewnętrzny interior.',
		cover: 'duze/batszeba-linoryt',
		works: [
			w('duze/trzy-gracje-linoryt', 'Trzy Gracje', 'linoryt'),
			w('duze/batszeba-linoryt', 'Batszeba', 'linoryt', '2008'),
			w('duze/interior-linoryt', 'Interior — obszar H.', 'linoryt', '2002'),
			w('duze/exterior-3-linoryt', 'Exterior III', 'linoryt', '2003'),
			w('duze/exterior-4-linoryt', 'Exterior IV', 'linoryt', '2003'),
			w('duze/exterior-5-linoryt', 'Exterior V', 'linoryt', '2004'),
			w('duze/exterior-6-linoryt', 'Exterior VI', 'linoryt', '2004'),
			w('duze/exterior-7-linoryt', 'Exterior VII', 'linoryt', '2005'),
			w('duze/interior-zamkniety-linoryt', 'Interior — obszar zamknięty', 'linoryt', '2003'),
			w('duze/judyta-linoryt', 'Judyta', 'linoryt', '2007'),
			w('duze/lezaca-nieznajoma-linoryt', 'Leżąca Nieznajoma', 'linoryt', '2005'),
			w('duze/transfiguracja-1-linoryt', 'Transfiguracja I', 'linoryt, druk transferowy, technika własna', '2018'),
			w('duze/transfiguracja-2-linoryt', 'Transfiguracja II', 'linoryt, druk transferowy, technika własna', '2018'),
			w('duze/transfiguracja-3-linoryt', 'Transfiguracja III', 'linoryt, druk transferowy, technika własna', '2018'),
			w('duze/wenus-z-csw-linoryt', 'Wenus z CSW', 'linoryt, druk wklęsły', '2015'),
			w('duze/zuzanna-linoryt', 'Zuzanna', 'linoryt', '2005'),
		],
	},
	{
		slug: 'exlibris',
		numeral: 'III',
		title: 'Exlibrisy',
		lead: 'Znak własności, tłoczony w papierze',
		description:
			'Miniatury graficzne dedykowane bibliofilom i przyjaciołom, często z literą wytłoczoną drukiem ślepym, bez kropli farby.',
		cover: 'exlibris/trojkacik-mse-linoryt-tloczony',
		works: [
			w('exlibris/batszeba-linoryt-tloczony', 'Betszeba', 'linoryt tłoczony', '2001'),
			w('exlibris/ich-dwoje-linoryt-tloczony', 'Ich dwoje', 'linoryt tłoczony', '2004'),
			w('exlibris/piotra-gojowego-exlibris-linoryt', 'Exlibris Piotra Gojowego', 'linoryt, druk ślepy'),
			w('exlibris/slawomira-grabowego-exl-linoryt', 'Exlibris Sławomira Grabowego', 'linoryt, druk ślepy'),
			w('exlibris/trojkacik-mse-linoryt-tloczony', 'Trójkącik MSE', 'linoryt tłoczony', '2001'),
		],
	},
	{
		slug: 'wielkoformatowe',
		numeral: 'IV',
		title: 'Facie ad faciem',
		lead: 'Lustrzane odbicia druku transferowego',
		description:
			'Wielkoformatowe kompozycje złożone z lustrzanych odbić, przeniesionych ze świeżej odbitki na kolejny arkusz. Cykle „Facie ad faciem”, „Videmus nunc per speculum in aenigmate” i „Fragmenty większych całości”.',
		cover: 'wielkoformatowe/facie-ad-faciem-1-linoryt',
		works: [
			w('wielkoformatowe/facie-ad-faciem-1-linoryt', 'Facie ad faciem I', 'linoryt, druk transferowy', '2006'),
			w('wielkoformatowe/facie-ad-faciem-2-linoryt', 'Facie ad faciem II', 'linoryt, druk transferowy', '2006'),
			w('wielkoformatowe/facie-ad-faciem-3-linoryt', 'Facie ad faciem III', 'linoryt, druk transferowy', '2006'),
			w('wielkoformatowe/facie-ad-faciem-5-linoryt', 'Facie ad faciem V', 'linoryt, druk transferowy', '2007'),
			w('wielkoformatowe/wenus-z-csw-albo-fragmenty-wiekszych-calosci-2-linoryt', 'Wenus z CSW albo fragmenty większych całości II', 'linoryt, druk transferowy', '2015'),
			w('wielkoformatowe/wenus-z-csw-albo-fragmenty-wiekszych-calosci-1-linoryt', 'Wenus z CSW albo fragmenty większych całości', 'linoryt, druk transferowy', '2015'),
			w('wielkoformatowe/videmus-nunc-per-speculum-in-aenigmate-4-linoryt', 'Videmus nunc per speculum in aenigmate IV', 'linoryt, druk transferowy', '2008'),
			w('wielkoformatowe/videmus-nunc-per-speculum-in-aenigmate-6-linoryt', 'Videmus nunc per speculum in aenigmate VI', 'linoryt, druk transferowy', '2008'),
		],
	},
];

export const getPortfolio = (slug: string) =>
	portfolios.find((p) => p.slug === slug);

export const awards: { year: string; text: string }[] = [
	{ year: '1999', text: 'III nagroda — VIII Międzynarodowe Biennale Małej Formy Graficznej i Ekslibrisu, Ostrów Wielkopolski' },
	{ year: '2000', text: 'I nagroda — 6th International Biennial of Miniature Arts, Gornji Milanovac, Serbia' },
	{ year: '2002', text: 'I nagroda — 2. Międzynarodowe Biennale Miniatury, Częstochowa' },
	{ year: '2004', text: 'Nagroda Regulaminowa — VII Międzynarodowe Triennale Sztuki Majdanek' },
	{ year: '2005', text: 'Medal Honorowy — 12. Międzynarodowe Triennale Małe Formy Grafiki, Łódź' },
	{ year: '2005', text: 'I nagroda — 1. Międzynarodowe Biennale Ekslibrisu i Małych Form Graficznych, Gniezno' },
	{ year: '2005', text: 'Wyróżnienie — IV Międzynarodowy Przegląd Ekslibrisu Drzeworytniczego i Linorytniczego im. Pawła Stellera, Katowice' },
	{ year: '2005', text: 'Wyróżnienie — International Exlibris Competition Sint-Niklaas, Belgia' },
	{ year: '2006', text: 'Nagroda Regulaminowa — 18. Międzynarodowe Triennale Grafiki, Kraków' },
	{ year: '2007', text: 'Grand Prix — IX Quadriennale Drzeworytu i Linorytu Polskiego, Olsztyn' },
	{ year: '2009', text: 'I nagroda — I Międzynarodowe Biennale Wschodni Salon Sztuki, Lublin' },
	{ year: '2013', text: 'II nagroda — VIII Międzynarodowy Przegląd Ekslibrisu Drzeworytniczego i Linorytniczego im. Pawła Stellera, Katowice' },
	{ year: '2017', text: 'Medal Honorowy — 16. Międzynarodowe Triennale Małe Formy Grafiki, Łódź' },
];
