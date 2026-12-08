import BarraBusqueda from '../components/BarraBusqueda';
import FiltrosCatalogo from '../components/FiltrosCatalogo';
import ListaProductos from '../components/ListaProductos';
import Cargando from '../components/Cargando';
import EstadoVacio from '../components/EstadoVacio';
import { useProductos } from '../hooks/useProductos';
import { useBuscador } from '../hooks/useBuscador';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './Catalogo.css';

export default function Catalogo() {
  useTituloPagina('Catálogo');
  const { productos, cargando } = useProductos();
  const buscador = useBuscador(productos);

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Catálogo</h1>
      <p className="pagina__subtitulo">Todo el universo arácnido en un solo lugar.</p>

      <div className="catalogo">
        <FiltrosCatalogo buscador={buscador} />
        <div className="catalogo__resultados">
          <BarraBusqueda
            valor={buscador.texto}
            alCambiar={buscador.setTexto}
            totalResultados={buscador.resultados.length}
          />
          <div className="catalogo__lista">
            {cargando ? (
              <Cargando texto="Buscando productos..." />
            ) : buscador.resultados.length > 0 ? (
              <ListaProductos productos={buscador.resultados} />
            ) : (
              <EstadoVacio titulo="Sin resultados" texto="Ningún producto coincide con tu búsqueda.">
                <button type="button" className="boton boton--secundario" onClick={buscador.limpiarFiltros}>
                  Limpiar filtros
                </button>
              </EstadoVacio>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
