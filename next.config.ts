import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true, // caché solo con "use cache"
  partialPrefetching: true, // lo pide Cache Components
  reactCompiler: true, // antes: el plugin de Babel en Vite
  // permite <Image> con las fotos de dummyjson
  images: {
    remotePatterns: [new URL('https://cdn.dummyjson.com/**')],
  },
  // Tailwind procesa los .css (sin PostCSS)
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
