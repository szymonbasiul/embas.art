export async function POST(req) {
	try {
			const { name, email, message } = await req.json();

			if (!name || !email || !message) {
					return new Response(JSON.stringify({ error: "Wszystkie pola są wymagane" }), { status: 400 });
			}

			console.log("Dane z formularza:", { name, email, message });

			return new Response(JSON.stringify({ message: "Wiadomość wysłana pomyślnie!" }), { status: 200 });

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	} catch (error) {
			return new Response(JSON.stringify({ error: "Błąd serwera" }), { status: 500 });
	}
}
