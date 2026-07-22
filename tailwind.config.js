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
        cyber: {
          bg: '#05070f',
          card: 'rgba(11, 15, 30, 0.75)',
          cardLight: 'rgba(18, 25, 48, 0.85)',
          border: 'rgba(255, 255, 255, 0.06)',
          borderHover: 'rgba(255, 255, 255, 0.12)',
          glowBlue: 'rgba(59, 130, 246, 0.15)',
          glowGreen: 'rgba(16, 185, 129, 0.15)',
          textMuted: '#94a3b8',
          textBright: '#f8fafc'
        },
        brand: {
          blue: '#3b82f6',
          teal: '#14b8a6',
          emerald: '#10b981',
          violet: '#8b5cf6',
          amber: '#f59e0b',
          rose: '#f43f5e',
          cyan: '#06b6d4',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
        md: '12px',
        lg: '24px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        'glass-sm': '0 2px 8px 0 rgba(0, 0, 0, 0.3)',
        'glass-md': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'glow-blue': '0 0 20px 2px rgba(59, 130, 246, 0.3)',
        'glow-green': '0 0 20px 2px rgba(16, 185, 129, 0.3)',
        'glow-violet': '0 0 20px 2px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
