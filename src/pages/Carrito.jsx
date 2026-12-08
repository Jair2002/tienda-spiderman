import { Link } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import { useUsuario } from '../context/UsuarioContext';
import ElementoCarrito from '../components/ElementoCarrito';
import ResumenCarrito from '../components/ResumenCarrito';
import EstadoVacio from '../components/EstadoVacio';
import PasosCompra from '../components/PasosCompra';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function Carrito() {
  useTituloPagina('Carrito');
  const { carrito, vaciarCarrito } = useTienda();
  const { usuario } = useUsuario();

  if (carrito.length === 0) {
    return (
      <div className="pagina">
        <h1 className="pagina__titulo">Tu carrito</h1>
        <EstadoVacio icono="🛒" titulo="Tu carrito está vacío" texto="¡Hasta Spiderman necesita ir de compras!">
          <Link to="/catalogo" className="boton boton--primario">Explorar catálogo</Link>
        </EstadoVacio>
      </div>
    );
  }

  return (
    <div className="pagina">
      <PasosCompra pasoActual={0} />
      <h1 className="pagina__titulo">Tu carrito</h1>
      <p className="pagina__subtitulo">Revisa tus productos antes de pagar.</p>

      <div className="pagina__grid">
        <ul className="pagina__lista">
          {carrito.map((item) => (
            <ElementoCarrito key={item.id} item={item} />
          ))}
        </ul>

        <ResumenCarrito>
          {!usuario && (
            <p className="pagina__aviso">🔒 Necesitas iniciar sesión o registrarte para comprar.</p>
          )}
          <Link to="/checkout" className="boton boton--primario boton--bloque">
            {usuario ? 'Proceder al pago' : 'Iniciar sesión para comprar'}
          </Link>
          <Link to="/catalogo" className="boton boton--contorno boton--bloque">Seguir comprando</Link>
          <button type="button" className="boton boton--peligro boton--bloque boton--pequeno" onClick={vaciarCarrito}>
            Vaciar carrito
          </button>
        </ResumenCarrito>
      </div>
    </div>
  );
}
