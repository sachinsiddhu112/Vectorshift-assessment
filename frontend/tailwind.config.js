/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        node: {
          bg: 'rgba(30, 41, 59, 0.8)',
          border: 'rgba(148, 163, 184, 0.2)',
          header: 'rgba(15, 23, 42, 0.6)',
        },
        primary: '#6366f1',
      }
    },
  },
  plugins: [],
}
