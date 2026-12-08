import { Link } from 'react-router-dom';
import { formatearFecha, formatearPrecio } from '../data/formato';
import EtiquetaEstado from './EtiquetaEstado';
import './TarjetaPedido.css';

export default function TarjetaPedido({ pedido }) {
  const puedeDevolver = pedido.estado !== 'Devolución solicitada';

  return (
    <article className="tarjeta-pedido">
      <header className="tarjeta-pedido__cabecera">
        <div>
          <h3 className="tarjeta-pedido__id">{pedido.id}</h3>
          <p className="tarjeta-pedido__fecha">{formatearFecha(pedido.fecha)}</p>
        </div>
        <EtiquetaEstado estado={pedido.estado} />
      </header>

      <ul className="tarjeta-pedido__productos">
        {pedido.productos.map((p) => (
          <li key={p.id} className="tarjeta-pedido__producto">
            <img className="tarjeta-pedido__miniatura" src={p.imagen} alt="" />
            <span className="tarjeta-pedido__nombre">{p.nombre}</span>
            <span className="tarjeta-pedido__cantidad">x{p.cantidad}</span>
          </li>
        ))}
      </ul>

      <footer className="tarjeta-pedido__pie">
        <span className="tarjeta-pedido__total">Total: {formatearPrecio(pedido.total)}</span>
        <div className="tarjeta-pedido__acciones">
          <Link to={`/pedido/${pedido.id}`} className="boton boton--contorno boton--pequeno">Ver detalle</Link>
          {puedeDevolver && (
            <Link to={`/devoluciones?pedido=${pedido.id}`} className="boton boton--peligro boton--pequeno">
              Devolver
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
