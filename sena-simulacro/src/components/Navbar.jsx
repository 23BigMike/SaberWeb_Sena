import { useState } from 'react'
import { TOTAL_PRUEBAS, TOTAL_PREGUNTAS } from '../data/resumen.js'
import '../styles/Navbar.css'
import '../styles/Docente.css'

const CLAVE_TEMA = 'saber11.tema'

function temaActual() {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro'
}

export default function Navbar({ onDocente }) {
  const [tema, setTema] = useState(temaActual)

  const alternarTema = () => {
    const nuevo = tema === 'oscuro' ? 'claro' : 'oscuro'
    document.documentElement.dataset.tema = nuevo
    try { localStorage.setItem(CLAVE_TEMA, nuevo) } catch { /* sin almacenamiento */ }
    setTema(nuevo)
  }

  return (
    <header className="navbar-simulacro">
      <div className="navbar-brand-wrapper">
        <div className="navbar-logo" aria-hidden="true">🎓</div>
        <div>
          <div className="navbar-title">Simulacro Saber 11°</div>
          <div className="navbar-subtitle">Preparación ICFES</div>
        </div>
      </div>

      <div className="navbar-badges">
        <div className="navbar-badge hide-mobile">
          <span aria-hidden="true">📚</span> {TOTAL_PRUEBAS} Pruebas
        </div>
        <div className="navbar-badge hide-mobile">
          <span aria-hidden="true">❓</span> {TOTAL_PREGUNTAS} Preguntas
        </div>
        <button
          className="navbar-badge navbar-tema"
          onClick={alternarTema}
          aria-label={tema === 'oscuro' ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={tema === 'oscuro' ? 'Modo claro' : 'Modo oscuro'}
        >
          <span aria-hidden="true">{tema === 'oscuro' ? '☀️' : '🌙'}</span>
        </button>
        {onDocente && (
          <button className="navbar-badge navbar-docente" onClick={onDocente} title="Panel para docentes" aria-label="Panel para docentes">
            <span aria-hidden="true">👩‍🏫</span> <span className="hide-mobile" aria-hidden="true">Docentes</span>
          </button>
        )}
        <div className="navbar-badge navbar-icfes-badge">
          SENA
        </div>
      </div>
    </header>
  )
}
