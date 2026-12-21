import { AUTOR, PROYECTO, CREDITO } from '../data/autor.js'
import '../styles/Footer.css'

// Pie de página con los créditos del autor. Aparece en todas las pantallas
// menos durante el simulacro (para no distraer).
export default function Footer({ onNavegar }) {
  return (
    <footer className="footer-app">
      <div className="container-simulacro footer-contenido">
        <div className="footer-marca">
          <div className="footer-logo" aria-hidden="true">🎓</div>
          <div>
            <div className="footer-nombre">{PROYECTO.nombre}</div>
            <div className="footer-desc">{PROYECTO.descripcion}</div>
          </div>
        </div>

        <nav className="footer-enlaces" aria-label="Enlaces del pie de página">
          <button type="button" onClick={() => onNavegar('home')}>Ir al inicio</button>
          <button type="button" onClick={() => onNavegar('banco')}>Banco de preguntas</button>
          <button type="button" onClick={() => onNavegar('estadisticas')}>Mis estadísticas</button>
          <button type="button" onClick={() => onNavegar('guia')}>Guía del examen</button>
          <button type="button" onClick={() => onNavegar('acerca')}>Acerca del proyecto</button>
        </nav>

        <div className="footer-autor">
          <span className="footer-etiqueta">Desarrollado por</span>
          <strong>{AUTOR.nombre}</strong>
          <span>{AUTOR.programa} · {AUTOR.grupo} · Ficha {AUTOR.ficha}</span>
          <span>{AUTOR.institucion}</span>
        </div>
      </div>
      <div className="footer-legal">
        {CREDITO} · Versión {PROYECTO.version}
      </div>
    </footer>
  )
}
