import type { Metadata } from 'next';
import Link from 'next/link';
import { Encabezado } from '@/components/Encabezado';
import { Pagina } from '@/components/Pagina';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mi tienda',
  description: 'La tienda del curso con Next.js',
};

// Layout raíz (Server Component): el marco común de todas las páginas.
// Los proveedores (TanStack Query, tema) están en providers.tsx,
// que es Client Component.
// LayoutProps<'/'> es un tipo global que genera Next.js.
export default function RootLayout({
  children,
}: LayoutProps<'/'>) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <Pagina>
            <Encabezado nombre="Mi tienda" />
            <nav className="mb-3 flex gap-4 underline">
              <Link href="/">Inicio</Link>
              <Link href="/productos">Productos</Link>
              <Link href="/buscar">Buscar</Link>
              <Link href="/deseos">Deseos</Link>
              <Link href="/carrito">Carrito</Link>
            </nav>
            {/* children: la página de la ruta actual. Sin esta
                línea no se pinta ninguna página */}
            {children}
            <footer className="mt-3 border-t pt-3 text-sm text-gray-500">
              <p>
                Curso de desarrollo web con Next.js -{' '}
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Next.js
                </a>
              </p>
              {/* La API abierta de tasas pide esta atribución */}
              Tasa de cambio obtenida de{' '}
              <a
                href="https://www.exchangerate-api.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                ExchangeRate-API
              </a>
            </footer>
          </Pagina>
        </Providers>
      </body>
    </html>
  );
}
