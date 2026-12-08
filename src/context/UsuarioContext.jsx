import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const UsuarioContext = createContext(null);

const CARACTERES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin 0/O ni 1/I para que no se confundan

/** Genera un ID con formato SPD-AAAA-XXXXXX y comprueba que no exista ya. */
function generarIdUnico(idsExistentes) {
  let id;
  do {
    const aleatorios = new Uint32Array(6);
    crypto.getRandomValues(aleatorios);
    const sufijo = Array.from(aleatorios, (n) => CARACTERES[n % CARACTERES.length]).join('');
    id = `SPD-${new Date().getFullYear()}-${sufijo}`;
  } while (idsExistentes.includes(id));
  return id;
}

/** La contraseña nunca se guarda en texto plano: se guarda su hash SHA-256. */
async function cifrar(texto) {
  const datos = new TextEncoder().encode(texto);
  const hash = await crypto.subtle.digest('SHA-256', datos);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const esGmail = (correo) => /^[a-z0-9._%+-]+@gmail\.com$/i.test(correo.trim());

/**
 * Usuarios y sesión. Sin base de datos: la lista de usuarios y el ID de la sesión
 * activa se guardan en localStorage del navegador.
 */
export function UsuarioProvider({ children }) {
  const [usuarios, setUsuarios] = useLocalStorage('spiderstore-usuarios', []);
  const [sesionId, setSesionId] = useLocalStorage('spiderstore-sesion', null);

  const usuario = usuarios.find((u) => u.id === sesionId) ?? null;
  const buscarPorCorreo = (correo) => usuarios.find((u) => u.correo === correo.trim().toLowerCase());

  const registrar = async ({ nombre, apellidos, correo, contrasena, metodo }) => {
    const correoNormalizado = correo.trim().toLowerCase();
    if (!esGmail(correoNormalizado)) throw new Error('Solo se aceptan cuentas de Gmail (@gmail.com).');
    if (buscarPorCorreo(correoNormalizado)) throw new Error('Ya existe una cuenta con ese correo. Inicia sesión.');

    const nuevo = {
      id: generarIdUnico(usuarios.map((u) => u.id)),
      nombre: nombre.trim(),
      apellidos: apellidos.trim(),
      correo: correoNormalizado,
      metodo, // 'correo' o 'google'
      contrasena: metodo === 'google' ? null : await cifrar(contrasena),
      fechaRegistro: new Date().toISOString(),
      avatar: null,
      direccion: { calle: '', ciudad: '', codigoPostal: '' },
    };
    setUsuarios((actuales) => [...actuales, nuevo]);
    setSesionId(nuevo.id);
    return nuevo;
  };

  const iniciarSesion = async (correo, contrasena) => {
    const encontrado = buscarPorCorreo(correo);
    if (!encontrado) throw new Error('No existe ninguna cuenta con ese correo.');
    if (encontrado.metodo === 'google') throw new Error('Esta cuenta se creó con Google. Usa "Continuar con Google".');
    if (encontrado.contrasena !== (await cifrar(contrasena))) throw new Error('Contraseña incorrecta.');
    setSesionId(encontrado.id);
    return encontrado;
  };

  /** Inicio de sesión con Google simulado: si el Gmail ya está registrado, entra directamente. */
  const iniciarSesionGoogle = (correo) => {
    const encontrado = buscarPorCorreo(correo);
    if (encontrado) setSesionId(encontrado.id);
    return encontrado ?? null;
  };

  const cerrarSesion = () => setSesionId(null);

  /** Solo se pueden editar avatar y dirección. Nombre, apellidos, correo e ID son fijos. */
  const actualizarPerfil = ({ avatar, direccion }) => {
    setUsuarios((actuales) =>
      actuales.map((u) =>
        u.id === sesionId
          ? { ...u, ...(avatar !== undefined && { avatar }), ...(direccion && { direccion }) }
          : u
      )
    );
  };

  const cuentasGoogle = usuarios.filter((u) => u.metodo === 'google' || esGmail(u.correo));

  const valor = {
    usuario, registrar, iniciarSesion, iniciarSesionGoogle, cerrarSesion, actualizarPerfil, cuentasGoogle,
  };
  return <UsuarioContext.Provider value={valor}>{children}</UsuarioContext.Provider>;
}

/** Custom hook para acceder al usuario y a las acciones de sesión. */
export function useUsuario() {
  const contexto = useContext(UsuarioContext);
  if (!contexto) throw new Error('useUsuario debe usarse dentro de <UsuarioProvider>');
  return contexto;
}
