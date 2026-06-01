/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        ink: '#0A0A0F',
        surface: '#12121A',
        card: '#1A1A26',
        border: '#2A2A3E',
        accent: '#00E5BF',
        'accent-dim': '#00B896',
        danger: '#FF4D6A',
        warn: '#FFB830',
        muted: '#6B6B8A',
        light: '#E8E8F0',
      },
    },
  },
  plugins: [],
}
