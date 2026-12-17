import type { Metadata } from 'next';
import Link from 'next/link';
import { Encabezado } from '@/components/Encabezado';
import { Pagina } from '@/components/Pagina';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mi tienda',
  description: 'La tienda del curso, ahora con Next.js',
};

// Server Component: los proveedores están en providers.tsx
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
              <Link href="/carrito">Carrito</Link>
            </nav>
            {children}
          </Pagina>
        </Providers>
      </body>
    </html>
  );
}
