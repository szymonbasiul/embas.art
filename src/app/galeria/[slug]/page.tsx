import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GalleryView from '@/components/gallery/GalleryView';
import { getPortfolio, imageSrc, portfolios } from '@/data/works';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return portfolios.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
	const { slug } = await params;
	const p = getPortfolio(slug);
	if (!p) return {};
	const title = `${p.title} — Galeria`;
	return {
		title,
		description: p.description,
		alternates: { canonical: `/galeria/${p.slug}` },
		openGraph: {
			title: `${title} | Marek Basiul`,
			description: p.description,
			url: `/galeria/${p.slug}`,
			images: [{ url: imageSrc(p.cover, 900), alt: p.title }],
		},
	};
}

export default async function Page({ params }: Params) {
	const { slug } = await params;
	if (!getPortfolio(slug)) notFound();
	return <GalleryView slug={slug} />;
}
