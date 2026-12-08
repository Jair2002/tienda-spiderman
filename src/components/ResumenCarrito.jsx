import { useTienda } from '../context/TiendaContext';
import { formatearPrecio } from '../data/formato';
import './ResumenCarrito.css';

/** Muestra subtotal, envío y total. children permite añadir botones según la vista. */
export default function ResumenCarrito({ children }) {
  const { totalArticulos, subtotal, envio, total } = useTienda();
  const faltaParaEnvioGratis = 999 - subtotal;

  return (
    <section className="resumen-carrito">
      <h2 className="resumen-carrito__titulo">Resumen del pedido</h2>
      <dl className="resumen-carrito__lista">
        <div className="resumen-carrito__fila">
          <dt>Artículos</dt>
          <dd>{totalArticulos}</dd>
        </div>
        <div className="resumen-carrito__fila">
          <dt>Subtotal</dt>
          <dd>{formatearPrecio(subtotal)}</dd>
        </div>
        <div className="resumen-carrito__fila">
          <dt>Envío</dt>
          <dd>{envio === 0 ? 'Gratis' : formatearPrecio(envio)}</dd>
        </div>
        <div className="resumen-carrito__fila resumen-carrito__fila--total">
          <dt>Total</dt>
          <dd>{formatearPrecio(total)}</dd>
        </div>
      </dl>
      {subtotal > 0 && faltaParaEnvioGratis > 0 && (
        <p className="resumen-carrito__aviso">
          Agrega {formatearPrecio(faltaParaEnvioGratis)} más para obtener envío gratis.
        </p>
      )}
      <div className="resumen-carrito__acciones">{children}</div>
    </section>
  );
}
