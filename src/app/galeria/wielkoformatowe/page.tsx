'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const wideImages = [
	'/strona_w/facie-ad-faciem-1-linoryt.jpg',
	'/strona_w/facie-ad-faciem-2-linoryt.jpg',
	'/strona_w/facie-ad-faciem-3-linoryt.jpg',
	'/strona_w/facie-ad-faciem-5-linoryt.jpg',
	'/strona_w/wenus-z-csw-albo-fragmenty-wiekszych-calosci-2-linoryt.jpg',
	'/strona_w/wenus-z-csw-albo-fragmenty-wiekszych-calosci-1-linoryt.jpg',
	'/strona_w/videmus-nunc-per-speculum-in-aenigmate-4-linoryt.jpg',
	'/strona_w/videmus-nunc-per-speculum-in-aenigmate-6-linoryt.jpg',
];

const imageCaptions = [
	'Marek Basiul, Facie ad faciem I, linoryt, druk transferowy, 2006',
	'Marek Basiul, Facie ad faciem II, linoryt, druk transferowy, 2006',
	'Marek Basiul, Facie ad faciem III, linoryt, druk transferowy, 2006',
	'Marek Basiul, Facie ad faciem V, linoryt, druk transferowy, 2007',
	'Marek Basiul, Wenus z CSW albo fragmenty większych całości II, linoryt, druk transferowy, 2015',
	'Marek Basiul, Wenus z CSW albo fragmenty większych całości, linoryt, druk transferowy, 2015',
	'Marek Basiul, Videmus nunc per speculum in aenigmate IV, linoryt, druk transferowy, 2008',
	'Marek Basiul, Videmus nunc per speculum in aenigmate VI, linoryt, druk transferowy, 2008',
];

const Wielkoformatowe: React.FC = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const prevImage = () => {
		setCurrentIndex((prev) => (prev === 0 ? wideImages.length - 1 : prev - 1));
	};
	const nextImage = () => {
		setCurrentIndex((prev) => (prev === wideImages.length - 1 ? 0 : prev + 1));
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
			<div className="relative w-full flex justify-center items-center">
				{/* Poprzedni obrazek */}
				<div
					className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 opacity-30 cursor-pointer text-center"
					onClick={prevImage}
				>
					<div className="relative">
						<Image
							src={
								wideImages[
									currentIndex === 0 ? wideImages.length - 1 : currentIndex - 1
								]
							}
							alt={
								imageCaptions[
									currentIndex === 0 ? wideImages.length - 1 : currentIndex - 1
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
						src={wideImages[currentIndex]}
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
								wideImages[
									currentIndex === wideImages.length - 1 ? 0 : currentIndex + 1
								]
							}
							alt={
								imageCaptions[
									currentIndex === wideImages.length - 1 ? 0 : currentIndex + 1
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

export default Wielkoformatowe;
