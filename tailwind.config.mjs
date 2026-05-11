import typography from '@tailwindcss/typography';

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
        // Light theme surface tokens. Matches the Autonomy app:
        // white body, subtle gray for alternating sections, soft separators.
        surface: {
          DEFAULT: '#FFFFFF',
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
        },
        ink: {
          DEFAULT: '#0F172A',
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Trebuchet MS', 'Lucida Grande', 'system-ui', 'sans-serif'],
        display: ['Trebuchet MS', 'Lucida Grande', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 1px rgba(15, 23, 42, 0.03)',
        'soft': '0 4px 12px -2px rgba(15, 23, 42, 0.06), 0 2px 4px -1px rgba(15, 23, 42, 0.04)',
        'soft-lg': '0 16px 40px -12px rgba(15, 23, 42, 0.12), 0 4px 10px -2px rgba(15, 23, 42, 0.06)',
        'soft-xl': '0 24px 60px -16px rgba(15, 23, 42, 0.16), 0 8px 16px -4px rgba(15, 23, 42, 0.08)',
        'glow-sm': '0 0 15px -3px rgba(124, 58, 237, 0.15)',
        'glow': '0 4px 20px -4px rgba(124, 58, 237, 0.2)',
        'glow-lg': '0 10px 40px -12px rgba(124, 58, 237, 0.25)',
        'glow-accent': '0 4px 20px -4px rgba(212, 160, 23, 0.2)',
      },
    },
  },
  plugins: [
    typography,
  ],
};
