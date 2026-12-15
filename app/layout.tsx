// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.

/**
 * Layout raíz de la tienda: envuelve TODAS las páginas.
 *
 * Corre en el servidor. Lo que pongas aquí (título, menú,
 * proveedores) se arma una vez y se conserva al navegar: con
 * <Link> solo cambia {children}, la página de la URL actual.
 * Por eso el carrito no se pierde al ir de /productos a /carrito.
 */
import type { Metadata } from "next";

import { Suspense } from "react";
import { Menu } from "@/components/Menu";
import { CarritoProvider } from "@/context/CarritoProvider";
import './globals.css'

/**
 * Título y descripción por defecto de todas las páginas.
 * Cada page.tsx puede reemplazarlos con su propio metadata.
 */
export const metadata: Metadata = {
  title: "Mi tienda",
  description: "Tienda de productos",
};

/**
 * Estructura HTML común: <html>, <body>, título, menú y página.
 *
 * LayoutProps<'/'> es un tipo que Next.js genera solo (al correr
 * pnpm dev o pnpm build) con las props correctas de este layout.
 *
 * @param props.children - La página de la URL actual, la que
 *   Next.js elige según las carpetas de app/.
 */
export default function RootLayout({
  children,
}: LayoutProps<'/'>){
  return (
    <html lang="es">
      <body>
        {/* Por qué CarritoProvider aquí arriba: todo lo que quede adentro
            (menú y páginas) puede leer el carrito con useCarrito(). El
            layout sigue siendo de servidor aunque el proveedor sea de
            cliente: un Server Component puede envolver Client Components. */}
        <CarritoProvider>
        <h1>Bienvenidos a mi tienda en next JS</h1>
        {/* usePathname lee la URL al pedir la página: con
            cacheComponents tiene que ir dentro de Suspense */}
        <Suspense fallback={<nav className="menu" />}>
          <Menu />
        </Suspense>
        {/* main: aquí Next.js pinta la página de la URL actual. */}
        <main>{children}</main>
        </CarritoProvider>
      </body>
    </html>
  )
}
