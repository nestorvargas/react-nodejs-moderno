// El catálogo de la API falsa: los mismos 12 productos que da
// dummyjson con limit=12 (copiados el 23 de diciembre de 2026).
// Son datos fijos: el buscador falso responde siempre igual, no
// depende de internet y las pruebas no se rompen si dummyjson
// cambia un precio. Las fotos sí vienen de cdn.dummyjson.com
// (el dominio que next.config.ts permite para <Image>).
import type { Producto } from '@/packages/utils';

const foto = (ruta: string) =>
  `https://cdn.dummyjson.com/product-images/${ruta}/thumbnail.webp`;

export const catalogoFalso: Producto[] = [
  { id: 1, title: 'Essence Mascara Lash Princess', price: 9.99, stock: 99, discountPercentage: 10.48, category: 'beauty', thumbnail: foto('beauty/essence-mascara-lash-princess') },
  { id: 2, title: 'Eyeshadow Palette with Mirror', price: 19.99, stock: 34, discountPercentage: 18.19, category: 'beauty', thumbnail: foto('beauty/eyeshadow-palette-with-mirror') },
  { id: 3, title: 'Powder Canister', price: 14.99, stock: 89, discountPercentage: 9.84, category: 'beauty', thumbnail: foto('beauty/powder-canister') },
  { id: 4, title: 'Red Lipstick', price: 12.99, stock: 91, discountPercentage: 12.16, category: 'beauty', thumbnail: foto('beauty/red-lipstick') },
  { id: 5, title: 'Red Nail Polish', price: 8.99, stock: 79, discountPercentage: 11.44, category: 'beauty', thumbnail: foto('beauty/red-nail-polish') },
  { id: 6, title: 'Calvin Klein CK One', price: 49.99, stock: 29, discountPercentage: 1.89, category: 'fragrances', thumbnail: foto('fragrances/calvin-klein-ck-one') },
  { id: 7, title: 'Chanel Coco Noir Eau De', price: 129.99, stock: 58, discountPercentage: 16.51, category: 'fragrances', thumbnail: foto('fragrances/chanel-coco-noir-eau-de') },
  { id: 8, title: "Dior J'adore", price: 89.99, stock: 98, discountPercentage: 14.72, category: 'fragrances', thumbnail: foto("fragrances/dior-j'adore") },
  { id: 9, title: 'Dolce Shine Eau de', price: 69.99, stock: 4, discountPercentage: 0.62, category: 'fragrances', thumbnail: foto('fragrances/dolce-shine-eau-de') },
  { id: 10, title: 'Gucci Bloom Eau de', price: 79.99, stock: 91, discountPercentage: 14.39, category: 'fragrances', thumbnail: foto('fragrances/gucci-bloom-eau-de') },
  { id: 11, title: 'Annibale Colombo Bed', price: 1899.99, stock: 88, discountPercentage: 8.57, category: 'furniture', thumbnail: foto('furniture/annibale-colombo-bed') },
  { id: 12, title: 'Annibale Colombo Sofa', price: 2499.99, stock: 60, discountPercentage: 14.4, category: 'furniture', thumbnail: foto('furniture/annibale-colombo-sofa') },
];
