import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Cargando from '../components/Cargando';
import EstadoVacio from '../components/EstadoVacio';
import Precio from '../components/Precio';
import Valoracion from '../components/Valoracion';
import SelectorCantidad from '../components/SelectorCantidad';
import BotonAgregarCarrito from '../components/BotonAgregarCarrito';
import TablaAtributos from '../components/TablaAtributos';
import { useProductos } from '../hooks/useProductos';
import { useTituloPagina } from '../hooks/useTituloPagina';
import './DetalleProducto.css';

export default function DetalleProducto() {
  const { id } = useParams(); // parámetro dinámico de la ruta /producto/:id
  const navigate = useNavigate();
  const { producto, cargando } = useProductos(id);
  const [cantidad, setCantidad] = useState(1);
  useTituloPagina(producto?.nombre ?? 'Producto');

  if (cargando) return <div className="pagina"><Cargando texto="Cargando producto..." /></div>;

  if (!producto) {
    return (
      <div className="pagina">
        <EstadoVacio icono="🔎" titulo="Producto no encontrado" texto="El producto que buscas no existe.">
          <Link to="/catalogo" className="boton boton--primario">Ir al catálogo</Link>
        </EstadoVacio>
      </div>
    );
  }

  return (
    <div className="pagina">
      <button type="button" className="detalle-producto__volver" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <article className="detalle-producto">
        <div className="detalle-producto__galeria">
          <img className="detalle-producto__imagen" src={producto.imagen} alt={producto.nombre} />
        </div>

        <div className="detalle-producto__info">
          <p className="detalle-producto__migas">
            <Link to="/catalogo">Catálogo</Link> / {producto.categoria}
          </p>
          <h1 className="detalle-producto__nombre">{producto.nombre}</h1>
          <p className="detalle-producto__empresa">por <strong>{producto.empresa}</strong></p>
          <Valoracion puntuacion={producto.valoracion} />
          <Precio cantidad={producto.precio} grande />

          <p className="detalle-producto__descripcion">{producto.descripcionLarga}</p>

          <p className={`detalle-producto__stock ${producto.stock === 0 ? 'detalle-producto__stock--agotado' : ''}`}>
            {producto.stock > 0 ? `✔ ${producto.stock} unidades disponibles` : '✖ Producto agotado'}
          </p>

          {producto.stock > 0 && (
            <div className="detalle-producto__compra">
              <SelectorCantidad cantidad={cantidad} maximo={producto.stock} alCambiar={setCantidad} />
              <BotonAgregarCarrito producto={producto} cantidad={cantidad} />
            </div>
          )}

          <h2 className="detalle-producto__subtitulo">Características</h2>
          <TablaAtributos atributos={{ Fabricante: producto.empresa, Categoría: producto.categoria, ...producto.atributos }} />
        </div>
      </article>
    </div>
  );
}
