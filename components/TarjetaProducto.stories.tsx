import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import preview from '../.storybook/preview';
import { TarjetaProducto } from './TarjetaProducto';

// Un producto de ejemplo: no hace falta la API de dummyjson
const producto = {
  id: 1,
  title: 'Essence Mascara Lash Princess',
  price: 9.99,
  stock: 99,
  discountPercentage: 10.48,
  category: 'beauty',
  thumbnail:
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
};

// PrecioCop y BotonDeseo usan useQuery: les damos un QueryClient
// con los datos ya puestos (staleTime: Infinity, no pide nada)
function crearCliente() {
  const cliente = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  cliente.setQueryData(['cambio', 'COP'], {
    moneda: 'COP',
    tasa: 3500,
    fecha: '2026-12-21',
  });
  cliente.setQueryData(['deseos'], []);
  return cliente;
}

// meta: el componente y lo que comparten sus historias
const meta = preview.meta({
  title: 'Tienda/TarjetaProducto',
  component: TarjetaProducto,
  tags: ['autodocs'], // genera la página Docs
  args: { producto },
  decorators: [
    (Story) => (
      <QueryClientProvider client={crearCliente()}>
        <div className="w-72">
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
});

// Cada export es una historia: un estado del componente
export const Normal = meta.story({});

export const Agotado = meta.story({
  args: { producto: { ...producto, stock: 0 } },
});

export const GranOferta = meta.story({
  args: { producto: { ...producto, discountPercentage: 25 } },
});

// La misma tarjeta con el tema oscuro: la clase dark en un div
export const Oscura = meta.story({
  decorators: [
    (Story) => (
      <div className="dark rounded-xl bg-background p-4 text-foreground">
        <Story />
      </div>
    ),
  ],
});
