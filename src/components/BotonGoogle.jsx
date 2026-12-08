import { useState } from 'react';
import ModalGoogle from './ModalGoogle';
import './BotonGoogle.css';

/** Botón "Continuar con Google". Abre el selector de cuentas de Gmail (simulado). */
export default function BotonGoogle({ alElegirCuenta }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button type="button" className="boton-google" onClick={() => setAbierto(true)}>
        <span className="boton-google__logo" aria-hidden="true">G</span>
        Continuar con Google
      </button>
      {abierto && (
        <ModalGoogle
          alCerrar={() => setAbierto(false)}
          alElegir={(correo) => {
            setAbierto(false);
            alElegirCuenta(correo);
          }}
        />
      )}
    </>
  );
}
