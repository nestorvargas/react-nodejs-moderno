import { expect, test } from '@playwright/test';

// Pruebas de punta a punta: la tienda real (con los productos
// de dummyjson) en un Chromium real, como la usa una persona.

test('agregar suma 1 al contador', async ({ page }) => {
  await page.goto('/productos');
  // El contador del encabezado (role="status")
  const contador = page
    .getByRole('status')
    .filter({ hasText: 'Productos en el carrito' });
  await expect(contador).toHaveText(/carrito:\s*0$/);

  await page
    .getByRole('button', { name: /^Agregar .* al carrito$/ })
    .first()
    .click();

  // expect espera solo (hasta 5 s) a que el texto cambie
  await expect(contador).toHaveText(/carrito:\s*1$/);
});

test('del detalle al carrito', async ({ page }) => {
  await page.goto('/productos');
  await page
    .getByRole('link', {
      name: 'Essence Mascara Lash Princess',
    })
    .click();

  // La ruta dinámica /productos/[id]
  await expect(page).toHaveURL('/productos/1');
  await expect(
    page.getByRole('heading', {
      name: 'Essence Mascara Lash Princess',
    }),
  ).toBeVisible();

  await page.getByRole('button', { name: /^Agregar/ }).click();
  // exact: el enlace del encabezado («Ver el carrito…») también
  // contiene «carrito»; este es el del menú
  await page.getByRole('link', { name: 'Carrito', exact: true }).click();

  await expect(page).toHaveURL('/carrito');
  // La tarjeta del producto en el carrito, con 1 unidad
  await expect(
    page
      .getByRole('listitem')
      .filter({ hasText: 'Essence Mascara Lash Princess' }),
  ).toContainText('Cantidad: 1');
});

// Con streaming, el código HTTP no siempre es 404: por eso
// la prueba revisa lo que se ve en la página
test('un producto que no existe lo dice', async ({ page }) => {
  await page.goto('/productos/99999');
  await expect(
    page.getByRole('heading', {
      name: 'Ese producto no existe',
    }),
  ).toBeVisible();
});

// Clase 7: cambiar cantidades en /carrito y que el carrito siga
// ahí al recargar (persist lo guarda en localStorage)
test('cambiar cantidades y recargar conserva el carrito', async ({ page }) => {
  await page.goto('/productos/1');
  await page.getByRole('button', { name: /^Agregar/ }).click();
  await page.getByRole('link', { name: 'Carrito', exact: true }).click();
  await expect(page).toHaveURL('/carrito');

  const nombre = 'Essence Mascara Lash Princess';
  const linea = page.getByRole('listitem').filter({ hasText: nombre });
  await page.getByRole('button', { name: `Una unidad más de ${nombre}` }).click();
  await expect(linea).toContainText('Cantidad: 2');

  await page.reload();
  await expect(linea).toContainText('Cantidad: 2');

  await page.getByRole('button', { name: `Una unidad menos de ${nombre}` }).click();
  await expect(linea).toContainText('Cantidad: 1');
});
