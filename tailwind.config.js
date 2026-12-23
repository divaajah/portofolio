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
        dark: {
          950: '#000000',
          900: '#0a0a0a',
          850: '#121212',
          800: '#181818',
          700: '#242424',
          600: '#2e2e2e',
        },
        brand: {
          blue: '#2563eb',
          'blue-light': '#60a5fa',
          'blue-dark': '#1d4ed8',
          red: '#dc2626',
          'red-light': '#f87171',
          'red-dark': '#991b1b',
        },
      },
      fontFamily: {
        heading: ['"Bebas Neue"', '"Anton"', 'sans-serif'],
        display: ['"Anton"', '"Bebas Neue"', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
