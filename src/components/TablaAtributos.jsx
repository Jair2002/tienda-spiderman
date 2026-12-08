import './TablaAtributos.css';

export default function TablaAtributos({ atributos }) {
  return (
    <table className="tabla-atributos">
      <tbody>
        {Object.entries(atributos).map(([clave, valor]) => (
          <tr key={clave} className="tabla-atributos__fila">
            <th className="tabla-atributos__clave" scope="row">{clave}</th>
            <td className="tabla-atributos__valor">{valor}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
