import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { suscribir } from '@/app/acciones';
import { Boletin } from './Boletin';

// La Server Action se simula: en las pruebas no hay servidor de
// Next.js. useActionState la llama igual que en la app.
jest.mock('@/app/acciones', () => ({ suscribir: jest.fn() }));

beforeEach(() => {
  jest.mocked(suscribir).mockReset();
});

describe('Boletin', () => {
  test('el campo tiene etiqueta visible y está ligado al mensaje', () => {
    render(<Boletin />);
    // getByLabelText solo lo encuentra si <Label htmlFor> apunta al id
    const campo = screen.getByLabelText('Tu correo');
    expect(campo).toHaveAttribute('type', 'email');
    expect(campo).toHaveAttribute('aria-describedby', 'correo-mensaje');
    expect(campo).toHaveAttribute('aria-invalid', 'false');
  });

  test('el mensaje existe desde el principio con role="status" (vacío)', () => {
    render(<Boletin />);
    // Debe existir ANTES de cambiar: si apareciera de golpe, algunos
    // lectores de pantalla no lo anunciarían
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('type="email": el navegador no envía un texto sin @ (ni llama a la acción)', async () => {
    const usuario = userEvent.setup();
    render(<Boletin />);

    await usuario.type(screen.getByLabelText('Tu correo'), 'ana');
    await usuario.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(screen.getByLabelText('Tu correo')).toBeInvalid();
    expect(suscribir).not.toHaveBeenCalled();
  });

  test('si la acción rechaza el correo, marca aria-invalid y muestra el error', async () => {
    const usuario = userEvent.setup();
    jest.mocked(suscribir).mockResolvedValue({
      ok: false,
      mensaje: 'Escribe un correo válido',
    });
    render(<Boletin />);

    // «ana@correo» pasa la validación del navegador (no exige punto
    // en el dominio) pero Zod lo rechaza: el error llega del servidor
    await usuario.type(screen.getByLabelText('Tu correo'), 'ana@correo');
    await usuario.click(screen.getByRole('button', { name: 'Suscribirme' }));

    // El status ya existía (vacío): hay que esperar a que cambie
    // su texto, no a que aparezca
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(
        'Escribe un correo válido',
      ),
    );
    const campo = screen.getByLabelText('Tu correo');
    expect(campo).toHaveAttribute('aria-invalid', 'true');
    // aria-describedby: el lector lee el error junto con el campo
    expect(campo).toHaveAccessibleDescription('Escribe un correo válido');
  });

  test('envía el correo escrito a la acción y muestra la confirmación', async () => {
    const usuario = userEvent.setup();
    jest.mocked(suscribir).mockResolvedValue({
      ok: true,
      mensaje: '¡Listo! Te escribiremos a ana@correo.com',
    });
    render(<Boletin />);

    await usuario.type(screen.getByLabelText('Tu correo'), 'ana@correo.com');
    await usuario.click(screen.getByRole('button', { name: 'Suscribirme' }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(
        /te escribiremos a ana@correo\.com/i,
      ),
    );
    expect(screen.getByLabelText('Tu correo')).toHaveAttribute(
      'aria-invalid',
      'false',
    );
    // La acción recibe (estadoAnterior, FormData) como en Next.js
    const [anterior, datos] = jest.mocked(suscribir).mock.calls[0];
    expect(anterior).toBeNull();
    expect(datos.get('correo')).toBe('ana@correo.com');
  });

  test('mientras se envía, el botón dice «Enviando…» y se desactiva', async () => {
    const usuario = userEvent.setup();
    let terminar!: () => void;
    jest.mocked(suscribir).mockImplementation(
      () =>
        new Promise((r) => {
          terminar = () => r({ ok: true, mensaje: 'Listo' });
        }),
    );
    render(<Boletin />);

    await usuario.type(screen.getByLabelText('Tu correo'), 'ana@correo.com');
    await usuario.click(screen.getByRole('button', { name: 'Suscribirme' }));

    // BotonEnviar lo sabe con useFormStatus
    expect(
      await screen.findByRole('button', { name: 'Enviando…' }),
    ).toBeDisabled();

    terminar();
    expect(
      await screen.findByRole('button', { name: 'Suscribirme' }),
    ).toBeEnabled();
  });
});
