/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          rose: '#C9A96E',
          dark: '#1A1A1A',
          cream: '#F5F0EA',
          mid: '#3D3D3D',
        }
      }
    },
  },
  plugins: [],
}
