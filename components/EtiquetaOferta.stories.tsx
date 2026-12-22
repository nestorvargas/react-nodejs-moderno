import preview from '../.storybook/preview';
import { EtiquetaOferta } from './EtiquetaOferta';

// La etiqueta con estilos en Sass: Storybook (Vite) también
// compila el .module.scss
const meta = preview.meta({
  title: 'Tienda/EtiquetaOferta',
  component: EtiquetaOferta,
  tags: ['autodocs'],
});

export const Normal = meta.story({ args: { porcentaje: 12 } });
export const Grande = meta.story({ args: { porcentaje: 25 } });
