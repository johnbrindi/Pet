import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./layouts/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#F2D9A2',
          DEFAULT: '#E6C27A',
          dark: '#C9A455',
        },
        brown: {
          DEFAULT: '#6B4F3A',
          dark: '#4A3527',
        },
        cream: {
          DEFAULT: '#FAF6F0',
          dark: '#F2EBE0',
        },
        green: {
          DEFAULT: '#7A9E7E',
          dark: '#5C8060',
        },
        text: {
          main: '#2E2E2E',
          light: '#6B6B6B',
          xlight: '#9B9B9B',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)'],
        serif: ['var(--font-cormorant)'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in-down': 'fadeInDown 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'scroll-down': 'scrollDown 1.8s ease-in-out infinite',
        'carousel-scroll': 'carouselScroll 30s linear infinite',
        'hero-ken': 'heroKen 8s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scrollDown: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(12px)', opacity: '0.4' },
        },
        carouselScroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        heroKen: {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.08)' },
        },
      },
      boxShadow: {
        'sm': '0 2px 12px rgba(107, 79, 58, 0.08)',
        'md': '0 8px 32px rgba(107, 79, 58, 0.14)',
        'lg': '0 16px 56px rgba(107, 79, 58, 0.18)',
      },
    },
  },
  plugins: [],
};

export default config;
