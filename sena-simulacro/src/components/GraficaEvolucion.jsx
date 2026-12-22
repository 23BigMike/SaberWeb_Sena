import { useState } from 'react'

const ANCHO = 640
const ALTO = 220
const M = { arriba: 16, derecha: 16, abajo: 28, izquierda: 36 }
const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' })
const formatoCompleto = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

// Línea con el porcentaje de cada simulacro (del más antiguo al más reciente)
// y una línea de referencia con la meta del estudiante.
export default function GraficaEvolucion({ intentos, metaPorcentaje }) {
  const [activo, setActivo] = useState(null)
  const ancho = ANCHO - M.izquierda - M.derecha
  const alto = ALTO - M.arriba - M.abajo
  const n = intentos.length
  const x = i => M.izquierda + (n === 1 ? ancho / 2 : (i / (n - 1)) * ancho)
  const y = v => M.arriba + alto - (v / 100) * alto
  const puntos = intentos.map((it, i) => [x(i), y(it.porcentaje)])
  const linea = puntos.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(' ')
  const ultimo = intentos[n - 1]
  const anchoZona = n === 1 ? ancho : ancho / (n - 1)
  const marcas = n <= 6 ? intentos.map((_, i) => i) : [0, Math.floor((n - 1) / 2), n - 1]

  return (
    <div className="grafica-evolucion">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img"
        aria-label={`Evolución de ${n} simulacros. Último: ${ultimo.porcentaje} %. Meta: ${metaPorcentaje} %.`}
        onMouseLeave={() => setActivo(null)}>
        {/* Cuadrícula discreta */}
        {[0, 50, 100].map(v => (
          <g key={v}>
            <line x1={M.izquierda} x2={ANCHO - M.derecha} y1={y(v)} y2={y(v)} className="gr-cuadricula" />
            <text x={M.izquierda - 8} y={y(v) + 4} className="gr-eje" textAnchor="end">{v}%</text>
          </g>
        ))}

        {/* Meta */}
        <line x1={M.izquierda} x2={ANCHO - M.derecha} y1={y(metaPorcentaje)} y2={y(metaPorcentaje)} className="gr-meta" />
        <text x={ANCHO - M.derecha} y={y(metaPorcentaje) - 6} className="gr-meta-texto" textAnchor="end">Meta {metaPorcentaje}%</text>

        {/* Fechas */}
        {marcas.map(i => (
          <text key={i} x={x(i)} y={ALTO - 8} className="gr-eje"
            textAnchor={n === 1 ? 'middle' : i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>
            {formatoFecha.format(new Date(intentos[i].fecha))}
          </text>
        ))}

        {/* Guía vertical del punto activo */}
        {activo !== null && (
          <line x1={puntos[activo][0]} x2={puntos[activo][0]} y1={M.arriba} y2={M.arriba + alto} className="gr-guia" />
        )}

        <path d={linea} className="gr-linea" />
        {puntos.map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r={activo === i || i === n - 1 ? 5 : 3.5} className="gr-punto" />
        ))}

        {/* Último valor, con etiqueta directa */}
        <text x={puntos[n - 1][0]} y={puntos[n - 1][1] - 10} className="gr-valor"
          textAnchor={n === 1 ? 'middle' : 'end'}>{ultimo.porcentaje}%</text>

        {/* Zonas de interacción más grandes que los puntos */}
        {puntos.map(([px], i) => (
          <rect key={i} x={px - anchoZona / 2} y={M.arriba} width={anchoZona} height={alto}
            fill="transparent" onMouseEnter={() => setActivo(i)} onFocus={() => setActivo(i)}
            onBlur={() => setActivo(null)} tabIndex={0} role="img"
            aria-label={`${formatoCompleto.format(new Date(intentos[i].fecha))}: ${intentos[i].porcentaje} %`} />
        ))}
      </svg>

      {activo !== null && (
        <div className="gr-tooltip" style={{ left: `${(puntos[activo][0] / ANCHO) * 100}%` }} role="status">
          <strong>{intentos[activo].porcentaje}%</strong> · {intentos[activo].correctas}/{intentos[activo].total} correctas
          {typeof intentos[activo].global === 'number' && <> · {intentos[activo].global}/500</>}
          <span>{formatoCompleto.format(new Date(intentos[activo].fecha))}</span>
        </div>
      )}
    </div>
  )
}
