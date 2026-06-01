/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3f7994',
        secondary: '#F4F6F9',
        bordergray: '#D9DEE7',
        textdark: '#1F2937',
      },
    },
  },
  plugins: [],
}