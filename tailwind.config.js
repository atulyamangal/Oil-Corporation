module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fa',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        secondary: {
          50: '#fdf8f5',
          100: '#fee1e8',
          200: '#fecaca',
          300: '#fdbdcb',
          400: '#f9a3b4',
          500: '#f28482',
          600: '#e66b76',
          700: '#c6625f',
          800: '#9a504e',
          900: '#7c3e31',
        },
        // Swadeshi Oil brand colors from build kit
        'primary-900': '#12304a',
        accent: {
          400: '#f5a300',
        },
        success: {
          600: '#15803d',
        },
        teal: {
          600: '#0d9488',
        },
        slate: {
          50: '#f8fafc',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      spacing: {
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '7': '1.75rem',
      },
    },
  },
  plugins: [],
}