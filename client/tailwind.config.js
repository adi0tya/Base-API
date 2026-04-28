/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', "Liberation Mono", "Courier New", 'monospace'],
      },
      colors: {
        dark: '#0a0a0a',
        darker: '#000000',
        card: '#111111',
        cardHover: '#171717',
        primary: '#10b981', // Emerald 500
        primaryHover: '#059669', // Emerald 600
        border: '#262626',
        textMuted: '#a3a3a3',
      }
    },
  },
  plugins: [],
}
