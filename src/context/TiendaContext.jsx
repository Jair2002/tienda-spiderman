import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useUsuario } from './UsuarioContext';
import { calcularReembolso } from '../data/reembolso';

const TiendaContext = createContext(null);

/**
 * Estado global de la tienda: carrito, pedidos, devoluciones y notificaciones.
 * Se guarda en localStorage (useLocalStorage) en lugar de una base de datos.
 */
export function TiendaProvider({ children }) {
  const [carrito, setCarrito] = useLocalStorage('spiderstore-carrito', []);
  const [todosLosPedidos, setPedidos] = useLocalStorage('spiderstore-pedidos', []);
  const [todasLasDevoluciones, setDevoluciones] = useLocalStorage('spiderstore-devoluciones', []);
  const { usuario } = useUsuario();

  // Cada usuario solo ve sus propios pedidos y devoluciones.
  const pedidos = todosLosPedidos.filter((p) => p.usuarioId === usuario?.id);
  const devoluciones = todasLasDevoluciones.filter((d) => d.usuarioId === usuario?.id);
  const [notificacion, setNotificacion] = useState(null);

  const mostrarNotificacion = (mensaje, tipo = 'exito') =>
    setNotificacion({ mensaje, tipo, id: Date.now() });

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito((actual) => {
      const existente = actual.find((item) => item.id === producto.id);
      if (existente) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: Math.min(item.cantidad + cantidad, producto.stock) }
            : item
        );
      }
      const { id, nombre, precio, imagen, stock, empresa } = producto;
      return [...actual, { id, nombre, precio, imagen, stock, empresa, cantidad }];
    });
    mostrarNotificacion(`"${producto.nombre}" se agregó al carrito`);
  };

  const cambiarCantidad = (id, cantidad) =>
    setCarrito((actual) => actual.map((item) => (item.id === id ? { ...item, cantidad } : item)));

  const quitarDelCarrito = (id) => setCarrito((actual) => actual.filter((item) => item.id !== id));

  const vaciarCarrito = () => setCarrito([]);

  const totalArticulos = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  const subtotal = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  const envio = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  const total = subtotal + envio;

  const crearPedido = (cliente) => {
    const pedido = {
      id: `PED-${Date.now().toString().slice(-6)}`,
      usuarioId: usuario.id,
      fecha: new Date().toISOString(),
      cliente,
      productos: carrito.map(({ id, nombre, precio, cantidad, imagen }) => ({ id, nombre, precio, cantidad, imagen })),
      subtotal,
      envio,
      total,
      estado: 'Procesando',
    };
    setPedidos((actual) => [pedido, ...actual]);
    vaciarCarrito();
    return pedido;
  };

  const solicitarDevolucion = ({ pedidoId, productos, motivo, comentario }) => {
    const pedido = pedidos.find((p) => p.id === pedidoId);
    // Se devuelve el precio de los productos + el envío. El dinero se reembolsa cuando la empresa lo aprueba.
    const { productos: reembolsoProductos, envio: reembolsoEnvio, total: reembolso } = calcularReembolso(pedido, productos);
    const devolucion = {
      id: `DEV-${Date.now().toString().slice(-6)}`,
      usuarioId: usuario.id,
      fecha: new Date().toISOString(),
      pedidoId,
      productos,
      motivo,
      comentario,
      reembolsoProductos,
      reembolsoEnvio,
      reembolso,
      estado: 'En revisión',
    };
    setDevoluciones((actual) => [devolucion, ...actual]);
    setPedidos((actual) =>
      actual.map((p) => (p.id === pedidoId ? { ...p, estado: 'Devolución solicitada' } : p))
    );
    return devolucion;
  };

  const valor = {
    carrito, totalArticulos, subtotal, envio, total,
    agregarAlCarrito, cambiarCantidad, quitarDelCarrito, vaciarCarrito,
    pedidos, crearPedido,
    devoluciones, solicitarDevolucion,
    notificacion, mostrarNotificacion, cerrarNotificacion: () => setNotificacion(null),
  };

  return <TiendaContext.Provider value={valor}>{children}</TiendaContext.Provider>;
}

/** Custom hook para consumir el contexto de la tienda desde cualquier componente. */
export function useTienda() {
  const contexto = useContext(TiendaContext);
  if (!contexto) throw new Error('useTienda debe usarse dentro de <TiendaProvider>');
  return contexto;
}
