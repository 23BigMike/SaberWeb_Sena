import { useState } from 'react'
import { restablecerClave } from '../utils/docente.js'
import { MAXIMO_CLAVE, MINIMO_CLAVE, traducirError, validarClaveNueva, validarConfirmacion } from '../utils/validaciones.js'
import { useFormulario } from '../utils/useFormulario.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'

// Pantalla que se abre desde el correo de "Olvidé mi contraseña".
// No pide la contraseña anterior: el enlace del correo ya demostró quién es.
export default function NuevaClave({ supabase, usuario, onListo, onCancelar }) {
  const [error, setError] = useState('')
  const f = useFormulario({ nueva: '', confirmacion: '' }, v => ({
    nueva: validarClaveNueva(v.nueva),
    confirmacion: validarConfirmacion(v.nueva, v.confirmacion),
  }))

  const guardar = f.alEnviar(async ({ nueva }) => {
    setError('')
    try {
      await restablecerClave(supabase, nueva)
      onListo()
    } catch (e) {
      setError(traducirError(e))
    }
  })

  return (
    <div className="docente-acceso">
      <h1>Crea una contraseña nueva</h1>
      <p className="docente-desc">Cuenta: <b>{usuario.email}</b></p>
      <form className="formulario" onSubmit={guardar} noValidate>
        {/* Para que el gestor de contraseñas sepa de qué cuenta es */}
        <input type="text" value={usuario.email} autoComplete="username" readOnly hidden />
        <Campo etiqueta="Contraseña nueva" type="password" {...f.campo('nueva')} autoComplete="new-password" maxLength={MAXIMO_CLAVE}
          ayuda={`Mínimo ${MINIMO_CLAVE} caracteres, con letras y números.`} required />
        <Campo etiqueta="Confirmar contraseña nueva" type="password" {...f.campo('confirmacion')} autoComplete="new-password" maxLength={MAXIMO_CLAVE} required />
        {error && <Aviso tipo="error">{error}</Aviso>}
        <Boton type="submit" variante="primario" cargando={f.enviando}>Guardar contraseña</Boton>
        <Boton variante="texto" onClick={onCancelar}>Cancelar y cerrar sesión</Boton>
      </form>
      <p className="docente-nota">Al guardarla se cerrará tu sesión en los demás equipos.</p>
    </div>
  )
}
