// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
// Se muestra mientras la página de productos carga
/**
 * Pantalla de carga de /productos.
 *
 * loading.tsx es un nombre especial: Next.js envuelve la página
 * de esta carpeta en un <Suspense> y muestra esto mientras la
 * página prepara su contenido. Es un Server Component.
 */
export default function Cargando() {
  return <p>Cargando productos…</p>;
}
