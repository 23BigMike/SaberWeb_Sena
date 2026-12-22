import { useState } from 'react'
import '../styles/Navbar.css'
import Ajustes from './Ajustes.jsx'
import IdentidadUsuario from './IdentidadUsuario.jsx'

const CLAVE_TEMA = 'saber11.tema'

function temaActual() {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro'
}

// sesion: resultado de useSesion(), o null si la app no tiene Supabase configurado
export default function Navbar({ onDocente, onNavegar, pagina, onAtajos, sesion = null }) {
  const [tema, setTema] = useState(temaActual)

  const alternarTema = () => {
    const nuevo = tema === 'oscuro' ? 'claro' : 'oscuro'
    document.documentElement.dataset.tema = nuevo
    try { localStorage.setItem(CLAVE_TEMA, nuevo) } catch { /* sin almacenamiento */ }
    setTema(nuevo)
  }

  return (
    <header className="navbar-simulacro">
      <div
        className={`navbar-brand-wrapper ${onNavegar ? 'clicable' : ''}`}
        onClick={onNavegar ? () => onNavegar('home') : undefined}
        title={onNavegar ? 'Ir al inicio' : undefined}
      >
        <div className="navbar-logo" aria-hidden="true">🎓</div>
        <div>
          <div className="navbar-title">Simulacro Saber 11°</div>
          <div className="navbar-subtitle">Preparación ICFES</div>
        </div>
      </div>

      <div className="navbar-badges">
        <Ajustes onAtajos={onAtajos} />
        <button
          className="navbar-badge navbar-tema"
          onClick={alternarTema}
          aria-label={tema === 'oscuro' ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={tema === 'oscuro' ? 'Modo claro' : 'Modo oscuro'}
        >
          <span aria-hidden="true">{tema === 'oscuro' ? '☀️' : '🌙'}</span>
        </button>
        {onNavegar && (
          <>
            <button
              className={`navbar-badge navbar-enlace ${pagina === 'banco' ? 'activo' : ''}`}
              onClick={() => onNavegar('banco')}
              aria-current={pagina === 'banco' ? 'page' : undefined}
              title="Banco de preguntas"
              aria-label="Banco de preguntas"
            >
              <span aria-hidden="true">📖</span> <span className="hide-mobile" aria-hidden="true">Banco</span>
            </button>
            <button
              className={`navbar-badge navbar-enlace ${pagina === 'estadisticas' ? 'activo' : ''}`}
              onClick={() => onNavegar('estadisticas')}
              aria-current={pagina === 'estadisticas' ? 'page' : undefined}
              title="Mis estadísticas"
              aria-label="Mis estadísticas"
            >
              <span aria-hidden="true">📊</span> <span className="hide-mobile" aria-hidden="true">Estadísticas</span>
            </button>
            <button
              className={`navbar-badge navbar-enlace ${pagina === 'acerca' ? 'activo' : ''}`}
              onClick={() => onNavegar('acerca')}
              aria-current={pagina === 'acerca' ? 'page' : undefined}
              title="Acerca del proyecto"
              aria-label="Acerca del proyecto"
            >
              <span aria-hidden="true">ℹ️</span> <span className="hide-mobile" aria-hidden="true">Acerca</span>
            </button>
          </>
        )}
        {onDocente && !sesion?.usuario && (
          <button className="navbar-badge navbar-docente" onClick={onDocente} title="Panel para docentes" aria-label="Panel para docentes">
            <span aria-hidden="true">👩‍🏫</span> <span className="hide-mobile" aria-hidden="true">Docentes</span>
          </button>
        )}
        {sesion && <IdentidadUsuario sesion={sesion} onNavegar={onNavegar} />}
        <div className="navbar-badge navbar-icfes-badge">
          SENA
        </div>
      </div>
    </header>
  )
}
