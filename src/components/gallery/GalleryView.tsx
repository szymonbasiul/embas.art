'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { imageSrc, portfolios, type Portfolio } from '@/data/works';
import DryingLine from './DryingLine';
import Lightbox from './Lightbox';
import Halftone from '../ui/Halftone';

type View = 'line' | 'grid';

function Grid({ portfolio, onOpen }: { portfolio: Portfolio; onOpen: (i: number) => void }) {
	return (
		<div className="mx-auto max-w-[1600px] px-5 pb-24 pt-10 sm:px-8 lg:px-12">
			<div className="mb-14 grid gap-6 border-b border-paper/15 pb-10 md:grid-cols-12">
				<p className="font-display text-7xl font-light italic leading-none text-cinnabar md:col-span-2">
					{portfolio.numeral}
				</p>
				<div className="md:col-span-6">
					<h1 className="font-display text-5xl font-light leading-none tracking-tight md:text-7xl">
						{portfolio.title}
					</h1>
					<p className="mt-4 text-graphite-light">{portfolio.lead}</p>
				</div>
				<p className="text-[0.95rem] leading-relaxed text-graphite-light md:col-span-4">
					{portfolio.description}
				</p>
			</div>

			<ul className="columns-1 gap-8 sm:columns-2 lg:columns-3 [&>li]:mb-12">
				{portfolio.works.map((w, i) => (
					<motion.li
						key={w.id}
						className="break-inside-avoid"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: '0px 0px -8% 0px' }}
						transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
					>
						<button
							type="button"
							onClick={() => onOpen(i)}
							className="group block w-full text-left"
							aria-label={`Otwórz: ${w.title}`}
						>
							<span className="block overflow-hidden bg-paper-100 p-3 transition-transform duration-700 ease-press group-hover:-translate-y-1">
								<Halftone
									src={imageSrc(w.id)}
									alt={`${w.title}, ${w.technique}${w.year ? `, ${w.year}` : ''}`}
									width={w.w}
									height={w.h}
									cell={7}
									className="block h-auto w-full transition-transform duration-[1.2s] ease-press group-hover:scale-[1.03]"
									style={{ aspectRatio: `${w.w} / ${w.h}` }}
								/>
							</span>
							<span className="mt-4 grid grid-cols-[auto_1fr_auto] items-baseline gap-3 text-graphite-light">
								<span className="font-mono text-[0.65rem]">{String(i + 1).padStart(2, '0')}</span>
								<span>
									<span className="block font-display text-xl italic leading-tight text-paper transition-colors group-hover:text-cinnabar">
										{w.title}
									</span>
									<span className="mt-1 block text-xs">{w.technique}</span>
								</span>
								<span className="font-mono text-[0.65rem]">{w.year}</span>
							</span>
						</button>
					</motion.li>
				))}
			</ul>
		</div>
	);
}

export default function GalleryView({ slug }: { slug: string }) {
	const index = portfolios.findIndex((p) => p.slug === slug);
	const portfolio = portfolios[index];
	const next = portfolios[(index + 1) % portfolios.length];
	const [view, setView] = useState<View>('line');
	const [open, setOpen] = useState<number | null>(null);

	// Zapamiętany wybór widoku
	useEffect(() => {
		const saved = localStorage.getItem('gallery-view');
		if (saved === 'grid' || saved === 'line') setView(saved);
	}, []);

	// Suszarnia tylko na większych ekranach — na telefonie prace są za małe, zostaje teka
	const [wide, setWide] = useState<boolean | null>(null);
	useEffect(() => {
		const mq = window.matchMedia('(min-width: 768px)');
		const update = () => setWide(mq.matches);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	}, []);
	const active: View = wide ? view : 'grid';

	const choose = (v: View) => {
		setView(v);
		localStorage.setItem('gallery-view', v);
	};

	return (
		<div
			className={`relative bg-ink text-paper ${
				active === 'line' ? 'flex h-[100svh] flex-col overflow-hidden' : 'min-h-[100svh]'
			}`}
		>
			{/* Delikatne światło reflektora na ścianie pracowni */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,rgba(236,230,220,0.07),transparent_70%)]"
			/>

			<header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
				<Link href="/#galeria" className="group flex items-center gap-3 text-sm">
					<span className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 transition-colors group-hover:border-cinnabar group-hover:bg-cinnabar">
						<svg viewBox="0 0 24 24" className="h-4 w-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
							<path d="M4 12h16m-6-6 6 6-6 6" />
						</svg>
					</span>
					<span className="hidden sm:inline">
						<span className="font-display text-xl font-light">Marek Basiul</span>
					</span>
				</Link>

				<nav aria-label="Teki" className="hidden items-center gap-6 lg:flex">
					{portfolios.map((p) => (
						<Link
							key={p.slug}
							href={`/galeria/${p.slug}`}
							aria-current={p.slug === slug ? 'page' : undefined}
							className={`text-sm transition-colors ${
								p.slug === slug ? 'text-paper' : 'text-graphite hover:text-paper'
							}`}
						>
							<span className="mr-1.5 font-display italic text-cinnabar">{p.numeral}</span>
							{p.title}
						</Link>
					))}
				</nav>

				<div
					role="group"
					aria-label="Widok galerii"
					className="relative hidden rounded-full border border-paper/15 p-1 text-xs md:flex"
				>
					{(
						[
							['line', 'Suszarnia'],
							['grid', 'Teka'],
						] as const
					).map(([v, label]) => (
						<button
							key={v}
							type="button"
							onClick={() => choose(v)}
							aria-pressed={active === v}
							className={`relative rounded-full px-4 py-2 tracking-wide transition-colors ${
								active === v ? 'text-ink' : 'text-graphite-light hover:text-paper'
							}`}
						>
							{active === v && (
								<motion.span
									layoutId="view-pill"
									className="absolute inset-0 rounded-full bg-paper"
									transition={{ type: 'spring', stiffness: 400, damping: 34 }}
								/>
							)}
							<span className="relative">{label}</span>
						</button>
					))}
				</div>
			</header>

			<AnimatePresence mode="wait">
				{wide !== null && (
					<motion.main
						key={active}
						className={active === 'line' ? 'relative flex min-h-0 flex-1 flex-col' : 'relative'}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.4 }}
					>
						{active === 'line' ? (
							<DryingLine portfolio={portfolio} next={next} onOpen={setOpen} />
						) : (
							<Grid portfolio={portfolio} onOpen={setOpen} />
						)}
					</motion.main>
				)}
			</AnimatePresence>

			<AnimatePresence>
				{open !== null && (
					<Lightbox
						works={portfolio.works}
						index={open}
						onIndex={setOpen}
						onClose={() => setOpen(null)}
					/>
				)}
			</AnimatePresence>
		</div>
	);
}
