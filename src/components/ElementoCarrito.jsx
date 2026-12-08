import { Link } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import SelectorCantidad from './SelectorCantidad';
import Precio from './Precio';
import './ElementoCarrito.css';

export default function ElementoCarrito({ item }) {
  const { cambiarCantidad, quitarDelCarrito } = useTienda();

  return (
    <li className="elemento-carrito">
      <img className="elemento-carrito__imagen" src={item.imagen} alt={item.nombre} />
      <div className="elemento-carrito__info">
        <Link to={`/producto/${item.id}`} className="elemento-carrito__nombre">{item.nombre}</Link>
        <span className="elemento-carrito__empresa">{item.empresa}</span>
        <Precio cantidad={item.precio} />
      </div>
      <SelectorCantidad
        cantidad={item.cantidad}
        maximo={item.stock}
        alCambiar={(nueva) => cambiarCantidad(item.id, nueva)}
      />
      <div className="elemento-carrito__subtotal">
        <Precio cantidad={item.precio * item.cantidad} />
        <button type="button" className="elemento-carrito__quitar" onClick={() => quitarDelCarrito(item.id)}>
          Quitar
        </button>
      </div>
    </li>
  );
}
