import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true, // caché solo con "use cache"
  partialPrefetching: true, // lo pide Cache Components
  reactCompiler: true, // antes: el plugin de Babel en Vite
  // permite <Image> con las fotos de dummyjson
  images: {
    remotePatterns: [new URL('https://cdn.dummyjson.com/**')],
  },
  // Clase 6: ya no hay bloque turbopack. Tailwind se conecta
  // en postcss.config.mjs, que leen Next.js y Storybook.
};

export default nextConfig;
