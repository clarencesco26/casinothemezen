/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: '#4ADE80',
        'deep-charcoal': '#121212',
        'soft-black': '#1C1C1C',
        'muted-grey': '#A1A1AA',
      }
    },
  },
  plugins: [],
}
