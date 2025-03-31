import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
	title: 'Biografia | Marek Basiul',
	description:
		'Poznaj historię i twórczość Marka Basiula – artysty grafika i profesora UMK w Toruniu.',
	openGraph: {
		title: 'Biografia | Marek Basiul',
		description:
			'Poznaj historię i twórczość Marka Basiula – artysty grafika i profesora UMK w Toruniu.',
		url: 'https://mbasiul.art/biografia',
		type: 'article',
		images: [
			{
				url: '/marekbasiul.jpg',
				width: 1200,
				height: 630,
				alt: 'Marek Basiul - Artysta Grafik',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Biografia | Marek Basiul',
		description:
			'Poznaj historię i twórczość Marka Basiula – artysty grafika i profesora UMK w Toruniu.',
		images: ['/marekbasiul.jpg'],
	},
	robots: {
		index: true,
		follow: true,
	},
};
export default function Biography() {
	return (
		<section id="biografia" className="bg-beigeLight text-dark py-16">
			<div className="container mx-auto px-4 md:px-8">
				<h1 className="text-3xl md:text-4xl font-bold text-center uppercase drop-shadow-lg mb-6">
					Biografia
				</h1>
				<div className="max-w-4xl mx-auto text-lg md:text-xl font-serif leading-8 text-justify space-y-6">
					<Image
						src="/marekbasiul.jpg"
						width={200}
						height={200}
						alt="Marek Basiul - Artysta Grafik"
						className="object-cover float-right pb-4 pl-6"
					/>
					<p>
						Studia na Wydziale Sztuk Pięknych Uniwersytetu M. Kopernika w
						Toruniu. Dyplom z zakresu grafiki pod kierunkiem prof. Ryszarda
						Krzywki został wyróżniony i nagrodzony I nagrodą na 11.
						Ogólnopolskim Przeglądzie Grafiki Studenckiej w Krakowie oraz
						Nagrodą Ministra Kultury i Sztuki za Grafikę na Ogólnopolskiej
						Wystawie Dyplom87 w warszawskiej Zachęcie. Od blisko 40 lat
						pracownik naukowo-dydaktyczny w macierzystej Uczelni, gdzie jako
						profesor zwyczajny w Katedrze Grafiki prowadzi pracownię
						wypukłodruku. Zajmuje się grafiką warsztatową, przede wszystkim
						linorytem. Autor ponad 20 wystaw indywidualnych, uczestnik około 300
						wystaw zbiorowych w Polsce i za granicą. Laureat ponad 30 nagród i
						wyróżnień.
					</p>
					<div>
						<h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">
							Nagrody i wyróżnienia m.in.:
						</h2>
						<ul className="list-disc list-outside space-y-2 flex-col inline-flex">
							<li>
								III nagroda na VIII Międzynarodowym Biennale Małej Formy
								Graficznej i Ekslibrisu, Ostrów Wielkopolski, 1999
							</li>
							<li>
								I nagroda na na 6th International Biennial of Miniature Arts,
								Gornji Milanovac, Serbia, 2000
							</li>
							<li>
								I nagroda na 2. Międzynarodowym Biennale Miniatury, Częstochowa,
								2002
							</li>
							<li>
								Nagroda Regulaminowa na VII Międzynarodowym Triennale Sztuki
								Majdanek, 2004
							</li>
							<li>
								Medal Honorowy na 12 Międzynarodowym Triennale Małe Formy
								Grafiki, Łódź, 2005
							</li>
							<li>
								I nagroda na 1. Międzynarodowym Biennale Ekslibrisu i Małych
								Form Graficznych, Gniezno, 2005
							</li>
							<li>
								Wyróżnienie na IV Międzynarodowym Przeglądzie Ekslibrisu
								Drzeworytniczego i Linorytniczego im. Pawła Stellera, Katowice,
								2005
							</li>
							<li>
								Wyróżnienie na International Exlibris Competition Sint-Niklaas,
								Belgia, 2005
							</li>
							<li>
								Nagroda Regulaminowa na 18. Międzynarodowym Triennale Grafiki,
								Kraków, 2006
							</li>
							<li>
								Grand Prix na IX Quadriennale Drzeworytu i Linorytu Polskiego,
								Olsztyn, 2007
							</li>
							<li>
								I nagroda na I Międzynarodowym Biennale Wschodni Salon Sztuki,
								Lublin, 2009
							</li>
							<li>
								II nagroda na VIII Międzynarodowym Przeglądzie Ekslibrisu
								Drzeworytniczego i Linorytniczego im. Pawła Stellera, Katowice,
								2013
							</li>
							<li>
								Medal Honorowy na 16. Międzynarodowym Triennale Małe Formy
								Grafiki, Łódź, 2017
							</li>
						</ul>
					</div>
					<p>
						Działalność graficzną skupia głównie na klasycznym warsztacie druku
						wypukłego. Najchętniej wypowiada się w technice linorytu, choć
						nierzadko sięga po alternatywne tworzywa oraz inne techniki (np.
						druk ślepy). Od pierwszych lat twórczej aktywności swoje
						zainteresowania koncentruje na potencjale warsztatowym i
						możliwościach artystycznej kreacji jakie tkwią w technice druku
						wypukłego. W graficznej robocie używa nietypowych narzędzi, stosuje
						autorskie sposoby opracowania kliszy graficznej i łączy ze sobą
						różne metody druku. Od wielu lat używa druków (nazywa je
						transferowymi) uzyskanych z przeniesienia obrazu ze świeżo wykonanej
						odbitki graficznej na kolejny arkusz papieru. Z otrzymanych drogą
						transferową lustrzanych odbić buduje wielkoformatowe kompozycje
						tworzące cykle: „Facie ad faciem”, „Videmus nunc per speculum in
						aenigmate” i „Fragmenty większych całości”. Różnorodność wariacji,
						form i formatów w jego twórczości bierze się z potrzeby ciągłego
						eksperymentowania, gromadzenia warsztatowych doświadczeń i szukania
						nowych rozwiązań. Grafikę traktuje jako rodzaj zapisu zarówno
						zjawisk zachodzących w otaczającej rzeczywistości, jak i w obrębie
						ludzkiego, intymnego, wewnętrznego interioru. Wydaje się, że
						podstawowym imperatywem działań artysty jest chęć uczestniczenia w
						graficznej grze, warsztatowym misterium, gdzie technika związana z
						opracowaniem matrycy i materia biorąca udział w procesie druku
						składają się na obraz graficznego dzieła.
					</p>
				</div>
			</div>
		</section>
	);
}
