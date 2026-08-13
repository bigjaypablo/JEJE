/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jejeGreen: '#10B981',
        jejeLime: '#86EFAC',
        jejeDark: '#0B0F17',
        jejeCard: '#131A29',
        solanaPurple: '#9945FF',
        solanaGreen: '#14F195',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

