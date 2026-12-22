import {
  ArrowRight,
  Heart,
  Mail,
  Package,
  Search,
  Wallet,
} from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { Boletin } from '@/components/Boletin';
import { EsqueletoProductos } from '@/components/EsqueletoProductos';
import { TarjetaProducto } from '@/components/TarjetaProducto';
import { obtenerProductos } from '@/lib/productos';
import { contarSuscriptores } from '@/lib/suscriptores';
import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────────────────────
// La página de inicio, en secciones (mismo estilo Material del menú):
//   1. Portada: el mensaje principal y los dos botones
//   2. Qué puedes hacer: tres tarjetas que llevan a cada página
//   3. Ofertas destacadas: los 4 productos con más descuento
//   4. Boletín: el contador y el formulario
// Server Component: solo los formularios y botones son de cliente.
// ─────────────────────────────────────────────────────────────

// Clases de los botones-enlace (anulan el color de <a> de globals.css)
const boton =
  'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:transition-colors';

// En caché con la etiqueta 'suscriptores': suscribir() la invalida
async function Contador() {
  const total = await contarSuscriptores();
  return (
    <p className="text-sm text-muted-foreground">
      Ya somos <strong className="text-foreground">{total}</strong>{' '}
      en el boletín.
    </p>
  );
}

// Los 4 productos con más descuento. Async: va dentro de <Suspense>
async function Ofertas() {
  const productos = await obtenerProductos();
  const mejores = productos
    .toSorted((a, b) => b.discountPercentage - a.discountPercentage)
    .slice(0, 4);
  if (mejores.length === 0) return <p>No hay ofertas por ahora.</p>;
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {mejores.map((p) => (
        <li key={p.id}>
          <TarjetaProducto producto={p} />
        </li>
      ))}
    </ul>
  );
}

// Las tarjetas de «Qué puedes hacer»: cada una lleva a su página
const atajos = [
  {
    href: '/productos',
    titulo: 'Explora el catálogo',
    texto: 'Productos reales con fotos, existencias y descuentos.',
    icono: Package,
  },
  {
    href: '/buscar',
    titulo: 'Busca mientras escribes',
    texto: 'Los resultados cambian con cada letra, sin recargar.',
    icono: Search,
  },
  {
    href: '/deseos',
    titulo: 'Guarda tus deseos',
    texto: 'Marca lo que te gusta y vuelve a verlo cuando quieras.',
    icono: Heart,
  },
];

export default function Inicio() {
  return (
    <div className="flex flex-col gap-12">
      {/* 1. Portada */}
      <section
        aria-labelledby="portada"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 px-6 py-12 text-white shadow-md sm:px-12 sm:py-16"
      >
        {/* Círculos decorativos de fondo (el lector los ignora) */}
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 size-64 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-24 size-48 rounded-full bg-white/5"
        />

        <div className="relative flex max-w-2xl flex-col gap-5">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm">
            <Wallet aria-hidden="true" className="size-4" />
            Precios en dólares y en pesos colombianos
          </p>
          <h2
            id="portada"
            className="text-4xl leading-tight font-bold text-balance sm:text-5xl"
          >
            Todo lo que buscas, en un solo lugar
          </h2>
          <p className="text-lg text-pretty text-blue-100">
            Encuentra productos, guárdalos en tu lista de deseos y
            arma tu carrito en segundos.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/productos"
              className={cn(
                boton,
                'bg-white text-blue-900 hover:bg-blue-50 hover:text-blue-950 focus-visible:ring-white focus-visible:ring-offset-blue-800',
              )}
            >
              Ver los productos
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/buscar"
              className={cn(
                boton,
                'bg-white/15 text-white hover:bg-white/25 hover:text-white focus-visible:ring-white focus-visible:ring-offset-blue-800',
              )}
            >
              <Search aria-hidden="true" className="size-4" />
              Buscar
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Qué puedes hacer */}
      <section aria-labelledby="atajos" className="flex flex-col gap-4">
        <h2 id="atajos" className="text-2xl font-bold">
          Qué puedes hacer
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {atajos.map(({ href, titulo, texto, icono: Icono }) => (
            <li key={href}>
              {/* Toda la tarjeta es el enlace: más fácil de tocar */}
              <Link
                href={href}
                className="group flex h-full flex-col gap-3 rounded-3xl bg-slate-100 p-6 text-foreground outline-none hover:bg-slate-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-slate-800 dark:hover:bg-slate-700 motion-safe:transition-colors"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-200 text-blue-950 dark:bg-blue-900 dark:text-blue-50">
                  <Icono aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-lg font-semibold">{titulo}</h3>
                <p className="text-sm text-muted-foreground">{texto}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-300">
                  Ir
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 motion-safe:transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Ofertas destacadas */}
      <section aria-labelledby="ofertas" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <h2 id="ofertas" className="text-2xl font-bold">
            Ofertas destacadas
          </h2>
          <Link
            href="/productos"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
          >
            Ver todos
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {/* El esqueleto mientras llegan (dummyjson tarda 1 s) */}
        <Suspense fallback={<EsqueletoProductos />}>
          <Ofertas />
        </Suspense>
      </section>

      {/* 4. Boletín */}
      <section
        aria-labelledby="boletin"
        className="flex flex-col gap-6 rounded-3xl bg-slate-100 p-6 sm:flex-row sm:items-center sm:p-10 dark:bg-slate-800"
      >
        <div className="flex flex-1 flex-col gap-2">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-blue-200 text-blue-950 dark:bg-blue-900 dark:text-blue-50">
            <Mail aria-hidden="true" className="size-6" />
          </span>
          <h2 id="boletin" className="text-2xl font-bold">
            Boletín
          </h2>
          <p className="text-muted-foreground">
            Recibe las ofertas nuevas en tu correo.
          </p>
          <Contador />
        </div>
        <div className="flex-1">
          <Boletin />
        </div>
      </section>
    </div>
  );
}
