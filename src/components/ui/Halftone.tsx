'use client';
import { useEffect, useRef, useState } from 'react';

type Props = {
	src: string;
	srcSet?: string;
	sizes?: string;
	alt: string;
	width?: number;
	height?: number;
	className?: string;
	/** rozmiar oczka rastra w px */
	cell?: number;
	/** odsłoń od razu, bez czekania na przewinięcie */
	immediate?: boolean;
	priority?: boolean;
	delay?: number;
	/** czas odsłaniania w ms */
	duration?: number;
	style?: React.CSSProperties;
};

/**
 * Obraz odsłaniany jak raster półtonowy — kropki rosną, aż zleją się w pełną odbitkę.
 * Nawiązanie do rastra obecnego w linorytach Marka Basiula.
 */
export default function Halftone({
	src,
	srcSet,
	sizes,
	alt,
	width,
	height,
	className = '',
	cell = 9,
	immediate = false,
	priority = false,
	delay = 0,
	duration,
	style,
}: Props) {
	const ref = useRef<HTMLImageElement>(null);
	const [visible, setVisible] = useState(immediate);
	const [loaded, setLoaded] = useState(false);
	const [done, setDone] = useState(false);

	useEffect(() => {
		const img = ref.current;
		if (!img) return;
		if (img.complete && img.naturalWidth) setLoaded(true);
		if (immediate) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					io.disconnect();
				}
			},
			{ rootMargin: '0px 0px -12% 0px' }
		);
		io.observe(img);
		return () => io.disconnect();
	}, [immediate]);

	const state = done ? 'is-revealed' : visible && loaded ? 'is-revealing' : '';

	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			ref={ref}
			src={src}
			srcSet={srcSet}
			sizes={sizes}
			alt={alt}
			width={width}
			height={height}
			loading={priority ? 'eager' : 'lazy'}
			fetchPriority={priority ? 'high' : undefined}
			decoding="async"
			draggable={false}
			onLoad={() => setLoaded(true)}
			onAnimationEnd={() => setDone(true)}
			className={`halftone ${state} ${className}`}
			style={
				{
					'--cell': `${cell}px`,
					animationDelay: `${delay}ms`,
					...(duration ? { animationDuration: `${duration}ms` } : {}),
					...style,
				} as React.CSSProperties
			}
		/>
	);
}
