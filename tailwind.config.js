/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0B6E4F',
          darkgreen: '#064E3B',
          emerald: '#046A38',
          deep: '#042619',
          navy: '#0F172A',
          header: '#1E293B',
          gold: '#D4AF37',
          goldlight: '#F3E5AB',
          amber: '#F59E0B',
          maroon: '#800020',
          crimson: '#DC2626',
          slate: '#0F172A',
          darkbg: '#081C15',
          darkcard: '#0D2B22'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
        arabic: ['"Noto Naskh Arabic"', 'Amiri', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'Gulzar', 'serif']
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(212, 175, 55, 0.35)',
        'glow-green': '0 0 25px rgba(11, 110, 79, 0.4)',
      }
    },
  },
  plugins: [],
}
