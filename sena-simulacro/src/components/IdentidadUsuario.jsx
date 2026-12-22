import { useEffect, useRef, useState } from 'react'
import { obtenerGrupo, CLAVE_GRUPO } from '../utils/grupo.js'
import { ROLES } from '../utils/permisos.js'
import { useDatos } from '../utils/useDatos.js'
import Boton from './Boton.jsx'
import '../styles/Identidad.css'

const CLAVES = [CLAVE_GRUPO]

const iniciales = (nombre) => nombre.split(/\s+/).filter(p => /^\p{L}/u.test(p)).slice(0, 2).map(p => p[0].toUpperCase()).join('') || '?'

// Quién está usando la aplicación y con qué rol. Está siempre visible en la barra
// superior, en todas las páginas, y abre las opciones de la cuenta.
export default function IdentidadUsuario({ sesion, onNavegar }) {
  const grupo = useDatos(obtenerGrupo, CLAVES)
  const [abierto, setAbierto] = useState(false)
  const [cerrando, setCerrando] = useState(false)
  const caja = useRef(null)
  const boton = useRef(null)

  // Se cierra con Escape o al hacer clic fuera
  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e) => {
      if (e.key !== 'Escape') return
      setAbierto(false)
      boton.current?.focus()
    }
    const alClic = (e) => { if (!caja.current?.contains(e.target)) setAbierto(false) }
    window.addEventListener('keydown', alTeclear)
    window.addEventListener('mousedown', alClic)
    return () => {
      window.removeEventListener('keydown', alTeclear)
      window.removeEventListener('mousedown', alClic)
    }
  }, [abierto])

  const { usuario, perfil, cargando } = sesion ?? {}
  if (cargando && !usuario) {
    return <div className="identidad identidad-boton" role="status"><span className="btn-indicador" aria-hidden="true" /> Comprobando…</div>
  }

  const quien = usuario
    ? { nombre: perfil?.nombre ?? usuario.email, rol: ROLES[perfil?.rol]?.nombre ?? 'Cuenta sin perfil', detalle: usuario.email }
    : grupo
      ? { nombre: grupo.estudiante, rol: ROLES.estudiante.nombre, detalle: `Grupo ${grupo.grupo}` }
      : { nombre: 'Invitado', rol: ROLES.estudiante.nombre, detalle: 'Sin cuenta ni grupo: tu progreso se guarda en este navegador.' }

  const ir = (destino) => {
    setAbierto(false)
    onNavegar(destino)
  }
  const salir = async () => {
    setCerrando(true)
    await sesion.cerrarSesion()
    setCerrando(false)
    setAbierto(false)
  }

  return (
    <div className="identidad" ref={caja}>
      <button
        type="button"
        ref={boton}
        className="identidad-boton"
        onClick={() => setAbierto(a => !a)}
        aria-expanded={abierto}
        aria-controls="panel-identidad"
        aria-label={`Usuario: ${quien.nombre}. Rol: ${quien.rol}. Opciones de la cuenta`}
        title={`${quien.nombre} · ${quien.rol}`}
      >
        <span className="identidad-avatar" aria-hidden="true">{iniciales(quien.nombre)}</span>
        <span className="identidad-texto">
          <span className="identidad-nombre">{quien.nombre}</span>
          <span className="identidad-rol">{quien.rol}</span>
        </span>
      </button>

      {abierto && (
        <div className="identidad-panel" id="panel-identidad" role="group" aria-label="Opciones de la cuenta">
          <strong className="identidad-panel-nombre">{quien.nombre}</strong>
          <span className="identidad-panel-rol">{quien.rol}</span>
          <span className="identidad-panel-detalle">{quien.detalle}</span>
          {usuario && grupo && (
            <span className="identidad-panel-detalle">
              Los simulacros de este navegador se envían como <b>{grupo.estudiante}</b> (grupo {grupo.grupo}).
            </span>
          )}
          <div className="identidad-panel-acciones">
            {usuario && onNavegar && <Boton tamano="pequeno" onClick={() => ir('docente')}>👥 Mis grupos</Boton>}
            {usuario && onNavegar && <Boton tamano="pequeno" onClick={() => ir('cuenta')}>👤 Mi cuenta</Boton>}
            {!usuario && onNavegar && <Boton tamano="pequeno" onClick={() => ir('grupo')}>{grupo ? '👥 Ver mi grupo' : '👥 Unirme a un grupo'}</Boton>}
            {!usuario && onNavegar && <Boton tamano="pequeno" onClick={() => ir('docente')}>👩‍🏫 Soy docente</Boton>}
            {usuario && <Boton variante="peligro-suave" tamano="pequeno" cargando={cerrando} onClick={salir}>Cerrar sesión</Boton>}
          </div>
        </div>
      )}
    </div>
  )
}
