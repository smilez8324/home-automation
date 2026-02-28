/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'blink-fast': 'blink 1.5s step-end infinite',
        'scanline-slow': 'scanline 10s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanline: {
          '0%': { 'background-position': '0 0' },
          '100%': { 'background-position': '0 100%' },
        },
      },
    },
  },
  plugins: [],
}