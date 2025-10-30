/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'auraa-purple': '#4A148C',
        'auraa-dark-purple': '#2E1065',
        'auraa-light-purple': '#7C3AED',
        'auraa-cream': '#F8FAFC',
        'auraa-white': '#FFFFFF',
        'auraa-accent': '#A855F7',
        'border': '#E5E7EB',
      },
      fontFamily: {
        'elegant': ['Playfair Display', 'serif'],
        'modern': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
