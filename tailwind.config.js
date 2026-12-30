/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif']
      },
      colors: {
        forest: {
          950: '#0D261C',
          900: '#123527',
          800: '#1B4D3E',
          700: '#24634F',
          600: '#2F7D63',
          100: '#E5EFEA',
          50: '#F2F7F4'
        },
        moss: {
          500: '#5A7F54',
          400: '#769A6F'
        },
        skyhill: {
          600: '#1D6FA5',
          500: '#2B8CC4'
        },
        sunwarm: {
          500: '#E0A13B',
          400: '#ECBA5E'
        },
        mist: '#F4F7F4',
        stoneink: '#24302A'
      },
      boxShadow: {
        soft: '0 12px 35px -12px rgba(18, 53, 39, 0.16)',
        card: '0 10px 30px -15px rgba(18, 53, 39, 0.18)'
      }
    }
  },
  plugins: []
};
