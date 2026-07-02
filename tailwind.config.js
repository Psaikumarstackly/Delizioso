/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F0800F', // orange CTA
          50: '#FEF3E7',
          100: '#FDE6CE',
          500: '#F0800F',
          600: '#D96F0B',
        },
        secondary: {
          DEFAULT: '#2F5233', // reservation green
          light: '#E9F3E7',
        },
        dark: {
          DEFAULT: '#1E1B16', // near-black text / footer base
          900: '#171310',
        },
        cream: '#FFF9F2',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
