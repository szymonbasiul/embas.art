'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const smallImages = [
	'/strona_m/e-albo-i-nie-linoryt.jpg',
	'/strona_m/gdy-sie-konczy-dzien-linoryt.jpg',
	'/strona_m/lux-in-tenebris-1a.jpg',
	'/strona_m/lux-in-tenebris-1.jpg',
	'/strona_m/lux-in-tenebris-2.jpg',
	'/strona_m/lux-in-tenebris-3.jpg',
	'/strona_m/lux-in-tenebris-5.jpg',
	'/strona_m/zrodlo-albo-lzy-samsona-linoryt.jpg',
	'/strona_m/tors-h-linoryt.jpg',
	'/strona_m/wielkie-czarne-slonce-albo-zeppelin-2.jpg',
];

const imageCaptions = [
	'Marek Basiul, E. albo i nie, linoryt, 2003',
	'Marek Basiul, Gdy się kończy dzień, linoryt, druk pusty, 1992',
	'Marek Basiul, Lux in tenebris Ia, linoryt, 2016',
	'Marek Basiul, Lux in tenebris I, linoryt, druk pusty, 2016',
	'Marek Basiul, Lux in tenebris II, linoryt, druk pusty, 2016',
	'Marek Basiul, Lux in tenebris III, linoryt barwny, druk pusty, 2016',
	'Marek Basiul, Lux in tenebris V, linoryt, druk pusty, 2017',
	'Marek Basiul, Źródło albo łzy Samsona, linoryt, druk pusty, 2003',
	'Marek Basiul, Tors H., linoryt, druk pusty, 2002',
	'Marek Basiul, Wielkie czarne słońce albo Zeppelin II, linoryt, druk pusty, 1994',
];

const Male: React.FC = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const prevImage = () => {
		setCurrentIndex((prev) => (prev === 0 ? smallImages.length - 1 : prev - 1));
	};
	const nextImage = () => {
		setCurrentIndex((prev) => (prev === smallImages.length - 1 ? 0 : prev + 1));
	};

	return (
		<div className="h-screen flex flex-col justify-between bg-dark bg-opacity-90 py-6 px-4 sm:px-6">
			{/* Nawigacja - Powrót do galerii */}
			<nav className="mb-6 flex justify-center gap-4 flex-wrap">
				<Link
					href="/#galeria"
					className="px-6 py-3 bg-beigeLight text-dark font-bold rounded-lg shadow-md hover:bg-opacity-80 transition"
				>
					Powrót do galerii
				</Link>
			</nav>

			{/* Główna karuzela z dużymi obrazkami */}
			<div className="relative w-full flex justify-center items-center cursor-pointer">
				{/* Poprzedni obrazek */}
				<div
					className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 opacity-30 cursor-pointer text-center"
					onClick={prevImage}
				>
					<div className="relative">
						<Image
							src={
								smallImages[ 
									currentIndex === 0 ? smallImages.length - 1 : currentIndex - 1
								]
							}
							alt={
								imageCaptions[
									currentIndex === 0 ? smallImages.length - 1 : currentIndex - 1
								]
							}
							className="max-w-full sm:max-w-[600px] max-h-[400px] sm:max-h-[500px] object-contain transition-all duration-300 ease-in-out transform scale-75"
							width={600}
							height={400}
							quality={75}
						/>
						{/* Tekst "Zobacz" po lewej stronie */}
						<div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-40 px-4 py-2">
							<p className="text-beigeLight font-bold text-xl">Zobacz</p>
						</div>
					</div>
				</div>

				{/* Główny obrazek */}
				<div className="w-full flex justify-center items-center overflow-hidden">
					<Image
						src={smallImages[currentIndex]}
						alt={imageCaptions[currentIndex]}
						className="max-w-full sm:max-w-[900px] max-h-[600px] sm:max-h-[700px] object-contain transition-all duration-300 ease-in-out z-20 transform scale-100"
						width={900}
						height={700}
						quality={75}
						priority
						onClick={nextImage}
					/>
				</div>

				{/* Następny obrazek */}
				<div
					className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 opacity-30 cursor-pointer text-center"
					onClick={nextImage}
				>
					<div className="relative">
						<Image
							src={
								smallImages[
									currentIndex === smallImages.length - 1 ? 0 : currentIndex + 1
								]
							}
							alt={
								imageCaptions[
									currentIndex === smallImages.length - 1 ? 0 : currentIndex + 1
								]
							}
							className="max-w-full sm:max-w-[600px] max-h-[400px] sm:max-h-[500px] object-contain transition-all duration-300 ease-in-out transform scale-75"
							width={600}
							height={400}
							quality={75}
						/>
						{/* Tekst "Zobacz" po prawej stronie */}
						<div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-40 px-4 py-2">
							<p className="text-beigeLight font-bold text-xl">Zobacz</p>
						</div>
					</div>
				</div>
			</div>

			{/* Podpis dla głównego obrazka */}
			<div className="text-center mt-4 text-white">
				<p className="text-lg">{imageCaptions[currentIndex]}</p>
			</div>
		</div>
	);
};

export default Male;