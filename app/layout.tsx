import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Encabezado } from '@/components/Encabezado';
import { Menu } from '@/components/Menu';
import { Pagina } from '@/components/Pagina';
import { WebVitals } from '@/components/WebVitals';
import { cn } from '@/lib/utils';
import { Providers } from './providers';
import './globals.css';

// La fuente Geist (la agregó shadcn init): queda en --font-sans
const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Mi tienda',
  description: 'La tienda del curso con Next.js',
};

// Layout raíz (Server Component): el marco común de todas las páginas.
// Los proveedores (TanStack Query, tema) están en providers.tsx,
// que es Client Component.
// suppressHydrationWarning: next-themes pone la clase "dark" en
// <html> antes de que cargue React; el servidor no la conoce.
export default function RootLayout({
  children,
}: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={cn('font-sans', geist.variable)}
      suppressHydrationWarning
    >
      <body>
        {/* Clase 7: reporta LCP, INP y CLS en la consola */}
        <WebVitals />
        <Providers>
          {/* Saltar al contenido: el primer Tab llega aquí. sr-only
              lo esconde hasta que recibe el foco (focus:not-sr-only) */}
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:absolute
              focus:top-2 focus:left-2 focus:z-50 focus:rounded-md
              focus:bg-marca focus:px-3 focus:py-2 focus:text-white"
          >
            Saltar al contenido
          </a>
          <Pagina>
            <Encabezado nombre="Mi tienda" />
            <Menu />
            {/* main: el contenido de la página actual; el enlace
                «Saltar al contenido» lleva aquí (id="contenido") */}
            <main id="contenido">{children}</main>
            <footer className="mt-3 border-t pt-3 text-sm text-muted-foreground">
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
