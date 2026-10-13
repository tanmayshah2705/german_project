/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: {
        8: '0.08',
        12: '0.12',
      },
      colors: {
        ivory: {
          50: '#FDFBF6',
          100: '#FAF5EA',
          200: '#F3EADA',
          300: '#E9DDC6',
          400: '#DCCEB2',
        },
        ink: {
          DEFAULT: '#211C15',
          soft: '#4A423A',
          muted: '#7A7064',
        },
        saffron: {
          DEFAULT: '#D97D2E',
          light: '#F0A45C',
          dark: '#B5611B',
        },
        forest: {
          DEFAULT: '#2E5E4E',
          light: '#4C7F6D',
          dark: '#1F4237',
        },
        gold: {
          DEFAULT: '#C6A03C',
          light: '#E5CB7B',
        },
        clay: '#B4553E',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(33, 28, 21, 0.06), 0 8px 24px -12px rgba(33, 28, 21, 0.18)',
        lift: '0 2px 4px rgba(33, 28, 21, 0.08), 0 18px 36px -16px rgba(33, 28, 21, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pop: {
          '0%': { transform: 'scale(0.97)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        pop: 'pop 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
