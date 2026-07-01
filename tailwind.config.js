/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#15120F',
          light: '#221D18',
          dark: '#0B0908',
        },
        paper: {
          DEFAULT: '#F5F0E6',
          light: '#FBF8F2',
        },
        pitch: {
          DEFAULT: '#1C2A20',
          dark: '#121B15',
          light: '#2B4534',
        },
        flame: {
          DEFAULT: '#8A3A2B',
          dark: '#6C2C20',
        },
        gold: {
          DEFAULT: '#B4914F',
          light: '#CDAE79',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        serif: ['Fraunces', 'serif'],
        mono: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
