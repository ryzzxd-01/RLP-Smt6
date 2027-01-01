const techColors = {
  primary: '#5eead4', // Normal
  warning: '#ffcb70', // Peringatan
  danger: '#ff8795', // Kritis
  bg: '#090f1c', // Surface
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tech: techColors,
        brand: {
          warning: techColors.warning,
        },
      },
      spacing: {
        'safe-area': '1.25rem',
        'safe-pad': '1.25rem',
      },
    },
  },
  plugins: [],
}
