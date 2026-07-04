/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#F8FAFC',
          raised: '#FFFFFF',
          dark: '#05070C',
          'dark-raised': '#0B1220',
        },
        brand: {
          primary: '#0891B2',
          accent: '#06B6D4',
          deep: '#0E7490',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
          soft: '#94A3B8',
          inverted: '#F1F5F9',
        },
        line: {
          DEFAULT: '#E2E8F0',
          dark: '#1E293B',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xl2: '20px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -8px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 4px 12px rgba(15, 23, 42, 0.05), 0 24px 48px -16px rgba(15, 23, 42, 0.14)',
        glow: '0 0 0 1px rgba(8, 145, 178, 0.15), 0 8px 32px -8px rgba(8, 145, 178, 0.35)',
      },
      backgroundImage: {
        'mesh-light':
          'radial-gradient(60% 50% at 15% 10%, rgba(6,182,212,0.14) 0%, rgba(6,182,212,0) 60%), radial-gradient(50% 40% at 90% 20%, rgba(8,145,178,0.12) 0%, rgba(8,145,178,0) 60%)',
        'grid-faint':
          'linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'gradient-pan': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(24px, -18px) scale(1.06)' },
          '66%': { transform: 'translate(-16px, 14px) scale(0.96)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
        marquee: 'marquee 24s linear infinite',
        blob: 'blob 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
