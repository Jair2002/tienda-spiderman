import { useTienda } from '../context/TiendaContext';

export default function BotonAgregarCarrito({ producto, cantidad = 1, compacto = false }) {
  const { agregarAlCarrito } = useTienda();
  const agotado = producto.stock === 0;

  return (
    <button
      type="button"
      className={`boton boton--primario ${compacto ? 'boton--pequeno' : ''}`}
      disabled={agotado}
      onClick={() => agregarAlCarrito(producto, cantidad)}
    >
      {agotado ? 'Agotado' : compacto ? '+ Carrito' : 'Agregar al carrito'}
    </button>
  );
}
