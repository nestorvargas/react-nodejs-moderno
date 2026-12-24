import { defineConfig, devices } from '@playwright/test';

// Clase 7: pruebas de punta a punta (E2E) con Playwright.
// Playwright enciende mi-tienda y la usa en un Chromium real.
export default defineConfig({
  testDir: './e2e', // las pruebas E2E viven en e2e/
  // En CI (GitHub Actions) reintenta 2 veces si una falla
  retries: process.env.CI ? 2 : 0,
  use: {
    // page.goto('/productos') → http://localhost:3000/productos
    baseURL: 'http://localhost:3000',
    // Si falla, guarda la traza para verla paso a paso
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  // Compila y enciende la versión de producción antes de
  // probar. Si ya está encendida en el puerto 3000, la usa
  webServer: {
    command: 'pnpm build && pnpm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000, // el build puede tardar más de 1 minuto
  },
});
