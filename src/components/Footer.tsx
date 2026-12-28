import Link from 'next/link';
import { portfolios } from '@/data/works';

export default function Footer() {
	return (
		<footer className="relative overflow-hidden bg-ink text-paper">
			<div className="mx-auto max-w-[1600px] px-5 pt-20 sm:px-8 md:pt-28 lg:px-12">
				<div className="grid gap-12 border-b border-paper/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
					<div>
						<p className="label mb-4 text-graphite">Teki</p>
						<ul className="space-y-2">
							{portfolios.map((p) => (
								<li key={p.slug}>
									<Link href={`/galeria/${p.slug}`} className="link-cut text-paper/80 hover:text-paper">
										{p.title}
									</Link>
								</li>
							))}
						</ul>
					</div>
					<div>
						<p className="label mb-4 text-graphite">Strona</p>
						<ul className="space-y-2">
							<li><Link href="/#biografia" className="link-cut text-paper/80 hover:text-paper">Biografia</Link></li>
							<li><Link href="/#galeria" className="link-cut text-paper/80 hover:text-paper">Galeria</Link></li>
							<li><Link href="/#kontakt" className="link-cut text-paper/80 hover:text-paper">Kontakt</Link></li>
						</ul>
					</div>
					<div>
						<p className="label mb-4 text-graphite">Kontakt</p>
						<a href="mailto:embas@wp.pl" className="link-cut text-paper/80 hover:text-paper">
							embas@wp.pl
						</a>
						<p className="mt-2 text-sm leading-relaxed text-graphite-light">
							WSP UMK, ul. Sienkiewicza 30/32
							<br />
							87-100 Toruń
						</p>
					</div>
					<div className="lg:text-right">
						<p className="label mb-4 text-graphite">Technika</p>
						<p className="font-display text-xl italic leading-snug text-paper/80">
							Linoryt, druk pusty,
							<br />
							druk transferowy
						</p>
					</div>
				</div>
			</div>

			{/* Wielki napis wytłoczony w czerni */}
			<div
				aria-hidden="true"
				className="emboss-dark select-none whitespace-nowrap px-3 text-center font-display text-[24vw] font-medium italic leading-[0.8] tracking-[-0.05em]"
			>
				Basiul
			</div>

			<div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 pb-8 pt-6 text-xs text-graphite sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
				<p>© {new Date().getFullYear()} Marek Basiul. Wszystkie prace chronione prawem autorskim.</p>
				<div className="flex gap-6">
					<Link href="/polityka-prywatnosci" className="link-cut hover:text-paper">
						Polityka prywatności
					</Link>
					<span>Created by Pixel Breeze</span>
				</div>
			</div>
		</footer>
	);
}
