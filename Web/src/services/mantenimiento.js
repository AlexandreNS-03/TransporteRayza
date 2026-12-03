/**
 * Interruptor de mantenimiento de la web del cliente.
 *
 * Con VITE_MANTENIMIENTO=1 el sitio deja de vender: la portada, la compra y todo
 * lo que no esté en RUTAS_VIVAS caen en el aviso de mantenimiento
 * (src/pages/Mantenimiento.jsx). Sin la variable —o con cualquier otro valor— la
 * web funciona igual que siempre, así que esto no cambia nada hasta que alguien
 * lo enciende a propósito.
 *
 * Se decide al compilar y no en caliente porque el sitio es estático: en Netlify
 * la variable va en Site settings → Environment variables y hay que volver a
 * desplegar para que tome efecto. Lo mismo para apagarla.
 */
export const MANTENIMIENTO = import.meta.env.VITE_MANTENIMIENTO === "1";

/**
 * Lo que sigue en pie aunque las ventas estén pausadas.
 *
 * No es una lista de conveniencia: cerrar estas páginas tiene costo real.
 *
 * - La cuenta y el ingreso, porque quien YA compró entra ahí a sacar su boleto
 *   con QR. Dejarlo afuera sería cobrarle un pasaje y después esconderle el
 *   pase de abordar.
 * - El libro de reclamaciones, porque es obligación de INDECOPI y no se puede
 *   bajar mientras la empresa exista; el aviso también lo enlaza.
 * - La privacidad y las cláusulas, porque son las condiciones de lo que la gente
 *   ya contrató.
 * - El rastreo, porque solo consulta dónde está una encomienda que ya está en
 *   camino: no vende nada.
 * - El contacto, porque es la página con el mapa y las direcciones de las
 *   oficinas.
 *
 * Lo que SÍ cae en el aviso, a propósito: /comprar, /pagar-reserva y
 * /paga-tu-carga. Son las tres que cobran, y mientras no haya viajes publicados
 * no corresponde recibir plata.
 */
export const RUTAS_VIVAS = [
  "/ingresar",
  "/mi-cuenta",
  "/verificar-correo",
  "/olvide-mi-clave",
  "/restablecer",
  "/libro-de-reclamaciones",
  "/privacidad",
  "/clausulas",
  "/rastreo",
  "/contacto",
];

/**
 * ¿Esta dirección sigue viva en mantenimiento?
 *
 * Compara por prefijo para que /mi-cuenta/viajes y /mi-cuenta/comprobantes
 * entren con /mi-cuenta, pero exigiendo que lo que siga sea una barra: así
 * "/contactos-falsos" no se cuela por parecerse a "/contacto".
 */
export function esRutaViva(pathname) {
  return RUTAS_VIVAS.some((r) => pathname === r || pathname.startsWith(r + "/"));
}
