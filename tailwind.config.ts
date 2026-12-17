import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050814',
          900: '#0A1024',
          800: '#111A36',
          700: '#1A254B',
        },
        cyanGlow: {
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
        violetGlow: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        bento: '0 0 0 1px rgba(148, 163, 184, 0.12), 0 18px 40px -20px rgba(2, 6, 23, 0.7)',
        'bento-hover': '0 0 0 1px rgba(34, 211, 238, 0.35), 0 22px 50px -18px rgba(34, 211, 238, 0.18)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
