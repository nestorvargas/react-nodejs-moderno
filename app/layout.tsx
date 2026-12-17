import type { Metadata } from 'next';
import Link from 'next/link';
import { Encabezado } from '@/components/Encabezado';
import { Pagina } from '@/components/Pagina';
import { CarritoProvider } from '@/context/CarritoProvider';
import { TemaProvider } from '@/context/TemaProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mi tienda',
  description: 'La tienda del curso, ahora con Next.js',
};

// Server Component que envuelve con Client Components
export default function RootLayout({
  children,
}: LayoutProps<'/'>) {
  return (
    <html lang="es">
      <body>
        <TemaProvider>
          <CarritoProvider>
            <Pagina>
              <Encabezado nombre="Mi tienda" />
              <nav className="mb-3 flex gap-4 underline">
                <Link href="/">Inicio</Link>
                <Link href="/productos">Productos</Link>
                <Link href="/carrito">Carrito</Link>
              </nav>
              {children}
            </Pagina>
          </CarritoProvider>
        </TemaProvider>
      </body>
    </html>
  );
}
