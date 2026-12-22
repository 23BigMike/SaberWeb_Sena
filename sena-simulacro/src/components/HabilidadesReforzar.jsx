import { getPrueba, textoDePrueba } from '../data/pruebas.js'
import Boton from './Boton.jsx'
import '../styles/HabilidadesReforzar.css'

// Lista de habilidades con menos aciertos, con un consejo y un botón para practicarlas.
// items: resultado de habilidadesAReforzar()
export default function HabilidadesReforzar({ items, onPracticar, titulo = 'Habilidades a reforzar', descripcion }) {
  if (!items.length) return null

  return (
    <div className="habilidades">
      <div className="habilidades-titulo">
        <span aria-hidden="true">🧭</span> {titulo}
      </div>
      {descripcion && <p className="habilidades-desc">{descripcion}</p>}

      <ul className="habilidades-lista">
        {items.map(h => {
          const cfg = getPrueba(h.prueba)
          return (
            <li className="habilidad" key={h.clave}>
              <div className="habilidad-cabecera">
                <span className="habilidad-icono" style={{ background: cfg.bg }} aria-hidden="true">{cfg.icono}</span>
                <div className="habilidad-info">
                  <div className="habilidad-nombre">{h.nombre}</div>
                  <div className="habilidad-prueba">{h.prueba} · {h.correctas} de {h.total} correctas</div>
                </div>
                <div className="habilidad-pct" style={{ color: textoDePrueba(cfg) }}>{h.porcentaje}%</div>
              </div>
              <div
                className="habilidad-barra"
                role="meter"
                aria-label={`Aciertos en ${h.nombre}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={h.porcentaje}
              >
                <div style={{ width: `${Math.max(h.porcentaje, 3)}%`, background: cfg.color }} />
              </div>
              <p className="habilidad-consejo"><strong>Consejo:</strong> {h.consejo}</p>
              {onPracticar && (
                <Boton tamano="pequeno" className="habilidad-practicar" onClick={() => onPracticar(h)}>
                  <span aria-hidden="true">🎯</span> Practicar esta habilidad
                </Boton>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
