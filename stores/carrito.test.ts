import { beforeEach, describe, expect, test } from '@jest/globals';
import { crearProducto } from '@/test/ayudas';
import { useCarrito } from './carrito';

// El store de Zustand se puede usar sin componentes:
// getState() lee el estado y las acciones; setState() lo cambia.
// Así probamos la lógica del carrito sin pintar nada.

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 10 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 50 });

beforeEach(() => {
  // El store es uno solo para todo el archivo: se vacía antes de
  // cada prueba para que no herede líneas de la anterior
  useCarrito.setState({ lineas: [] });
  localStorage.clear();
});

describe('useCarrito', () => {
  test('empieza vacío', () => {
    expect(useCarrito.getState().lineas).toEqual([]);
  });

  test('agregar un producto nuevo crea una línea con cantidad 1', () => {
    useCarrito.getState().agregar(mascara);
    expect(useCarrito.getState().lineas).toEqual([
      { producto: mascara, cantidad: 1 },
    ]);
  });

  test('agregar un producto repetido solo suma 1 a su cantidad', () => {
    const { agregar } = useCarrito.getState();
    agregar(mascara);
    agregar(perfume);
    agregar(mascara);
    expect(useCarrito.getState().lineas).toEqual([
      { producto: mascara, cantidad: 2 },
      { producto: perfume, cantidad: 1 },
    ]);
  });

  test('quitar elimina la línea completa de ese producto', () => {
    const { agregar, quitar } = useCarrito.getState();
    agregar(mascara);
    agregar(mascara);
    agregar(perfume);
    quitar(mascara.id);
    expect(useCarrito.getState().lineas).toEqual([
      { producto: perfume, cantidad: 1 },
    ]);
  });

  test('quitar un id que no está no cambia nada', () => {
    useCarrito.getState().agregar(mascara);
    useCarrito.getState().quitar(999);
    expect(useCarrito.getState().lineas).toHaveLength(1);
  });

  test('vaciar deja el carrito sin líneas', () => {
    useCarrito.getState().agregar(mascara);
    useCarrito.getState().agregar(perfume);
    useCarrito.getState().vaciar();
    expect(useCarrito.getState().lineas).toEqual([]);
  });

  describe('inmutabilidad', () => {
    // React (y los selectores de Zustand) detectan cambios
    // comparando referencias: si se modificara la lista vieja,
    // los componentes no se volverían a pintar.
    test('agregar devuelve una lista nueva y no toca la anterior', () => {
      const antes = useCarrito.getState().lineas;
      useCarrito.getState().agregar(mascara);
      expect(useCarrito.getState().lineas).not.toBe(antes);
      expect(antes).toEqual([]);
    });

    test('sumar cantidad copia la línea en lugar de modificarla', () => {
      useCarrito.getState().agregar(mascara);
      const lineaVieja = useCarrito.getState().lineas[0];
      useCarrito.getState().agregar(mascara);
      expect(lineaVieja.cantidad).toBe(1);
      expect(useCarrito.getState().lineas[0]).not.toBe(lineaVieja);
    });

    test('las líneas de otros productos conservan su referencia', () => {
      useCarrito.getState().agregar(perfume);
      useCarrito.getState().agregar(mascara);
      const lineaPerfume = useCarrito.getState().lineas[0];
      useCarrito.getState().agregar(mascara);
      expect(useCarrito.getState().lineas[0]).toBe(lineaPerfume);
    });

    test('quitar devuelve una lista nueva', () => {
      useCarrito.getState().agregar(mascara);
      const antes = useCarrito.getState().lineas;
      useCarrito.getState().quitar(mascara.id);
      expect(antes).toHaveLength(1);
      expect(useCarrito.getState().lineas).not.toBe(antes);
    });
  });

  describe('persist (localStorage)', () => {
    test('cada cambio se guarda en la clave mi-tienda-carrito', () => {
      useCarrito.getState().agregar(mascara);
      const guardado = JSON.parse(localStorage.getItem('mi-tienda-carrito')!);
      expect(guardado.state.lineas).toEqual([
        { producto: mascara, cantidad: 1 },
      ]);
    });

    test('tiene skipHydration: rehydrate() es lo que lee lo guardado', async () => {
      // Simula un carrito guardado en una visita anterior
      localStorage.setItem(
        'mi-tienda-carrito',
        JSON.stringify({
          state: { lineas: [{ producto: perfume, cantidad: 3 }] },
          version: 0,
        }),
      );
      // Sin rehydrate el store no lo ha leído (así lo quiere
      // app/providers.tsx, para evitar errores de hidratación)
      expect(useCarrito.getState().lineas).toEqual([]);

      await useCarrito.persist.rehydrate();
      expect(useCarrito.getState().lineas).toEqual([
        { producto: perfume, cantidad: 3 },
      ]);
    });
  });
});
