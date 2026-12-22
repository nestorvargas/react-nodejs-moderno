import { EsqueletoProductos } from '@/components/EsqueletoProductos';

// Un Suspense para toda la ruta /productos y sus hijas.
// Clase 6: en vez de «Cargando…», el esqueleto de las tarjetas
export default function Cargando() {
  return <EsqueletoProductos />;
}
