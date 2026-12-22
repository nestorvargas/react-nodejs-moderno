// cn() une clases de Tailwind y resuelve los choques:
//   cn('px-2', cond && 'px-4') → 'px-4'
// Lo usan los componentes de shadcn (components/ui) y los nuestros.
export { cn } from 'cn';
