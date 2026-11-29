// Colours and fonts from the 2026 redesign in Figma ("WC / Color" variables).
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        gray: {
          100: '#F7FAFC',
          200: '#EDF2F7',
          300: '#E2E8F0',
          400: '#CBD5E0',
          500: '#A0AEC0',
          600: '#718096',
          700: '#4A5568',
          800: '#2D3748',
          900: '#1A202C',
        },
        // Base palette
        ink: '#13181F',
        navy: '#202733',
        taupe: '#837D74',
        shell: '#EEEAE2',
        paper: '#FEFEFD',
        band: '#D4CABC',
        slate: '#507A95',
        // Accents: small hints only (dots, badges, eyebrows), never backgrounds
        turquoise: '#3F8F8B',
        ochre: '#C4932F',
        mud: '#7A6650',
        // Legacy names still used by the post page
        'blue-dark': '#202733',
        beige: '#D4CABC',
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
        lora: ['Lora', 'Georgia', 'serif'],
        // Old alias: anything still using font-avenir gets the new heading font.
        avenir: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px 0 rgba(33, 38, 51, 0.1)',
        'card-sm': '0 2px 5px 0 rgba(33, 38, 51, 0.1)',
      },
    },
  },
  plugins: [],
};
