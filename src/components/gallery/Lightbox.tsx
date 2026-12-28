'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { imageSrc, imageSrcSet, type Work } from '@/data/works';
import Halftone from '../ui/Halftone';

type Props = {
	works: Work[];
	index: number;
	onIndex: (i: number) => void;
	onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, '0');

function Arrow({ dir }: { dir: 'left' | 'right' }) {
	return (
		<svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir === 'left' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
			<path d="M4 12h16m-6-6 6 6-6 6" />
		</svg>
	);
}

export default function Lightbox({ works, index, onIndex, onClose }: Props) {
	const [dir, setDir] = useState(0);
	const [matrix, setMatrix] = useState(false);
	const closeRef = useRef<HTMLButtonElement>(null);
	const work = works[index];

	const go = useCallback(
		(step: number) => {
			setDir(step);
			setMatrix(false);
			onIndex((index + step + works.length) % works.length);
		},
		[index, onIndex, works.length]
	);

	// Klawiatura, blokada przewijania, fokus
	useEffect(() => {
		const prevFocus = document.activeElement as HTMLElement | null;
		closeRef.current?.focus();
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = prevOverflow;
			prevFocus?.focus?.();
		};
	}, []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
			else if (e.key === 'ArrowRight') go(1);
			else if (e.key === 'ArrowLeft') go(-1);
			else if (e.key.toLowerCase() === 'm') setMatrix((m) => !m);
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [go, onClose]);

	// Wczytaj z wyprzedzeniem sąsiednie prace
	useEffect(() => {
		[1, -1].forEach((s) => {
			const w = works[(index + s + works.length) % works.length];
			const img = new Image();
			img.src = imageSrc(w.id, 2000);
		});
	}, [index, works]);

	const onDragEnd = (_: unknown, info: PanInfo) => {
		if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) {
			go(info.offset.x < 0 ? 1 : -1);
		}
	};

	const ratio = work.w / work.h;

	return (
		<motion.div
			role="dialog"
			aria-modal="true"
			aria-label={`${work.title} — podgląd`}
			className="fixed inset-0 z-[70] flex flex-col bg-ink/[0.97] text-paper backdrop-blur-sm [--chrome:16rem] [--side:2rem] sm:[--chrome:12.5rem] sm:[--side:11rem]"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.45 }}
		>
			{/* Pasek górny */}
			<div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
				<span className="font-mono text-xs text-graphite-light">
					<span className="text-paper">{pad(index + 1)}</span> / {pad(works.length)}
				</span>
				<div className="flex items-center gap-2 sm:gap-3">
					<button
						type="button"
						onClick={() => setMatrix((m) => !m)}
						aria-pressed={matrix}
						title="Pokaż matrycę — lustrzane odbicie klocka linoleum (klawisz M)"
						className={`group flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs tracking-wide transition-colors duration-300 ${
							matrix
								? 'border-cinnabar bg-cinnabar text-paper'
								: 'border-paper/20 hover:border-paper/60'
						}`}
					>
						<svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-700 ease-press ${matrix ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
							<path d="M12 3v18M8 7 4 12l4 5M16 7l4 5-4 5" />
						</svg>
						Matryca
					</button>
					<button
						ref={closeRef}
						type="button"
						onClick={onClose}
						aria-label="Zamknij podgląd"
						className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-paper/60"
					>
						<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
							<path d="m5 5 14 14M19 5 5 19" />
						</svg>
					</button>
				</div>
			</div>

			{/* Scena */}
			<div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
				<AnimatePresence mode="popLayout" initial={false} custom={dir}>
					<motion.div
						key={work.id}
						custom={dir}
						variants={{
							enter: (d: number) => ({ opacity: 0, x: d * 120, rotate: d * 2 }),
							center: { opacity: 1, x: 0, rotate: 0 },
							exit: (d: number) => ({ opacity: 0, x: d * -120, rotate: d * -2 }),
						}}
						initial="enter"
						animate="center"
						exit="exit"
						transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
						drag="x"
						dragConstraints={{ left: 0, right: 0 }}
						dragElastic={0.25}
						onDragEnd={onDragEnd}
						className="flex h-full w-full cursor-grab items-center justify-center [perspective:2200px] active:cursor-grabbing"
					>
						{/* Arkusz z dwiema stronami: odbitka i matryca */}
						<motion.div
							className="relative [transform-style:preserve-3d]"
							style={{
								aspectRatio: `${ratio}`,
								width: `min(calc(100vw - var(--side)), calc((100svh - var(--chrome)) * ${ratio}))`,
							}}
							animate={{ rotateY: matrix ? 180 : 0 }}
							transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
						>
							{/* Odbitka */}
							<div className="absolute inset-0 bg-paper-100 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] [backface-visibility:hidden]">
								<Halftone
									key={work.id}
									src={imageSrc(work.id, 2000)}
									srcSet={imageSrcSet(work.id)}
									sizes="92vw"
									alt={`${work.title}, ${work.technique}${work.year ? `, ${work.year}` : ''}`}
									immediate
									priority
									duration={1100}
									cell={8}
									className="h-full w-full object-contain"
								/>
							</div>

							{/* Matryca: lustro + kolor linoleum */}
							<div
								aria-hidden="true"
								className="absolute inset-0 overflow-hidden bg-lino shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={imageSrc(work.id, 900)}
									alt=""
									draggable={false}
									className="h-full w-full -scale-x-100 object-contain contrast-125 mix-blend-multiply"
								/>
								<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18),transparent_35%,transparent_65%,rgba(255,255,255,0.08))]" />
								<div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_6px_rgba(40,30,20,0.35),inset_0_0_40px_rgba(0,0,0,0.35)]" />
							</div>
						</motion.div>
					</motion.div>
				</AnimatePresence>

				<button
					type="button"
					onClick={() => go(-1)}
					aria-label="Poprzednia praca"
					className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-paper/15 bg-ink/40 transition-colors hover:border-paper/60 sm:flex lg:left-6"
				>
					<Arrow dir="left" />
				</button>
				<button
					type="button"
					onClick={() => go(1)}
					aria-label="Następna praca"
					className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-paper/15 bg-ink/40 transition-colors hover:border-paper/60 sm:flex lg:right-6"
				>
					<Arrow dir="right" />
				</button>
			</div>

			{/* Sygnatura — układ jak ołówkowy opis pod odbitką */}
			<div className="px-4 pb-5 pt-4 sm:px-8 sm:pb-7">
				<AnimatePresence mode="wait" initial={false}>
					<motion.div
						key={work.id + String(matrix)}
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.35 }}
						className="mx-auto grid max-w-5xl grid-cols-[auto_1fr_auto] items-baseline gap-4 text-graphite-light"
					>
						<span className="font-mono text-xs">{matrix ? 'matryca' : `${index + 1}/${works.length}`}</span>
						<span className="text-center">
							<span className="block font-display text-xl italic text-paper sm:text-2xl">
								{work.title}
							</span>
							<span className="mt-1 block text-xs sm:text-sm">
								{matrix
									? 'Lustrzane odbicie — tak obraz wygląda na klocku linoleum'
									: `${work.technique}${work.year ? `, ${work.year}` : ''}`}
							</span>
						</span>
						<span className="font-display text-lg italic">M. Basiul</span>
					</motion.div>
				</AnimatePresence>

				{/* Nawigacja mobilna */}
				<div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
					<button type="button" onClick={() => go(-1)} aria-label="Poprzednia praca" className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15">
						<Arrow dir="left" />
					</button>
					<span className="label text-graphite">przesuń</span>
					<button type="button" onClick={() => go(1)} aria-label="Następna praca" className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15">
						<Arrow dir="right" />
					</button>
				</div>
			</div>
		</motion.div>
	);
}
