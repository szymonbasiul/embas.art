'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const quote =
	'W mojej robocie interesuje mnie „jak” na równi z „co”. Uważam, że poprzez „jak”, całość, czyli również „co”, jest głębsze. Że, znajdując właściwą formę, mówię więcej.';

// Słowa wyróżnione cynobrem
const accent = new Set(['„jak”', '„co”.', '„jak”,', '„co”,', 'formę,']);

function Word({
	word,
	progress,
	range,
}: {
	word: string;
	progress: MotionValue<number>;
	range: [number, number];
}) {
	const opacity = useTransform(progress, range, [0.12, 1]);
	const blur = useTransform(progress, range, ['blur(3px)', 'blur(0px)']);
	return (
		<motion.span
			style={{ opacity, filter: blur }}
			className={`mr-[0.25em] inline-block ${accent.has(word) ? 'italic text-cinnabar' : ''}`}
		>
			{word}
		</motion.span>
	);
}

export default function Manifest() {
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
	const words = quote.split(' ');

	return (
		<section
			id="manifest"
			ref={ref}
			className="relative bg-ink px-5 py-28 sm:px-8 md:py-44 lg:px-12"
			aria-label="Cytat"
		>
			<div className="mx-auto max-w-6xl">
				<p className="label mb-10 text-graphite">
					<span className="text-cinnabar">—</span> Motto
				</p>
				<blockquote>
					<p className="font-display text-[clamp(2rem,5.4vw,4.75rem)] font-light leading-[1.08] tracking-[-0.015em] text-paper">
						<span className="sr-only">{quote}</span>
						<span aria-hidden="true">
							{words.map((w, i) => {
								const start = i / words.length;
								return (
									<Word
										key={i}
										word={w}
										progress={scrollYProgress}
										range={[start, start + 1.5 / words.length]}
									/>
								);
							})}
						</span>
					</p>
					<footer className="mt-12 flex items-center gap-4 text-graphite-light md:mt-16">
						<span className="h-px w-16 bg-paper/20" />
						<cite className="not-italic">
							<span className="text-paper">Sławomir Grabowy</span>
							<span className="font-display italic">, Autoportret 60 i 35</span>
						</cite>
					</footer>
				</blockquote>
			</div>
		</section>
	);
}
