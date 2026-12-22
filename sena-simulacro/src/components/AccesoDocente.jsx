import { useState } from 'react'
import {
  MENSAJES, MAXIMO_NOMBRE, MAXIMO_CLAVE, MINIMO_CLAVE, limpiarTexto, traducirError,
  validarClaveNueva, validarConfirmacion, validarCorreo, validarNombre,
} from '../utils/validaciones.js'
import { pedirRecuperacion } from '../utils/docente.js'
import { useFormulario } from '../utils/useFormulario.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'

// Dirección a la que vuelve el docente al confirmar su correo
const urlPanel = () => `${window.location.origin}${window.location.pathname}?docente`

const VACIO = { nombre: '', correo: '', clave: '', confirmacion: '' }

// Inicio de sesión, registro y recuperación de contraseña de los docentes
export default function AccesoDocente({ supabase, aviso }) {
  const [modo, setModo] = useState('entrar') // 'entrar' | 'registrar' | 'recuperar'
  const [mensaje, setMensaje] = useState(null) // { tipo: 'error' | 'exito', texto }
  const registrando = modo === 'registrar'
  const recuperando = modo === 'recuperar'

  const f = useFormulario(VACIO, v => {
    const correo = validarCorreo(v.correo)
    if (recuperando) return { correo }
    if (!registrando) return { correo, clave: v.clave ? '' : MENSAJES.obligatorio }
    return {
      nombre: validarNombre(v.nombre),
      correo,
      clave: validarClaveNueva(v.clave),
      confirmacion: validarConfirmacion(v.clave, v.confirmacion),
    }
  })

  const cambiarModo = (nuevo) => {
    setModo(nuevo)
    setMensaje(null)
    f.ponerErrores({})
  }

  const enviar = f.alEnviar(async ({ nombre, correo, clave }) => {
    setMensaje(null)
    const email = correo.trim()
    try {
      if (recuperando) {
        await pedirRecuperacion(supabase, email, urlPanel())
        // El mismo mensaje exista o no la cuenta: así nadie averigua qué correos están registrados
        setMensaje({ tipo: 'exito', texto: `Si ${email} tiene una cuenta, te enviamos un enlace para crear una contraseña nueva. Revisa también el correo no deseado.` })
        return
      }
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

      {recuperando ? (
        <>
          <h2>Recuperar contraseña</h2>
          <p className="docente-nota">Escribe el correo de tu cuenta y te enviaremos un enlace.</p>
        </>
      ) : <div className="docente-pestanas" role="tablist">
        <button type="button" role="tab" aria-selected={!registrando} className={registrando ? '' : 'activo'} onClick={() => cambiarModo('entrar')}>
          Iniciar sesión
        </button>
        <button type="button" role="tab" aria-selected={registrando} className={registrando ? 'activo' : ''} onClick={() => cambiarModo('registrar')}>
          Crear cuenta
        </button>
      </div>}

      <form className="formulario" onSubmit={enviar} noValidate>
        {registrando && (
          <Campo etiqueta="Nombre completo" {...f.campo('nombre')} autoComplete="name" maxLength={MAXIMO_NOMBRE} required />
        )}
        <Campo etiqueta="Correo" type="email" {...f.campo('correo')} autoComplete="email" maxLength={254} required />
        {!recuperando && <Campo
          etiqueta="Contraseña"
          type="password"
          {...f.campo('clave')}
          autoComplete={registrando ? 'new-password' : 'current-password'}
          maxLength={MAXIMO_CLAVE}
          ayuda={registrando ? `Mínimo ${MINIMO_CLAVE} caracteres, con letras y números.` : undefined}
          required
        />}
        {registrando && (
          <Campo etiqueta="Confirmar contraseña" type="password" {...f.campo('confirmacion')} autoComplete="new-password" maxLength={MAXIMO_CLAVE} required />
        )}
        {mensaje && <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>}
        <Boton type="submit" variante="primario" cargando={f.enviando}>
          {f.enviando ? 'Un momento…' : recuperando ? 'Enviar enlace' : registrando ? 'Crear cuenta' : 'Entrar'}
        </Boton>
        {recuperando && <Boton variante="texto" onClick={() => cambiarModo('entrar')}>← Volver a iniciar sesión</Boton>}
        {modo === 'entrar' && <Boton variante="texto" onClick={() => cambiarModo('recuperar')}>¿Olvidaste tu contraseña?</Boton>}
      </form>
      <p className="docente-nota">
        Solo los docentes necesitan cuenta. Los estudiantes se unen con el código del grupo y su nombre, sin contraseña.
      </p>
    </div>
  )
}
