import Link from 'next/link';
import { TituloPagina } from '@/components/TituloPagina';

// Se muestra cuando la página llama notFound()
export default function NoEncontrado() {
  return (
    <>
      <TituloPagina>Ese producto no existe</TituloPagina>
      <Link href="/productos" className="underline">
        Volver al catálogo
      </Link>
    </>
  );
}
