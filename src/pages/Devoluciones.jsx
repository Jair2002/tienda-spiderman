import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import FormularioDevolucion from '../components/FormularioDevolucion';
import EtiquetaEstado from '../components/EtiquetaEstado';
import EstadoVacio from '../components/EstadoVacio';
import AvisoFlotante from '../components/AvisoFlotante';
import { formatearFecha, formatearPrecio } from '../data/formato';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './Devoluciones.css';

export default function Devoluciones() {
  useTituloPagina('Devoluciones');
  const [parametros] = useSearchParams();
  const { pedidos, devoluciones, solicitarDevolucion } = useTienda();
  const pedidosDevolvibles = pedidos.filter((p) => p.estado !== 'Devolución solicitada');
  const [ultimaDevolucion, setUltimaDevolucion] = useState(null);

  const enviarSolicitud = (solicitud) => setUltimaDevolucion(solicitarDevolucion(solicitud));

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Devoluciones</h1>
      <p className="pagina__subtitulo">Tienes 30 días para devolver tus productos. Te devolvemos todo lo que pagaste: productos y envío.</p>

      <div className="pagina__grid devoluciones">
        <section>
          <h2 className="devoluciones__titulo">Nueva solicitud</h2>
          <FormularioDevolucion
            key={pedidosDevolvibles.length}
            pedidos={pedidosDevolvibles}
            pedidoInicial={parametros.get('pedido')}
            alEnviar={enviarSolicitud}
          />
        </section>

        <section>
          <h2 className="devoluciones__titulo">Historial</h2>
          {devoluciones.length === 0 ? (
            <EstadoVacio icono="↩️" titulo="Sin devoluciones" texto="Aquí aparecerán tus solicitudes." />
          ) : (
            <ul className="devoluciones__lista">
              {devoluciones.map((d) => (
                <li key={d.id} className="devoluciones__elemento">
                  <div className="devoluciones__cabecera">
                    <strong>{d.id}</strong>
                    <EtiquetaEstado estado={d.estado} />
                  </div>
                  <span className="devoluciones__dato">Pedido: {d.pedidoId}</span>
                  <span className="devoluciones__dato">{formatearFecha(d.fecha)}</span>
                  <span className="devoluciones__dato">Motivo: {d.motivo}</span>
                  <span className="devoluciones__dato">
                    Productos {formatearPrecio(d.reembolsoProductos ?? d.reembolso)} + envío {formatearPrecio(d.reembolsoEnvio ?? 0)}
                  </span>
                  <span className="devoluciones__reembolso">Reembolso total: {formatearPrecio(d.reembolso)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {ultimaDevolucion && (
        <AvisoFlotante
          titulo={`Devolución ${ultimaDevolucion.id} recibida`}
          mensaje="Su pedido está en revisión, nos pondremos en contacto con usted lo más pronto posible."
          alCerrar={() => setUltimaDevolucion(null)}
        />
      )}
    </div>
  );
}
