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
        background: '#ffffff',
        surface: '#fbfbfb',
        'kite-blue': '#387ed1',
        'kite-orange': '#ff5722',
        'profit': '#4caf50',
        'loss': '#df5148',
        'terminal-green': '#4caf50',
        'terminal-red': '#df5148',
        'terminal-blue': '#387ed1',
        'terminal-orange': '#ff9800',
        primary: {
          500: '#387ed1',
          600: '#2c64a7',
        },
        slate: {
          400: '#9b9b9b',
          500: '#666666',
          600: '#444444',
          700: '#333333',
        }
      },
      borderColor: {
        DEFAULT: '#eeeeee',
        'panel': '#eeeeee',
      },
      backgroundColor: {
        'panel': '#fbfbfb',
        'kite-blue': '#387ed1',
      },
      fontSize: {
        'xxs': '0.65rem',
      },
      spacing: {
        '18': '4.5rem',
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
