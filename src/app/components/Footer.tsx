import Link from 'next/link';
import React from 'react';

export default function Footer() {
	return (
		<footer id="footer" className="footer bg-dark text-beigeLight p-4">
			<div className="flex flex-col container text-center justify-center items-center">
				<p>
					&copy; <span>{new Date().getFullYear()}</span> Marek Basiul. Created
					by Pixel Breeze
				</p>
				<div className="mt-4 flex justify-center space-x-4">
					<Link
						href="../polityka-prywatnosci"
						className="text-beigeLight"
						aria-label="Polityka prywatności"
					>
						Polityka prywatności
					</Link>
				</div>
			</div>
		</footer>
	);
}
