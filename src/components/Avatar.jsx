import './Avatar.css';

/** Imagen circular del usuario. Si no tiene imagen muestra sus iniciales. */
export default function Avatar({ usuario, grande = false }) {
  const iniciales = usuario ? `${usuario.nombre[0] ?? ''}${usuario.apellidos[0] ?? ''}`.toUpperCase() : '';
  const clase = `avatar ${grande ? 'avatar--grande' : ''}`;

  if (usuario?.avatar) {
    return <img className={`${clase} avatar--imagen`} src={usuario.avatar} alt={`Foto de ${usuario.nombre}`} />;
  }
  return (
    <span className={clase} aria-hidden="true">
      {usuario ? iniciales : '👤'}
    </span>
  );
}
