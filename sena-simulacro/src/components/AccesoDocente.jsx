import { useState } from 'react'
import {
  MENSAJES, MAXIMO_NOMBRE, MAXIMO_CLAVE, MINIMO_CLAVE, limpiarTexto, traducirError,
  validarClaveNueva, validarConfirmacion, validarCorreo, validarNombre,
} from '../utils/validaciones.js'
import { useFormulario } from '../utils/useFormulario.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'

// Dirección a la que vuelve el docente al confirmar su correo
const urlPanel = () => `${window.location.origin}${window.location.pathname}?docente`

const VACIO = { nombre: '', correo: '', clave: '', confirmacion: '' }

// Inicio de sesión y registro de docentes
export default function AccesoDocente({ supabase, aviso }) {
  const [modo, setModo] = useState('entrar') // 'entrar' | 'registrar'
  const [mensaje, setMensaje] = useState(null) // { tipo: 'error' | 'exito', texto }
  const registrando = modo === 'registrar'

  const f = useFormulario(VACIO, v => (registrando
    ? {
        nombre: validarNombre(v.nombre),
        correo: validarCorreo(v.correo),
        clave: validarClaveNueva(v.clave),
        confirmacion: validarConfirmacion(v.clave, v.confirmacion),
      }
    : { correo: validarCorreo(v.correo), clave: v.clave ? '' : MENSAJES.obligatorio }))

  const cambiarModo = (nuevo) => {
    setModo(nuevo)
    setMensaje(null)
    f.ponerErrores({})
  }

  const enviar = f.alEnviar(async ({ nombre, correo, clave }) => {
    setMensaje(null)
    const email = correo.trim()
    try {
      if (!registrando) {
        const { error } = await supabase.auth.signInWithPassword({ email, password: clave })
        if (error) throw error
        return
      }
      const { data, error } = await supabase.auth.signUp({
        email,
        password: clave,
        options: { emailRedirectTo: urlPanel(), data: { nombre: limpiarTexto(nombre) } },
      })
      if (error) throw error
      if (!data.session) {
        setModo('entrar')
        f.reiniciar()
        setMensaje({ tipo: 'exito', texto: `Te enviamos un correo a ${email}. Abre el enlace para confirmar tu cuenta y luego inicia sesión.` })
      }
    } catch (error) {
      setMensaje({ tipo: 'error', texto: traducirError(error) })
    }
  })

  return (
    <div className="docente-acceso">
      <h1>Panel docente</h1>
      <p className="docente-desc">
        Crea grupos, comparte el código con tus estudiantes y sigue sus resultados y las habilidades en las que más fallan.
      </p>
      {aviso && <Aviso tipo="advertencia">{aviso}</Aviso>}

      <div className="docente-pestanas" role="tablist">
        <button type="button" role="tab" aria-selected={!registrando} className={registrando ? '' : 'activo'} onClick={() => cambiarModo('entrar')}>
          Iniciar sesión
        </button>
        <button type="button" role="tab" aria-selected={registrando} className={registrando ? 'activo' : ''} onClick={() => cambiarModo('registrar')}>
          Crear cuenta
        </button>
      </div>

      <form className="formulario" onSubmit={enviar} noValidate>
        {registrando && (
          <Campo etiqueta="Nombre completo" {...f.campo('nombre')} autoComplete="name" maxLength={MAXIMO_NOMBRE} required />
        )}
        <Campo etiqueta="Correo" type="email" {...f.campo('correo')} autoComplete="email" maxLength={254} required />
        <Campo
          etiqueta="Contraseña"
          type="password"
          {...f.campo('clave')}
          autoComplete={registrando ? 'new-password' : 'current-password'}
          maxLength={MAXIMO_CLAVE}
          ayuda={registrando ? `Mínimo ${MINIMO_CLAVE} caracteres, con letras y números.` : undefined}
          required
        />
        {registrando && (
          <Campo etiqueta="Confirmar contraseña" type="password" {...f.campo('confirmacion')} autoComplete="new-password" maxLength={MAXIMO_CLAVE} required />
        )}
        {mensaje && <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>}
        <Boton type="submit" variante="primario" cargando={f.enviando}>
          {f.enviando ? 'Un momento…' : registrando ? 'Crear cuenta' : 'Entrar'}
        </Boton>
      </form>
      <p className="docente-nota">
        Solo los docentes necesitan cuenta. Los estudiantes se unen con el código del grupo y su nombre, sin contraseña.
      </p>
    </div>
  )
}
