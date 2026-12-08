import { useEffect, useState } from 'react';
import { MOTIVOS_DEVOLUCION } from '../data/productos';
import { formatearPrecio } from '../data/formato';
import { calcularReembolso } from '../data/reembolso';
import './FormularioDevolucion.css';

export default function FormularioDevolucion({ pedidos, pedidoInicial, alEnviar }) {
  const [pedidoId, setPedidoId] = useState(
    pedidos.some((p) => p.id === pedidoInicial) ? pedidoInicial : pedidos[0]?.id ?? ''
  );
  const [seleccionados, setSeleccionados] = useState([]);
  const [motivo, setMotivo] = useState(MOTIVOS_DEVOLUCION[0]);
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState('');

  // Al cambiar de pedido se reinicia la selección de productos.
  useEffect(() => {
    setSeleccionados([]);
    setError('');
  }, [pedidoId]);

  const pedido = pedidos.find((p) => p.id === pedidoId);

  const alternarProducto = (id) =>
    setSeleccionados((actual) => (actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id]));

  const reembolso = calcularReembolso(pedido, seleccionados);

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    if (seleccionados.length === 0) {
      setError('Selecciona al menos un producto para devolver.');
      return;
    }
    alEnviar({ pedidoId, productos: seleccionados, motivo, comentario });
    setComentario('');
  };

  if (pedidos.length === 0) {
    return <p className="formulario-devolucion__vacio">No tienes pedidos que se puedan devolver.</p>;
  }

  return (
    <form className="formulario-devolucion" onSubmit={manejarEnvio}>
      <label className="campo">
        <span className="campo__etiqueta">Pedido</span>
        <select className="campo__entrada" value={pedidoId} onChange={(e) => setPedidoId(e.target.value)}>
          {pedidos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.id} · {formatearPrecio(p.total)}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="formulario-devolucion__productos">
        <legend className="campo__etiqueta">Productos a devolver</legend>
        {pedido?.productos.map((p) => (
          <label
            key={p.id}
            className={`formulario-devolucion__producto ${
              seleccionados.includes(p.id) ? 'formulario-devolucion__producto--seleccionado' : ''
            }`}
          >
            <input type="checkbox" checked={seleccionados.includes(p.id)} onChange={() => alternarProducto(p.id)} />
            <img className="formulario-devolucion__miniatura" src={p.imagen} alt="" />
            <span className="formulario-devolucion__nombre">{p.nombre} (x{p.cantidad})</span>
            <span>{formatearPrecio(p.precio * p.cantidad)}</span>
          </label>
        ))}
      </fieldset>

      <label className="campo">
        <span className="campo__etiqueta">Motivo</span>
        <select className="campo__entrada" value={motivo} onChange={(e) => setMotivo(e.target.value)}>
          {MOTIVOS_DEVOLUCION.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>

      <label className="campo">
        <span className="campo__etiqueta">Comentarios (opcional)</span>
        <textarea
          className="campo__entrada formulario-devolucion__comentario"
          rows="3"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="Cuéntanos qué pasó con tu producto"
        />
      </label>

      {error && <p className="campo__error">{error}</p>}

      <dl className="formulario-devolucion__desglose">
        <div className="formulario-devolucion__linea">
          <dt>Productos</dt>
          <dd>{formatearPrecio(reembolso.productos)}</dd>
        </div>
        <div className="formulario-devolucion__linea">
          <dt>Envío</dt>
          <dd>{reembolso.productos > 0 && reembolso.envio === 0 ? 'Gratis' : formatearPrecio(reembolso.envio)}</dd>
        </div>
        <div className="formulario-devolucion__linea formulario-devolucion__linea--total">
          <dt>Reembolso total</dt>
          <dd>{formatearPrecio(reembolso.total)}</dd>
        </div>
      </dl>

      <button type="submit" className="boton boton--primario boton--bloque">Solicitar devolución</button>
    </form>
  );
}
