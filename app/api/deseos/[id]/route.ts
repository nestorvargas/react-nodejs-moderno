import { borrarDeseo } from '@/lib/deseos';

// DELETE /api/deseos/1 → quita ese producto de la lista.
// La carpeta [id] es un segmento dinámico: el 1 llega en params.
// RouteContext<'/api/deseos/[id]'> es un tipo global que genera
// Next.js: así params trae { id: string }.
export async function DELETE(
  _request: Request, // no se usa: el guion bajo lo indica
  ctx: RouteContext<'/api/deseos/[id]'>,
) {
  const { id } = await ctx.params; // params es una promesa
  const borrado = await borrarDeseo(Number(id));

  // 404: ese producto no estaba en la lista
  if (!borrado) {
    return Response.json(
      { error: 'Ese producto no está en la lista' },
      { status: 404 },
    );
  }

  // 204: se borró y no hay nada que devolver (respuesta sin cuerpo)
  return new Response(null, { status: 204 });
}
