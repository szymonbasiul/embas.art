'use client';
import { useEffect, useRef, type RefObject } from 'react';
import Link from 'next/link';
import {
	motion,
	useScroll,
	useSpring,
	useTransform,
	useVelocity,
	type MotionValue,
} from 'framer-motion';
import { imageSrc, type Portfolio, type Work } from '@/data/works';
import Halftone from '../ui/Halftone';

const pad = (n: number) => String(n).padStart(2, '0');

/** Drewniana klamerka */
function Clip({ className = '' }: { className?: string }) {
	return (
		<span
			aria-hidden="true"
			className={`absolute -top-5 z-10 block h-9 w-[14px] rounded-[2px] bg-gradient-to-r from-[#b59a76] via-[#d4bc98] to-[#9c8160] shadow-[0_2px_3px_rgba(0,0,0,0.5)] ${className}`}
		>
			<span className="absolute left-1/2 top-2.5 h-2.5 w-[17px] -translate-x-1/2 rounded-full bg-[#6f6a62]" />
		</span>
	);
}

function Print({
	work,
	index,
	total,
	swing,
	root,
	onOpen,
	draggedRef,
}: {
	work: Work;
	index: number;
	total: number;
	swing: MotionValue<number>;
	root: RefObject<HTMLDivElement | null>;
	onOpen: (i: number) => void;
	draggedRef: RefObject<boolean>;
}) {
	// Każda odbitka ma inną „wagę”, więc kołysze się trochę inaczej
	const weight = 0.75 + ((index * 37) % 10) / 20;
	const rotate = useTransform(swing, (v) => Math.max(-9, Math.min(9, v * weight)));
	const ratio = work.w / work.h;

	return (
		<motion.li
			className="relative shrink-0 pt-6"
			initial={{ opacity: 0, y: -70, rotate: -6 }}
			whileInView={{ opacity: 1, y: 0, rotate: 0 }}
			viewport={{ root, once: true, amount: 0.02 }}
			transition={{ type: 'spring', stiffness: 70, damping: 9, mass: 0.9, delay: Math.min(index, 5) * 0.08 }}
		>
			<motion.div style={{ rotate }} className="origin-top">
				<div
					className="origin-top [animation:sway_var(--d)_ease-in-out_infinite]"
					style={{ '--d': `${5 + (index % 4) * 0.9}s`, animationDelay: `-${index * 0.7}s` } as React.CSSProperties}
				>
					<Clip className="left-[18%]" />
					<Clip className="right-[18%]" />
					<button
						type="button"
						onClick={() => {
							if (!draggedRef.current) onOpen(index);
						}}
						className="group relative block bg-paper-100 p-[clamp(0.5rem,1.4vh,1rem)] shadow-[0_25px_50px_-18px_rgba(0,0,0,0.85)] transition-[box-shadow,transform] duration-700 ease-press hover:-translate-y-1 hover:shadow-[0_45px_70px_-25px_rgba(0,0,0,0.95)]"
						aria-label={`Otwórz: ${work.title}`}
					>
						<Halftone
							src={imageSrc(work.id)}
							alt={`${work.title}, ${work.technique}${work.year ? `, ${work.year}` : ''}`}
							width={work.w}
							height={work.h}
							cell={7}
							className="block h-[var(--h)] w-auto max-w-none object-contain"
							style={{ aspectRatio: `${ratio}` }}
						/>
						<span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
							<span className="label rounded-full bg-ink/80 px-4 py-2 text-paper backdrop-blur">
								Zobacz
							</span>
						</span>
					</button>
					<p className="mt-4 flex max-w-[calc(var(--h)*1.6)] items-baseline gap-3 text-graphite-light">
						<span className="font-mono text-[0.65rem]">
							{pad(index + 1)}/{pad(total)}
						</span>
						<span className="font-display text-lg italic leading-tight text-paper/85">
							{work.title}
						</span>
						{work.year && <span className="font-mono text-[0.65rem]">{work.year}</span>}
					</p>
				</div>
			</motion.div>
		</motion.li>
	);
}

