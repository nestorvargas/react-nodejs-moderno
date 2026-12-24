/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { borrarDeseo } from '@/lib/deseos';
import { DELETE } from './route';

jest.mock('@/lib/deseos', () => ({ borrarDeseo: jest.fn() }));

beforeEach(() => {
  jest.clearAllMocks();
});

// El segundo argumento imita lo que manda Next.js: params es una
// promesa con el segmento dinámico [id] como texto
const borrar = (id: string) =>
  DELETE(
    new Request(`http://localhost/api/deseos/${id}`, { method: 'DELETE' }),
    { params: Promise.resolve({ id }) },
  );

describe('DELETE /api/deseos/[id]', () => {
  test('204 sin cuerpo si se borró', async () => {
    jest.mocked(borrarDeseo).mockResolvedValue(true);
    const res = await borrar('1');
    expect(res.status).toBe(204);
    expect(await res.text()).toBe('');
    // El id de la URL (texto) se convierte a número
    expect(borrarDeseo).toHaveBeenCalledWith(1);
  });

  test('404 si el producto no estaba en la lista', async () => {
    jest.mocked(borrarDeseo).mockResolvedValue(false);
    const res = await borrar('9999');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      error: 'Ese producto no está en la lista',
    });
  });
});
