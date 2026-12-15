'use client';
// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Menú de la tienda. Es un Client Component porque usa
 * usePathname (la URL actual) para marcar el enlace activo,
 * como hacía NavLink en React Router.
 */
export function Menu() {
  // Paso 1 · La URL actual (por ejemplo "/productos/3").
  // usePathname es un hook: por eso este archivo lleva 'use client'.
  // En el layout va dentro de <Suspense> porque, con
  // cacheComponents, la URL es un dato de cada petición.
  const ruta = usePathname();

  // Paso 2 · Calcular la clase de cada enlace.
  // Activo si la URL es la del enlace o una de sus hijas
  // (/productos/3 marca Productos). Inicio solo en / exacto.
  const clase = (href: string) =>
    ruta === href || (href !== '/' && ruta.startsWith(`${href}/`))
      ? 'active'
      : undefined;

  // Paso 3 · Pintar los enlaces. Por qué Link y no <a>: <a> recarga
  // toda la página (y se pierde el carrito); Link cambia solo el
  // contenido y precarga la página de destino.
  return (
    <nav className="menu">
      <Link href="/" className={clase('/')}>
        Inicio
      </Link>
      <Link href="/productos" className={clase('/productos')}>
        Productos
      </Link>
      <Link href="/carrito" className={clase('/carrito')}>
        Carrito
      </Link>
    </nav>
  );
}
