/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dce8ff',
          200: '#b9d1ff',
          300: '#85b0ff',
          400: '#4a88fa',
          500: '#1865f2',
          600: '#1455d1',
          700: '#1144a8',
          800: '#0f3888',
          900: '#0c2d6e',
        },
        accent: {
          50: '#eef7f3',
          100: '#d5ece2',
          200: '#addac7',
          300: '#78bfa2',
          400: '#449e7b',
          500: '#1f7a58',
          600: '#176145',
          700: '#134e38',
        },
        surface: {
          50: '#faf8f4',
          100: '#f3f0e8',
          200: '#e2dfd6',
          300: '#c9c4b8',
          700: '#2d3238',
          800: '#1c2024',
          850: '#16191c',
          900: '#111315',
          950: '#0b0d0e',
        },
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '4px',
        lg: '6px',
        xl: '6px',
        '2xl': '6px',
      },
      boxShadow: {
        card: 'none',
        'card-hover': '0 2px 8px rgba(17, 19, 21, 0.08)',
        popover: '0 8px 24px rgba(17, 19, 21, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
