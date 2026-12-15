// Simula guardar un deseo en un servidor: tarda 1 segundo
export async function guardarDeseo(
  texto: string,
): Promise<string> {
  await new Promise((resolver) => setTimeout(resolver, 1000));
  return texto;
}
