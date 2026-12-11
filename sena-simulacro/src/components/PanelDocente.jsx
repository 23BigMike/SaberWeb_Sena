import { useCallback, useEffect, useState } from 'react'
import { obtenerSupabase } from '../utils/conexion.js'
import { resumirGrupo, resultadosACsv } from '../utils/resumenGrupo.js'
import { habilidadesAReforzar } from '../data/habilidades.js'
import { PRUEBAS, getPrueba } from '../data/pruebas.js'
import HabilidadesReforzar from './HabilidadesReforzar.jsx'
import '../styles/Progreso.css'
import '../styles/Docente.css'

const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const fecha = (iso) => formatoFecha.format(new Date(iso))

// Dirección a la que vuelve el docente al confirmar su correo
const urlPanel = () => `${window.location.origin}${window.location.pathname}?docente`
const enlaceGrupo = (codigo) => `${window.location.origin}${window.location.pathname}?grupo=${codigo}`

function traducirError(error) {
  const m = error?.message ?? ''
  if (/invalid login credentials/i.test(m)) return 'Correo o contraseña incorrectos.'
  if (/email not confirmed/i.test(m)) return 'Primero confirma tu correo con el enlace que te enviamos.'
  if (/already registered|already been registered/i.test(m)) return 'Ese correo ya tiene cuenta. Inicia sesión.'
  if (/password should be at least/i.test(m)) return 'La contraseña debe tener al menos 6 caracteres.'
  if (/rate limit|too many/i.test(m)) return 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'
  if (/fetch|network/i.test(m)) return 'No se pudo conectar. Revisa tu internet.'
  return m || 'Ocurrió un error. Inténtalo de nuevo.'
}

// ---------------------------------------------------------------------
// Inicio de sesión y registro
// ---------------------------------------------------------------------
function AccesoDocente({ supabase }) {
  const [modo, setModo] = useState('entrar') // 'entrar' | 'registrar'
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState(null) // { tipo: 'error' | 'ok', texto }

  const enviar = async (e) => {
    e.preventDefault()
    setCargando(true)
    setMensaje(null)
    try {
      if (modo === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email: correo.trim(), password: clave })
        if (error) throw error
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: correo.trim(),
          password: clave,
          options: { emailRedirectTo: urlPanel() },
        })
        if (error) throw error
        if (!data.session) {
          setMensaje({ tipo: 'ok', texto: `Te enviamos un correo a ${correo.trim()}. Abre el enlace para confirmar tu cuenta y luego inicia sesión.` })
          setModo('entrar')
        }
      }
    } catch (error) {
      setMensaje({ tipo: 'error', texto: traducirError(error) })
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="docente-acceso">
      <h1>Panel docente</h1>
      <p className="docente-desc">
        Crea grupos, comparte el código con tus estudiantes y sigue sus resultados y las habilidades en las que más fallan.
      </p>

      <div className="docente-pestanas" role="tablist">
        <button role="tab" aria-selected={modo === 'entrar'} className={modo === 'entrar' ? 'activo' : ''} onClick={() => setModo('entrar')}>
          Iniciar sesión
        </button>
        <button role="tab" aria-selected={modo === 'registrar'} className={modo === 'registrar' ? 'activo' : ''} onClick={() => setModo('registrar')}>
          Crear cuenta
        </button>
      </div>

      <form className="docente-form" onSubmit={enviar}>
        <label>
          Correo
          <input type="email" value={correo} onChange={e => setCorreo(e.target.value)} autoComplete="email" required />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={clave}
            onChange={e => setClave(e.target.value)}
            autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
            minLength={6}
            required
          />
        </label>
        {mensaje && (
          <p className={mensaje.tipo === 'error' ? 'grupo-error' : 'docente-ok'} role={mensaje.tipo === 'error' ? 'alert' : 'status'}>
            {mensaje.texto}
          </p>
        )}
        <button type="submit" className="btn-grupo principal" disabled={cargando}>
          {cargando ? 'Un momento…' : modo === 'entrar' ? 'Entrar' : 'Crear cuenta'}
        </button>
      </form>
      <p className="docente-nota">
        Solo los docentes necesitan cuenta. Los estudiantes se unen con el código del grupo y su nombre, sin contraseña.
      </p>
    </div>
  )
}

