/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],

	theme: {
		extend: {
	// --primary-100:#2E7D32;
    // --primary-200:#60ad5e;
    // --primary-300:#c3ffbd;
    // --accent-100:#689F38;
    // --accent-200:#054400;
    // --text-100:#FFFFFF;
    // --text-200:#e0e0e0;
    // --bg-100:#E6F7E9;
    // --bg-200:#dceddf;
    // --bg-300:#b4c4b7;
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
			}
		}
	},

	plugins: []
};
