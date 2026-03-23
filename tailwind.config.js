/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3D7A',
        accent: '#CC2229',
        navy: '#0D1B3E',
        green: '#28A745',
        muted: '#666666',
        body: '#333333',
        bglight: '#F7F8FA',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
