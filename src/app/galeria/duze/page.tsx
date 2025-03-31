'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const bigImages = [
  '/strona_d/trzy-gracje-linoryt.jpg',
  '/strona_d/batszeba-linoryt.jpg',
  '/strona_d/interior-linoryt.jpg',
  '/strona_d/exterior-3-linoryt.jpg',
  '/strona_d/exterior-4-linoryt.jpg',
  '/strona_d/exterior-5-linoryt.jpg',
  '/strona_d/exterior-6-linoryt.jpg',
  '/strona_d/exterior-7-linoryt.jpg',
  '/strona_d/interior-zamkniety-linoryt.jpg',
  '/strona_d/judyta-linoryt.jpg',
  '/strona_d/lezaca-nieznajoma-linoryt.jpg',
  '/strona_d/transfiguracja-1-linoryt.jpg',
  '/strona_d/transfiguracja-2-linoryt.jpg',
  '/strona_d/transfiguracja-3-linoryt.jpg',
  '/strona_d/wenus-z-csw-linoryt.jpg',
  '/strona_d/zuzanna-linoryt.jpg',
];

const imageCaptions = [
  'Marek Basiul, Trzy Gracje, linoryt',
  'Marek Basiul, Batszeba, linoryt, 2008',
  'Marek Basiul, INTERIOR - OBSZAR H., linoryt, 2002',
  'Marek Basiul, Exterior III, linoryt, 2003',
  'Marek Basiul, Exterior IV, linoryt, 2003',
  'Marek Basiul, Exterior V, linoryt, 2004',
  'Marek Basiul, Exterior VI, linoryt, 2004',
  'Marek Basiul, Exterior VII, linoryt, 2005',
  'Marek Basiul, Interior - obszar zamknięty, linoryt, 2003',
  'Marek Basiul, Judyta, linoryt, 2007',
  'Marek Basiul, Leżąca Nieznajoma, linoryt, 2005',
  'Marek Basiul, Transfiguracja I, linoryt, druk transferowy, technika własna, 2018',
  'Marek Basiul, Transfiguracja II, linoryt, druk transferowy, technika własna, 2018',
  'Marek Basiul, Transfiguracja III, linoryt, druk transferowy, technika własna, 2018',
  'Marek Basiul, Wenus z CSW, linoryt, druk wklęsły, 2015',
  'Marek Basiul, Zuzanna, linoryt, 2005',
];

const Duze: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? bigImages.length - 1 : prev - 1));
  };
  const nextImage = () => {
    setCurrentIndex((prev) => (prev === bigImages.length - 1 ? 0 : prev + 1));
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

      {/* Główna karuzela */}
      <div className="relative w-full flex justify-center items-center">
        {/* Poprzedni obrazek */}
        <div
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 opacity-30 cursor-pointer"
          onClick={prevImage}
        >
          <div className="relative">
            <Image
              src={bigImages[
                currentIndex === 0 ? bigImages.length - 1 : currentIndex - 1
              ]}
              alt={imageCaptions[
                currentIndex === 0 ? bigImages.length - 1 : currentIndex - 1
              ]}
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
            src={bigImages[currentIndex]}
            alt={imageCaptions[currentIndex]}
            className="max-w-full sm:max-w-[900px] max-h-[600px] sm:max-h-[700px] object-contain transition-all duration-300 ease-in-out z-20 transform scale-100"
            width={900}
            height={700}
            quality={75}
            priority
          />
        </div>

        {/* Następny obrazek */}
        <div
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 opacity-30 cursor-pointer"
          onClick={nextImage}
        >
          <div className="relative">
            <Image
              src={bigImages[
                currentIndex === bigImages.length - 1 ? 0 : currentIndex + 1
              ]}
              alt={imageCaptions[
                currentIndex === bigImages.length - 1 ? 0 : currentIndex + 1
              ]}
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

export default Duze;