// ---------------------------------------------------------------------
// Detalle de un grupo
// ---------------------------------------------------------------------
function DetalleGrupo({ supabase, grupo, onEliminado }) {
  const [resultados, setResultados] = useState(null)
  const [error, setError] = useState('')
  const [copiado, setCopiado] = useState('')
  const [confirmando, setConfirmando] = useState(false)

  const consultar = useCallback(() => supabase
    .from('resultados')
    .select('*')
    .eq('grupo_id', grupo.id)
    .order('creado_en', { ascending: false })
    .limit(2000), [supabase, grupo.id])

  const aplicar = ({ data, error }) => {
    setError(error ? traducirError(error) : '')
    if (!error) setResultados(data)
  }

  useEffect(() => {
    let activo = true
    consultar().then(r => { if (activo) aplicar(r) })
    return () => { activo = false }
  }, [consultar])

  const cargar = () => consultar().then(aplicar)

  const copiar = async (texto, que) => {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(que)
      setTimeout(() => setCopiado(''), 2000)
    } catch {
      setCopiado('')
    }
  }

  const descargarCsv = () => {
    const blob = new Blob([resultadosACsv(resultados)], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `resultados-${grupo.nombre.replace(/[^\w-]+/g, '_')}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const eliminar = async () => {
    const { error } = await supabase.from('grupos').delete().eq('id', grupo.id)
    if (error) setError(traducirError(error))
    else onEliminado(grupo.id)
  }

  const resumen = resultados ? resumirGrupo(resultados) : null
  const aReforzar = resumen ? habilidadesAReforzar(resumen.porHabilidad, { minimo: 5, limite: 5 }) : []

  return (
    <div className="docente-detalle">
      <div className="docente-codigo">
        <div>
          <div className="docente-codigo-label">Código del grupo</div>
          <div className="docente-codigo-valor">{grupo.codigo}</div>
        </div>
        <div className="docente-codigo-acciones">
          <button className="btn-grupo" onClick={() => copiar(grupo.codigo, 'codigo')}>
            {copiado === 'codigo' ? '✓ Copiado' : '📋 Copiar código'}
          </button>
          <button className="btn-grupo principal" onClick={() => copiar(enlaceGrupo(grupo.codigo), 'enlace')}>
            {copiado === 'enlace' ? '✓ Enlace copiado' : '🔗 Copiar enlace para estudiantes'}
          </button>
        </div>
        <p className="docente-nota">
          Comparte el enlace por WhatsApp o en clase. Al abrirlo, el estudiante solo escribe su nombre.
        </p>
      </div>

      {error && <p className="grupo-error" role="alert">{error}</p>}
      {!resultados && !error && <p className="docente-cargando">Cargando resultados…</p>}

      {resumen && resumen.simulacros === 0 && (
        <div className="docente-vacio">
          <span aria-hidden="true">📭</span>
          <p>Aún no hay resultados. Cuando tus estudiantes se unan y terminen un simulacro, aparecerán aquí.</p>
          <button className="btn-grupo" onClick={cargar}>🔄 Actualizar</button>
        </div>
      )}

      {resumen && resumen.simulacros > 0 && (
        <>
          <div className="docente-stats">
            <div><strong>{resumen.estudiantes.length}</strong><span>Estudiantes</span></div>
            <div><strong>{resumen.simulacros}</strong><span>Simulacros</span></div>
            <div><strong>{resumen.promedio}%</strong><span>Promedio de aciertos</span></div>
            <div>
              <strong>{resumen.promedioGlobal ?? '—'}{resumen.promedioGlobal !== null && <small>/500</small>}</strong>
              <span>Puntaje global promedio (estimado)</span>
            </div>
          </div>

          <div className="docente-barra-acciones">
            <button className="btn-grupo" onClick={cargar}>🔄 Actualizar</button>
            <button className="btn-grupo" onClick={descargarCsv}>⬇️ Descargar para Excel</button>
          </div>

          <h3 className="docente-subtitulo">Aciertos del grupo por prueba</h3>
          <div className="docente-pruebas">
            {Object.keys(PRUEBAS).map(nombre => {
              const s = resumen.porPrueba[nombre]
              const cfg = getPrueba(nombre)
              const pct = s?.total ? Math.round((s.correctas / s.total) * 100) : null
              return (
                <div className="progreso-prueba" key={nombre}>
                  <span className="progreso-prueba-nombre"><span aria-hidden="true">{cfg.icono}</span> {nombre}</span>
                  <div className="progreso-prueba-track">
                    <div className="progreso-prueba-fill" style={{ width: `${pct ?? 0}%`, background: cfg.color }} />
                  </div>
                  <span className="progreso-prueba-pct">{pct === null ? '—' : `${pct}%`}</span>
                </div>
              )
            })}
          </div>

          {aReforzar.length > 0 && (
            <div className="docente-habilidades">
              <HabilidadesReforzar
                items={aReforzar}
                titulo="Habilidades que más le cuestan al grupo"
                descripcion="Calculado con todas las respuestas del grupo (mínimo 5 preguntas por habilidad). Útil para planear refuerzos en clase."
              />
            </div>
          )}

          <h3 className="docente-subtitulo">Estudiantes</h3>
          <div className="docente-tabla-scroll">
            <table className="docente-tabla">
              <thead>
                <tr>
                  <th scope="col">Estudiante</th>
                  <th scope="col">Simulacros</th>
                  <th scope="col">Último</th>
                  <th scope="col">Promedio</th>
                  <th scope="col">Mejor</th>
                  <th scope="col">Mejor global</th>
                </tr>
              </thead>
              <tbody>
                {resumen.estudiantes.map(e => (
                  <tr key={e.nombre}>
                    <th scope="row">{e.nombre}</th>
                    <td>{e.intentos}</td>
                    <td>{e.ultimo.porcentaje}% <small>{fecha(e.ultimo.creado_en)}</small></td>
                    <td>{e.promedio}%</td>
                    <td>{e.mejor}%</td>
                    <td>{e.mejorGlobal ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="docente-subtitulo">Últimos simulacros</h3>
          <ul className="docente-ultimos">
            {resultados.slice(0, 15).map(r => (
              <li key={r.id}>
                <span className="docente-ultimos-nombre">{r.estudiante}</span>
                <span>{r.correctas}/{r.total} · {r.porcentaje}%{r.puntaje_global !== null && ` · ${r.puntaje_global}/500`}</span>
                <span className="docente-ultimos-meta">{r.modo === 'examen' ? '📝 Examen' : '💡 Estudio'} · {fecha(r.creado_en)}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="docente-peligro">
        {confirmando ? (
          <>
            <span>¿Eliminar el grupo <b>{grupo.nombre}</b> y todos sus resultados? No se puede deshacer.</span>
            <button className="btn-grupo peligro" onClick={eliminar}>Sí, eliminar</button>
            <button className="btn-grupo" onClick={() => setConfirmando(false)}>Cancelar</button>
          </>
        ) : (
          <button className="btn-grupo peligro-suave" onClick={() => setConfirmando(true)}>🗑 Eliminar grupo</button>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------
// Grupos del docente
// ---------------------------------------------------------------------
function GruposDocente({ supabase, usuario }) {
  const [grupos, setGrupos] = useState(null)
  const [seleccionado, setSeleccionado] = useState(null)
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const [creando, setCreando] = useState(false)

  useEffect(() => {
    let activo = true
    supabase.from('grupos').select('*').order('creado_en', { ascending: true }).then(({ data, error }) => {
      if (!activo) return
      if (error) {
        setError(traducirError(error))
        return
      }
      setGrupos(data)
      setSeleccionado(s => s ?? data[0]?.id ?? null)
    })
    return () => { activo = false }
  }, [supabase])

  const crear = async (e) => {
    e.preventDefault()
    const limpio = nombre.trim().replace(/\s+/g, ' ')
    if (!limpio) return
    setCreando(true)
    setError('')
    const { data, error } = await supabase.from('grupos').insert({ nombre: limpio }).select().single()
    setCreando(false)
    if (error) {
      setError(traducirError(error))
      return
    }
    setGrupos(g => [...(g ?? []), data])
    setSeleccionado(data.id)
    setNombre('')
  }

  const alEliminar = (id) => {
    const restantes = grupos.filter(g => g.id !== id)
    setGrupos(restantes)
    setSeleccionado(restantes[0]?.id ?? null)
  }

  const grupo = grupos?.find(g => g.id === seleccionado)

  return (
    <div className="docente-panel">
      <div className="docente-cabecera">
        <div>
          <h1>Panel docente</h1>
          <p className="docente-desc">Sesión iniciada como <b>{usuario.email}</b></p>
        </div>
        <button className="btn-grupo" onClick={() => supabase.auth.signOut()}>Cerrar sesión</button>
      </div>

      <div className="docente-grupos">
        {grupos?.map(g => (
          <button
            key={g.id}
            className={`docente-grupo-chip ${g.id === seleccionado ? 'activo' : ''}`}
            aria-pressed={g.id === seleccionado}
            onClick={() => setSeleccionado(g.id)}
          >
            👥 {g.nombre}
          </button>
        ))}
        <form className="docente-nuevo" onSubmit={crear}>
          <input
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            placeholder="Nombre del grupo, ej: 11-A"
            maxLength={60}
            aria-label="Nombre del nuevo grupo"
          />
          <button type="submit" className="btn-grupo principal" disabled={creando || !nombre.trim()}>
            + Crear grupo
          </button>
        </form>
      </div>

      {error && <p className="grupo-error" role="alert">{error}</p>}
      {!grupos && !error && <p className="docente-cargando">Cargando tus grupos…</p>}
      {grupos?.length === 0 && (
        <div className="docente-vacio">
          <span aria-hidden="true">👋</span>
          <p>Crea tu primer grupo (por ejemplo "11-A") para obtener un código y compartirlo con tus estudiantes.</p>
        </div>
      )}
      {grupo && <DetalleGrupo key={grupo.id} supabase={supabase} grupo={grupo} onEliminado={alEliminar} />}
    </div>
  )
}

// ---------------------------------------------------------------------
export default function PanelDocente({ onVolver }) {
  const [supabase, setSupabase] = useState(null)
  const [sesion, setSesion] = useState(undefined) // undefined = cargando

  useEffect(() => {
    let cancelar = () => {}
    let activo = true
    obtenerSupabase().then(cliente => {
      if (!activo) return
      if (!cliente) {
        setSesion(null)
        return
      }
      setSupabase(cliente)
      cliente.auth.getSession().then(({ data }) => { if (activo) setSesion(data.session) })
      const { data } = cliente.auth.onAuthStateChange((_evento, s) => { if (activo) setSesion(s) })
      cancelar = () => data.subscription.unsubscribe()
    })
    return () => { activo = false; cancelar() }
  }, [])

  // Si llegó desde el enlace de confirmación (?docente), limpiar la dirección
  useEffect(() => {
    if (sesion && /[?&]docente\b/.test(window.location.search)) {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [sesion])

  return (
    <div className="docente-page">
      <div className="container-simulacro">
        <button className="btn-volver" onClick={onVolver}>← Volver al simulacro</button>

        {sesion === undefined && <p className="docente-cargando">Cargando…</p>}
        {sesion === null && !supabase && (
          <p className="grupo-error">Esta versión de la app no tiene configurada la conexión con Supabase.</p>
        )}
        {sesion === null && supabase && <AccesoDocente supabase={supabase} />}
        {sesion && supabase && <GruposDocente supabase={supabase} usuario={sesion.user} />}
      </div>
    </div>
  )
}
