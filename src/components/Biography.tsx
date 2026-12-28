'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import Halftone from './ui/Halftone';
import Reveal from './ui/Reveal';
import { RegMark } from './ui/RegMarks';
import { awards } from '@/data/works';

const stats = [
	{ value: 40, prefix: '~', label: 'lat pracy dydaktycznej na UMK' },
	{ value: 20, prefix: '20+', label: 'wystaw indywidualnych', static: true },
	{ value: 300, prefix: '~', label: 'wystaw zbiorowych w Polsce i za granicą' },
	{ value: 30, prefix: '30+', label: 'nagród i wyróżnień', static: true },
];

function Counter({ to, prefix = '', isStatic }: { to: number; prefix?: string; isStatic?: boolean }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, margin: '-15% 0px' });
	const [n, setN] = useState(0);
	useEffect(() => {
		if (!inView) return;
		const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
		return () => c.stop();
	}, [inView, to]);
	const label = isStatic ? prefix.replace(String(to), String(n)) : `${prefix}${n}`;
	return <span ref={ref}>{label}</span>;
}

export default function Biography() {
	return (
		<section
			id="biografia"
			className="relative overflow-hidden bg-paper text-ink"
			aria-labelledby="bio-title"
		>
			{/* Wytłoczony napis w tle — druk ślepy */}
			<div
				aria-hidden="true"
				className="emboss pointer-events-none absolute -right-[0.08em] top-6 select-none font-display text-[clamp(7rem,26vw,24rem)] font-medium italic leading-none tracking-[-0.04em] md:top-10"
			>
				Basiul
			</div>

			<div className="relative mx-auto max-w-[1600px] px-5 py-24 sm:px-8 md:py-36 lg:px-12">
				<div className="mb-16 flex items-end justify-between gap-6 border-b border-ink/15 pb-6 md:mb-24">
					<h2 id="bio-title" className="font-display text-5xl font-light tracking-tight md:text-7xl">
						Biografia
					</h2>
					<span className="label text-graphite-dark">01 / 03</span>
				</div>

				<div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
					{/* Portret */}
					<div className="lg:col-span-4">
						<div className="lg:sticky lg:top-28">
							<Reveal>
								<figure className="relative mx-auto max-w-sm lg:mx-0">
									<RegMark className="-left-3 -top-3" />
									<RegMark className="-bottom-3 -right-3" />
									<div className="overflow-hidden bg-ink">
										<Halftone
											src="/prace/site/portret-900.webp"
											alt="Portret Marka Basiula"
											width={900}
											height={898}
											className="aspect-[4/5] w-full object-cover grayscale transition duration-[1.2s] ease-press hover:scale-[1.03] hover:grayscale-0"
											cell={7}
										/>
									</div>
									<figcaption className="mt-4 flex justify-between text-xs text-graphite-dark">
										<span className="font-display text-base italic">Marek Basiul</span>
										<span className="label">Toruń</span>
									</figcaption>
								</figure>
							</Reveal>
						</div>
					</div>

					{/* Tekst */}
					<div className="space-y-16 lg:col-span-7 lg:col-start-6">
						<Reveal>
							<p className="font-display text-[1.65rem] font-light leading-[1.35] md:text-[2.1rem]">
								<span className="float-left mr-3 mt-1 font-display text-[5.2rem] font-medium italic leading-[0.75] text-cinnabar md:text-[6.4rem]">
									S
								</span>
								tudia na Wydziale Sztuk Pięknych Uniwersytetu M. Kopernika w Toruniu. Dyplom z
								zakresu grafiki pod kierunkiem prof. Ryszarda Krzywki został wyróżniony
								i nagrodzony I nagrodą na 11. Ogólnopolskim Przeglądzie Grafiki Studenckiej
								w Krakowie oraz Nagrodą Ministra Kultury i Sztuki za Grafikę na Ogólnopolskiej
								Wystawie Dyplom87 w warszawskiej Zachęcie.
							</p>
						</Reveal>

						<Reveal>
							<p className="max-w-2xl text-[1.05rem] leading-[1.8] text-ink/80">
								Od blisko 40 lat pracownik naukowo-dydaktyczny w macierzystej Uczelni, gdzie jako
								profesor zwyczajny w Katedrze Grafiki prowadzi pracownię wypukłodruku. Zajmuje
								się grafiką warsztatową, przede wszystkim linorytem. Autor ponad 20 wystaw
								indywidualnych, uczestnik około 300 wystaw zbiorowych w Polsce i za granicą.
								Laureat ponad 30 nagród i wyróżnień.
							</p>
						</Reveal>

						{/* Liczby */}
						<dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-ink/15 py-10 md:grid-cols-4">
							{stats.map((s, i) => (
								<Reveal key={s.label} delay={i * 0.08}>
									<dt className="sr-only">{s.label}</dt>
									<dd>
										<span className="block font-display text-5xl font-light tracking-tight md:text-6xl">
											<Counter to={s.value} prefix={s.prefix} isStatic={s.static} />
										</span>
										<span className="mt-2 block text-sm leading-snug text-graphite-dark">
											{s.label}
										</span>
									</dd>
								</Reveal>
							))}
						</dl>

						{/* O warsztacie */}
						<div className="grid gap-10 md:grid-cols-2">
							<Reveal>
								<h3 className="label mb-5 text-cinnabar">O warsztacie</h3>
								<p className="text-[1.05rem] leading-[1.8] text-ink/80">
									Działalność graficzną skupia głównie na klasycznym warsztacie druku
									wypukłego. Najchętniej wypowiada się w technice linorytu, choć nierzadko
									sięga po alternatywne tworzywa oraz inne techniki (np. druk ślepy). Od
									pierwszych lat twórczej aktywności swoje zainteresowania koncentruje na
									potencjale warsztatowym i możliwościach artystycznej kreacji jakie tkwią
									w technice druku wypukłego. W graficznej robocie używa nietypowych narzędzi,
									stosuje autorskie sposoby opracowania kliszy graficznej i łączy ze sobą
									różne metody druku.
								</p>
							</Reveal>
							<Reveal delay={0.1}>
								<p className="text-[1.05rem] leading-[1.8] text-ink/80 md:pt-[2.6rem]">
									Od wielu lat używa druków (nazywa je transferowymi) uzyskanych
									z przeniesienia obrazu ze świeżo wykonanej odbitki graficznej na kolejny
									arkusz papieru. Z otrzymanych drogą transferową lustrzanych odbić buduje
									wielkoformatowe kompozycje tworzące cykle: „Facie ad faciem”, „Videmus nunc
									per speculum in aenigmate” i „Fragmenty większych całości”. Różnorodność
									wariacji, form i formatów w jego twórczości bierze się z potrzeby ciągłego
									eksperymentowania, gromadzenia warsztatowych doświadczeń i szukania nowych
									rozwiązań.
								</p>
							</Reveal>
						</div>

						<Reveal>
							<blockquote className="border-l border-cinnabar pl-6 md:pl-10">
								<p className="font-display text-[1.7rem] font-light italic leading-snug md:text-[2.3rem]">
									Grafikę traktuje jako rodzaj zapisu zarówno zjawisk zachodzących
									w otaczającej rzeczywistości, jak i w obrębie ludzkiego, intymnego,
									wewnętrznego interioru.
								</p>
								<p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.8] text-ink/80">
									Wydaje się, że podstawowym imperatywem działań artysty jest chęć
									uczestniczenia w graficznej grze, warsztatowym misterium, gdzie technika
									związana z opracowaniem matrycy i materia biorąca udział w procesie druku
									składają się na obraz graficznego dzieła.
								</p>
							</blockquote>
						</Reveal>

						{/* Nagrody */}
						<div>
							<Reveal>
								<h3 className="mb-8 flex items-baseline justify-between border-b border-ink/15 pb-4">
									<span className="font-display text-3xl font-light md:text-4xl">
										Nagrody i wyróżnienia
									</span>
									<span className="label text-graphite-dark">wybór</span>
								</h3>
							</Reveal>
							<ol>
								{awards.map((a, i) => (
									<li
										key={i}
										className="group grid grid-cols-[4.5rem_1fr] gap-4 border-b border-ink/10 py-4 transition-colors duration-300 hover:border-ink/40 md:grid-cols-[6rem_1fr]"
									>
										<span className="font-mono text-sm text-graphite-dark transition-colors group-hover:text-cinnabar">
											{a.year}
										</span>
										<span className="text-[0.98rem] leading-relaxed transition-transform duration-500 ease-press group-hover:translate-x-1">
											{a.text}
										</span>
									</li>
								))}
							</ol>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
