import TarjetaProducto from './TarjetaProducto';
import './ListaProductos.css';

/** Renderizado de listas: un TarjetaProducto por cada elemento del array (con key). */
export default function ListaProductos({ productos }) {
  return (
    <ul className="lista-productos">
      {productos.map((producto) => (
        <li key={producto.id} className="lista-productos__elemento">
          <TarjetaProducto producto={producto} />
        </li>
      ))}
    </ul>
  );
}
