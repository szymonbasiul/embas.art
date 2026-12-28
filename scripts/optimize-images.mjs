/**
 * Generuje zoptymalizowane wersje grafik do folderu public/prace.
 *
 *   npm run images
 *
 * Źródła (pełna rozdzielczość, nie trafiają na serwer): assets/source/<kategoria>/*.jpg
 * Wynik: public/prace/<kategoria>/<nazwa>-{900,2000}.webp
 *        src/data/dimensions.json  (proporcje do rezerwacji miejsca na stronie)
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets/source';
const OUT = 'public/prace';
const SIZES = [900, 2000];
const WIDE_SIZE = 3000; // dla bardzo panoramicznych prac (proporcja > 2:1)

sharp.cache(false);
const dims = {};

for (const dir of await fs.readdir(SRC)) {
	const files = (await fs.readdir(path.join(SRC, dir))).filter((f) =>
		/\.(jpe?g|png)$/i.test(f)
	);
	await fs.mkdir(path.join(OUT, dir), { recursive: true });

	for (const file of files) {
		const name = file.replace(/\.[^.]+$/, '');
		const input = path.join(SRC, dir, file);
		const meta = await sharp(input, { limitInputPixels: false }).metadata();
		const ratio = meta.width / meta.height;
		dims[`${dir}/${name}`] = { w: meta.width, h: meta.height };

		const sizes = ratio > 2 ? [SIZES[0], WIDE_SIZE] : SIZES;
		for (const [i, size] of sizes.entries()) {
			const target = path.join(OUT, dir, `${name}-${SIZES[i]}.webp`);
			await sharp(input, { limitInputPixels: false })
				.rotate()
				.resize({
					width: ratio >= 1 ? size : undefined,
					height: ratio < 1 ? size : undefined,
					withoutEnlargement: true,
				})
				.webp({ quality: i === 0 ? 70 : 74, effort: 5 })
				.toFile(target);
		}
		console.log(`✓ ${dir}/${name}`);
	}
}

// Obraz do udostępnień (Open Graph)
await sharp(path.join(SRC, 'wielkoformatowe/facie-ad-faciem-1-linoryt.jpg'), {
	limitInputPixels: false,
})
	.resize(1200, 630, { fit: 'cover' })
	.jpeg({ quality: 82, mozjpeg: true })
	.toFile('public/og.jpg');

await fs.writeFile('src/data/dimensions.json', JSON.stringify(dims, null, '\t'));
console.log('Gotowe.');
