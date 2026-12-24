import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import preview from '../.storybook/preview';
import {
  crearApiFalsaCompleta,
  type OpcionesBuscador,
} from '@/mocks/manejadores';
import { encenderApiFalsa, trabajador } from '@/mocks/navegador';
import { BuscadorEnVivo } from './BuscadorEnVivo';

// El buscador funcionando de verdad dentro de Storybook: escribe y
// filtra. No hay servidor de Next.js: la API falsa de MSW (mocks/)
// responde /api/productos, /api/cambio y /api/deseos desde el
// navegador. Ver docs/api-falsa-buscador.md

// Prepara la API falsa antes de pintar cada historia.
// use() pone los manejadores ADELANTE de los que ya hay: los de la
// historia (por ejemplo, fallar: true) ganan a los del meta.
// Devuelve una función de limpieza: Storybook la llama al cambiar
// de historia, y resetHandlers() deja la lista vacía otra vez.
function conApiFalsa(opciones: OpcionesBuscador = {}) {
  return async () => {
    await encenderApiFalsa();
    trabajador.use(...crearApiFalsaCompleta(opciones));
    return () => trabajador.resetHandlers();
  };
}

const meta = preview.meta({
  title: 'Tienda/BuscadorEnVivo',
  component: BuscadorEnVivo,
  tags: ['autodocs'],
  // padded: el buscador ocupa todo el ancho (no centrado)
  parameters: { layout: 'padded' },
  beforeEach: conApiFalsa(),
  decorators: [
    // Un QueryClient nuevo por historia (sin caché compartida) y
    // sin reintentos, para ver el error de una vez
    (Story) => (
      <QueryClientProvider
        client={
          new QueryClient({ defaultOptions: { queries: { retry: false } } })
        }
      >
        <div className="max-w-5xl">
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
});

// Escribe «red» o «annibale» para filtrar
export const Normal = meta.story({});

// 3 s por respuesta: se ven «Cargando...» y «· Actualizando…»
export const Lento = meta.story({
  beforeEach: conApiFalsa({ demora: 3000 }),
});

// La API responde 500: mensaje de error con role="alert"
export const ConError = meta.story({
  beforeEach: conApiFalsa({ fallar: true }),
});

// Catálogo vacío: «Resultados de la búsqueda: 0»
export const SinResultados = meta.story({
  beforeEach: conApiFalsa({ productos: [] }),
});
