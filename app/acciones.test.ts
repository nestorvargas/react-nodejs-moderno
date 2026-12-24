/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { updateTag } from 'next/cache';
import { agregarSuscriptor } from '@/lib/suscriptores';
import { suscribir } from './acciones';

// Fuera de Next.js una Server Action es una función async normal:
// se llama con (estadoAnterior, FormData) como lo haría el form.
// Simulamos lo que depende de Next.js y la "base de datos".
jest.mock('next/cache', () => ({ updateTag: jest.fn() }));
jest.mock('@/lib/suscriptores', () => ({ agregarSuscriptor: jest.fn() }));

beforeEach(() => {
  jest.clearAllMocks();
});

// Un FormData como el que arma el <form> del boletín
function formulario(correo?: string) {
  const datos = new FormData();
  if (correo !== undefined) datos.set('correo', correo);
  return datos;
}

describe('suscribir (Server Action)', () => {
  test('con un correo válido lo guarda y responde ok', async () => {
    const resultado = await suscribir(null, formulario('ana@correo.com'));
    expect(resultado).toEqual({
      ok: true,
      mensaje: '¡Listo! Te escribiremos a ana@correo.com',
    });
    expect(agregarSuscriptor).toHaveBeenCalledWith('ana@correo.com');
  });

  test('invalida la etiqueta suscriptores para actualizar el contador', async () => {
    await suscribir(null, formulario('ana@correo.com'));
    expect(updateTag).toHaveBeenCalledWith('suscriptores');
  });

  test.each(['', 'ana', 'ana@', 'ana@correo'])(
    'con el correo inválido "%s" responde el mensaje de error',
    async (correo) => {
      const resultado = await suscribir(null, formulario(correo));
      expect(resultado).toEqual({
        ok: false,
        mensaje: 'Escribe un correo válido',
      });
      expect(agregarSuscriptor).not.toHaveBeenCalled();
      expect(updateTag).not.toHaveBeenCalled();
    },
  );

  test('sin el campo correo también responde con error', async () => {
    const resultado = await suscribir(null, formulario());
    expect(resultado?.ok).toBe(false);
    expect(agregarSuscriptor).not.toHaveBeenCalled();
  });

  test('no depende del resultado anterior', async () => {
    const anterior = { ok: false, mensaje: 'Escribe un correo válido' };
    const resultado = await suscribir(anterior, formulario('ana@correo.com'));
    expect(resultado?.ok).toBe(true);
  });
});
