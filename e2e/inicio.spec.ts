import { expect, test } from '@playwright/test';

// La página de inicio (app/page.tsx) tiene Server Components async
// (las ofertas y el contador del boletín): Jest no los pinta, así
// que se prueban aquí, en un Chromium real con la tienda compilada.
// Usa dummyjson de verdad: por eso se revisa la forma de la página
// (títulos, cuántas ofertas, enlaces), no productos concretos.

test.describe('Inicio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('la portada tiene su título y lleva a productos y a buscar', async ({ page }) => {
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'Todo lo que buscas, en un solo lugar',
      }),
    ).toBeVisible();

    // Dentro de la portada: los dos botones-enlace
    const portada = page.getByRole('region', {
      name: 'Todo lo que buscas, en un solo lugar',
    });
    await expect(
      portada.getByRole('link', { name: 'Ver los productos' }),
    ).toHaveAttribute('href', '/productos');
    await expect(portada.getByRole('link', { name: 'Buscar' })).toHaveAttribute(
      'href',
      '/buscar',
    );
  });

  test('«Qué puedes hacer» tiene una tarjeta-enlace por página', async ({ page }) => {
    const atajos = page.getByRole('region', { name: 'Qué puedes hacer' });
    await expect(
      atajos.getByRole('link', { name: /Explora el catálogo/ }),
    ).toHaveAttribute('href', '/productos');
    await expect(
      atajos.getByRole('link', { name: /Busca mientras escribes/ }),
    ).toHaveAttribute('href', '/buscar');
    await expect(
      atajos.getByRole('link', { name: /Guarda tus deseos/ }),
    ).toHaveAttribute('href', '/deseos');
  });

  test('las ofertas destacadas son 4 tarjetas de producto', async ({ page }) => {
    const ofertas = page.getByRole('region', { name: 'Ofertas destacadas' });
    // Llegan después (dummyjson tarda 1 s): expect espera solo
    await expect(ofertas.getByRole('listitem')).toHaveCount(4);
    // Cada tarjeta trae su botón «Agregar … al carrito»
    await expect(
      ofertas.getByRole('button', { name: /^Agregar .* al carrito$/ }),
    ).toHaveCount(4);
  });

  test('suscribirse al boletín confirma y suma 1 al contador', async ({ page }) => {
    const boletin = page.getByRole('region', { name: 'Boletín' });
    const contador = boletin.getByText(/Ya somos \d+ en el boletín/);
    await expect(contador).toBeVisible();
    const antes = Number((await contador.textContent())?.match(/\d+/)?.[0]);

    // Un correo distinto en cada corrida: el mismo correo no se
    // cuenta dos veces (lib/suscriptores.ts)
    const correo = `prueba-${Date.now()}@correo.com`;
    await boletin.getByLabel('Tu correo').fill(correo);
    await boletin.getByRole('button', { name: 'Suscribirme' }).click();

    await expect(boletin.getByRole('status')).toHaveText(
      `¡Listo! Te escribiremos a ${correo}`,
    );
    // updateTag('suscriptores') invalida la caché: el número sube
    await expect(contador).toHaveText(`Ya somos ${antes + 1} en el boletín.`);
  });
});

test('/catalogo redirige a /productos (proxy.ts)', async ({ page }) => {
  await page.goto('/catalogo/lo-que-sea');
  await expect(page).toHaveURL('/productos');
  await expect(
    page.getByRole('heading', { level: 2, name: 'Productos' }),
  ).toBeVisible();
});

// Clase 7: app/not-found.tsx, la 404 de toda la tienda
test('una dirección que no existe muestra la 404 en español', async ({ page }) => {
  const respuesta = await page.goto('/esta-pagina-no-existe');
  expect(respuesta?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { level: 2, name: 'Esta página no existe' }),
  ).toBeVisible();
  // El encabezado y el menú siguen ahí: se puede seguir navegando
  await page.getByRole('link', { name: 'Ver los productos' }).click();
  await expect(page).toHaveURL('/productos');
});
