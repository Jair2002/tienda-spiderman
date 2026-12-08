// Utilidades del formulario de pago (pago simulado, no se cobra nada).

/** "4111111111111111" -> "4111 1111 1111 1111" (máximo 16 dígitos, espacio cada 4). */
export const formatearNumeroTarjeta = (valor) =>
  valor.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');

/** "1230" -> "12/30". Añade la barra automáticamente. */
export const formatearCaducidad = (valor) => {
  const digitos = valor.replace(/\D/g, '').slice(0, 4);
  return digitos.length > 2 ? `${digitos.slice(0, 2)}/${digitos.slice(2)}` : digitos;
};

/** CVV: solo números y como máximo 3. */
export const formatearCvv = (valor) => valor.replace(/\D/g, '').slice(0, 3);

export function validarCaducidad(caducidad) {
  const coincidencia = /^(\d{2})\/(\d{2})$/.exec(caducidad);
  if (!coincidencia) return 'Usa el formato MM/AA (ejemplo: 12/30).';
  const mes = Number(coincidencia[1]);
  const anio = 2000 + Number(coincidencia[2]);
  if (mes < 1 || mes > 12) return 'El mes debe estar entre 01 y 12.';
  const hoy = new Date();
  if (anio < hoy.getFullYear() || (anio === hoy.getFullYear() && mes < hoy.getMonth() + 1)) {
    return 'La tarjeta está caducada.';
  }
  return null;
}

export function detectarMarca(numero) {
  const digitos = numero.replace(/\D/g, '');
  if (/^4/.test(digitos)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digitos)) return 'Mastercard';
  if (/^3[47]/.test(digitos)) return 'American Express';
  return '';
}
