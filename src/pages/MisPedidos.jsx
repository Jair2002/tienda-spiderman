import { Link } from 'react-router-dom';
import { useTienda } from '../context/TiendaContext';
import TarjetaPedido from '../components/TarjetaPedido';
import EstadoVacio from '../components/EstadoVacio';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function MisPedidos() {
  useTituloPagina('Mis pedidos');
  const { pedidos } = useTienda();

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Mis pedidos</h1>
      <p className="pagina__subtitulo">Consulta tus compras y solicita devoluciones.</p>

      {pedidos.length === 0 ? (
        <EstadoVacio icono="📦" titulo="Aún no tienes pedidos">
          <Link to="/catalogo" className="boton boton--primario">Empezar a comprar</Link>
        </EstadoVacio>
      ) : (
        <div className="pagina__rejilla">
          {pedidos.map((pedido) => (
            <TarjetaPedido key={pedido.id} pedido={pedido} />
          ))}
        </div>
      )}
    </div>
  );
}
