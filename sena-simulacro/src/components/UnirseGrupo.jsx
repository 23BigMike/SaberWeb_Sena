import { useState } from 'react'
import { obtenerGrupo, unirseAGrupo, salirDelGrupo, contarPendientes } from '../utils/grupo.js'
import '../styles/Docente.css'

// Código que viene en el enlace que comparte el docente: ...vercel.app/?grupo=ABC123
function codigoDelEnlace() {
  try {
    return new URLSearchParams(window.location.search).get('grupo') ?? ''
  } catch {
    return ''
  }
}

// Recuadro de la portada para que el estudiante se una al grupo de su docente
export default function UnirseGrupo() {
  const [grupo, setGrupo] = useState(obtenerGrupo)
  const [abierto, setAbierto] = useState(() => Boolean(codigoDelEnlace()))
  const [codigo, setCodigo] = useState(codigoDelEnlace)
  const [nombre, setNombre] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const [confirmandoSalida, setConfirmandoSalida] = useState(false)

  const unirse = async (e) => {
    e.preventDefault()
    if (!acepta) {
      setError('Debes aceptar la autorización para enviar tus resultados.')
      return
    }
    setEnviando(true)
    setError('')
    const res = await unirseAGrupo(codigo, nombre)
    setEnviando(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setGrupo(res.grupo)
    setAbierto(false)
    // Quitar el ?grupo=... de la dirección para no volver a abrir el formulario
    if (codigoDelEnlace()) window.history.replaceState(null, '', window.location.pathname)
  }

  const salir = () => {
    salirDelGrupo()
    setGrupo(null)
    setConfirmandoSalida(false)
  }

  if (grupo) {
    const pendientes = contarPendientes()
    return (
      <section className="grupo-estudiante" aria-label="Tu grupo">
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
                <button className="btn-grupo peligro" onClick={salir}>Sí, salir</button>
                <button className="btn-grupo" onClick={() => setConfirmandoSalida(false)}>Cancelar</button>
              </div>
            ) : (
              <button className="btn-grupo" onClick={() => setConfirmandoSalida(true)}>Salir del grupo</button>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="grupo-estudiante" aria-labelledby="titulo-grupo">
      <div className="container-simulacro">
        <div className="grupo-card">
          {!abierto ? (
            <>
              <span className="grupo-icono" aria-hidden="true">👥</span>
              <div className="grupo-info">
                <strong id="titulo-grupo">¿Tu docente te dio un código?</strong>
                <span>Únete a su grupo para que pueda ver tu progreso.</span>
              </div>
              <button className="btn-grupo principal" onClick={() => setAbierto(true)}>Unirme a un grupo</button>
            </>
          ) : (
            <form className="grupo-form" onSubmit={unirse}>
              <h2 id="titulo-grupo">Unirme al grupo de mi docente</h2>
              <div className="grupo-campos">
                <label>
                  Código del grupo
                  <input
                    value={codigo}
                    onChange={e => setCodigo(e.target.value.toUpperCase())}
                    placeholder="Ej: K7M2QX"
                    maxLength={12}
                    autoComplete="off"
                    autoCapitalize="characters"
                    required
                  />
                </label>
                <label>
                  Tu nombre completo
                  <input
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    placeholder="Como aparece en la lista de clase"
                    maxLength={60}
                    autoComplete="name"
                    required
                  />
                </label>
              </div>
              <label className="grupo-autorizacion">
                <input type="checkbox" checked={acepta} onChange={e => setAcepta(e.target.checked)} />
                <span>
                  Autorizo que mi nombre y los resultados de mis simulacros se compartan con mi docente
                  para hacer seguimiento a mi preparación. Si soy menor de edad, cuento con la autorización
                  de mi madre, padre o acudiente. (Ley 1581 de 2012). Puedo salir del grupo cuando quiera.
                </span>
              </label>
              {error && <p className="grupo-error" role="alert">{error}</p>}
              <div className="grupo-acciones">
                <button type="submit" className="btn-grupo principal" disabled={enviando}>
                  {enviando ? 'Comprobando…' : 'Unirme'}
                </button>
                <button type="button" className="btn-grupo" onClick={() => { setAbierto(false); setError('') }}>
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
