// Clase 7: el cálculo del precio en pesos sale de PrecioCop
// a una función pura. Se prueba sin pintar ni pedir la tasa.

// Dólares → pesos, redondeado y con separador de miles
// formatearCop(9.99, 4000) → '39.960'
export function formatearCop(
  usd: number,
  tasa: number,
): string {
  return Math.round(usd * tasa).toLocaleString('es-CO');
}

// ¿Es una gran oferta? (la tarjeta muestra la etiqueta)
// Más de 10 %: el límite exacto (10) NO cuenta como oferta
export function esGranOferta(descuento: number): boolean {
  return descuento > 10;
}
