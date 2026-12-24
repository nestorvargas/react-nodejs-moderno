import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTheme } from 'next-themes';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { BotonTema } from './BotonTema';

// next-themes necesita su ThemeProvider: simulamos useTheme para
// decidir el tema actual y espiar setTheme
jest.mock('next-themes', () => ({ useTheme: jest.fn() }));

const setTheme = jest.fn();

function conTema(resolvedTheme: 'light' | 'dark') {
  jest.mocked(useTheme).mockReturnValue({
    resolvedTheme,
    setTheme,
    themes: ['light', 'dark'],
  });
}

beforeEach(() => {
  setTheme.mockReset();
});

describe('BotonTema', () => {
  test('es un botón de ícono con nombre accesible (aria-label)', () => {
    conTema('light');
    render(<BotonTema />);
    expect(
      screen.getByRole('button', { name: 'Cambiar entre tema claro y oscuro' }),
    ).toBeInTheDocument();
  });

  test('los íconos son decorativos (aria-hidden)', () => {
    conTema('light');
    render(<BotonTema />);
    const iconos = screen.getByRole('button').querySelectorAll('svg');
    expect(iconos).toHaveLength(2);
    iconos.forEach((icono) =>
      expect(icono).toHaveAttribute('aria-hidden', 'true'),
    );
  });

  test('con tema claro, al hacer clic pasa a oscuro', async () => {
    conTema('light');
    render(<BotonTema />);
    await userEvent.setup().click(screen.getByRole('button'));
    expect(setTheme).toHaveBeenCalledWith('dark');
  });

  test('con tema oscuro, al hacer clic pasa a claro', async () => {
    conTema('dark');
    render(<BotonTema />);
    await userEvent.setup().click(screen.getByRole('button'));
    expect(setTheme).toHaveBeenCalledWith('light');
  });
});
