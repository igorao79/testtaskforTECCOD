/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'blast': ['Blast', 'system-ui', 'sans-serif'],
        'babypop': ['BabyPop', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
