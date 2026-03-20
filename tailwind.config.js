/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#fff5f0',
          100: '#ffe8db',
          500: '#ff8a4c', // Primary interactive elements
        },
        brandOrange: {
          500: '#f97316',
          600: '#ea580c', // Hover states
          900: '#7c2d12', // Dark text accents
        }
      }
    },
  },
  plugins: [],
}
