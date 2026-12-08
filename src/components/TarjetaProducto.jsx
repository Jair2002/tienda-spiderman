import { Link } from 'react-router-dom';
import Precio from './Precio';
import Valoracion from './Valoracion';
import BotonAgregarCarrito from './BotonAgregarCarrito';
import './TarjetaProducto.css';

export default function TarjetaProducto({ producto }) {
  const agotado = producto.stock === 0;

  return (
    <article className={`tarjeta-producto ${agotado ? 'tarjeta-producto--agotado' : ''}`}>
      <Link to={`/producto/${producto.id}`} className="tarjeta-producto__enlace-imagen">
        <img className="tarjeta-producto__imagen" src={producto.imagen} alt={producto.nombre} loading="lazy" />
        <span className="tarjeta-producto__categoria">{producto.categoria}</span>
        {agotado && <span className="tarjeta-producto__agotado">Agotado</span>}
      </Link>
      <div className="tarjeta-producto__cuerpo">
        <p className="tarjeta-producto__empresa">{producto.empresa}</p>
        <h3 className="tarjeta-producto__nombre">
          <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
        </h3>
        <p className="tarjeta-producto__descripcion">{producto.descripcionCorta}</p>
        <Valoracion puntuacion={producto.valoracion} />
        <div className="tarjeta-producto__pie">
          <Precio cantidad={producto.precio} />
          <BotonAgregarCarrito producto={producto} compacto />
        </div>
      </div>
    </article>
  );
}
