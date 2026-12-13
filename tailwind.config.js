/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: '#0f172a', accent: '#0ea5e9' },
    boxShadow: { soft: '0 18px 50px rgba(15, 23, 42, .08)' }
  }},
  plugins: []
}