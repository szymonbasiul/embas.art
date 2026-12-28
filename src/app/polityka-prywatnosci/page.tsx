import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
	title: 'Polityka prywatności',
	robots: { index: false, follow: true },
};

const sections = [
	{
		title: 'Informacje ogólne',
		body: (
			<p>
				Niniejsza Polityka Prywatności opisuje zasady przetwarzania danych na stronie internetowej
				Marka Basiula. Szanujemy prywatność użytkowników i dbamy o ochronę ich danych.
			</p>
		),
	},
	{
		title: 'Zakres gromadzonych danych',
		body: (
			<>
				<p>
					Strona <strong className="font-semibold">nie używa plików cookies</strong> ani innych
					technologii śledzących. Gromadzone są jedynie anonimowe dane o odwiedzinach:
				</p>
				<ul className="mt-4 list-disc space-y-1 pl-5 marker:text-cinnabar">
					<li>Anonimizowany adres IP</li>
					<li>Rodzaj przeglądarki i system operacyjny</li>
					<li>Czas wizyty i odwiedzane podstrony</li>
					<li>Źródło wejścia na stronę</li>
				</ul>
			</>
		),
	},
	{
		title: 'Sposób przetwarzania danych',
		body: (
			<p>
				Dane są analizowane statystycznie i nie pozwalają na identyfikację użytkowników. Nie są
				udostępniane osobom trzecim.
			</p>
		),
	},
	{
		title: 'Prawa użytkowników',
		body: (
			<p>
				Ponieważ dane są anonimowe, nie ma możliwości ich usunięcia ani zmiany. W razie pytań można
				skontaktować się pod adresem:{' '}
				<a href="mailto:embas@wp.pl" className="text-cinnabar underline underline-offset-4">
					embas@wp.pl
				</a>
				.
			</p>
		),
	},
	{
		title: 'Zmiany w Polityce Prywatności',
		body: (
			<p>
				Zastrzegamy sobie prawo do aktualizacji tej polityki. Najnowsza wersja będzie dostępna na
				tej stronie.
			</p>
		),
	},
];

export default function PrivacyPolicy() {
	return (
		<>
			<Navbar tone="light" />
			<main className="bg-paper text-ink">
				<div className="mx-auto max-w-3xl px-5 pb-28 pt-36 sm:px-8 md:pt-44">
					<p className="label mb-6 text-graphite-dark">Ostatnia aktualizacja: 17.03.2025</p>
					<h1 className="font-display text-5xl font-light leading-none tracking-tight md:text-7xl">
						Polityka prywatności
					</h1>
					<div className="mt-16 space-y-12">
						{sections.map((s, i) => (
							<section key={s.title} className="grid gap-4 border-t border-ink/15 pt-8 md:grid-cols-[4rem_1fr]">
								<span className="font-mono text-sm text-cinnabar">{String(i + 1).padStart(2, '0')}</span>
								<div>
									<h2 className="mb-4 font-display text-3xl font-light">{s.title}</h2>
									<div className="leading-relaxed text-ink/80">{s.body}</div>
								</div>
							</section>
						))}
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
}
