/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-green': '#0B3D2E',
        'neon-green': '#00FF9C',
        'dark-black': '#050505',
        'card-bg': 'rgba(11, 61, 46, 0.25)',
        'glass': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(0, 255, 156, 0.15)',
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 15px rgba(0, 255, 156, 0.3), 0 0 45px rgba(0, 255, 156, 0.1)',
        'neon-strong': '0 0 20px rgba(0, 255, 156, 0.5), 0 0 60px rgba(0, 255, 156, 0.2)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'float': '0 20px 60px rgba(0, 0, 0, 0.5)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'slide-up': 'slide-up 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%': { boxShadow: '0 0 15px rgba(0, 255, 156, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 255, 156, 0.6)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
