/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'shooting-star': 'shooting-star 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fade-in 1s ease-in-out',
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'shooting-star': {
          '0%': { 
            transform: 'translateX(-100px) translateY(-100px)',
            opacity: '0'
          },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { 
            transform: 'translateX(100vw) translateY(100vh)',
            opacity: '0'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(120deg)' },
          '66%': { transform: 'translateY(5px) rotate(240deg)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-gold': {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.5)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(245, 158, 11, 0.8)',
            transform: 'scale(1.05)'
          },
        },
        sparkle: {
          '0%, 100%': { 
            opacity: '0.7',
            transform: 'scale(0.8) rotate(0deg)'
          },
          '50%': { 
            opacity: '1',
            transform: 'scale(1.2) rotate(180deg)'
          },
        },
      },
      colors: {
        'radish': {
          50: '#fef7f7',
          100: '#fdeaea',
          200: '#fbd9db',
          300: '#f7b9bd',
          400: '#f08d94',
          500: '#e5646e',
          600: '#d1434f',
          700: '#b02d3a',
          800: '#922935',
          900: '#7c2832',
        },
        'mystic': {
          50: '#f8f7ff',
          100: '#f1efff',
          200: '#e5e2ff',
          300: '#d2cbff',  
          400: '#b8a9ff',
          500: '#9b82ff',
          600: '#8b5ff7',
          700: '#7c47e3',
          800: '#683bbf',
          900: '#56349c',
        }
      },
      fontFamily: {
        'mystic': ['Georgia', 'serif'],
        'rune': ['Courier New', 'monospace'],
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
