/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5EFE6',
        brown: {
          DEFAULT: '#38291F',
          soft: '#4A382A',
          muted: '#6B5A4B',
        },
        beige: '#D8C3A5',
        gold: {
          DEFAULT: '#B99A68',
          deep: '#8E6F3E',
          light: '#D9C29B',
        },
        porcelain: '#FFFDF9',
        ember: '#D98C4A',
        rose: '#A9606A',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Vazirmatn', 'Georgia', 'serif'],
      },
      letterSpacing: {
        wide2: '0.18em',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(185,154,104,0.28), 0 18px 60px -24px rgba(56,41,31,0.45)',
        'glow-lg': '0 0 0 1px rgba(185,154,104,0.35), 0 40px 90px -40px rgba(56,41,31,0.6)',
        candle: '0 0 60px 0 rgba(217,140,74,0.35)',
        hairline: 'inset 0 0 0 1px rgba(185,154,104,0.35)',
      },
      backgroundImage: {
        'grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '0.75', transform: 'scale(1) translateY(0)' },
          '35%': { opacity: '1', transform: 'scale(1.06) translateY(-2px)' },
          '60%': { opacity: '0.62', transform: 'scale(0.97) translateY(1px)' },
          '80%': { opacity: '0.9', transform: 'scale(1.03)' },
        },
        'ember-rise': {
          '0%': { opacity: '0', transform: 'translateY(0) scale(0.6)' },
          '20%': { opacity: '0.9' },
          '100%': { opacity: '0', transform: 'translateY(-160px) scale(1.1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        flicker: 'flicker 3.2s ease-in-out infinite',
        'ember-rise': 'ember-rise 6s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'slide-in-right': 'slide-in-right 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 2.4s linear infinite',
        'soft-pulse': 'soft-pulse 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
