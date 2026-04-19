import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#E6C27A',
          dark: '#C9A455',
          light: '#F2D9A2',
          50: '#FDF8EE',
        },
        brown: {
          DEFAULT: '#6B4F3A',
          dark: '#4A3527',
          light: '#8B6B54',
        },
        cream: {
          DEFAULT: '#FAF6F0',
          dark: '#F2EBE0',
        },
        sage: {
          DEFAULT: '#7A9E7E',
          dark: '#5C8060',
          light: '#A8C4AB',
        },
        charcoal: '#2E2E2E',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Georgia', 'serif'],
        dm: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-left': 'slideLeft 30s linear infinite',
        'ken-burns': 'kenBurns 8s ease-in-out infinite alternate',
        'pulse-wa': 'pulseWa 3s ease-in-out infinite',
        'scroll-line': 'scrollLine 1.8s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideLeft: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        kenBurns: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.08)' },
        },
        pulseWa: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 4px 24px rgba(37,211,102,0.35)' },
          '50%': { transform: 'scale(1.06)', boxShadow: '0 8px 32px rgba(37,211,102,0.55)' },
        },
        scrollLine: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(12px)', opacity: '0.4' },
        },
      },
      boxShadow: {
        'card': '0 2px 12px rgba(107,79,58,0.08)',
        'card-hover': '0 8px 32px rgba(107,79,58,0.14)',
        'card-lift': '0 16px 56px rgba(107,79,58,0.18)',
      },
      borderRadius: {
        'xl2': '1.25rem',
        'xl3': '1.5rem',
        'xl4': '2rem',
      },
    },
  },
  plugins: [],
}

export default config
