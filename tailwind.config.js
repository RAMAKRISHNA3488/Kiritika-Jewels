/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: { light:'#F4E3B2', DEFAULT:'#D4AF37', dark:'#B6972C' },
        ivory:'#FAF7F2', champagne:'#E7DCC9', obsidian:'#0B0B0B',
        charcoal:'#1A1A1A', ash:'#6F6A63', pearl:'#F2EDE3'
      },
      fontFamily: {
        serif: ['Playfair Display','Cormorant Garamond', 'serif'],
        sans: ['Inter','Outfit', 'sans-serif']
      }
    },
  },
  plugins: [],
}
