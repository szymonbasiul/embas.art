'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
	{ id: 'biografia', label: 'Biografia', n: '01' },
	{ id: 'galeria', label: 'Galeria', n: '02' },
	{ id: 'kontakt', label: 'Kontakt', n: '03' },
];

export default function Navbar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
	const pathname = usePathname();
	const isHome = pathname === '/';
	const [hidden, setHidden] = useState(false);
	const [solid, setSolid] = useState(false);
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState<string | null>(null);

	// Chowanie przy przewijaniu w dół, pokazywanie przy przewijaniu w górę
	useEffect(() => {
		let last = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			setSolid(y > 40);
			setHidden(y > 240 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
			last = y;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	// Aktywna sekcja (tylko na stronie głównej)
	useEffect(() => {
		if (!isHome) return;
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => {
					if (e.isIntersecting) setActive(e.target.id);
				});
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		['home', ...links.map((l) => l.id)].forEach((id) => {
			const el = document.getElementById(id);
			if (el) io.observe(el);
		});
		return () => io.disconnect();
	}, [isHome]);

	// Blokada przewijania i Esc przy otwartym menu
	useEffect(() => {
		if (!open) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = prev;
			window.removeEventListener('keydown', onKey);
		};
	}, [open]);

	const light = tone === 'light' && !solid && !open;

	return (
		<>
			<header
				className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-press ${
					hidden && !open ? '-translate-y-full' : 'translate-y-0'
				} ${
					solid && !open
						? 'border-b border-paper/10 bg-ink/80 backdrop-blur-md'
						: 'border-b border-transparent'
				}`}
			>
				<nav
					className={`mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8 md:h-20 lg:px-12 ${
						light ? 'text-ink' : 'text-paper'
					}`}
					aria-label="Główna nawigacja"
				>
					<Link
						href="/"
						className="group flex items-baseline gap-3"
						onClick={(e) => {
							setOpen(false);
							// Na stronie głównej płynnie przewiń na górę, jak przycisk „do góry”
							if (isHome) {
								e.preventDefault();
								const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
								window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
								if (window.location.hash) history.replaceState(null, '', '/');
							}
						}}
						aria-label="Marek Basiul — strona główna"
					>
						<span className="font-display text-2xl font-light leading-none tracking-tight md:text-[1.7rem]">
							Marek Basiul
						</span>
						<span className="label hidden text-graphite transition-colors group-hover:text-cinnabar sm:inline">
							linoryt
						</span>
					</Link>

					<ul className="hidden items-center gap-10 md:flex">
						{links.map((l) => (
							<li key={l.id}>
								<Link
									href={`/#${l.id}`}
									className="group flex items-baseline gap-2 text-sm"
									aria-current={active === l.id ? 'true' : undefined}
								>
									<span
										className={`font-mono text-[0.65rem] transition-colors ${
											active === l.id ? 'text-cinnabar' : 'text-graphite'
										}`}
									>
										{l.n}
									</span>
									<span className="link-cut pb-0.5 tracking-wide">{l.label}</span>
								</Link>
							</li>
						))}
					</ul>

					<button
						type="button"
						className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
						onClick={() => setOpen((o) => !o)}
						aria-expanded={open}
						aria-controls="mobile-menu"
						aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
					>
						<span className="relative block h-3 w-7">
							<span
								className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-press ${
									open ? 'translate-y-1.5 rotate-45' : ''
								}`}
							/>
							<span
								className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-500 ease-press ${
									open ? 'w-full -translate-y-1.5 -rotate-45' : 'w-4'
								}`}
							/>
						</span>
					</button>
				</nav>
			</header>

			<AnimatePresence>
				{open && (
					<motion.div
						id="mobile-menu"
						className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 md:hidden"
						initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2rem)' }}
						animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2rem)' }}
						exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2rem)' }}
						transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
					>
						<ul className="space-y-2">
							{links.map((l, i) => (
								<motion.li
									key={l.id}
									initial={{ opacity: 0, y: 40 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.25 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
								>
									<Link
										href={`/#${l.id}`}
										onClick={() => setOpen(false)}
										className="flex items-baseline gap-4 border-b border-paper/10 py-4"
									>
										<span className="font-mono text-xs text-cinnabar">{l.n}</span>
										<span className="font-display text-5xl font-light">{l.label}</span>
									</Link>
								</motion.li>
							))}
						</ul>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.6 }}
							className="space-y-1 text-sm text-graphite-light"
						>
							<a href="mailto:embas@wp.pl" className="block text-paper">
								embas@wp.pl
							</a>
							<p>Wydział Sztuk Pięknych UMK, Toruń</p>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
