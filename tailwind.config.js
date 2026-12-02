/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0E2A52',
          deep: '#06142C',
          mid: '#17407C',
        },
        gold: {
          DEFAULT: '#C29A45',
          soft: '#DCBB6A',
          bright: '#F5CE6B',
        },
        paper: '#F5F2EA',
        card: '#FBFAF5',
        ink: '#15233D',
        muted: '#5E6A7E',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sharp: '4px',
      },
      maxWidth: {
        wrap: '1240px',
      },
    },
  },
  plugins: [],
}
