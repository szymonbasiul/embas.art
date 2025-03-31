'use client';
import { FormEvent, useState } from 'react';
import mail from '../../../public/mail.svg';
import work from '../../../public/briefcase.svg';
import Image from 'next/image';
import Link from 'next/link';

export default function Contact() {
	// Stan do przechowywania informacji o statusie wysyłki
	const [status, setStatus] = useState<string>('');

	// Funkcja do obsługi wysyłania formularza
	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();

		const form = e.currentTarget;
		const nameInput = form.elements.namedItem('name') as HTMLInputElement;
		const emailInput = form.elements.namedItem('email') as HTMLInputElement;
		const messageInput = form.elements.namedItem(
			'message'
		) as HTMLTextAreaElement;

		// Sprawdzamy, czy formularz istnieje
		if (!form || !nameInput || !emailInput || !messageInput) {
			console.error('Błąd: Formularz lub jego elementy nie są dostępne.');
			return;
		}

		const formData = {
			name: nameInput.value,
			email: emailInput.value,
			message: messageInput.value,
		};

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			const result = await response.json();
			if (response.ok) {
				setStatus('Wiadomość została wysłana pomyślnie!');
				form.reset(); // Resetowanie formularza
			} else {
				setStatus(`Błąd: ${result.error || 'Nie udało się wysłać wiadomości'}`);
			}
		} catch (error) {
			setStatus('Błąd sieci. Spróbuj ponownie później.');
			console.error('Błąd sieci:', error);
		}
	}

	return (
		<section
			id="kontakt"
			className="contact bg-beigeLight text-dark flex-grow py-16"
		>
			<div className="container mx-auto px-4 md:px-8">
				{/* Nagłówek */}
				<h2 className="section-title text-3xl md:text-4xl font-bold text-center uppercase drop-shadow-lg mb-8">
					Kontakt
				</h2>

				{/* Treść formularza kontaktowego */}
				<div className="flex justify-center items-center w-full">
					<div className="max-w-4xl w-full p-8">
						{/* Podtytuł */}
						<p className="text-center text-dark font-semibold text-lg mb-6">
							Masz pytania, sugestie lub chcesz nawiązać kontakt? Napisz do
							mnie:
						</p>

						{/* Informacje kontaktowe */}
						<div className="flex flex-col space-y-4 max-w-lg mx-auto mb-6">
							<div className="flex gap-2">
								<Image
									src={work}
									alt="Ikona adresu pracy artysty"
									sizes="any"
									loading="lazy"
								/>
								<p className="text-dark font-medium">
									Uniwersytet Mikołaja Kopernika, Wydział Sztuk Pięknych, <br />
									ul. Sienkiewicza 30/32, 87-100 Toruń
								</p>
							</div>
							<div className="flex gap-2">
								<Image
									src={mail}
									alt="Ikona adresu e-mail artysty"
									sizes="any"
								/>
								<p className="text-dark font-medium">
									<Link
										href="mailto:embas@wp.pl"
										className="text-dark font-medium"
									>
										embas@wp.pl
									</Link>
								</p>
							</div>
						</div>

						{/* Formularz */}
						<form
							onSubmit={handleSubmit}
							className="mt-6 flex flex-col space-y-6 max-w-lg mx-auto"
						>
							<div className="form-group">
								<label htmlFor="name" className="text-lg font-semibold">
									Imię
								</label>
								<input
									type="text"
									id="name"
									name="name"
									placeholder="Podaj swoje imię"
									className="w-full p-3 border border-gray-300 rounded-md"
									required
									aria-label="Imię"
								/>
							</div>
							<div className="form-group">
								<label htmlFor="email" className="text-lg font-semibold">
									E-mail
								</label>
								<input
									type="email"
									id="email"
									name="email"
									placeholder="Podaj swój adres e-mail"
									className="w-full p-3 border border-gray-300 rounded-md"
									required
									aria-label="Adres e-mail"
								/>
							</div>
							<div className="form-group">
								<label htmlFor="message" className="text-lg font-semibold">
									Wiadomość
								</label>
								<textarea
									id="message"
									name="message"
									placeholder="Napisz wiadomość"
									className="w-full p-3 border border-gray-300 rounded-md"
									required
									aria-label="Wiadomość"
								/>
							</div>
							<button
								type="submit"
								className="w-full p-3 text-beigeLight bg-brown hover:bg-opacity-75 rounded-md hover:bg-brown transition duration-300 uppercase font-bold"
							>
								Wyślij
							</button>
						</form>

						{/* Status formularza */}
						{status && (
							<div className="mt-4 text-center text-lg font-semibold text-dark">
								{status}
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
