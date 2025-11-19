// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        walk: {
          '0%': { transform: 'translateX(-200px)' },
          '50%': { transform: 'translateX(200px)' },
          '100%': { transform: 'translateX(-200px)' },
        },
      },
      animation: {
        walk: 'walk 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
