import forms from '@tailwindcss/forms';
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: {
      black: '#000000',
      white: '#FFFFFF',
      gold: { 500: '#B28618', 600: '#9D7A16', 700: '#8B6914', 100: '#F5E6C8', 50: '#FDF8F0' },
      slate: { 50: '#F8FAFC', 100: '#F1F5F9', 200: '#E2E8F0', 300: '#CBD5E1', 400: '#94A3B8', 500: '#64748B', 600: '#475569', 700: '#334155', 800: '#1E293B', 900: '#0F172A' }
    },
    fontFamily: { serif: ['Playfair Display', 'serif'], sans: ['Outfit', 'sans-serif'] },
  } },
  plugins: [forms],
};
