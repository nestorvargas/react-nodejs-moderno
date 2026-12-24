// Clase 7: la API falsa del buscador, con MSW.
// Un "manejador" dice qué responder a una ruta. Estos se usan en
// tres lugares (ver docs/api-falsa-buscador.md):
//   - Jest (test/servidor.ts): MSW en Node
//   - Storybook (BuscadorEnVivo.stories.tsx): MSW en el navegador
//   - pnpm dev con NEXT_PUBLIC_API_FALSA=1 (components/ApiFalsa.tsx)
// El código de la tienda no cambia: hace su fetch de siempre y MSW
// responde en lugar del servidor.
import { HttpResponse, delay, http } from 'msw';
import { TODAS, filtrarProductos, type Producto } from '@/packages/utils';
import { catalogoFalso } from './catalogo';

export type OpcionesBuscador = {
  // Los productos donde se busca (por defecto, los 12 de siempre)
  productos?: Producto[];
  // Milisegundos de espera antes de responder: el buscador real
  // tarda (dummyjson con delay=1000); así se ven «Cargando...» y
  // «Actualizando…». En las pruebas, 0.
  demora?: number;
  // true: responde 500, para ver el mensaje de error
  fallar?: boolean;
};

// GET /api/productos?q=…&categoria=… — imita app/api/productos/route.ts.
// Filtra con la MISMA función pura (filtrarProductos): el buscador
// falso encuentra exactamente lo que encontraría el real.
export function crearBuscadorFalso({
  productos = catalogoFalso,
  demora = 400,
  fallar = false,
}: OpcionesBuscador = {}) {
  return http.get('/api/productos', async ({ request }) => {
    await delay(demora);
    if (fallar) {
      return HttpResponse.json(
        { error: 'La API falsa falló a propósito' },
        { status: 500 },
      );
    }
    const params = new URL(request.url).searchParams;
    return HttpResponse.json(
      filtrarProductos(
        productos,
        params.get('q') ?? '',
        params.get('categoria') ?? TODAS,
      ),
    );
  });
}

// GET /api/cambio — la tasa de PrecioCop (dentro de cada tarjeta)
export const cambioFalso = http.get('/api/cambio', () =>
  HttpResponse.json({ moneda: 'COP', tasa: 4000, fecha: '2026-12-23' }),
);

// /api/deseos — el botón «A deseos» de cada tarjeta.
// Guarda en memoria, como lib/deseos.ts. Es una función: cada
// llamada empieza con la lista vacía (una por prueba o historia).
export function crearDeseosFalsos(productos = catalogoFalso) {
  let deseos: Producto[] = [];
  return [
    http.get('/api/deseos', () => HttpResponse.json(deseos)),
    http.post('/api/deseos', async ({ request }) => {
      const { id } = (await request.json()) as { id: number };
      const producto = productos.find((p) => p.id === id);
      if (!producto) {
        return HttpResponse.json({ error: 'Ese producto no existe' }, { status: 404 });
      }
      if (!deseos.some((d) => d.id === id)) deseos = [...deseos, producto];
      return HttpResponse.json(producto, { status: 201 });
    }),
    http.delete('/api/deseos/:id', ({ params }) => {
      deseos = deseos.filter((d) => d.id !== Number(params.id));
      return new HttpResponse(null, { status: 204 });
    }),
  ];
}

// Todo lo que pide /buscar, junto: para Storybook, donde no hay
// ningún servidor que responda las demás rutas
export function crearApiFalsaCompleta(opciones: OpcionesBuscador = {}) {
  return [
    crearBuscadorFalso(opciones),
    cambioFalso,
    ...crearDeseosFalsos(opciones.productos),
  ];
}
