/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#14F195', // Solana Green
        secondary: '#9945FF', // Solana Purple
        dark: '#0f172a',
        darker: '#020617',
      }
    },
  },
  plugins: [],
}
