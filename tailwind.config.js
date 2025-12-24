/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
			colors: {
				'primary': '#2BAE66',
				'primary200': '#00914B',
				'primary300': '#004F11',
				'secondary': '#E6F7E9',
				'background': '#FCF6F5',
				'background200': '#F2ECEB',
				'background300': '#C9C3C2',
				'accent': '#FFD700',
				'accent200': '#917800',
				'text': '#333333',
				'text200': '#5C5C5C',
			},
			aspectRatio: {
        		'9/16': '9 / 16',
      		},
		}
	},
	plugins: [
		require('@tailwindcss/aspect-ratio'),
	],
};
