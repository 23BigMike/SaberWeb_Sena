import { evaluarLogros, calcularRacha } from '../utils/logros.js'
import '../styles/Logros.css'

// Racha de práctica y logros desbloqueados, dentro de "Tu progreso"
export default function Logros({ historial }) {
  const logros = evaluarLogros(historial)
  const racha = calcularRacha(historial)
  const obtenidos = logros.filter(l => l.obtenido).length

  return (
    <div className="logros">
      <div className="racha" aria-label="Racha de práctica">
        <div className="racha-item">
          <span className="racha-num">🔥 {racha.actual}</span>
          <span className="racha-label">{racha.actual === 1 ? 'día seguido' : 'días seguidos'}</span>
        </div>
        <div className="racha-item">
          <span className="racha-num">{racha.mejor}</span>
          <span className="racha-label">Mejor racha</span>
        </div>
        <div className="racha-item">
          <span className="racha-num">{racha.diasPracticados}</span>
          <span className="racha-label">Días practicados</span>
        </div>
      </div>

      <div className="progreso-subtitulo">
        Logros <span className="logros-conteo">{obtenidos} de {logros.length}</span>
      </div>
      <ul className="logros-grid">
        {logros.map(l => (
          <li
            key={l.clave}
            className={`logro ${l.obtenido ? 'obtenido' : ''}`}
            title={l.desc}
          >
            <span className="logro-icono" aria-hidden="true">{l.obtenido ? l.icono : '🔒'}</span>
            <span className="logro-titulo">{l.titulo}</span>
            <span className="logro-desc">{l.desc}</span>
            {!l.obtenido && l.meta > 1 && (
              <span className="logro-barra" role="img" aria-label={`Avance ${l.valor} de ${l.meta}`}>
                <span style={{ width: `${(l.valor / l.meta) * 100}%` }} />
              </span>
            )}
            <span className="sr-only">{l.obtenido ? 'Obtenido' : `Pendiente: ${l.valor} de ${l.meta}`}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
