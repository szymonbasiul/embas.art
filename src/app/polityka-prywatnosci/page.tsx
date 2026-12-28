import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
	title: 'Polityka prywatności',
	description: 'Zasady przetwarzania danych na stronie Marka Basiula.',
	robots: { index: false, follow: true },
};

const EMAIL = 'embas@wp.pl';

const Mail = () => (
	<a href={`mailto:${EMAIL}`} className="text-cinnabar underline underline-offset-4">
		{EMAIL}
	</a>
);

const sections = [
	{
		title: 'Administrator',
		body: (
			<p>
				Administratorem danych osobowych przetwarzanych w związku z korzystaniem ze strony
				mbasiul.art jest Marek Basiul. We wszystkich sprawach dotyczących prywatności można
				kontaktować się pod adresem: <Mail />.
			</p>
		),
	},
	{
		title: 'Jakie dane zbiera strona',
		body: (
			<>
				<p>
					Strona ma charakter wyłącznie informacyjny i prezentuje twórczość artysty. Nie zawiera
					formularzy, nie wymaga rejestracji ani logowania i{' '}
					<strong className="font-semibold">nie zbiera danych osobowych</strong> odwiedzających.
				</p>
				<p className="mt-4">
					Strona nie korzysta z narzędzi analitycznych, reklamowych ani śledzących. Czcionki
					i obrazy są udostępniane bezpośrednio z serwera strony, bez pośrednictwa zewnętrznych
					usług.
				</p>
			</>
		),
	},
	{
		title: 'Kontakt przez e-mail',
		body: (
			<>
				<p>
					Jeśli napiszesz na adres <Mail />, przetwarzane będą dane, które sam przekażesz
					w wiadomości: adres e-mail, imię i nazwisko oraz treść korespondencji.
				</p>
				<p className="mt-4">
					Dane te są wykorzystywane wyłącznie w celu udzielenia odpowiedzi i prowadzenia
					korespondencji, na podstawie prawnie uzasadnionego interesu administratora (art. 6 ust. 1
					lit. f RODO). Przechowywane są przez czas niezbędny do prowadzenia korespondencji i nie są
					udostępniane innym podmiotom, z wyjątkiem dostawcy usługi poczty elektronicznej, za
					pośrednictwem którego wiadomość jest dostarczana.
				</p>
			</>
		),
	},
	{
		title: 'Logi serwera',
		body: (
			<p>
				Jak każdy serwis internetowy, serwer, na którym działa strona, może automatycznie
				rejestrować podstawowe informacje techniczne o połączeniu: adres IP, rodzaj przeglądarki,
				datę i godzinę wizyty oraz adres otwieranej podstrony. Informacje te służą wyłącznie
				zapewnieniu poprawnego działania i bezpieczeństwa strony i nie są wykorzystywane do
				identyfikowania odwiedzających.
			</p>
		),
	},
	{
		title: 'Pliki cookies i pamięć przeglądarki',
		body: (
			<>
				<p>
					Strona <strong className="font-semibold">nie używa plików cookies</strong>.
				</p>
				<p className="mt-4">
					W pamięci przeglądarki (localStorage) strona zapisuje jedynie dwie informacje:
				</p>
				<ul className="mt-4 list-disc space-y-1 pl-5 marker:text-cinnabar">
					<li>że zamknięto komunikat o braku plików cookies, aby nie wyświetlać go ponownie,</li>
					<li>
						wybrany w galerii sposób wyświetlania prac („Suszarnia” albo „Teka”), aby przy kolejnej
						wizycie pokazać ten sam widok.
					</li>
				</ul>
				<p className="mt-4">
					Te informacje nie zawierają danych osobowych, pozostają wyłącznie na Twoim urządzeniu
					i nie są nigdzie przesyłane. Możesz je w każdej chwili usunąć, czyszcząc dane witryny
					w ustawieniach przeglądarki.
				</p>
			</>
		),
	},
	{
		title: 'Twoje prawa',
		body: (
			<>
				<p>W zakresie danych przekazanych w korespondencji przysługuje Ci prawo do:</p>
				<ul className="mt-4 list-disc space-y-1 pl-5 marker:text-cinnabar">
					<li>dostępu do swoich danych i otrzymania ich kopii,</li>
					<li>sprostowania danych,</li>
					<li>usunięcia danych,</li>
					<li>ograniczenia przetwarzania,</li>
					<li>wniesienia sprzeciwu wobec przetwarzania.</li>
				</ul>
				<p className="mt-4">
					Aby skorzystać z tych praw, napisz na adres <Mail />. Masz również prawo wnieść skargę do
					Prezesa Urzędu Ochrony Danych Osobowych.
				</p>
			</>
		),
	},
	{
		title: 'Zmiany polityki prywatności',
		body: (
			<p>
				Polityka może być aktualizowana, na przykład w razie zmian w działaniu strony. Aktualna
				wersja jest zawsze dostępna na tej stronie.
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
					<p className="label mb-6 text-graphite-dark">Ostatnia aktualizacja: 28.12.2026</p>
					<h1 className="font-display text-5xl font-light leading-none tracking-tight md:text-7xl">
						Polityka prywatności
					</h1>
					<div className="mt-16 space-y-12">
						{sections.map((s, i) => (
							<section
								key={s.title}
								className="grid gap-4 border-t border-ink/15 pt-8 md:grid-cols-[4rem_1fr]"
							>
								<span className="font-mono text-sm text-cinnabar">
									{String(i + 1).padStart(2, '0')}
								</span>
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
