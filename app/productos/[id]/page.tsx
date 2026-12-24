import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { BotonAgregar } from '@/components/BotonAgregar';
import {
  obtenerProducto,
  obtenerProductos,
} from '@/lib/productos';
import { TituloPagina } from '@/components/TituloPagina';

type Props = { params: Promise<{ id: string }> };

// SSG: los 12 productos del catálogo se generan al compilar
export async function generateStaticParams() {
  const productos = await obtenerProductos();
  return productos.map((p) => ({ id: String(p.id) }));
}

// La página no espera: pasa la promesa params a Detalle
export default function PaginaProducto({ params }: Props) {
  return (
    <Suspense fallback={<p>Cargando producto…</p>}>
      <Detalle params={params} />
    </Suspense>
  );
}

async function Detalle({ params }: Props) {
  const { id } = await params; // params es una promesa
  const producto = await obtenerProducto(id);
  if (!producto) notFound(); // muestra not-found.tsx
  return (
    <article
      className="flex max-w-md flex-col items-start
        gap-2"
    >
      <Image
        src={producto.thumbnail}
        alt={producto.title}
        width={240}
        height={240}
        // Clase 7: es la imagen principal (el LCP): sin esperar
        loading="eager"
        fetchPriority="high"
      />
      <TituloPagina className="mb-0">{producto.title}</TituloPagina>
      <p>{producto.description}</p>
      <p className="font-semibold">${producto.price}</p>
      <BotonAgregar producto={producto} />
      <Link href="/productos" className="underline">
        Volver al catálogo
      </Link>
    </article>
  );
}
