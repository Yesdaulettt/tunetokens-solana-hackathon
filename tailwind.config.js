/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f1a',
        surface: '#0f172a',
        primary: '#22d3ee',
        accent: '#a78bfa',
      },
    },
  },
  plugins: [],
}
