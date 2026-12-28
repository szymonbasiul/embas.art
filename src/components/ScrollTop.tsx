'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';

/**
 * Przycisk powrotu na górę w formie znaku pasowania.
 * Cynobrowy pierścień wypełnia się w miarę przewijania strony.
 */
export default function ScrollTop() {
	const { scrollY, scrollYProgress } = useScroll();
	const [visible, setVisible] = useState(false);

	useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 700));

	const toTop = () => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					type="button"
					onClick={toTop}
					aria-label="Przewiń na górę strony"
					className="group fixed bottom-5 right-5 z-30 h-14 w-14 text-paper sm:bottom-8 sm:right-8 md:h-16 md:w-16"
					initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
					animate={{ opacity: 1, scale: 1, rotate: 0 }}
					exit={{ opacity: 0, scale: 0.6, rotate: 90 }}
					transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
				>
					{/* Tło */}
					<span className="absolute inset-[14%] rounded-full bg-ink/75 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors duration-500 group-hover:bg-cinnabar" />

					<svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
						{/* Kreski znaku pasowania — obracają się przy najechaniu */}
						<g
							className="origin-center stroke-cinnabar transition-transform duration-700 ease-press [transform-box:fill-box] group-hover:rotate-45"
							strokeWidth="1"
						>
							<line x1="32" y1="0" x2="32" y2="9" />
							<line x1="32" y1="55" x2="32" y2="64" />
							<line x1="0" y1="32" x2="9" y2="32" />
							<line x1="55" y1="32" x2="64" y2="32" />
						</g>
						{/* Pierścień — tor */}
						<circle cx="32" cy="32" r="23" fill="none" className="stroke-paper/15" strokeWidth="1" />
						{/* Pierścień — postęp przewijania */}
						<motion.circle
							cx="32"
							cy="32"
							r="23"
							fill="none"
							className="stroke-cinnabar transition-colors duration-500 group-hover:stroke-paper"
							strokeWidth="1.5"
							strokeLinecap="round"
							style={{ pathLength: scrollYProgress, rotate: -90, transformOrigin: '50% 50%' }}
						/>
					</svg>

					{/* Strzałka */}
					<span className="absolute inset-[14%] flex items-center justify-center overflow-hidden rounded-full">
						<svg
							viewBox="0 0 24 24"
							className="h-4 w-4 transition-transform duration-500 ease-press group-hover:-translate-y-[180%]"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.3"
							aria-hidden="true"
						>
							<path d="M12 20V4m-6 6 6-6 6 6" />
						</svg>
						<svg
							viewBox="0 0 24 24"
							className="absolute h-4 w-4 translate-y-[180%] transition-transform duration-500 ease-press group-hover:translate-y-0"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.3"
							aria-hidden="true"
						>
							<path d="M12 20V4m-6 6 6-6 6 6" />
						</svg>
					</span>
				</motion.button>
			)}
		</AnimatePresence>
	);
}
