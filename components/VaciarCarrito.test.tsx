import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from '@jest/globals';
import { VaciarCarrito } from './VaciarCarrito';

describe('VaciarCarrito', () => {
  // Clase 7: el diálogo se carga con lazy (DialogoVaciar.tsx)
  test('el botón anuncia que abre un diálogo (lo que hacía DialogTrigger)', async () => {
    const usuario = userEvent.setup();
    render(<VaciarCarrito onVaciar={jest.fn()} />);
    const boton = screen.getByRole('button', { name: 'Vaciar carrito' });
    expect(boton).toHaveAttribute('aria-haspopup', 'dialog');
    expect(boton).toHaveAttribute('aria-expanded', 'false');

    await usuario.click(boton);
    await screen.findByRole('dialog');
    expect(boton).toHaveAttribute('aria-expanded', 'true');
  });

  test('Esc devuelve el foco al botón (sin DialogTrigger, lo hace onCloseAutoFocus)', async () => {
    const usuario = userEvent.setup();
    render(<VaciarCarrito onVaciar={jest.fn()} />);
    const boton = screen.getByRole('button', { name: 'Vaciar carrito' });

    await usuario.click(boton);
    await screen.findByRole('dialog');
    await usuario.keyboard('{Escape}');

    await waitFor(() => expect(boton).toHaveFocus());
  });

  test('al principio el diálogo está cerrado', () => {
    render(<VaciarCarrito onVaciar={jest.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('abre un diálogo con título y descripción accesibles', async () => {
    const usuario = userEvent.setup();
    render(<VaciarCarrito onVaciar={jest.fn()} />);

    await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));

    // El título es el nombre del diálogo; la descripción, su
    // descripción accesible (Radix los conecta con aria-*)
    const dialogo = await screen.findByRole('dialog', { name: '¿Vaciar el carrito?' });
    expect(dialogo).toHaveAccessibleDescription(
      'Se quitan todos los productos. No se puede deshacer.',
    );
  });

  test('«Cancelar» cierra sin vaciar y devuelve el foco al botón', async () => {
    const usuario = userEvent.setup();
    const onVaciar = jest.fn();
    render(<VaciarCarrito onVaciar={onVaciar} />);

    const abrir = screen.getByRole('button', { name: 'Vaciar carrito' });
    await usuario.click(abrir);
    await usuario.click(await screen.findByRole('button', { name: 'Cancelar' }));

    expect(onVaciar).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(abrir).toHaveFocus();
  });

  test('Esc cierra el diálogo sin vaciar', async () => {
    const usuario = userEvent.setup();
    const onVaciar = jest.fn();
    render(<VaciarCarrito onVaciar={onVaciar} />);

    await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
    // Esperar a que el diálogo esté abierto: si no, Esc se
    // apretaría antes y la prueba pasaría sin probar nada
    await screen.findByRole('dialog');
    await usuario.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onVaciar).not.toHaveBeenCalled();
  });

  test('«Sí, vaciar» llama a onVaciar y cierra', async () => {
    const usuario = userEvent.setup();
    const onVaciar = jest.fn();
    render(<VaciarCarrito onVaciar={onVaciar} />);

    await usuario.click(screen.getByRole('button', { name: 'Vaciar carrito' }));
    await usuario.click(await screen.findByRole('button', { name: 'Sí, vaciar' }));

    expect(onVaciar).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
