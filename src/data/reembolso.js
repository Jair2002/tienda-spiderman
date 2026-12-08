/**
 * Calcula el reembolso de una devolución: el precio de los productos devueltos
 * más el envío que se pagó en el pedido (si el pedido tuvo envío gratis, es 0).
 */
export function calcularReembolso(pedido, idsProductos) {
  if (!pedido || idsProductos.length === 0) return { productos: 0, envio: 0, total: 0 };

  const productos = pedido.productos
    .filter((p) => idsProductos.includes(p.id))
    .reduce((suma, p) => suma + p.precio * p.cantidad, 0);

  // Pedidos antiguos no guardaban el envío: se deduce del total pagado.
  const subtotalPedido = pedido.productos.reduce((suma, p) => suma + p.precio * p.cantidad, 0);
  const envio = pedido.envio ?? Math.max(0, pedido.total - subtotalPedido);

  return { productos, envio, total: productos + envio };
}
