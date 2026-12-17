import Link from 'next/link';

// Se muestra cuando la página llama notFound()
export default function NoEncontrado() {
  return (
    <>
      <h2>Ese producto no existe</h2>
      <Link href="/productos" className="underline">
        Volver al catálogo
      </Link>
    </>
  );
}
