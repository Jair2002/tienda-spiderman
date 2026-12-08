import { Link } from 'react-router-dom';
import Banner from '../components/Banner';
import CategoriasDestacadas from '../components/CategoriasDestacadas';
import ListaProductos from '../components/ListaProductos';
import Cargando from '../components/Cargando';
import { useProductos } from '../hooks/useProductos';
import { useTituloPagina } from '../hooks/useTituloPagina';

export default function Inicio() {
  useTituloPagina('Inicio');
  const { productos, cargando } = useProductos();
  const destacados = [...productos].sort((a, b) => b.valoracion - a.valoracion).slice(0, 4);

  return (
    <div className="pagina">
      <Banner />

      <section className="pagina__seccion">
        <h2 className="pagina__titulo">Compra por categoría</h2>
        <p className="pagina__subtitulo">Encuentra rápido lo que buscas.</p>
        <CategoriasDestacadas />
      </section>

      <section className="pagina__seccion">
        <h2 className="pagina__titulo">Los más valorados</h2>
        <p className="pagina__subtitulo">
          Favoritos de la comunidad arácnida. <Link to="/catalogo">Ver todo el catálogo →</Link>
        </p>
        {cargando ? <Cargando texto="Cargando productos..." /> : <ListaProductos productos={destacados} />}
      </section>
    </div>
  );
}
