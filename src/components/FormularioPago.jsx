import { useState } from 'react';
import { useUsuario } from '../context/UsuarioContext';
import {
  detectarMarca, formatearCaducidad, formatearCvv, formatearNumeroTarjeta, validarCaducidad,
} from '../data/tarjeta';
import './FormularioPago.css';

// Cada campo de tarjeta se formatea mientras se escribe.
const FORMATEADORES = { tarjeta: formatearNumeroTarjeta, caducidad: formatearCaducidad, cvv: formatearCvv };

function validar(datos) {
  const errores = {};
  if (datos.direccion.trim().length < 5) errores.direccion = 'Escribe tu dirección de envío.';
  if (datos.ciudad.trim() === '') errores.ciudad = 'Escribe tu ciudad.';
  if (!/^\d{5}$/.test(datos.codigoPostal)) errores.codigoPostal = 'El código postal tiene 5 dígitos.';
  if (datos.titular.trim().length < 3) errores.titular = 'Escribe el nombre como aparece en la tarjeta.';
  if (!/^\d{4} \d{4} \d{4} \d{4}$/.test(datos.tarjeta)) errores.tarjeta = 'La tarjeta debe tener 16 dígitos.';
  const errorCaducidad = validarCaducidad(datos.caducidad);
  if (errorCaducidad) errores.caducidad = errorCaducidad;
  if (!/^\d{3}$/.test(datos.cvv)) errores.cvv = 'El código de seguridad tiene 3 dígitos.';
  return errores;
}

/** Formulario controlado: cada campo está ligado a un estado con useState. */
export default function FormularioPago({ alConfirmar }) {
  const { usuario } = useUsuario();
  const [datos, setDatos] = useState({
    direccion: usuario.direccion.calle,
    ciudad: usuario.direccion.ciudad,
    codigoPostal: usuario.direccion.codigoPostal,
    titular: `${usuario.nombre} ${usuario.apellidos}`,
    tarjeta: '',
    caducidad: '',
    cvv: '',
  });
  const [errores, setErrores] = useState({});

  const actualizar = (evento) => {
    const { name, value } = evento.target;
    const formatear = FORMATEADORES[name] ?? ((v) => v);
    setDatos((actual) => ({ ...actual, [name]: formatear(value) }));
    setErrores((actual) => ({ ...actual, [name]: undefined }));
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length === 0) {
      alConfirmar({
        nombre: `${usuario.nombre} ${usuario.apellidos}`,
        correo: usuario.correo,
        direccion: `${datos.direccion}, ${datos.ciudad}, CP ${datos.codigoPostal}`,
        // Por seguridad solo se guardan los 4 últimos dígitos de la tarjeta.
        tarjeta: `${detectarMarca(datos.tarjeta) || 'Tarjeta'} •••• ${datos.tarjeta.slice(-4)}`,
      });
    }
  };

  const campo = (nombre, etiqueta, props = {}) => (
    <label className="campo">
      <span className="campo__etiqueta">{etiqueta}</span>
      <input
        className={`campo__entrada ${errores[nombre] ? 'campo__entrada--error' : ''}`}
        name={nombre}
        value={datos[nombre]}
        onChange={actualizar}
        {...props}
      />
      {errores[nombre] && <span className="campo__error">{errores[nombre]}</span>}
    </label>
  );

  const marca = detectarMarca(datos.tarjeta);

  return (
    <form className="formulario-pago" onSubmit={manejarEnvio} noValidate>
      <fieldset className="formulario-pago__grupo">
        <legend className="formulario-pago__leyenda">1. Datos de envío</legend>
        <p className="formulario-pago__cliente">
          Comprando como <strong>{usuario.nombre} {usuario.apellidos}</strong> ({usuario.correo})
        </p>
        {campo('direccion', 'Dirección', { placeholder: 'Calle y número', autoComplete: 'street-address' })}
        <div className="formulario-pago__fila">
          {campo('ciudad', 'Ciudad')}
          {campo('codigoPostal', 'Código postal', { inputMode: 'numeric', maxLength: 5 })}
        </div>
      </fieldset>

      <fieldset className="formulario-pago__grupo">
        <legend className="formulario-pago__leyenda">2. Pago con tarjeta</legend>

        <div className="formulario-pago__vista-tarjeta" aria-hidden="true">
          <span className="formulario-pago__marca">{marca || '💳'}</span>
          <span className="formulario-pago__numero">{datos.tarjeta || '•••• •••• •••• ••••'}</span>
          <span className="formulario-pago__pie-tarjeta">
            <span>{datos.titular.toUpperCase() || 'NOMBRE'}</span>
            <span>{datos.caducidad || 'MM/AA'}</span>
          </span>
        </div>

        {campo('titular', 'Titular de la tarjeta', { autoComplete: 'cc-name' })}
        {campo('tarjeta', 'Número de tarjeta', {
          inputMode: 'numeric', placeholder: '1234 5678 9012 3456', maxLength: 19, autoComplete: 'cc-number',
        })}
        <div className="formulario-pago__fila formulario-pago__fila--mitades">
          {campo('caducidad', 'Caducidad', { inputMode: 'numeric', placeholder: 'MM/AA', maxLength: 5, autoComplete: 'cc-exp' })}
          {campo('cvv', 'Código de seguridad (CVV)', {
            inputMode: 'numeric', placeholder: '123', maxLength: 3, type: 'password', autoComplete: 'cc-csc',
          })}
        </div>
      </fieldset>

      <button type="submit" className="boton boton--primario boton--bloque">
        Confirmar compra
      </button>
    </form>
  );
}
