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
        background: '#121212',
        surface: '#1c1c1c',
        'terminal-green': '#4caf50',
        'terminal-red': '#df5148',
        'terminal-blue': '#4184f3',
        'terminal-orange': '#ff9800',
        primary: {
          500: '#4184f3',
          600: '#3367d6',
        },
      },
      borderColor: {
        DEFAULT: '#2a2a2a',
        'panel': '#2a2a2a',
      },
      backgroundColor: {
        'panel': '#2a2a2a',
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
