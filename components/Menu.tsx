'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Menú de la tienda. Es un Client Component porque usa
 * usePathname (la URL actual) para marcar el enlace activo,
 * como hacía NavLink en React Router.
 */
export function Menu() {
  const ruta = usePathname();

  // Activo si la URL es la del enlace o una de sus hijas
  // (/productos/3 marca Productos). Inicio solo en / exacto.
  const clase = (href: string) =>
    ruta === href || (href !== '/' && ruta.startsWith(`${href}/`))
      ? 'active'
      : undefined;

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
