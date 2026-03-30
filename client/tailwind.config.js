/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        demola: {
          purple: '#AF20C6',
          'purple-light': '#D55EE8',
          dark: '#261F29',
          body: '#4F4654',
          muted: '#756978',
          border: '#CFC4D5',
          'bg-1': '#F9F7FB',
          'bg-2': '#FFF0FE',
          'bg-3': '#F0E8F3',
          'bg-4': '#F9EBFF',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
