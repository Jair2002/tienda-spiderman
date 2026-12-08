import { Link } from 'react-router-dom';
import './Banner.css';

export default function Banner() {
  return (
    <section className="banner">
      <div className="banner__contenido">
        <p className="banner__etiqueta">Nueva colección Spider-Verse</p>
        <h1 className="banner__titulo">
          Un gran poder conlleva <span className="banner__resaltado">grandes compras</span>
        </h1>
        <p className="banner__texto">
          Figuras, ropa, cómics y juguetes de tu héroe arácnido favorito. Envío gratis en compras
          mayores a $999.
        </p>
        <div className="banner__acciones">
          <Link to="/catalogo" className="boton boton--primario">Ver catálogo</Link>
          <Link to="/pedidos" className="boton banner__boton-claro">Mis pedidos</Link>
        </div>
      </div>
      <div className="banner__decoracion" aria-hidden="true">🕷️</div>
    </section>
  );
}
