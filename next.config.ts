// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
/**
 * Configuración de Next.js. Se lee al arrancar pnpm dev o
 * pnpm build: si la cambias, reinicia el servidor.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents: activa 'use cache', cacheLife y cacheTag, y
  // obliga a poner dentro de <Suspense> lo que depende de cada
  // petición (como leer la URL o params).
  cacheComponents: true,
  // partialPrefetching: opción que trae create-next-app 16.5 para
  // que Link precargue las páginas de destino por partes.
  partialPrefetching: true,
  // reactCompiler: el React Compiler memoiza componentes y valores
  // al compilar (hace por ti el trabajo de useMemo y memo).
  reactCompiler: true,
  // turbopack.rules: pasa cada .css por el cargador de Tailwind,
  // que convierte @import "tailwindcss" y las clases que usas en CSS.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // images.remotePatterns: de qué dominios puede descargar y
  // optimizar imágenes <Image />. Por seguridad, solo los de la lista.
  images: {
    remotePatterns: [
      // /** = cualquier ruta de ese dominio (sin él, solo "/")
      new URL('https://cdn.dummyjson.com/**'),
    ],
  },
};

export default nextConfig;
