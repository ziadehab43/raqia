/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: {
          DEFAULT: '#F5EFE6',
          warm: '#F5EFE6',
          sand: '#EDE3D2',
          ivory: '#FAF7F2',
          border: '#DFD3C3',
        },
        burgundy: {
          DEFAULT: '#5E1224',
          royal: '#5E1224',
          wine: '#7A1B31',
          deep: '#4A0E1C',
          dark: '#350914',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#E5C98B',
          mid: '#C5A059',
          dark: '#9E7834',
          bronze: '#B88E44',
        },
        ink: {
          espresso: '#231815',
          charcoal: '#3D3532',
          taupe: '#6E6259',
        },
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
        luxury: ['Cinzel', 'Playfair Display', 'serif'],
        display: ['Playfair Display', 'Cinzel', 'serif'],
      },
      boxShadow: {
        warm: '0 10px 30px -10px rgba(74, 14, 28, 0.10)',
        'warm-lg': '0 20px 50px -15px rgba(74, 14, 28, 0.18)',
        gold: '0 8px 28px -6px rgba(197, 160, 89, 0.35)',
        'burgundy-glow': '0 12px 32px -8px rgba(94, 18, 36, 0.42)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rtl': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.55' },
          '50%': { transform: 'scale(1.18)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 4s linear infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-rtl': 'marquee-rtl 32s linear infinite',
        'pulse-soft': 'pulse-soft 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
