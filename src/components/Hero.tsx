'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Halftone from './ui/Halftone';
import RegMarks from './ui/RegMarks';

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
	return (
		<span className="inline-flex overflow-hidden pb-[0.08em]" aria-hidden="true">
			{text.split('').map((ch, i) => (
				<motion.span
					key={i}
					className="inline-block"
					initial={{ y: '105%' }}
					animate={{ y: 0 }}
					transition={{ duration: 1.1, delay: delay + i * 0.045, ease }}
				>
					{ch}
				</motion.span>
			))}
		</span>
	);
}

export default function Hero() {
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
	const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
	const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
	const frameOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
	const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
	const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

	return (
		<section
			id="home"
			ref={ref}
			className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-ink pt-16 md:pt-20"
		>
			{/* Zdjęcie pracowni na całą powierzchnię */}
			<motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
				<motion.div
					className="h-full w-full"
					initial={{ scale: 1.14 }}
					animate={{ scale: 1 }}
					transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}
				>
					<Halftone
						src="/prace/site/pracownia-2000.webp"
						srcSet="/prace/site/pracownia-900.webp 900w, /prace/site/pracownia-2000.webp 2000w"
						sizes="100vw"
						alt="Stół w pracowni Marka Basiula: dłuta, wałki i odbitki linorytów"
						className="h-full w-full object-cover object-[60%_50%] brightness-[0.8] contrast-[1.08] grayscale-[0.65] sepia-[0.15]"
						cell={11}
						immediate
						priority
						delay={300}
						duration={2200}
					/>
				</motion.div>
			</motion.div>

			{/* Przyciemnienia: czytelność tekstu i winieta */}
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<div className="absolute inset-0 bg-ink/30" />
				<div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />
				<div className="absolute inset-y-0 left-0 hidden w-[65%] bg-gradient-to-r from-ink/80 via-ink/35 to-transparent md:block" />
				<div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(15,14,13,0.55)_100%)]" />
			</div>

			{/* Ślad płyty — odcisk matrycy wokół odbitki, ze znakami pasowania */}
			<motion.div
				aria-hidden="true"
				style={{ opacity: frameOpacity }}
				className="pointer-events-none absolute inset-2.5 z-10 sm:inset-4 lg:inset-5"
			>
				<motion.div
					className="absolute inset-0 border border-paper/[0.14] shadow-[inset_1px_1px_0_rgba(0,0,0,0.35)]"
					initial={{ opacity: 0, scale: 1.02 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ delay: 1, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
				/>
				<motion.div
					className="absolute inset-0"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1.6, duration: 1 }}
				>
					<RegMarks />
				</motion.div>
			</motion.div>

			{/* Nazwisko z odbiciem lustrzanym (druk transferowy) */}
			<motion.div
				style={{ y: nameY, opacity: fade }}
				className="relative z-10 mt-auto px-5 pb-28 sm:px-8 md:pb-32 lg:px-12"
			>
				<motion.p
					className="label mb-5 flex items-center gap-3 text-graphite-light md:mb-8"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1.2, duration: 1 }}
				>
					<span className="h-px w-10 bg-cinnabar" />
					Artysta grafik · Profesor UMK
				</motion.p>

				<h1
					className="font-display font-light leading-[0.82] tracking-[-0.035em] text-paper"
					aria-label="Marek Basiul"
				>
					<span className="block text-[clamp(4.2rem,17vw,15rem)]">
						<Letters text="Marek" delay={0.15} />
					</span>
					<span className="block pl-[0.6em] text-[clamp(4.2rem,17vw,15rem)] italic md:pl-[1.2em]">
						<Letters text="Basiul" delay={0.4} />
					</span>
				</h1>

				{/* Lustrzane odbicie — jak odbitka przeniesiona na sąsiedni arkusz */}
				<motion.div
					aria-hidden="true"
					className="pointer-events-none -mt-[0.12em] select-none pl-[0.6em] font-display text-[clamp(4.2rem,17vw,15rem)] font-light italic leading-[0.82] tracking-[-0.035em] text-paper md:pl-[1.2em]"
					style={{
						WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,.4), transparent 62%)',
						maskImage: 'linear-gradient(to top, rgba(0,0,0,.4), transparent 62%)',
					}}
					initial={{ scaleY: 0, opacity: 0 }}
					animate={{ scaleY: -1, opacity: 0.5 }}
					transition={{ delay: 1.4, duration: 1.6, ease }}
				>
					Basiul
				</motion.div>
			</motion.div>

			{/* Dolny pasek */}
			<motion.div
				className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-5 pb-6 sm:px-8 md:pb-8 lg:px-12"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1.6, duration: 1 }}
			>
				<p className="label max-w-[14rem] leading-relaxed text-graphite">
					Linoryt · Druk pusty
					<br />
					Druk transferowy
				</p>
				<a
					href="#manifest"
					className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col sm:flex items-center gap-3 text-graphite-light md:bottom-8"
					aria-label="Przewiń do treści"
				>
					<span className="label hidden sm:block">Przewiń</span>
					<span className="relative block h-12 w-px overflow-hidden bg-paper/10">
						<span className="absolute inset-0 bg-cinnabar [animation:scroll-cue_2.4s_cubic-bezier(.65,0,.35,1)_infinite]" />
					</span>
				</a>
				<p className="label hidden text-right leading-relaxed text-graphite sm:block">
					Pracownia wypukłodruku
					<br />
					WSP UMK, Toruń
				</p>
			</motion.div>
		</section>
	);
}
