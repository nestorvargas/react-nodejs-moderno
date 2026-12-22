// PostCSS procesa cada archivo .css. Su plugin de Tailwind
// convierte @import 'tailwindcss' y las clases en CSS.
// Lo leen Next.js (pnpm dev y pnpm build) y Storybook (Vite).
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
