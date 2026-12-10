/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lokvara: {
          forest: '#1B4332',
          green: '#2D6A4F',
          fresh: '#40916C',
          cream: '#F8F9F4',
          yellow: '#F4A261',
          gold: '#E9C46A',
          charcoal: '#1F2937'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Telugu', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
