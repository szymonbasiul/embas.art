'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

const KEY = 'cookie-notice-dismissed';

/** Informacja, że strona nie używa plików cookies. Po zamknięciu nie pojawia się ponownie. */
export default function CookieNotice() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		let dismissed = false;
		try {
			dismissed = localStorage.getItem(KEY) === '1';
		} catch {
			// brak dostępu do pamięci przeglądarki — pokaż informację
		}
		if (dismissed) return;
		const t = setTimeout(() => setVisible(true), 1800);
		return () => clearTimeout(t);
	}, []);

	const dismiss = () => {
		setVisible(false);
		try {
			localStorage.setItem(KEY, '1');
		} catch {
			// ignoruj
		}
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.aside
					role="region"
					aria-label="Informacja o plikach cookies"
					className="fixed inset-x-3 bottom-3 z-[55] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[25rem]"
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 24, transition: { duration: 0.3 } }}
					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
				>
					<div className="relative border border-paper/10 bg-ink-800/95 p-5 text-paper shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-6">
						<p className="label mb-3 flex items-center gap-3 text-cinnabar">
							<span className="h-px w-6 bg-cinnabar" />
							Bez ciasteczek
						</p>
						<p className="text-sm leading-relaxed text-paper/85">
							Ta strona nie używa plików cookies ani narzędzi analitycznych i śledzących.
						</p>
						<div className="mt-5 flex items-center justify-between gap-4">
							<Link
								href="/polityka-prywatnosci"
								className="link-cut text-xs tracking-wide text-graphite-light hover:text-paper"
							>
								Polityka prywatności
							</Link>
							<button
								type="button"
								onClick={dismiss}
								className="group relative overflow-hidden rounded-full border border-paper/25 px-5 py-2.5 text-xs tracking-wide transition-colors hover:border-cinnabar"
							>
								<span className="absolute inset-0 origin-left scale-x-0 bg-cinnabar transition-transform duration-500 ease-press group-hover:scale-x-100" />
								<span className="relative">Rozumiem</span>
							</button>
						</div>
					</div>
				</motion.aside>
			)}
		</AnimatePresence>
	);
}
