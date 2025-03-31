import Head from 'next/head';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function PrivacyPolicy() {
	return (
		<div className="min-h-screen bg-gray-100 text-gray-900 mt-[110px]">
			<Head>
				<title>Polityka Prywatności | Marek Basiul</title>
			</Head>
			<Navbar />

			<header className="bg-gray-900 text-beigeLight p-5 text-center text-xl font-semibold">
				Marek Basiul - Polityka Prywatności
			</header>

			<main className="max-w-3xl mx-auto p-6 bg-dark text-beigeLight shadow-lg rounded-lg mt-6">
				<h1 className="text-3xl font-bold mb-4">Polityka Prywatności</h1>
				<p className="text-sm text-gray-600 mb-6">
					Ostatnia aktualizacja: 17.03.2025
				</p>

				<section>
					<h2 className="text-2xl font-semibold mt-4">1. Informacje ogólne</h2>
					<p className="mt-2">
						Niniejsza Polityka Prywatności opisuje zasady przetwarzania danych
						na stronie internetowej Marka Basiula. Szanujemy prywatność
						użytkowników i dbamy o ochronę ich danych.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mt-4">
						2. Zakres gromadzonych danych
					</h2>
					<p className="mt-2">
						Strona <strong>nie używa plików cookies</strong> ani innych
						technologii śledzących. Gromadzone są jedynie anonimowe dane o
						odwiedzinach:
					</p>
					<ul className="list-disc pl-6 mt-2">
						<li>Anonimizowany adres IP</li>
						<li>Rodzaj przeglądarki i system operacyjny</li>
						<li>Czas wizyty i odwiedzane podstrony</li>
						<li>Źródło wejścia na stronę</li>
					</ul>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mt-4">
						3. Sposób przetwarzania danych
					</h2>
					<p className="mt-2">
						Dane są analizowane statystycznie i nie pozwalają na identyfikację
						użytkowników. Nie są udostępniane osobom trzecim.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mt-4">4. Prawa użytkowników</h2>
					<p className="mt-2">
						Ponieważ dane są anonimowe, nie ma możliwości ich usunięcia ani
						zmiany. W razie pytań można skontaktować się pod adresem:{' '}
						<a href="mailto:embas@wp.pl" className="text-blue-600">
							embas@wp.pl
						</a>
						.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mt-4">
						5. Zmiany w Polityce Prywatności
					</h2>
					<p className="mt-2">
						Zastrzegamy sobie prawo do aktualizacji tej polityki. Najnowsza
						wersja będzie dostępna na tej stronie.
					</p>
				</section>
			</main>

			<Footer />
		</div>
	);
}
