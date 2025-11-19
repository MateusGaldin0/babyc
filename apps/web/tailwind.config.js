/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef6ee',
          100: '#fdebd6',
          200: '#fad4ad',
          300: '#f7b679',
          400: '#f38d43',
          500: '#f06d1f',
          600: '#e15214',
          700: '#bb3c13',
          800: '#953117',
          900: '#792b16',
        },
      },
    },
  },
  plugins: [],
}
