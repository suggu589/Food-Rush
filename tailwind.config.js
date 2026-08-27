/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'deep-black': '#000000',
        'dark-bg': '#050507',
        'dark-surface': '#0A0B0E',
        'dark-card': '#0F1117',
        'dark-card-hover': '#161922',
        'electric-blue': '#00F0FF',
        'neon-cyan': '#00d2ff',
        'neon-blue-glow': 'rgba(0, 240, 255, 0.4)',
        'bright-yellow': '#FFE600',
        'yellow-hover': '#FFD600',
        'yellow-accent': '#FFC700',
        'text-primary': '#FFFFFF',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748B',
      },
      boxShadow: {
        'neon-blue': '0 0 15px -2px rgba(0, 240, 255, 0.45), 0 0 6px -1px rgba(0, 240, 255, 0.3)',
        'neon-blue-lg': '0 0 25px -2px rgba(0, 240, 255, 0.6), 0 0 10px -1px rgba(0, 240, 255, 0.4)',
        'neon-blue-sm': '0 0 8px 0px rgba(0, 240, 255, 0.35)',
        'neon-yellow': '0 0 18px 0px rgba(255, 230, 0, 0.4)',
        'neon-yellow-lg': '0 0 28px 2px rgba(255, 230, 0, 0.6)',
        'inner-glow': 'inset 0 0 15px rgba(0, 240, 255, 0.15)',
        'card-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.7)',
      },
      borderColor: {
        'electric-blue': '#00F0FF',
        'blue-dim': 'rgba(0, 240, 255, 0.25)',
        'blue-subtle': 'rgba(0, 240, 255, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'radar': 'radar 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(0, 240, 255, 0.5))' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(0, 240, 255, 0.8))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        radar: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
