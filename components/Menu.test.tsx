import { render, screen, within } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { describe, expect, test } from '@jest/globals';
import { Menu } from './Menu';

// usePathname necesita el router de Next.js: lo simulamos para
// elegir en qué página "estamos"
jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));

// El href y el aria-current de cada enlace, para comparar de una vez
function enlacesActuales() {
  return screen
    .getAllByRole('link')
    .filter((a) => a.getAttribute('aria-current') === 'page')
    .map((a) => a.getAttribute('href'));
}

describe('Menu', () => {
  test('es una navegación con nombre «Principal»', () => {
    jest.mocked(usePathname).mockReturnValue('/');
    render(<Menu />);
    expect(
      screen.getByRole('navigation', { name: 'Principal' }),
    ).toBeInTheDocument();
  });

  test('agrupa los enlaces en dos listas con nombre: «Tienda» y «Lo mío»', () => {
    jest.mocked(usePathname).mockReturnValue('/');
    render(<Menu />);
    const tienda = screen.getByRole('list', { name: 'Tienda' });
    const mio = screen.getByRole('list', { name: 'Lo mío' });

    const resumen = (lista: HTMLElement) =>
      within(lista)
        .getAllByRole('link')
        .map((a) => [a.textContent, a.getAttribute('href')]);

    expect(resumen(tienda)).toEqual([
      ['Inicio', '/'],
      ['Productos', '/productos'],
      ['Buscar', '/buscar'],
    ]);
    expect(resumen(mio)).toEqual([
      ['Deseos', '/deseos'],
      ['Carrito', '/carrito'],
    ]);
  });

  test('los íconos son decorativos: el nombre del enlace es solo el texto', () => {
    jest.mocked(usePathname).mockReturnValue('/');
    render(<Menu />);
    expect(screen.getByRole('link', { name: 'Carrito' })).toBeInTheDocument();
  });

  test.each([
    ['/', '/'],
    ['/deseos', '/deseos'],
    ['/carrito', '/carrito'],
    // Subrutas: el detalle de un producto marca «Productos»
    ['/productos/1', '/productos'],
  ])('en %s marca SOLO %s con aria-current="page"', (ruta, esperado) => {
    jest.mocked(usePathname).mockReturnValue(ruta);
    render(<Menu />);
    expect(enlacesActuales()).toEqual([esperado]);
  });

  test('«Inicio» solo se marca con «/» exacto', () => {
    jest.mocked(usePathname).mockReturnValue('/buscar');
    render(<Menu />);
    expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  test('una ruta que solo empieza igual (/productosx) no marca «Productos»', () => {
    jest.mocked(usePathname).mockReturnValue('/productosx');
    render(<Menu />);
    expect(enlacesActuales()).toEqual([]);
  });
});
