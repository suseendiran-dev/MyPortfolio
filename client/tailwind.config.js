/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cursive: ['Neonderthaw', 'cursive'],
        script: ['Great Vibes', 'cursive'],
        playwrite: ['Playwrite AU NSW', 'cursive'],
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
        'spin-reverse': 'spin 8s linear infinite reverse',
        'spin-reverse-slow': 'spin 10s linear infinite reverse',
        'float-slow': 'float 4s ease-in-out infinite',
        'float-reverse-slow': 'float 5s ease-in-out infinite reverse',
        'float-horizontal': 'floatHorizontal 6s ease-in-out infinite',
        'float-horizontal-reverse': 'floatHorizontal 7s ease-in-out infinite reverse',
        'float-vertical': 'floatVertical 5s ease-in-out infinite',
        'scan-slow': 'scan 3s linear infinite',
        'scan-fast': 'scan 1.5s linear infinite',
        'scan-reverse-fast': 'scanReverse 1.5s linear infinite',
        'scan-vertical': 'scanVertical 2s linear infinite',
        'data-rain': 'dataRain 4s linear infinite',
        'data-rain-reverse': 'dataRainReverse 5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatHorizontal: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(20px)' },
        },
        floatVertical: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        scanReverse: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        scanVertical: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        dataRain: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        dataRainReverse: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' },
        },
      },
      perspective: {
        '1000': '1000px',
      },
      rotate: {
        'x-1': 'rotateX(1deg)',
        'x-2': 'rotateX(2deg)',
        'x-3': 'rotateX(3deg)',
        'x-5': 'rotateX(5deg)',
        'x-6': 'rotateX(6deg)',
        'x-12': 'rotateX(12deg)',
        'y-1': 'rotateY(1deg)',
        'y-2': 'rotateY(2deg)',
        'y-3': 'rotateY(3deg)',
        'y-5': 'rotateY(5deg)',
        'y-6': 'rotateY(6deg)',
        'y-12': 'rotateY(12deg)',
      },
      transformStyle: {
        '3d': 'preserve-3d',
      },
    },
  },
  plugins: [],
}