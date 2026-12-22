import { useState } from 'react'
import { cambiarClave, cambiarNombre } from '../utils/docente.js'
import { ROLES } from '../utils/permisos.js'
import { MINUTOS_INACTIVIDAD } from '../utils/useSesion.js'
import {
  MENSAJES, MAXIMO_NOMBRE, MAXIMO_CLAVE, MINIMO_CLAVE, traducirError, validarClaveNueva, validarConfirmacion, validarNombre,
} from '../utils/validaciones.js'
import { useFormulario } from '../utils/useFormulario.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'

const CLAVES_VACIAS = { actual: '', nueva: '', confirmacion: '' }

// Datos de la cuenta del docente: nombre visible y contraseña
export default function MiCuenta({ supabase, usuario, perfil, onPerfil }) {
  const [mensajeNombre, setMensajeNombre] = useState(null)
  const [mensajeClave, setMensajeClave] = useState(null)

  const datos = useFormulario({ nombre: perfil.nombre }, v => ({ nombre: validarNombre(v.nombre) }))
  const claves = useFormulario(CLAVES_VACIAS, v => ({
    actual: v.actual ? '' : MENSAJES.obligatorio,
    nueva: validarClaveNueva(v.nueva) || (v.nueva === v.actual ? 'La contraseña nueva debe ser distinta de la actual.' : ''),
    confirmacion: validarConfirmacion(v.nueva, v.confirmacion),
  }))

  const guardarNombre = datos.alEnviar(async ({ nombre }) => {
    setMensajeNombre(null)
    try {
      onPerfil(await cambiarNombre(supabase, usuario, nombre))
      setMensajeNombre({ tipo: 'exito', texto: 'Nombre actualizado.' })
    } catch (error) {
      setMensajeNombre({ tipo: 'error', texto: traducirError(error) })
    }
  })

  const guardarClave = claves.alEnviar(async ({ actual, nueva }) => {
    setMensajeClave(null)
    try {
      await cambiarClave(supabase, usuario, actual, nueva)
      claves.reiniciar()
      setMensajeClave({ tipo: 'exito', texto: 'Contraseña actualizada.' })
    } catch (error) {
      if (error.campo) claves.ponerErrores({ [error.campo]: 'La contraseña actual no es correcta.' })
      else setMensajeClave({ tipo: 'error', texto: traducirError(error) })
    }
  })

  return (
    <div className="cuenta">
      <dl className="cuenta-datos">
        <div><dt>Correo</dt><dd>{usuario.email}</dd></div>
        <div><dt>Rol</dt><dd>{ROLES[perfil.rol]?.nombre}</dd></div>
      </dl>

      <form className="formulario" onSubmit={guardarNombre} noValidate aria-labelledby="titulo-nombre">
        <h2 id="titulo-nombre">Tu nombre</h2>
        <Campo etiqueta="Nombre completo" {...datos.campo('nombre')} autoComplete="name" maxLength={MAXIMO_NOMBRE} required />
        {mensajeNombre && <Aviso tipo={mensajeNombre.tipo}>{mensajeNombre.texto}</Aviso>}
        <div className="formulario-acciones">
          <Boton type="submit" variante="primario" cargando={datos.enviando}>Guardar nombre</Boton>
        </div>
      </form>

      <form className="formulario" onSubmit={guardarClave} noValidate aria-labelledby="titulo-clave">
        <h2 id="titulo-clave">Cambiar contraseña</h2>
        {/* Para que el gestor de contraseñas sepa de qué cuenta es */}
        <input type="text" value={usuario.email} autoComplete="username" readOnly hidden />
        <Campo etiqueta="Contraseña actual" type="password" {...claves.campo('actual')} autoComplete="current-password" maxLength={MAXIMO_CLAVE} required />
        <Campo etiqueta="Contraseña nueva" type="password" {...claves.campo('nueva')} autoComplete="new-password" maxLength={MAXIMO_CLAVE}
          ayuda={`Mínimo ${MINIMO_CLAVE} caracteres, con letras y números.`} required />
        <Campo etiqueta="Confirmar contraseña nueva" type="password" {...claves.campo('confirmacion')} autoComplete="new-password" maxLength={MAXIMO_CLAVE} required />
        {mensajeClave && <Aviso tipo={mensajeClave.tipo}>{mensajeClave.texto}</Aviso>}
        <div className="formulario-acciones">
          <Boton type="submit" variante="primario" cargando={claves.enviando}>Cambiar contraseña</Boton>
        </div>
      </form>

      <p className="docente-nota">Por seguridad, la sesión se cierra sola después de {MINUTOS_INACTIVIDAD} minutos sin actividad.</p>
    </div>
  )
}
