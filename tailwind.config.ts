import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F4F2ED',
          50: '#FAF9F6',
          100: '#F6F4EF',
          200: '#E9E5DC',
        },
        line: '#E8E4DA',
        ink: {
          DEFAULT: '#191A17',
          soft: '#41423C',
          muted: '#8B8B83',
        },
        sky: {
          50: '#F1FAFD',
          100: '#DFF4FA',
          200: '#BFE8F3',
          300: '#9DD9E8',
          500: '#5FB6CB',
          600: '#2E8FA6',
        },
        mint: {
          50: '#F5FAEE',
          100: '#EAF6DB',
          200: '#D3EBB9',
          300: '#B8DE93',
          500: '#7CAE4D',
          600: '#5C8437',
        },
        butter: {
          50: '#FFFCEB',
          100: '#FFF7C2',
          200: '#FFEE8C',
          300: '#FFE45C',
          500: '#E8C93A',
          600: '#A88F19',
        },
        peach: {
          50: '#FFF4EE',
          100: '#FFE6D8',
          200: '#FFC9A9',
          300: '#FFAE82',
          500: '#F0824B',
          600: '#C55C2A',
        },
        lilac: {
          100: '#EFEAFB',
          200: '#DCD2F4',
          300: '#C5B6E9',
          600: '#7A64B8',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card: '0 2px 10px rgba(25, 26, 23, 0.03)',
        soft: '0 18px 50px -24px rgba(25, 26, 23, 0.18)',
        lift: '0 30px 80px -40px rgba(25, 26, 23, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 500ms ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
