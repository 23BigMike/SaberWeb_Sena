import { useCallback, useEffect, useState } from 'react'
import { crearGrupo, eliminarGrupo, listarGrupos, listarResultados } from '../utils/docente.js'
import { puede } from '../utils/permisos.js'
import { MAXIMO_NOMBRE, traducirError, validarNombreGrupo } from '../utils/validaciones.js'
import { useFormulario } from '../utils/useFormulario.js'
import { resumirGrupo, resultadosACsv } from '../utils/resumenGrupo.js'
import { habilidadesAReforzar } from '../data/habilidades.js'
import { PRUEBAS, getPrueba } from '../data/pruebas.js'
import { HAY_SUPABASE } from '../utils/conexion.js'
import HabilidadesReforzar from './HabilidadesReforzar.jsx'
import AccesoDocente from './AccesoDocente.jsx'
import MiCuenta from './MiCuenta.jsx'
import NuevaClave from './NuevaClave.jsx'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'
import '../styles/Progreso.css'
import '../styles/Docente.css'

const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const fecha = (iso) => formatoFecha.format(new Date(iso))
const enlaceGrupo = (codigo) => `${window.location.origin}${window.location.pathname}?grupo=${codigo}`

// ---------------------------------------------------------------------
// Detalle de un grupo
// ---------------------------------------------------------------------
function DetalleGrupo({ supabase, grupo, onEliminado }) {
  const [resultados, setResultados] = useState(null)
  const [error, setError] = useState('')
  const [copiado, setCopiado] = useState('')
  const [confirmando, setConfirmando] = useState(false)
  const [ocupado, setOcupado] = useState('') // 'cargar' | 'eliminar'

  const consultar = useCallback(() => listarResultados(supabase, grupo.id).then(
    data => { setError(''); setResultados(data) },
    e => setError(traducirError(e)),
  ), [supabase, grupo.id])

  useEffect(() => { consultar() }, [consultar])

  const cargar = async () => {
    setOcupado('cargar')
    await consultar()
    setOcupado('')
  }

  const copiar = async (texto, que) => {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(que)
      setTimeout(() => setCopiado(''), 2000)
    } catch {
      setError('El navegador no permitió copiar. Selecciona el código y cópialo a mano.')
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
    setOcupado('eliminar')
    try {
      await eliminarGrupo(supabase, grupo.id)
      onEliminado(grupo.id)
    } catch (e) {
      setOcupado('')
      setError(traducirError(e))
    }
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
          <Boton onClick={() => copiar(grupo.codigo, 'codigo')}>
            {copiado === 'codigo' ? '✓ Copiado' : '📋 Copiar código'}
          </Boton>
          <Boton variante="primario" onClick={() => copiar(enlaceGrupo(grupo.codigo), 'enlace')}>
            {copiado === 'enlace' ? '✓ Enlace copiado' : '🔗 Copiar enlace para estudiantes'}
          </Boton>
        </div>
        <p className="docente-nota">
          Comparte el enlace por WhatsApp o en clase. Al abrirlo, el estudiante solo escribe su nombre.
        </p>
      </div>

      {error && <Aviso tipo="error">{error} <Boton variante="texto" onClick={cargar}>Reintentar</Boton></Aviso>}
      {!resultados && !error && <Cargando>Cargando resultados…</Cargando>}

      {resumen && resumen.simulacros === 0 && (
        <div className="docente-vacio">
          <span aria-hidden="true">📭</span>
          <p>Aún no hay resultados. Cuando tus estudiantes se unan y terminen un simulacro, aparecerán aquí.</p>
          <Boton cargando={ocupado === 'cargar'} onClick={cargar}>🔄 Actualizar</Boton>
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
            <Boton cargando={ocupado === 'cargar'} onClick={cargar}>🔄 Actualizar</Boton>
            <Boton onClick={descargarCsv}>⬇️ Descargar para Excel</Boton>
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
          <div className="tabla-scroll">
            <table className="tabla">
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
            <Boton variante="peligro" cargando={ocupado === 'eliminar'} onClick={eliminar}>Sí, eliminar</Boton>
            <Boton onClick={() => setConfirmando(false)}>Cancelar</Boton>
          </>
        ) : (
          <Boton variante="peligro-suave" onClick={() => setConfirmando(true)}>🗑 Eliminar grupo</Boton>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------
// Grupos del docente
// ---------------------------------------------------------------------
function GruposDocente({ supabase }) {
  const [grupos, setGrupos] = useState(null)
  const [seleccionado, setSeleccionado] = useState(null)
  const [error, setError] = useState('')
  const f = useFormulario({ nombre: '' }, v => ({ nombre: validarNombreGrupo(v.nombre, grupos ?? []) }))

  const cargar = useCallback(() => listarGrupos(supabase).then(
    data => {
      setError('')
      setGrupos(data)
      setSeleccionado(s => (data.some(g => g.id === s) ? s : data[0]?.id ?? null))
    },
    e => setError(traducirError(e)),
  ), [supabase])

  useEffect(() => { cargar() }, [cargar])

  const crear = f.alEnviar(async ({ nombre }) => {
    setError('')
    try {
      const nuevo = await crearGrupo(supabase, nombre)
      setGrupos(g => [...(g ?? []), nuevo])
      setSeleccionado(nuevo.id)
      f.reiniciar()
    } catch (e) {
      // Lo creó en otra pestaña: se muestra junto al campo y se actualiza la lista
      if (e.code === '23505') {
        f.ponerErrores({ nombre: 'Ya tienes un grupo con ese nombre.' })
        cargar()
      } else setError(traducirError(e))
    }
  })

  const alEliminar = (id) => {
    const restantes = grupos.filter(g => g.id !== id)
    setGrupos(restantes)
    setSeleccionado(restantes[0]?.id ?? null)
  }

  const grupo = grupos?.find(g => g.id === seleccionado)

  return (
    <>
      <div className="docente-grupos">
        {grupos?.map(g => (
          <button
            type="button"
            key={g.id}
            className={`docente-grupo-chip ${g.id === seleccionado ? 'activo' : ''}`}
            aria-pressed={g.id === seleccionado}
            onClick={() => setSeleccionado(g.id)}
          >
            👥 {g.nombre}
          </button>
        ))}
        <form className="docente-nuevo" onSubmit={crear} noValidate>
          <Campo etiqueta="Nombre del nuevo grupo" {...f.campo('nombre')} placeholder="Ej: 11-A" maxLength={MAXIMO_NOMBRE} required />
          <Boton type="submit" variante="primario" cargando={f.enviando} disabled={!grupos}>+ Crear grupo</Boton>
        </form>
      </div>

      {error && <Aviso tipo="error">{error} <Boton variante="texto" onClick={cargar}>Reintentar</Boton></Aviso>}
      {!grupos && !error && <Cargando>Cargando tus grupos…</Cargando>}
      {grupos?.length === 0 && (
        <div className="docente-vacio">
          <span aria-hidden="true">👋</span>
          <p>Crea tu primer grupo (por ejemplo "11-A") para obtener un código y compartirlo con tus estudiantes.</p>
        </div>
      )}
      {grupo && <DetalleGrupo key={grupo.id} supabase={supabase} grupo={grupo} onEliminado={alEliminar} />}
    </>
  )
}

function Cargando({ children }) {
  return <p className="cargando" role="status"><span className="btn-indicador" aria-hidden="true" /> {children}</p>
}

// ---------------------------------------------------------------------
// sesion: resultado de useSesion(). seccion: 'grupos' | 'cuenta'
export default function PanelDocente({ sesion, seccion = 'grupos', onSeccion, onVolver }) {
  const { supabase, usuario, perfil, error, cargando, aviso, recuperando, reintentar, cerrarSesion, terminarRecuperacion, actualizarPerfil } = sesion
  const [claveCambiada, setClaveCambiada] = useState(false)

  // Si llegó desde el enlace de confirmación (?docente), limpiar la dirección
  useEffect(() => {
    if (usuario && /[?&]docente\b/.test(window.location.search)) {
      window.history.replaceState(null, '', `${window.location.pathname}?pagina=docente`)
    }
  }, [usuario])

  let contenido
  if (!HAY_SUPABASE) {
    contenido = <Aviso tipo="error">Esta versión de la app no tiene configurada la conexión con Supabase.</Aviso>
  } else if (cargando) {
    contenido = <Cargando>Comprobando tu sesión…</Cargando>
  } else if (!supabase) {
    contenido = <Aviso tipo="error">No se pudo conectar. Revisa tu internet y vuelve a abrir el panel.</Aviso>
  } else if (!usuario) {
    contenido = <AccesoDocente supabase={supabase} aviso={aviso} />
  } else if (recuperando) {
    contenido = (
      <NuevaClave
        supabase={supabase}
        usuario={usuario}
        onListo={() => { setClaveCambiada(true); terminarRecuperacion() }}
        onCancelar={() => cerrarSesion()}
      />
    )
  } else if (!perfil) {
    contenido = (
      <Aviso tipo="error">
        {error} <Boton variante="texto" onClick={reintentar}>Reintentar</Boton>
      </Aviso>
    )
  } else if (!puede(perfil, 'administrar-grupos')) {
    contenido = (
      <Aviso tipo="error">
        No tienes permisos para realizar esta operación: tu cuenta está suspendida. Escribe al administrador de la aplicación.{' '}
        <Boton variante="texto" onClick={() => cerrarSesion()}>Cerrar sesión</Boton>
      </Aviso>
    )
  } else {
    contenido = (
      <div className="docente-panel">
        <div className="docente-cabecera">
          <div>
            <h1>Panel docente</h1>
            <p className="docente-desc"><b>{perfil.nombre}</b> · {usuario.email}</p>
          </div>
          <Boton onClick={() => cerrarSesion()}>Cerrar sesión</Boton>
        </div>
        {claveCambiada && <Aviso tipo="exito">Contraseña actualizada. Úsala la próxima vez que inicies sesión.</Aviso>}
        <div className="docente-pestanas" role="tablist" aria-label="Secciones del panel">
          <button type="button" role="tab" aria-selected={seccion === 'grupos'} className={seccion === 'grupos' ? 'activo' : ''} onClick={() => onSeccion('grupos')}>
            Mis grupos
          </button>
          <button type="button" role="tab" aria-selected={seccion === 'cuenta'} className={seccion === 'cuenta' ? 'activo' : ''} onClick={() => onSeccion('cuenta')}>
            Mi cuenta
          </button>
        </div>
        {seccion === 'cuenta'
          ? <MiCuenta supabase={supabase} usuario={usuario} perfil={perfil} onPerfil={actualizarPerfil} />
          : <GruposDocente key={usuario.id} supabase={supabase} />}
      </div>
    )
  }

  return (
    <div className="docente-page">
      <div className="container-simulacro">
        <Boton variante="texto" className="btn-volver" onClick={onVolver}>← Volver al inicio</Boton>
        {contenido}
      </div>
    </div>
  )
}
