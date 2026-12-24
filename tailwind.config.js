/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'portfolio-bg': '#151412',
        'portfolio-card': '#1a1a1a',
        'portfolio-input': '#151412',
        'portfolio-border': '#2a2928',
        'portfolio-secondary': '#1e1d1c',
      },
    },
  },
  plugins: [],
};
