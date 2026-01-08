/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-beige': '#F5F1EB',
        'light-cream': '#FAF7F2',
        'dark-brown': '#2E2A27',
        'muted-gray-brown': '#7A726A',
        'soft-tan': '#B89B72',
        'muted-green': '#6F8F72',
        'soft-rust': '#C17C5D',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}