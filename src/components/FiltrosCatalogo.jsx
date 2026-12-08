import { CATEGORIAS } from '../data/productos';
import { formatearPrecio } from '../data/formato';
import './FiltrosCatalogo.css';

export default function FiltrosCatalogo({ buscador }) {
  const {
    categoria, setCategoria, conteoPorCategoria,
    empresa, setEmpresa, empresas,
    orden, setOrden,
    precioMax, setPrecioMax, rangoPrecios,
    soloDisponibles, setSoloDisponibles,
    hayFiltrosActivos, limpiarFiltros,
  } = buscador;

  return (
    <aside className="filtros">
      <h2 className="filtros__titulo">Filtros</h2>

      <div className="filtros__grupo">
        <h3 className="filtros__subtitulo">Categoría</h3>
        <div className="filtros__chips">
          {['Todas', ...CATEGORIAS].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filtros__chip ${categoria === cat ? 'filtros__chip--activo' : ''}`}
              onClick={() => setCategoria(cat)}
            >
              {cat}
              <span className="filtros__conteo">{conteoPorCategoria[cat] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <label className="campo">
        <span className="campo__etiqueta">Fabricante</span>
        <select className="campo__entrada" value={empresa} onChange={(e) => setEmpresa(e.target.value)}>
          {empresas.map((emp) => (
            <option key={emp} value={emp}>{emp}</option>
          ))}
        </select>
      </label>

      <label className="campo">
        <span className="campo__etiqueta">Precio máximo: {formatearPrecio(precioMax)}</span>
        <input
          className="filtros__rango"
          type="range"
          min={rangoPrecios.minimo}
          max={rangoPrecios.maximo}
          step="50"
          value={precioMax}
          onChange={(e) => setPrecioMax(e.target.value)}
        />
      </label>

      <label className="filtros__casilla">
        <input type="checkbox" checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} />
        Solo productos disponibles
      </label>

      <label className="campo">
        <span className="campo__etiqueta">Ordenar por</span>
        <select className="campo__entrada" value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="relevancia">Relevancia</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="valoracion">Mejor valorados</option>
          <option value="nombre">Nombre (A-Z)</option>
        </select>
      </label>

      <button
        type="button"
        className="boton boton--contorno boton--pequeno boton--bloque"
        onClick={limpiarFiltros}
        disabled={!hayFiltrosActivos}
      >
        Limpiar filtros
      </button>
    </aside>
  );
}
