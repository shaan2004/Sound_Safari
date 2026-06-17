import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B3B8B',
          green: '#1B6B2E',
          red: '#E31E24',
          orange: '#F7941D',
          gold: '#FFD700',
          brown: '#8B4513',
          bg: '#FDFBF5',
        }
      },
      fontFamily: {
        sniglet: ['var(--font-playpen)', 'cursive'],
        inter: ['var(--font-inter)', 'sans-serif'],
        playpen: ['var(--font-playpen)', 'cursive'],
      },
      animation: {
        'bounce-slow': 'bounce-slow 2s ease-in-out infinite',
        'wiggle': 'wiggle 1.5s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        }
      }
    }
  },
  plugins: [],
}

export default config
