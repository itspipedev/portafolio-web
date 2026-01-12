/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Outfit', ...defaultTheme.fontFamily.sans],
			},
			colors: {
				background: '#0a0a0a',
				surface: '#171717',
                accent: '#10b981', // Emerald 500
			},
            animation: {
                'spin-slow': 'spin 12s linear infinite',
            }
		},
	},
	plugins: [],
    darkMode: 'class',
}
