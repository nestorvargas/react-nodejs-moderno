'use client';
import { useReportWebVitals } from 'next/web-vitals';

// Clase 7: mide la experiencia real de cada visita (Core Web
// Vitals) y la muestra en la consola del navegador (F12).
// En un proyecto real se envía a un servicio de analítica.

// Fuera del componente: la función no cambia entre renders, así
// Next.js no reporta dos veces la misma métrica
function mostrar(metrica: {
  name: string;
  value: number;
  rating: string;
}) {
  // CLS no tiene unidad (0,05); las demás son milisegundos
  const valor =
    metrica.name === 'CLS'
      ? metrica.value.toFixed(3)
      : `${Math.round(metrica.value)} ms`;
  const { name, rating } = metrica;
  console.log(`[Web Vitals] ${name}: ${valor} (${rating})`);
}

export function WebVitals() {
  useReportWebVitals(mostrar);
  return null; // no pinta nada
}
