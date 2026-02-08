/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#0a0a0f',
        'brand-dark': '#12121a',
        'brand-accent': '#e8590c',
        'brand-accentHover': '#c94a0a',
        'brand-emergency': '#dc2626',
      },
    },
  },
  plugins: [],
};
