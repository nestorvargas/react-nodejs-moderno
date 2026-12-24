import type { NextConfig } from 'next';

// Clase 7: Content Security Policy (CSP). Le dice al navegador
// de dónde puede cargar scripts, estilos, imágenes y datos; lo
// demás lo bloquea. Versión sin nonce (guía de Next.js).
const enDesarrollo = process.env.NODE_ENV === 'development';
const evalEnDev = enDesarrollo ? " 'unsafe-eval'" : '';
const csp = [
  "default-src 'self'", // por defecto: solo nuestro dominio
  // 'unsafe-inline': scripts en línea de Next.js y del tema.
  // 'unsafe-eval' solo en pnpm dev: React lo usa para depurar
  `script-src 'self' 'unsafe-inline'${evalEnDev}`,
  "style-src 'self' 'unsafe-inline'",
  // Las fotos de dummyjson llegan por /_next/image ('self')
  "img-src 'self' blob: data:",
  "font-src 'self'", // next/font sirve la fuente desde aquí
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'", // nadie mete la tienda en un iframe
].join('; ');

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

  // Clase 7: encabezados de seguridad en todas las rutas
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          // El navegador no adivina tipos: un .txt no corre
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // A otros sitios solo les dice el dominio, no la ruta
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
