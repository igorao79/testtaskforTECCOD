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
        'mavoble': ['Mavoble', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
