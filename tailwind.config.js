/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#080808",
        darkCard: "#111111",
        borderDark: "#262626",
        accent: "#FAFAFA",
      }
    },
  },
  plugins: [],
}