// Pruebas del carrito (Jest, como todo el proyecto).
// Antes eran de Vitest: la API es casi la misma (describe, test,
// expect, beforeEach…). Lo que cambió es de dónde se importan:
// de '@jest/globals' en lugar de 'vitest'.
import { beforeEach, describe, expect, test } from '@jest/globals';
import { crearProducto } from '@/test/ayudas';
import { useCarrito } from './carrito';

// El store de Zustand se puede usar sin componentes:
// getState() lee el estado y las acciones; setState() lo cambia.
// Así probamos la lógica del carrito sin pintar nada.

const mascara = crearProducto({ id: 1, title: 'Mascara', price: 10 });
const perfume = crearProducto({ id: 2, title: 'Perfume', price: 50 });

// Limpiar el store: es uno solo para todo el archivo, así que se
// vacía antes de cada prueba para que no herede líneas de la
// anterior. localStorage también, porque persist guarda ahí
beforeEach(() => {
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
    // No crea una línea nueva: la mascara sigue en su lugar con 2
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
    // Se va la línea entera (las 2 unidades), no solo una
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

  // Clase 7: el tope de stock y restar de a una unidad
  describe('stock', () => {
    const ultimo = crearProducto({ id: 3, title: 'Último', stock: 2 });

    test('agregar no pasa del stock del producto', () => {
      const { agregar } = useCarrito.getState();
      agregar(ultimo);
      agregar(ultimo);
      agregar(ultimo); // ya están las 2 que hay: no hace nada
      expect(useCarrito.getState().lineas).toEqual([
        { producto: ultimo, cantidad: 2 },
      ]);
    });

    test('al llegar al tope devuelve el mismo estado (nadie se repinta)', () => {
      useCarrito.getState().agregar(ultimo);
      useCarrito.getState().agregar(ultimo);
      const antes = useCarrito.getState().lineas;
      useCarrito.getState().agregar(ultimo);
      expect(useCarrito.getState().lineas).toBe(antes);
    });

    test('un producto sin stock no se agrega', () => {
      useCarrito.getState().agregar(crearProducto({ stock: 0 }));
      expect(useCarrito.getState().lineas).toEqual([]);
    });
  });

  describe('restar', () => {
    test('quita una unidad y deja la línea', () => {
      const { agregar, restar } = useCarrito.getState();
      agregar(mascara);
      agregar(mascara);
      restar(mascara.id);
      expect(useCarrito.getState().lineas).toEqual([
        { producto: mascara, cantidad: 1 },
      ]);
    });

    test('si era la última unidad, la línea se va', () => {
      const { agregar, restar } = useCarrito.getState();
      agregar(mascara);
      agregar(perfume);
      restar(mascara.id);
      expect(useCarrito.getState().lineas).toEqual([
        { producto: perfume, cantidad: 1 },
      ]);
    });

    test('no modifica la línea anterior (inmutabilidad)', () => {
      useCarrito.getState().agregar(mascara);
      useCarrito.getState().agregar(mascara);
      const lineaVieja = useCarrito.getState().lineas[0];
      useCarrito.getState().restar(mascara.id);
      expect(lineaVieja.cantidad).toBe(2);
    });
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

    // Clase 7: lo guardado se valida antes de usarlo (merge)
    test.each([
      ['JSON con otra forma', { state: { lineas: 'muchas' }, version: 0 }],
      ['sin lineas', { state: {}, version: 0 }],
      [
        'un producto incompleto',
        { state: { lineas: [{ producto: { id: 1 }, cantidad: 1 }] }, version: 0 },
      ],
    ])('con un guardado inválido (%s) empieza vacío', async (_, guardado) => {
      localStorage.setItem('mi-tienda-carrito', JSON.stringify(guardado));
      await useCarrito.persist.rehydrate();
      expect(useCarrito.getState().lineas).toEqual([]);
    });

    test('con un JSON roto empieza vacío y no lanza un error', async () => {
      localStorage.setItem('mi-tienda-carrito', '{esto no es JSON');
      await expect(useCarrito.persist.rehydrate()).resolves.not.toThrow();
      expect(useCarrito.getState().lineas).toEqual([]);
    });

    test('al rehidratar, una cantidad guardada no pasa del stock', async () => {
      localStorage.setItem(
        'mi-tienda-carrito',
        JSON.stringify({
          state: { lineas: [{ producto: mascara, cantidad: 99 }] },
          version: 0,
        }),
      );
      await useCarrito.persist.rehydrate();
      expect(useCarrito.getState().lineas).toEqual([
        { producto: mascara, cantidad: mascara.stock },
      ]);
    });
  });
});
