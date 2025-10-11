module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#e9f9f8',
          100: '#d5f3f1',
          200: '#afebe6',
          300: '#85e0da',
          400: '#3fc9bf',
          500: '#00a89a',
          600: '#009486',
          700: '#00746a'
        },
        brand: '#008b86'
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '2rem'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
