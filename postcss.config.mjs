/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // Tailwind v4 adds vendor prefixes itself, so autoprefixer isn't needed.
    '@tailwindcss/postcss': {},
  },
};

export default config;
