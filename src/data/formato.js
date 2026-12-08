export const formatearPrecio = (cantidad) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(cantidad);

export const formatearFecha = (iso) =>
  new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
