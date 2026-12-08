import { Link } from 'react-router-dom';
import './PiePagina.css';

export default function PiePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className="pie-pagina">
      <div className="pie-pagina__contenedor">
        <div className="pie-pagina__columna">
          <h3 className="pie-pagina__titulo">🕷️ SpiderStore</h3>
          <p className="pie-pagina__texto">
            Tu tienda amigable del vecindario con todo el merchandising arácnido.
          </p>
        </div>
        <div className="pie-pagina__columna">
          <h3 className="pie-pagina__titulo">Tienda</h3>
          <Link className="pie-pagina__enlace" to="/catalogo">Catálogo</Link>
          <Link className="pie-pagina__enlace" to="/carrito">Carrito</Link>
        </div>
        <div className="pie-pagina__columna">
          <h3 className="pie-pagina__titulo">Mi cuenta</h3>
          <Link className="pie-pagina__enlace" to="/pedidos">Mis pedidos</Link>
          <Link className="pie-pagina__enlace" to="/devoluciones">Devoluciones</Link>
        </div>
      </div>
      <p className="pie-pagina__legal">
        © {anio} SpiderStore · Proyecto académico sin fines comerciales.
      </p>
    </footer>
  );
}
