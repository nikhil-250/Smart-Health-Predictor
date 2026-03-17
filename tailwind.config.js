/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7f4',
          100: '#b3e7de',
          200: '#80d7c8',
          300: '#4dc7b2',
          400: '#26ba9f',
          500: '#0d9488',
          600: '#0b7a71',
          700: '#09605a',
          800: '#064642',
          900: '#032d2b',
        },
        medical: {
          blue: '#0ea5e9',
          green: '#10b981',
          teal: '#14b8a6',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'Roboto', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        'card': '0 4px 20px rgba(13, 148, 136, 0.08)',
      },
      backgroundImage: {
        'gradient-medical': 'linear-gradient(135deg, #0d9488 0%, #0ea5e9 100%)',
        'gradient-hero': 'linear-gradient(180deg, #e6f7f4 0%, #ffffff 70%)',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  }
};
