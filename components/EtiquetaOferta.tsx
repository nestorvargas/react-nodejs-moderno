import estilos from './EtiquetaOferta.module.scss';

type Props = { porcentaje: number };

// La etiqueta «15% OFF» de la tarjeta, con estilos en Sass.
// estilos.etiqueta es el nombre único que Next.js le da a la
// clase .etiqueta del módulo: no choca con ninguna otra.
// Export con nombre: se importa con llaves,
//   import { EtiquetaOferta } from './EtiquetaOferta';
export function EtiquetaOferta({ porcentaje }: Props) {
  // Desde 15 % se suma la clase .grande
  const grande = porcentaje >= 15;

  return (
    <div className={`${estilos.etiqueta} ${grande ? estilos.grande : ''}`}>
      {porcentaje}% OFF
    </div>
  );
}
