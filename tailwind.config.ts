import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			container: { center: true },
			colors: {
				brown: '#8B5E3C',
				beigeLight: '#F9F9F9',
				dark: '#222222',
				darkLight: '#333333',
				gray: '#8b8987',
			},
		},
	},
	plugins: [],
} satisfies Config;
