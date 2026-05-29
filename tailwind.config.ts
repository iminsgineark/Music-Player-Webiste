import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury atmosphere
        ink: '#080605', // rich black
        coal: '#100C0A', // deep charcoal
        ebony: '#181311',
        smoke: '#221B17',
        ivory: '#F4EFE6', // soft ivory
        parchment: '#E9E1D2',
        mute: '#9A8F80', // muted warm grey
        faint: '#6E665C',
        gold: '#C9A227', // warm gold
        'gold-soft': '#D9BC5E',
        'gold-deep': '#A8851C',
        bronze: '#B08D57', // bronze accent
        'bronze-deep': '#8A6A3B',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.18em',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        cinema: '0 40px 120px -40px rgba(0,0,0,0.9)',
        gold: '0 0 0 1px rgba(201,162,39,0.25), 0 24px 60px -28px rgba(201,162,39,0.35)',
        lift: '0 30px 80px -36px rgba(0,0,0,0.85)',
      },
      keyframes: {
        'pulse-bar': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-bar': 'pulse-bar 1.1s ease-in-out infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        shimmer: 'shimmer 2.2s infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};
export default config;
