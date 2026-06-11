/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#030608',
        panel: '#091015',
        gold: '#f5c95a',
        ember: '#b87917',
        electric: '#22d3ee',
        blueglow: '#38bdf8',
      },
      boxShadow: {
        glow: '0 0 42px rgba(245, 201, 90, 0.25)',
        violet: '0 0 55px rgba(245, 201, 90, 0.22)',
      },
      backgroundImage: {
        'radial-grid':
          'radial-gradient(circle at top left, rgba(139, 92, 246, 0.24), transparent 30%), radial-gradient(circle at bottom right, rgba(34, 211, 238, 0.18), transparent 28%)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3.8s ease-in-out infinite',
        gridMove: 'gridMove 18s linear infinite',
        orbit: 'orbit 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.05)' },
        },
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '80px 80px' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
