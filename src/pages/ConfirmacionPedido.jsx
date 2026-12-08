import { Link, useParams } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import PasosCompra from '../components/PasosCompra';
import EstadoVacio from '../components/EstadoVacio';
import EtiquetaEstado from '../components/EtiquetaEstado';
import { formatearFecha, formatearPrecio } from '../data/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './ConfirmacionPedido.css';

export default function ConfirmacionPedido() {
  const { id } = useParams();
  const { pedidos } = useTienda();
  const pedido = pedidos.find((p) => p.id === id);
  useTituloPagina(`Pedido ${id}`);

  if (!pedido) {
    return (
      <div className="pagina">
        <EstadoVacio icono="📦" titulo="Pedido no encontrado" texto={`No existe ningún pedido con el código ${id}.`}>
          <Link to="/pedidos" className="boton boton--primario">Ver mis pedidos</Link>
        </EstadoVacio>
      </div>
    );
  }

  return (
    <div className="pagina">
      <PasosCompra pasoActual={2} />
      <section className="confirmacion">
        <div className="confirmacion__encabezado">
          <span className="confirmacion__icono">✅</span>
          <h1 className="confirmacion__titulo">¡Gracias por tu compra, {pedido.cliente.nombre.split(' ')[0]}!</h1>
          <p className="confirmacion__texto">
            Tu pedido <strong>{pedido.id}</strong> se registró el {formatearFecha(pedido.fecha)}.
          </p>
          <EtiquetaEstado estado={pedido.estado} />
        </div>

        <div className="confirmacion__detalle">
          <h2 className="confirmacion__subtitulo">Productos</h2>
          <ul className="confirmacion__lista">
            {pedido.productos.map((p) => (
              <li key={p.id} className="confirmacion__producto">
                <span>{p.nombre} × {p.cantidad}</span>
                <span>{formatearPrecio(p.precio * p.cantidad)}</span>
              </li>
            ))}
            <li className="confirmacion__producto confirmacion__producto--total">
              <span>Total pagado</span>
              <span>{formatearPrecio(pedido.total)}</span>
            </li>
          </ul>
          <h2 className="confirmacion__subtitulo">Envío a</h2>
          <p className="confirmacion__texto">{pedido.cliente.direccion}</p>
          {pedido.cliente.tarjeta && (
            <>
              <h2 className="confirmacion__subtitulo">Pagado con</h2>
              <p className="confirmacion__texto">{pedido.cliente.tarjeta}</p>
            </>
          )}
        </div>

        <div className="confirmacion__acciones">
          <Link to="/pedidos" className="boton boton--secundario">Ver mis pedidos</Link>
          <Link to="/catalogo" className="boton boton--contorno">Seguir comprando</Link>
        </div>
      </section>
    </div>
  );
}
