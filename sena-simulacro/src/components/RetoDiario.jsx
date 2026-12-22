import { obtenerRetos, retoDeHoy, rachaDeRetos, PREGUNTAS_POR_RETO, CLAVE_RETOS } from '../utils/retoDiario.js'
import { useDatos } from '../utils/useDatos.js'
import Boton from './Boton.jsx'
import '../styles/RetoDiario.css'

const CLAVES = [CLAVE_RETOS]

// Tarjeta del reto del día en la portada
export default function RetoDiario({ onEmpezar }) {
  const retos = useDatos(obtenerRetos, CLAVES)
  const hoy = retoDeHoy(retos)
  const racha = rachaDeRetos(retos)

  return (
    <section className="reto-diario" aria-labelledby="titulo-reto">
      <div className="container-simulacro">
        <div className={`reto-card ${hoy ? 'completado' : ''}`}>
          <div className="reto-icono" aria-hidden="true">{hoy ? '🏅' : '🎯'}</div>
          <div className="reto-info">
            <h2 id="titulo-reto">Reto del día</h2>
            {hoy ? (
              <p>¡Completado! Acertaste <strong>{hoy.correctas} de {hoy.total}</strong>. Vuelve mañana por un reto nuevo.</p>
            ) : (
              <p>{PREGUNTAS_POR_RETO} preguntas, una de cada prueba. Son las mismas para todos hoy: compara con tus compañeros.</p>
            )}
            {racha.actual > 0 && <span className="reto-racha">🔥 {racha.actual} {racha.actual === 1 ? 'día' : 'días'} seguidos con el reto</span>}
          </div>
          <Boton variante="acento" onClick={onEmpezar}>
            {hoy ? 'Repetir reto' : 'Empezar reto'}
          </Boton>
        </div>
      </div>
    </section>
  )
}
