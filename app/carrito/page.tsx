// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
// Pendiente: resumen del carrito
/**
 * Página /carrito.
 *
 * Un page.tsx dentro de app/carrito crea la URL /carrito. Es un
 * Server Component (no tiene 'use client'): se arma en el
 * servidor. El carrito en sí vive en el navegador, así que lo
 * muestra ResumenCarrito, que sí es Client Component.
 */
import { ResumenCarrito } from "@/components/ResumenCarrito"

/**
 * Título y descripción de la pestaña para /carrito.
 * Next.js los pone en el <head>. metadata solo funciona en
 * Server Components: otra razón para que la página no lleve
 * 'use client'.
 */
export const metadata = {
  title: 'Carrito - Compra',
  description: 'Carrito de mi tienda'
}

//Server Component

/**
 * Página del carrito: título y resumen.
 *
 * Por qué export default: Next.js usa el export por defecto de
 * page.tsx como la página de esa ruta.
 */
export default function Carrito(){
  return(
    <>
      <h2>Carrito de compra</h2>
      <ResumenCarrito></ResumenCarrito>
    </>
  )
}
