/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jood: {
          emerald: '#0E3B2B',
          emeraldDeep: '#09261C',
          emeraldLight: '#175941',
          forest: '#162B24',
          gold: '#C29B48',
          goldLight: '#E1C784',
          goldDark: '#9B7830',
          cream: '#F7F5EE',
          ivory: '#FAF8F3',
          sand: '#E8E0CC',
          obsidian: '#0B1A15',
          surfaceDark: '#11241D',
          cardDark: '#163026',
        },
        joe: {
          bg: '#0B1A15',
          surface: '#11241D',
          card: '#163026',
          cardHover: '#1D3E31',
          border: 'rgba(194, 155, 72, 0.16)',
          borderGold: 'rgba(194, 155, 72, 0.4)',
          gold: '#C29B48',
          goldLight: '#E1C784',
          goldDark: '#9B7830',
          goldGlow: '#D9B664',
          accent: '#175941',
          accentLight: '#2B7A5D',
          emerald: '#10B981',
          rose: '#F43F5E',
          purple: '#8B5CF6',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        brand: ['Cairo', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px -4px rgba(194, 155, 72, 0.35)',
        'glow-gold-lg': '0 0 40px -2px rgba(194, 155, 72, 0.45)',
        'emerald-soft': '0 16px 40px -16px rgba(14, 59, 43, 0.28)',
        'glass': '0 8px 32px 0 rgba(9, 38, 28, 0.22)',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
};
