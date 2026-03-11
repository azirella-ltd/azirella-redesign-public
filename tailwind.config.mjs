/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        accent: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4a017',
          600: '#ae7f2e',
          700: '#92691e',
          800: '#7a5518',
          900: '#5c3f12',
        },
        surface: {
          DEFAULT: '#0A0A0F',
          50: '#13131A',
          100: '#1A1A24',
          200: '#22222E',
          300: '#2A2A38',
        },
      },
      fontFamily: {
        sans: ['Trebuchet MS', 'Lucida Grande', 'system-ui', 'sans-serif'],
        display: ['Trebuchet MS', 'Lucida Grande', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(124, 58, 237, 0.15)',
        'glow': '0 0 30px -5px rgba(124, 58, 237, 0.2)',
        'glow-lg': '0 0 50px -10px rgba(124, 58, 237, 0.25)',
        'glow-accent': '0 0 30px -5px rgba(250, 204, 21, 0.15)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
