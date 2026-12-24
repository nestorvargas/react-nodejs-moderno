import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import preview from '../.storybook/preview';
import { useCarrito, type Linea } from '@/stores/carrito';
import { ResumenCarrito } from './ResumenCarrito';

// Productos de ejemplo: no hace falta la API de dummyjson
const mascara = {
  id: 1,
  title: 'Essence Mascara Lash Princess',
  price: 9.99,
  stock: 99,
  discountPercentage: 10.48,
  category: 'beauty',
  thumbnail:
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
};
const perfume = {
  id: 6,
  title: 'Calvin Klein CK One',
  price: 49.99,
  stock: 2,
  discountPercentage: 1.89,
  category: 'fragrances',
  thumbnail:
    'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
};

const conProductos: Linea[] = [
  { producto: mascara, cantidad: 2 },
  { producto: perfume, cantidad: 1 },
];

// PrecioCop usa useQuery: un QueryClient con la tasa ya puesta
// (staleTime: Infinity, no pide nada)
function crearCliente() {
  const cliente = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  cliente.setQueryData(['cambio', 'COP'], {
    moneda: 'COP',
    tasa: 3500,
    fecha: '2026-12-21',
  });
  return cliente;
}

// El carrito vive en un store de Zustand (no en props): cada
// historia lo llena en beforeEach, antes de pintarse
const meta = preview.meta({
  title: 'Tienda/ResumenCarrito',
  component: ResumenCarrito,
  tags: ['autodocs'],
  beforeEach: () => {
    useCarrito.setState({ lineas: conProductos });
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={crearCliente()}>
        <div className="max-w-5xl">
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
});

export const ConProductos = meta.story({});

export const Vacio = meta.story({
  beforeEach: () => {
    useCarrito.setState({ lineas: [] });
  },
});

// El perfume con todo su stock: «+» gris y el aviso en texto
export const StockAlTope = meta.story({
  beforeEach: () => {
    useCarrito.setState({
      lineas: [{ producto: perfume, cantidad: perfume.stock }],
    });
  },
});

// El mismo resumen con el tema oscuro: la clase dark en un div
export const Oscuro = meta.story({
  decorators: [
    (Story) => (
      <div className="dark rounded-xl bg-background p-4 text-foreground">
        <Story />
      </div>
    ),
  ],
});
