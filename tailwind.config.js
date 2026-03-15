/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
      colors: {
        ink:    { DEFAULT:'#0D0F14', 50:'#F0F2F8', 100:'#E1E5F1', 200:'#C3CADE', 300:'#8E98B8', 400:'#5A6482', 500:'#3A4260', 600:'#2A3050', 700:'#1E2440', 800:'#141830', 900:'#0D0F14' },
        azure:  { DEFAULT:'#2D6FFF', 50:'#EEF3FF', 100:'#DDE7FF', 200:'#BBD0FF', 400:'#6699FF', 500:'#3D7EFF', 600:'#2D6FFF', 700:'#1A5CE8' },
        violet: { DEFAULT:'#7C4DFF', 50:'#F0EBFF', 500:'#9C6FFF', 600:'#7C4DFF', 700:'#5E30E8' },
        emerald:{ DEFAULT:'#00C896', 500:'#00D4A0', 600:'#00C896' },
      },
      animation: {
        'float-slow':  'floatY 9s ease-in-out infinite',
        'float-med':   'floatY 7s ease-in-out 1.5s infinite',
        'float-fast':  'floatY 5s ease-in-out 3s infinite',
        'spin-slow':   'spin 25s linear infinite',
        'pulse-soft':  'pulseSoft 3s ease-in-out infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
      },
      keyframes: {
        floatY: { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-28px)' } },
        pulseSoft: { '0%,100%':{ opacity:'0.4' }, '50%':{ opacity:'1' } },
        shimmer: { '0%':{ backgroundPosition:'-200% 0' }, '100%':{ backgroundPosition:'200% 0' } },
      },
    },
  },
  plugins: [],
}
