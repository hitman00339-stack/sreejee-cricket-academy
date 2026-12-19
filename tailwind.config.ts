import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF4FC',
          100: '#D9E6F7',
          200: '#B5CEEF',
          300: '#84AEE3',
          400: '#4F84D1',
          500: '#275FB6',
          600: '#1D4ED8',
          700: '#163B7A',
          800: '#102A4C',
          900: '#0B1F3A',
          950: '#061224',
        },
        cricket: {
          orange: '#F97316',
          'orange-dark': '#EA580C',
          green: '#16A34A',
          'green-dark': '#15803D',
          gold: '#F59E0B',
        },
        surface: {
          canvas: '#F4F7FB',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'var(--font-devanagari)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'var(--font-devanagari)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -12px rgba(11, 31, 58, 0.12), 0 2px 6px rgba(11, 31, 58, 0.04)',
        'card-hover': '0 18px 40px -14px rgba(11, 31, 58, 0.18)',
        cta: '0 10px 24px -8px rgba(249, 115, 22, 0.55)',
        whatsapp: '0 10px 24px -8px rgba(22, 163, 74, 0.52)',
      },
    },
  },
  plugins: [],
};

export default config;
