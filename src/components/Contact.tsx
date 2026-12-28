import Reveal from './ui/Reveal';
import { RegMark } from './ui/RegMarks';

const EMAIL = 'embas@wp.pl';

export default function Contact() {
	return (
		<section
			id="kontakt"
			className="relative overflow-hidden bg-paper text-ink"
			aria-labelledby="contact-title"
		>
			<div className="relative mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
				<div className="mb-16 flex items-end justify-between gap-6 border-b border-ink/15 pb-6 md:mb-24">
					<h2 id="contact-title" className="font-display text-5xl font-light tracking-tight md:text-7xl">
						Kontakt
					</h2>
					<span className="label text-graphite-dark">03 / 03</span>
				</div>

				<div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
					<Reveal className="lg:col-span-5">
						<p className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.02] tracking-tight">
							Masz pytanie o prace, wystawę lub współpracę?
							<span className="block italic text-cinnabar">Napisz.</span>
						</p>
					</Reveal>

					<Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
						<dl className="relative bg-paper-100 p-6 shadow-[0_1px_0_rgba(0,0,0,0.04),0_30px_80px_-40px_rgba(60,45,30,0.35)] sm:p-10 md:p-12">
							<RegMark className="-left-2.5 -top-2.5" />
							<RegMark className="-right-2.5 -top-2.5" />
							<RegMark className="-bottom-2.5 -left-2.5" />
							<RegMark className="-bottom-2.5 -right-2.5" />

							<div className="border-b border-ink/15 pb-8">
								<dt className="label mb-3 text-graphite-dark">E-mail</dt>
								<dd>
									<a
										href={`mailto:${EMAIL}`}
										className="group inline-flex items-center gap-4 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-light leading-none"
									>
										<span className="link-cut pb-1">{EMAIL}</span>
										<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ease-press group-hover:translate-x-1 group-hover:border-cinnabar group-hover:bg-cinnabar group-hover:text-paper">
											<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
												<path d="M4 12h16m-6-6 6 6-6 6" />
											</svg>
										</span>
									</a>
								</dd>
							</div>

							<div className="pt-8">
								<dt className="label mb-3 text-graphite-dark">Pracownia</dt>
								<dd className="text-lg leading-relaxed text-ink/80">
									Uniwersytet Mikołaja Kopernika
									<br />
									Wydział Sztuk Pięknych, Katedra Grafiki
									<br />
									ul. Sienkiewicza 30/32, 87-100 Toruń
								</dd>
							</div>
						</dl>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
