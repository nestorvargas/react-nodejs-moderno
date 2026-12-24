import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { pedirProductos, pedirTasa } from '@/lib/api';
import { pedirDeseos } from '@/lib/apiDeseos';
import { useCarrito } from '@/stores/carrito';
import { renderConQuery } from '@/test/ayudas';
import PaginaBuscar, { metadata as metaBuscar } from './buscar/page';
import PaginaCarrito, { metadata as metaCarrito } from './carrito/page';
import PaginaDeseos, { metadata as metaDeseos } from './deseos/page';
import Cargando from './productos/loading';
import NoEncontrado from './productos/[id]/not-found';
import PaginaProductos, { metadata as metaProductos } from './productos/page';

// Las páginas sencillas (Server Components SIN async): solo arman
// un título y un componente. Se prueba que cada página tenga su
// <h2> (el <h1> es «Mi tienda», en el layout), su título de
// pestaña y el componente que le toca. Lo que hace cada componente
// ya está probado en components/.

// Los componentes de adentro piden datos: se simulan las funciones
// del navegador (nada sale a la red)
jest.mock('@/lib/api', () => ({ pedirProductos: jest.fn(), pedirTasa: jest.fn() }));
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
  quitarDeseo: jest.fn(),
}));
// ListaProductos es async (lee del servidor): en /productos se
// cambia por uno sencillo. Aquí importa la página, no la lista
jest.mock('@/components/ListaProductos', () => ({
  ListaProductos: () => <p>(lista de productos)</p>,
}));

beforeEach(() => {
  jest.mocked(pedirProductos).mockResolvedValue([]);
  jest.mocked(pedirTasa).mockResolvedValue({ moneda: 'COP', tasa: 4000, fecha: '' });
  jest.mocked(pedirDeseos).mockResolvedValue([]);
  useCarrito.setState({ lineas: [] });
  localStorage.clear();
});

describe('/buscar', () => {
  test('título, pestaña y el buscador con su etiqueta', () => {
    renderConQuery(<PaginaBuscar />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Buscar productos' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Buscar productos' })).toBeInTheDocument();
    expect(metaBuscar.title).toBe('Buscar productos');
  });
});

describe('/carrito', () => {
  test('título, pestaña y el resumen del carrito', () => {
    render(<PaginaCarrito />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Tu carrito' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Tu carrito está vacío.')).toBeInTheDocument();
    expect(metaCarrito.title).toBe('Carrito · Mi tienda');
  });
});

describe('/deseos', () => {
  test('título, pestaña y la lista de deseos', async () => {
    renderConQuery(<PaginaDeseos />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Tu lista de deseos' }),
    ).toBeInTheDocument();
    expect(await screen.findByText('Todavía no tienes deseos.')).toBeInTheDocument();
    expect(metaDeseos.title).toBe('Deseos · Mi tienda');
  });
});

describe('/productos', () => {
  test('el título llega al instante y la lista va dentro de Suspense', () => {
    render(<PaginaProductos />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Productos' }),
    ).toBeInTheDocument();
    expect(screen.getByText('(lista de productos)')).toBeInTheDocument();
    expect(metaProductos.title).toBe('Productos · Mi tienda');
  });

  test('loading.tsx muestra el esqueleto que anuncia la carga', () => {
    render(<Cargando />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando productos…');
  });
});

describe('/productos/[id] que no existe (not-found.tsx)', () => {
  test('lo dice y ofrece volver al catálogo', () => {
    render(<NoEncontrado />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Ese producto no existe' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver al catálogo' }),
    ).toHaveAttribute('href', '/productos');
  });
});