export default function DryingLine({
	portfolio,
	next,
	onOpen,
}: {
	portfolio: Portfolio;
	next: Portfolio;
	onOpen: (i: number) => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const dragged = useRef(false);
	const { scrollX, scrollXProgress } = useScroll({ container: ref });
	const velocity = useVelocity(scrollX);
	const smooth = useSpring(velocity, { stiffness: 120, damping: 18 });
	const swing = useTransform(smooth, [-3000, 0, 3000], [7, 0, -7]);
	const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 });

	// Kółko myszy przewija w poziomie, przeciąganie myszą przesuwa sznur
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const onWheel = (e: WheelEvent) => {
			if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
				e.preventDefault();
				el.scrollLeft += e.deltaY;
			}
		};
		let startX = 0;
		let startLeft = 0;
		let down = false;
		const onDown = (e: PointerEvent) => {
			if (e.pointerType !== 'mouse' || e.button !== 0) return;
			down = true;
			dragged.current = false;
			startX = e.clientX;
			startLeft = el.scrollLeft;
		};
		const onMove = (e: PointerEvent) => {
			if (!down) return;
			const dx = e.clientX - startX;
			if (Math.abs(dx) > 6) {
				dragged.current = true;
				el.classList.add('cursor-grabbing');
			}
			if (dragged.current) el.scrollLeft = startLeft - dx;
		};
		const onUp = () => {
			down = false;
			el.classList.remove('cursor-grabbing');
			// pozwól, by kliknięcie po przeciągnięciu zostało zignorowane
			setTimeout(() => (dragged.current = false), 0);
		};
		el.addEventListener('wheel', onWheel, { passive: false });
		el.addEventListener('pointerdown', onDown);
		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
		return () => {
			el.removeEventListener('wheel', onWheel);
			el.removeEventListener('pointerdown', onDown);
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
		};
	}, []);

	const onKeyDown = (e: React.KeyboardEvent) => {
		const el = ref.current;
		if (!el) return;
		if (e.key === 'ArrowRight') el.scrollBy({ left: el.clientWidth * 0.6, behavior: 'smooth' });
		if (e.key === 'ArrowLeft') el.scrollBy({ left: -el.clientWidth * 0.6, behavior: 'smooth' });
	};

	return (
		<div className="relative flex min-h-0 flex-1 flex-col">
			<div
				ref={ref}
				tabIndex={0}
				onKeyDown={onKeyDown}
				aria-label={`Prace z teki ${portfolio.title}. Przewiń w poziomie.`}
				className="no-scrollbar relative flex min-h-0 flex-1 cursor-grab items-start overflow-x-auto overflow-y-hidden overscroll-x-contain [--h:clamp(190px,46svh,560px)] focus-visible:outline-none md:[--h:clamp(220px,58svh,640px)]"
			>
				<div className="relative flex w-max items-start gap-[clamp(2.5rem,6vw,6rem)] px-5 pb-10 pt-[9svh] sm:px-8 lg:px-12">
					{/* Sznur */}
					<span
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-[calc(9svh+1.5rem)] h-[2px] bg-gradient-to-b from-[#8a8174] to-[#4f4a43] shadow-[0_3px_4px_rgba(0,0,0,0.5)]"
					/>

					{/* Karta wprowadzająca */}
					<div className="relative w-[min(64vw,24rem)] shrink-0 self-center pt-10">
						<p className="font-display text-[5rem] font-light italic leading-none text-cinnabar/90 md:text-[9rem]">
							{portfolio.numeral}
						</p>
						<h1 className="mt-2 font-display text-4xl font-light leading-none tracking-tight sm:text-5xl md:text-6xl">
							{portfolio.title}
						</h1>
						<p className="mt-6 text-sm leading-relaxed text-graphite-light md:text-[0.95rem]">
							{portfolio.description}
						</p>
						<p className="label mt-8 flex items-center gap-3 text-graphite">
							<span className="h-px w-8 bg-cinnabar" />
							{portfolio.works.length} prac · przewiń
						</p>
					</div>

					<ul className="flex items-start gap-[clamp(2.5rem,6vw,6rem)]">
						{portfolio.works.map((w, i) => (
							<Print
								key={w.id}
								work={w}
								index={i}
								total={portfolio.works.length}
								swing={swing}
								root={ref}
								onOpen={onOpen}
								draggedRef={dragged}
							/>
						))}
					</ul>

					{/* Następna teka */}
					<Link
						href={`/galeria/${next.slug}`}
						className="group relative w-[min(70vw,20rem)] shrink-0 self-center pt-10"
					>
						<span className="label text-graphite">Następna teka</span>
						<span className="mt-4 block font-display text-5xl font-light italic leading-none text-paper/90 transition-colors duration-500 group-hover:text-cinnabar">
							{next.numeral}. {next.title}
						</span>
						<span className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-paper/20 transition-all duration-500 group-hover:translate-x-2 group-hover:border-cinnabar group-hover:bg-cinnabar">
							<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
								<path d="M4 12h16m-6-6 6 6-6 6" />
							</svg>
						</span>
					</Link>
				</div>
			</div>

			{/* Postęp */}
			<div className="flex items-center gap-4 px-5 pb-5 sm:px-8 lg:px-12">
				<span className="label hidden text-graphite sm:inline">Suszarnia</span>
				<div className="relative h-px flex-1 bg-paper/10">
					<motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-cinnabar" />
				</div>
				<span className="label text-graphite">
					<span className="hidden md:inline">kółko / przeciągnij</span>
					<span className="md:hidden">przesuń palcem</span>
				</span>
			</div>
		</div>
	);
}
