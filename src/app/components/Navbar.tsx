'use client';
import { useCallback, useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import closeIcon from '../../../public/close-button.svg';
import burgerIcon from '../../../public/burger-menu.svg';
import arrowUp from '../../../public/left-arrow-brown.png';
import logo from '../icon.png';

export default function Navbar() {
	// Użycie useMemo, aby uniknąć zmian 'sectionIds' przy każdym renderze
	const sectionIds = useMemo(
		() => ['home', 'biografia', 'galeria', 'kontakt'],
		[]
	);

	const [scroll, setScroll] = useState(false);
	const [isVisible, setIsVisible] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [activeLink, setActiveLink] = useState('home');

	// Funkcja do określania aktywnej sekcji na podstawie scrolla
	const determineActiveSection = useCallback(() => {
		sectionIds.forEach((id) => {
			const section = document.getElementById(id);
			if (section) {
				const rect = section.getBoundingClientRect();
				if (rect.top <= 120 && rect.bottom >= 120) {
					setActiveLink(id);
				}
			}
		});
	}, [sectionIds]);

	// Funkcja do obsługi scrolla
	useEffect(() => {
		const handleScroll = () => {
			setScroll(window.scrollY > 100);
			determineActiveSection();
			setIsVisible(window.scrollY > 200);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [determineActiveSection]);

	const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	return (
		<>
			<nav
				className={`fixed top-0 w-full h-[110px] flex justify-between items-center px-5 bg-dark text-beigeLight transition-all duration-500 ease-in-out z-30 ${
					scroll ? 'bg-opacity-85 shadow-lg' : 'bg-opacity-100'
				}`}
			>
				{/* Logo */}
				<div className="flex items-center">
					<Link href="#home" className="flex items-center">
						<div className=" overflow-hidden drop-shadow-xl">
							<Image
								src={logo}
								alt="Logo Marka Basiula, artysty grafika"
								className="max-w-[4em] h-[4em] rounded-r-md"
							/>
						</div>
						<p className="text-2xl px-10 font-bold">Marek Basiul</p>
					</Link>
				</div>

				{/* Nawigacja desktopowa */}
				<ul className="hidden lg:flex text-xl font-bold h-full">
					{sectionIds.map((id) => (
						<li key={id} className="flex-1 h-full">
							<Link
								href={`/#${id}`}
								className={`flex items-center justify-center w-full h-full p-8 transition duration-300 ${
									id === activeLink
										? 'bg-brown text-white' // Aktywny link
										: 'hover:bg-brown hover:bg-opacity-80'
								}`}
							>
								{id.charAt(0).toUpperCase() + id.slice(1)}
							</Link>
						</li>
					))}
				</ul>

				{/* Przycisk powrotu do góry */}
				{isVisible && (
					<button
						onClick={scrollToTop}
						className="fixed bottom-6 right-6 border-brown border-2 border-solid text-white p-4 rounded-full shadow-lg hover:bg-brown hover:bg-opacity-30 transition duration-300 ease-in-out"
						style={{ width: '70px', height: '70px' }}
						aria-label="Przewiń do góry"
					>
						<Image
							src={arrowUp}
							alt="Strzałka do przewinięcia strony do góry"
							width={60}
							height={60}
							className="rotate-90"
						/>
					</button>
				)}

				{/* Przycisk menu mobilnego */}
				<button
					className="lg:hidden z-30"
					onClick={toggleMenu}
					aria-label={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
				>
					<Image
						src={isMenuOpen ? closeIcon : burgerIcon}
						width={40}
						height={40}
						alt={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
					/>
				</button>

				{/* Nawigacja mobilna */}
				<div
					className={`fixed top-0 right-0 w-full h-screen bg-dark bg-opacity-95 flex flex-col items-center justify-center transition-transform duration-500 ease-in-out z-20 ${
						isMenuOpen ? 'translate-x-0' : 'translate-x-full'
					}`}
				>
					<ul className="space-y-8 text-2xl font-semibold">
						{sectionIds.map((id) => (
							<li key={id} className="w-full text-center">
								<Link
									href={`/#${id}`}
									onClick={toggleMenu}
									className={`block w-full py-4 px-6 rounded-md text-white transition duration-300 ease-in-out ${
										id === activeLink
											? 'bg-brown text-white'
											: 'hover:bg-brown hover:bg-opacity-80'
									}`}
								>
									{id.charAt(0).toUpperCase() + id.slice(1)}
								</Link>
							</li>
						))}
					</ul>
				</div>
			</nav>
		</>
	);
}
