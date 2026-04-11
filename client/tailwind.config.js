/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1D1D1B', // Charcoal Black from GUTECH site
          gold: '#991D20', // Signature GUTECH Red
          light: '#F8F9FA',
          surface: '#FFFFFF',
          dark: '#080808',
        },
        text: {
          primary: '#1F2937',
          secondary: '#6B7280',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      spacing: {
        2: '8px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
        24: '96px',
        32: '128px',
      }
    },
  },
  plugins: [
    function({ addVariant }) {
        // Enforce a strict minimum width and native hover support requirement on all tailwind hover variants
        addVariant('hover', '@media (hover: hover) and (min-width: 768px) { &:hover }');
        addVariant('group-hover', '@media (hover: hover) and (min-width: 768px) { :merge(.group):hover & }');
    }
  ],
}
