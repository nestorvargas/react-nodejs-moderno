// Clase 3 · React a profundidad (estaba en src/api/deseos.ts).
// Clase 4: se movió a lib/ con el resto del acceso a datos.
/**
 * Guardado de deseos simulado (de la clase 3). Lo usa
 * ListaDeseos; corre donde lo llamen (hoy, en el navegador).
 */
// Simula guardar un deseo en un servidor: tarda 1 segundo
/**
 * @param texto - El deseo que se guarda.
 * @returns El mismo texto después de 1 segundo, como un servidor
 *   lento, para que se note el estado optimista.
 */
export async function guardarDeseo(
  texto: string,
): Promise<string> {
  await new Promise((resolver) => setTimeout(resolver, 1000));
  return texto;
}
