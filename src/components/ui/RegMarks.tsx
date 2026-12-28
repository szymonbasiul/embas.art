/** Znak pasowania — krzyż w okręgu, jakim drukarz zgrywa kolejne matryce. */
export function RegMark({
	className = '',
	style,
}: {
	className?: string;
	style?: React.CSSProperties;
}) {
	return (
		<svg
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			strokeWidth="0.8"
			aria-hidden="true"
			className={`reg-mark ${className}`}
			style={style}
		>
			<circle cx="10" cy="10" r="5" />
			<path d="M10 0v20M0 10h20" />
		</svg>
	);
}

/** Cztery znaki pasowania w narożnikach elementu nadrzędnego (position: relative). */
export default function RegMarks({
	offset = '-0.625rem',
	className = '',
}: {
	offset?: string;
	className?: string;
}) {
	const corners: React.CSSProperties[] = [
		{ top: offset, left: offset },
		{ top: offset, right: offset },
		{ bottom: offset, left: offset },
		{ bottom: offset, right: offset },
	];
	return (
		<>
			{corners.map((pos, i) => (
				<RegMark key={i} className={className} style={pos} />
			))}
		</>
	);
}
