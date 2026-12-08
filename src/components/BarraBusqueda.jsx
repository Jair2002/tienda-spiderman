import './BarraBusqueda.css';

export default function BarraBusqueda({ valor, alCambiar, totalResultados }) {
  return (
    <div className="barra-busqueda">
      <span className="barra-busqueda__icono" aria-hidden="true">🔍</span>
      <input
        className="barra-busqueda__entrada"
        type="search"
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        placeholder="Busca por nombre, categoría, fabricante, talla, plataforma..."
        aria-label="Buscar en el catálogo"
      />
      <span className="barra-busqueda__contador">
        {totalResultados} {totalResultados === 1 ? 'resultado' : 'resultados'}
      </span>
    </div>
  );
}
