import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { pedirTasa } from '@/lib/api';
import { pedirDeseos } from '@/lib/apiDeseos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { TarjetaProducto } from './TarjetaProducto';

// La tarjeta no es Client Component, pero lleva adentro PrecioCop
// y BotonDeseo (TanStack Query): por eso renderConQuery y por eso
// se simulan sus funciones de lib/
jest.mock('@/lib/api', () => ({ pedirTasa: jest.fn() }));
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
}));

beforeEach(() => {
  jest.mocked(pedirTasa).mockResolvedValue({
    moneda: 'COP',
    tasa: 4000,
    fecha: 'Mon, 21 Dec 2026',
  });
  jest.mocked(pedirDeseos).mockResolvedValue([]);
});

describe('TarjetaProducto', () => {
  test('el título es un encabezado con enlace al detalle', () => {
    renderConQuery(<TarjetaProducto producto={crearProducto({ id: 7, title: 'Mascara' })} />);
    const titulo = screen.getByRole('heading', { level: 3, name: 'Mascara' });
    expect(titulo).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mascara' })).toHaveAttribute(
      'href',
      '/productos/7',
    );
  });

  test('la imagen tiene como texto alternativo el nombre del producto', () => {
    renderConQuery(<TarjetaProducto producto={crearProducto({ title: 'Mascara' })} />);
    expect(screen.getByRole('img', { name: 'Mascara' })).toBeInTheDocument();
  });

  test('muestra el precio en dólares, el stock y el precio en pesos', async () => {
    renderConQuery(<TarjetaProducto producto={crearProducto({ price: 10, stock: 5 })} />);
    expect(screen.getByText('$10')).toBeInTheDocument();
    expect(screen.getByText('Disponibles: 5')).toBeInTheDocument();
    expect(await screen.findByText(/≈ \$40\.000 COP/)).toBeInTheDocument();
  });

  test('sin stock muestra «Agotado» y desactiva «Agregar»', () => {
    renderConQuery(<TarjetaProducto producto={crearProducto({ stock: 0 })} />);
    expect(screen.getByText('Agotado')).toBeInTheDocument();
    expect(screen.queryByText(/Disponibles/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /agregar/i })).toBeDisabled();
  });

  test('muestra la etiqueta de oferta solo si el descuento pasa del 10 %', () => {
    const { unmount } = renderConQuery(
      <TarjetaProducto producto={crearProducto({ discountPercentage: 10.5 })} />,
    );
    expect(screen.getByText('10.5% OFF')).toBeInTheDocument();
    unmount();

    // Justo 10: no es "más de 10"
    renderConQuery(<TarjetaProducto producto={crearProducto({ discountPercentage: 10 })} />);
    expect(screen.queryByText(/% OFF/)).not.toBeInTheDocument();
  });

  test('trae los botones de carrito y deseos con el nombre del producto', async () => {
    renderConQuery(<TarjetaProducto producto={crearProducto({ title: 'Mascara' })} />);
    expect(
      screen.getByRole('button', { name: /agregar\s*mascara al carrito/i }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('button', { name: /a deseos\s*:\s*mascara/i }),
    ).toBeInTheDocument();
  });

  // Clase 7: rendimiento. La primera fila (arriba) carga su foto sin
  // esperar al scroll y con prioridad alta; las demás, en diferido
  test('arriba: foto eager y prioridad alta; si no, lazy', () => {
    renderConQuery(
      <>
        <TarjetaProducto
          producto={crearProducto({ id: 1, title: 'Arriba' })}
          arriba
        />
        <TarjetaProducto
          producto={crearProducto({ id: 2, title: 'Abajo' })}
        />
      </>,
    );
    const arriba = screen.getByRole('img', { name: 'Arriba' });
    expect(arriba).toHaveAttribute('loading', 'eager');
    expect(arriba).toHaveAttribute('fetchpriority', 'high');
    expect(
      screen.getByRole('img', { name: 'Abajo' }),
    ).toHaveAttribute('loading', 'lazy');
  });
});
