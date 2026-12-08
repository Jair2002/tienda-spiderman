import { Link } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import './IconoCarrito.css';

export default function IconoCarrito() {
  const { totalArticulos } = useTienda();

  return (
    <Link to="/carrito" className="icono-carrito" aria-label={`Carrito con ${totalArticulos} artículos`}>
      <span className="icono-carrito__icono">🛒</span>
      {totalArticulos > 0 && <span className="icono-carrito__contador">{totalArticulos}</span>}
    </Link>
  );
}
