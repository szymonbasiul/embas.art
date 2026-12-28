import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			colors: {
				/** farba drukarska */
				ink: { DEFAULT: '#0f0e0d', 800: '#161513', 700: '#1f1d1a', 600: '#2b2824' },
				/** papier czerpany */
				paper: { DEFAULT: '#ece6dc', 100: '#f4efe7', 300: '#ddd5c7', 500: '#c9bfae' },
				/** grafit — ołówkowe sygnatury */
				graphite: { DEFAULT: '#8d877c', light: '#b3ac9f', dark: '#5c574f' },
				/** cynober — kolor znaków pasowania */
				cinnabar: { DEFAULT: '#c23b22', dark: '#9c2c17' },
				/** linoleum */
				lino: '#7a6a55',
			},
			fontFamily: {
				display: ['var(--font-display)', 'Georgia', 'serif'],
				sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
				mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
			},
			letterSpacing: {
				label: '0.22em',
			},
			transitionTimingFunction: {
				press: 'cubic-bezier(0.22, 1, 0.36, 1)',
			},
		},
	},
	plugins: [],
} satisfies Config;
