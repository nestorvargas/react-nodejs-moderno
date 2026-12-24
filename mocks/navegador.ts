// MSW en el navegador (Storybook y pnpm dev).
// En el navegador, MSW usa un Service Worker: un script que se
// pone entre la página y la red. Ese script es
// public/mockServiceWorker.js (lo genera `pnpm exec msw init public`).
import { setupWorker } from 'msw/browser';

// Sin manejadores al crearlo: cada uso agrega los suyos con
// trabajador.use(...) y los quita con trabajador.resetHandlers()
export const trabajador = setupWorker();

let arranque: Promise<unknown> | undefined;

// Enciende el Service Worker una sola vez por pestaña.
// onUnhandledFrame: 'bypass' → lo que no tiene manejador (la
// página, las fotos, las demás rutas) va a la red como siempre.
export function encenderApiFalsa() {
  arranque ??= trabajador.start({ onUnhandledFrame: 'bypass' });
  return arranque;
}
