'use client';
import { motion, type HTMLMotionProps } from 'framer-motion';

/** Wejście elementu jak farba przenoszona na papier: z rozmycia do ostrości. */
export default function Reveal({
	delay = 0,
	y = 18,
	children,
	...rest
}: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
	return (
		<motion.div
			initial={{ opacity: 0, y, filter: 'blur(8px)' }}
			whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
			viewport={{ once: true, margin: '0px 0px -10% 0px' }}
			transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
			{...rest}
		>
			{children}
		</motion.div>
	);
}
