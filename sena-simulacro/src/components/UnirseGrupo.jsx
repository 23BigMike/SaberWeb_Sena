import { useState } from 'react'
import {
  obtenerGrupo, unirseAGrupo, salirDelGrupo, contarPendientes, normalizarCodigo, CLAVE_GRUPO, CLAVE_PENDIENTES,
} from '../utils/grupo.js'
import { useDatos } from '../utils/useDatos.js'
import { useFormulario } from '../utils/useFormulario.js'
import { MAXIMO_NOMBRE, validarCodigo, validarNombre } from '../utils/validaciones.js'
import Aviso from './Aviso.jsx'
import Campo from './Campo.jsx'
import Boton from './Boton.jsx'
import '../styles/Docente.css'

// Código que viene en el enlace que comparte el docente: ...vercel.app/?grupo=ABC123
function codigoDelEnlace() {
  try {
    return normalizarCodigo(new URLSearchParams(window.location.search).get('grupo')).slice(0, 12)
  } catch {
    return ''
  }
}

const CLAVES = [CLAVE_GRUPO, CLAVE_PENDIENTES]
const leerGrupo = () => ({ grupo: obtenerGrupo(), pendientes: contarPendientes() })

// Recuadro de la portada para que el estudiante se una al grupo de su docente
export default function UnirseGrupo() {
  const { grupo, pendientes } = useDatos(leerGrupo, CLAVES)
  const [abierto, setAbierto] = useState(() => Boolean(codigoDelEnlace()))
  const [error, setError] = useState('')
  const [confirmandoSalida, setConfirmandoSalida] = useState(false)
  const f = useFormulario(() => ({ codigo: codigoDelEnlace(), nombre: '', acepta: false }), v => ({
    codigo: validarCodigo(v.codigo),
    nombre: validarNombre(v.nombre),
    acepta: v.acepta ? '' : 'Debes aceptar la autorización para enviar tus resultados.',
  }))

  const unirse = f.alEnviar(async ({ codigo, nombre }) => {
    setError('')
    const res = await unirseAGrupo(codigo, nombre)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setAbierto(false)
    // Quitar el ?grupo=... de la dirección para no volver a abrir el formulario
    if (codigoDelEnlace()) window.history.replaceState(null, '', window.location.pathname)
  })

  const salir = () => {
    salirDelGrupo()
    setConfirmandoSalida(false)
  }

  if (grupo) {
    return (
      <section className="grupo-estudiante" id="grupo" aria-label="Tu grupo">
        <div className="container-simulacro">
          <div className="grupo-card conectado">
            <span className="grupo-icono" aria-hidden="true">👥</span>
            <div className="grupo-info">
              <strong>Grupo {grupo.grupo}</strong>
              <span>
                Estás como <b>{grupo.estudiante}</b>. Tus simulacros se envían a tu docente
                (los repasos de errores no).
                {pendientes > 0 && ` · ${pendientes} resultado(s) pendientes de enviar.`}
              </span>
            </div>
            {confirmandoSalida ? (
              <div className="grupo-acciones">
                <span className="grupo-pregunta">¿Salir del grupo?</span>
                <Boton variante="peligro" onClick={salir}>Sí, salir</Boton>
                <Boton onClick={() => setConfirmandoSalida(false)}>Cancelar</Boton>
              </div>
            ) : (
              <Boton onClick={() => setConfirmandoSalida(true)}>Salir del grupo</Boton>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="grupo-estudiante" id="grupo" aria-labelledby="titulo-grupo">
      <div className="container-simulacro">
        <div className="grupo-card">
          {!abierto ? (
            <>
              <span className="grupo-icono" aria-hidden="true">👥</span>
              <div className="grupo-info">
                <strong id="titulo-grupo">¿Tu docente te dio un código?</strong>
                <span>Únete a su grupo para que pueda ver tu progreso.</span>
              </div>
              <Boton variante="primario" onClick={() => setAbierto(true)}>Unirme a un grupo</Boton>
            </>
          ) : (
            <form className="grupo-form formulario" onSubmit={unirse} noValidate>
              <h2 id="titulo-grupo">Unirme al grupo de mi docente</h2>
              <div className="grupo-campos">
                <Campo
                  etiqueta="Código del grupo"
                  {...f.campo('codigo', v => normalizarCodigo(v).slice(0, 12))}
                  placeholder="Ej: K7M2QX"
                  autoComplete="off"
                  autoCapitalize="characters"
                  required
                />
                <Campo
                  etiqueta="Tu nombre completo"
                  {...f.campo('nombre')}
                  placeholder="Como aparece en la lista de clase"
                  maxLength={MAXIMO_NOMBRE}
                  autoComplete="name"
                  required
                />
              </div>
              <div className={`campo ${f.errores.acepta ? 'con-error' : ''}`}>
                <label className="casilla">
                  <input
                    type="checkbox"
                    name="acepta"
                    checked={f.valores.acepta}
                    onChange={e => f.fijar('acepta', e.target.checked)}
                    aria-invalid={f.errores.acepta ? true : undefined}
                    aria-describedby={f.errores.acepta ? 'error-acepta' : undefined}
                  />
                  <span>
                    Autorizo que mi nombre y los resultados de mis simulacros se compartan con mi docente
                    para hacer seguimiento a mi preparación. Si soy menor de edad, cuento con la autorización
                    de mi madre, padre o acudiente. (Ley 1581 de 2012). Puedo salir del grupo cuando quiera.
                  </span>
                </label>
                {f.errores.acepta && <p className="campo-error" id="error-acepta">{f.errores.acepta}</p>}
              </div>
              {error && <Aviso tipo="error">{error}</Aviso>}
              <div className="formulario-acciones">
                <Boton type="submit" variante="primario" cargando={f.enviando}>{f.enviando ? 'Comprobando…' : 'Unirme'}</Boton>
                <Boton onClick={() => { setAbierto(false); setError(''); f.reiniciar() }}>Cancelar</Boton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
