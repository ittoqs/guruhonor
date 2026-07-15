/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-color': '#F4D03F', // Kuning (Yellow)
        'primary-hover': '#FF9999', // Merah pucat (Pale Red)
        'secondary-color': '#8B4513',
        'secondary-hover': '#A0522D',
        'background-light': '#FFD166',
        'card-background': '#ffffff',
        'text-dark': '#000000',
        'text-light': '#1e293b',
        'border-color': '#000000',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        'ubuntu-mono': ['"Ubuntu Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
