import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Manifest from '@/components/Manifest';
import Biography from '@/components/Biography';
import Portfolios from '@/components/Portfolios';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
	return (
		<>
			<Navbar />
			<main>
				<Hero />
				<Manifest />
				<Biography />
				<Portfolios />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
