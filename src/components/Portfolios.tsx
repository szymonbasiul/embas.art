'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { imageSrc, portfolios } from '@/data/works';
import Halftone from './ui/Halftone';
import Reveal from './ui/Reveal';

const fan = [
	{ rotate: -9, x: -46, y: 14 },
	{ rotate: 6, x: 40, y: -6 },
	{ rotate: -1.5, x: 0, y: 0 },
];

/** Pas miniatur z lustrzanym odbiciem — jak odbitki rozłożone na stole. */
function Marquee() {
	const items = portfolios.flatMap((p) =>
		p.works.slice(0, 4).map((w) => ({ ...w, slug: p.slug }))
	);
	const row = [...items, ...items];
	return (
		<div className="relative mt-24 overflow-hidden md:mt-36" aria-hidden="true">
			<div className="flex w-max gap-4 [animation:marquee_90s_linear_infinite] hover:[animation-play-state:paused] md:gap-6">
				{row.map((w, i) => (
					<Link
						key={i}
						href={`/galeria/${w.slug}`}
						tabIndex={-1}
						className="group flex shrink-0 flex-col"
					>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={imageSrc(w.id)}
							alt=""
							loading="lazy"
							decoding="async"
							className="h-36 w-auto object-contain opacity-70 grayscale transition duration-700 group-hover:opacity-100 group-hover:grayscale-0 md:h-52"
							style={{ aspectRatio: `${w.w} / ${w.h}` }}
						/>
						<span
							className="mt-1.5 block h-14 overflow-hidden md:h-20"
							style={{
								WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,.28), transparent)',
								maskImage: 'linear-gradient(to bottom, rgba(0,0,0,.28), transparent)',
							}}
						>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={imageSrc(w.id)}
								alt=""
								loading="lazy"
								decoding="async"
								className="h-36 w-auto -scale-y-100 object-contain grayscale md:h-52"
								style={{ aspectRatio: `${w.w} / ${w.h}` }}
							/>
						</span>
					</Link>
				))}
			</div>
			<div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink md:w-40" />
			<div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink md:w-40" />
		</div>
	);
}

export default function Portfolios() {
	const listRef = useRef<HTMLDivElement>(null);
	const [hovered, setHovered] = useState<number | null>(null);
	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const x = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.6 });
	const y = useSpring(my, { stiffness: 180, damping: 22, mass: 0.6 });

	const onMove = (e: React.MouseEvent) => {
		const r = listRef.current?.getBoundingClientRect();
		if (!r) return;
		mx.set(e.clientX - r.left);
		my.set(e.clientY - r.top);
	};

	return (
		<section id="galeria" className="relative bg-ink py-24 md:py-36" aria-labelledby="gal-title">
			<div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
				<div className="mb-14 flex items-end justify-between gap-6 border-b border-paper/15 pb-6 md:mb-20">
					<h2 id="gal-title" className="font-display text-5xl font-light tracking-tight md:text-7xl">
						Galeria
					</h2>
					<span className="label text-graphite">02 / 03</span>
				</div>

				<div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
					<Reveal className="md:col-span-5">
						<p className="label text-cinnabar">Cztery teki</p>
					</Reveal>
					<Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
						<p className="font-display text-2xl font-light leading-snug text-paper/85 md:text-3xl">
							Odbitki rozłożone w tekach według formatu i techniki — od kameralnych druków
							pustych po wielkoformatowe kompozycje z lustrzanych transferów.
						</p>
					</Reveal>
				</div>

				<div
					ref={listRef}
					onMouseMove={onMove}
					onMouseLeave={() => setHovered(null)}
					className="relative"
				>
				<ul>
					{portfolios.map((p, i) => (
						<li key={p.slug} className="border-t border-paper/15 last:border-b">
							<Link
								href={`/galeria/${p.slug}`}
								onMouseEnter={() => setHovered(i)}
								onFocus={() => setHovered(i)}
								onBlur={() => setHovered(null)}
								className="group relative grid grid-cols-[2.75rem_1fr] items-baseline gap-x-4 py-7 md:grid-cols-[5rem_1fr_auto] md:py-10 lg:grid-cols-[6rem_1.3fr_1fr_auto]"
							>
								<span className="font-display text-xl italic text-graphite transition-colors duration-500 group-hover:text-cinnabar md:text-2xl">
									{p.numeral}
								</span>

								<span>
									{/* Okładka — tylko na urządzeniach bez kursora */}
									<span className="mb-5 block overflow-hidden md:hidden">
										<Halftone
											src={imageSrc(p.cover)}
											alt=""
											className="aspect-[16/10] w-full object-cover"
											cell={7}
										/>
									</span>
									<span className="block font-display text-[2.6rem] font-light leading-none tracking-tight transition-transform duration-700 ease-press group-hover:translate-x-3 sm:text-6xl lg:text-7xl xl:text-8xl">
										{p.title}
									</span>
									<span className="mt-3 block text-sm text-graphite-light lg:hidden">
										{p.lead}
									</span>
								</span>

								<span className="hidden text-sm leading-relaxed text-graphite-light lg:block">
									{p.lead}
								</span>

								<span className="col-start-2 mt-4 flex items-center gap-4 md:col-start-auto md:mt-0">
									<span className="label text-graphite">
										{String(p.works.length).padStart(2, '0')} prac
									</span>
									<span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-paper/20 transition-colors duration-500 group-hover:border-cinnabar group-hover:bg-cinnabar">
										<svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 ease-press group-hover:translate-x-[250%]" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
											<path d="M4 12h16m-6-6 6 6-6 6" />
										</svg>
										<svg viewBox="0 0 24 24" className="absolute h-4 w-4 -translate-x-[250%] transition-transform duration-500 ease-press group-hover:translate-x-0" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
											<path d="M4 12h16m-6-6 6 6-6 6" />
										</svg>
									</span>
								</span>
							</Link>
						</li>
					))}
				</ul>

					{/* Wachlarz odbitek podążający za kursorem */}
					<motion.div
						aria-hidden="true"
						style={{ x, y }}
						className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
					>
						<AnimatePresence>
							{hovered !== null && (
								<motion.div
									key={hovered}
									className="relative"
									initial={{ opacity: 0, scale: 0.85 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
									transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
								>
									{portfolios[hovered].works.slice(0, 3).map((w, j) => (
										<motion.div
											key={w.id}
											className="absolute left-1/2 top-1/2 bg-paper-100 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
											initial={{ rotate: 0, x: '-50%', y: '-50%' }}
											animate={{
												rotate: fan[j].rotate,
												x: `calc(-50% + ${fan[j].x}px)`,
												y: `calc(-50% + ${fan[j].y}px)`,
											}}
											transition={{ duration: 0.7, delay: j * 0.04, ease: [0.22, 1, 0.36, 1] }}
										>
											<Halftone
												src={imageSrc(w.id)}
												alt=""
												immediate
												duration={700}
												cell={6}
												className="block max-w-none object-cover"
												style={
													w.w >= w.h
														? { width: '16rem', aspectRatio: `${w.w} / ${w.h}` }
														: { height: '18rem', aspectRatio: `${w.w} / ${w.h}` }
												}
											/>
										</motion.div>
									))}
								</motion.div>
							)}
						</AnimatePresence>
					</motion.div>
				</div>
			</div>

			<Marquee />
		</section>
	);
}
