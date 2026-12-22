// validaciones.js — Reglas de los formularios en un solo lugar.
// Cada función devuelve el mensaje de error, o '' si el dato es válido.
// La base de datos vuelve a comprobar las mismas reglas (supabase/esquema.sql):
// esto solo sirve para avisar antes y mejor.

export const MENSAJES = {
  obligatorio: 'Este campo es obligatorio.',
  correo: 'Ingresa un correo electrónico válido.',
  repetido: 'Ya existe un registro con estos datos.',
  sinPermiso: 'No tienes permisos para realizar esta operación.',
  noGuardado: 'No fue posible guardar la información. Inténtalo de nuevo.',
}

export const MAXIMO_NOMBRE = 60
export const MINIMO_CLAVE = 8
export const MAXIMO_CLAVE = 72 // límite de bcrypt, que usa Supabase Auth

// Quita espacios sobrantes y une las tildes escritas como carácter aparte
export const limpiarTexto = (texto) => String(texto ?? '').normalize('NFC').trim().replace(/\s+/g, ' ')

// Igual que la función nombre_valido() de la base de datos
const LETRA = 'A-Za-zÀ-ÖØ-öø-ÿĀ-ž'
const NOMBRE = new RegExp(`^[${LETRA}][${LETRA}0-9 .,'’-]{0,58}[${LETRA}0-9.]$`)
const DOS_LETRAS = new RegExp(`[${LETRA}].*[${LETRA}]`)

export function validarNombre(nombre) {
  const limpio = limpiarTexto(nombre)
  if (!limpio) return MENSAJES.obligatorio
  if (limpio.length < 2 || limpio.length > MAXIMO_NOMBRE) return `Escribe tu nombre completo (entre 2 y ${MAXIMO_NOMBRE} caracteres).`
  if (!NOMBRE.test(limpio) || !DOS_LETRAS.test(limpio)) return 'El nombre debe empezar con una letra y no puede tener símbolos.'
  return ''
}

export function validarCodigo(codigo) {
  if (!String(codigo ?? '').trim()) return MENSAJES.obligatorio
  return /^[A-Z0-9]{4,12}$/.test(codigo) ? '' : 'El código tiene entre 4 y 12 letras o números.'
}

export function validarCorreo(correo) {
  const limpio = String(correo ?? '').trim()
  if (!limpio) return MENSAJES.obligatorio
  return limpio.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(limpio) ? '' : MENSAJES.correo
}

// Para contraseñas nuevas. Al iniciar sesión solo se exige que no esté vacía:
// las cuentas anteriores pueden tener contraseñas de 6 caracteres.
export function validarClaveNueva(clave) {
  if (!clave) return MENSAJES.obligatorio
  if (clave.length < MINIMO_CLAVE) return `La contraseña debe tener al menos ${MINIMO_CLAVE} caracteres.`
  if (new TextEncoder().encode(clave).length > MAXIMO_CLAVE) return `La contraseña es demasiado larga (máximo ${MAXIMO_CLAVE} caracteres).`
  if (!/\p{L}/u.test(clave) || !/\d/.test(clave)) return 'La contraseña debe tener letras y números.'
  return ''
}

export function validarConfirmacion(clave, confirmacion) {
  if (!confirmacion) return MENSAJES.obligatorio
  return clave === confirmacion ? '' : 'Las contraseñas no coinciden.'
}

export function validarNombreGrupo(nombre, grupos = []) {
  const limpio = limpiarTexto(nombre)
  if (!limpio) return MENSAJES.obligatorio
  if (limpio.length > MAXIMO_NOMBRE) return `El nombre puede tener máximo ${MAXIMO_NOMBRE} caracteres.`
  if (/[<>\p{Cc}]/u.test(limpio)) return 'El nombre no puede tener los símbolos < >.'
  if (grupos.some(g => g.nombre.toLowerCase() === limpio.toLowerCase())) return 'Ya tienes un grupo con ese nombre.'
  return ''
}

// Archivo de respaldo elegido por el estudiante (se revisa antes de leerlo)
export const MAXIMO_RESPALDO_MB = 2
export function validarArchivoRespaldo(archivo) {
  if (!/\.json$/i.test(archivo.name)) return 'Elige un archivo .json descargado desde SaberWeb SENA.'
  if (archivo.size === 0) return 'El archivo está vacío.'
  if (archivo.size > MAXIMO_RESPALDO_MB * 1024 * 1024) return `El archivo pesa más de ${MAXIMO_RESPALDO_MB} MB: no es un respaldo de SaberWeb SENA.`
  return ''
}

// Conteo de aciertos: { correctas, total } enteros, con 0 <= correctas <= total
export const esConteo = (s) =>
  Boolean(s) && Number.isInteger(s.correctas) && Number.isInteger(s.total) &&
  s.total > 0 && s.correctas >= 0 && s.correctas <= s.total

// Texto para el usuario a partir de un error de Supabase. Nunca se muestra el
// mensaje original: puede tener nombres de tablas o detalles internos.
const POR_CODIGO = {
  invalid_credentials: 'Correo o contraseña incorrectos.',
  email_not_confirmed: 'Primero confirma tu correo con el enlace que te enviamos.',
  user_already_exists: 'Ese correo ya tiene cuenta. Inicia sesión.',
  email_exists: 'Ese correo ya tiene cuenta. Inicia sesión.',
  weak_password: 'Esa contraseña es muy débil. Usa una más larga, con letras y números.',
  over_email_send_rate_limit: 'Ya pediste un correo hace poco. Espera unos minutos e inténtalo de nuevo.',
  over_request_rate_limit: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
  email_address_not_authorized: 'No pudimos enviar el correo a esa dirección. Escribe al administrador de la aplicación.',
  same_password: 'La contraseña nueva debe ser distinta de la actual.',
  23505: MENSAJES.repetido,
  23514: 'El formato de la información no es válido.',
  23502: 'Falta información obligatoria.',
  42501: MENSAJES.sinPermiso,
  PGRST301: 'Tu sesión terminó. Vuelve a iniciar sesión.',
  PGRST303: 'Tu sesión terminó. Vuelve a iniciar sesión.',
}
const POR_TEXTO = [
  [/invalid login credentials/i, POR_CODIGO.invalid_credentials],
  [/email not confirmed/i, POR_CODIGO.email_not_confirmed],
  [/already (been )?registered/i, POR_CODIGO.user_already_exists],
  [/password should be/i, POR_CODIGO.weak_password],
  [/rate limit|too many/i, 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'],
  [/fetch|network/i, 'No se pudo conectar. Revisa tu internet.'],
  [/jwt expired/i, POR_CODIGO.PGRST301],
]

export function traducirError(error) {
  const porCodigo = POR_CODIGO[error?.code]
  if (porCodigo) return porCodigo
  return POR_TEXTO.find(([patron]) => patron.test(error?.message ?? ''))?.[1] ?? 'Ocurrió un error. Inténtalo de nuevo.'
}
