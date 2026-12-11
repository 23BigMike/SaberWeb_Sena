// Recursos.jsx — Tablas y gráficas que acompañan algunas preguntas.
//
// En una pregunta se describen así:
//   tabla:   { titulo, encabezados: ['Año', 'Ventas'], filas: [['2020', 15], ['2021', 20]] }
//   grafica: { tipo: 'barras' | 'lineas', titulo, etiquetas: ['2020', '2021'],
//              series: [{ nombre: 'Ventas', valores: [15, 20] }], unidad: '%', ejeY: 'Millones' }
import '../styles/Recursos.css'

const COLORES = ['#2657a8', '#f5a623', '#16a085', '#e74c3c']

function formatear(valor, unidad = '') {
  const texto = typeof valor === 'number' ? valor.toLocaleString('es-CO') : valor
  return unidad ? `${texto}${unidad === '%' ? '' : ' '}${unidad}` : texto
}

export function Tabla({ tabla }) {
  return (
    <figure className="recurso">
      {tabla.titulo && <figcaption className="recurso-titulo">{tabla.titulo}</figcaption>}
      <div className="recurso-tabla-scroll">
        <table className="recurso-tabla">
          <thead>
            <tr>{tabla.encabezados.map(h => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {tabla.filas.map((fila, i) => (
              <tr key={i}>
                {fila.map((celda, j) => j === 0
                  ? <th key={j} scope="row">{celda}</th>
                  : <td key={j}>{typeof celda === 'number' ? celda.toLocaleString('es-CO') : celda}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export function Grafica({ grafica }) {
  const { tipo = 'barras', titulo, etiquetas, series, unidad = '', ejeY } = grafica
  const ancho = 560
  const alto = 260
  const m = { arriba: 24, derecha: 16, abajo: 44, izquierda: 52 }
  const areaAncho = ancho - m.izquierda - m.derecha
  const areaAlto = alto - m.arriba - m.abajo

  const todos = series.flatMap(s => s.valores)
  const maximo = Math.max(...todos, 0)
  // Escala "redonda" para el eje Y
  const paso = (() => {
    const bruto = maximo / 4 || 1
    const potencia = 10 ** Math.floor(Math.log10(bruto))
    return [1, 2, 2.5, 5, 10].map(f => f * potencia).find(p => p >= bruto)
  })()
  const tope = paso * Math.ceil(maximo / paso || 1)
  const marcas = Array.from({ length: Math.round(tope / paso) + 1 }, (_, i) => i * paso)

  const y = v => m.arriba + areaAlto - (v / tope) * areaAlto
  const anchoGrupo = areaAncho / etiquetas.length
  const xCentro = i => m.izquierda + anchoGrupo * i + anchoGrupo / 2

  // Descripción en texto para lectores de pantalla
  const descripcion = series.map(s =>
    `${s.nombre}: ${etiquetas.map((e, i) => `${e} ${formatear(s.valores[i], unidad)}`).join(', ')}`
  ).join('. ')

  return (
    <figure className="recurso">
      {titulo && <figcaption className="recurso-titulo">{titulo}</figcaption>}
      <svg className="recurso-grafica" viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={`${titulo ?? 'Gráfica'}. ${descripcion}`}>
        {/* Líneas guía y eje Y */}
        {marcas.map(v => (
          <g key={v}>
            <line x1={m.izquierda} x2={ancho - m.derecha} y1={y(v)} y2={y(v)} className="grafica-guia" />
            <text x={m.izquierda - 8} y={y(v)} className="grafica-eje" textAnchor="end" dominantBaseline="middle">
              {formatear(v)}
            </text>
          </g>
        ))}
        {ejeY && (
          <text x={12} y={m.arriba + areaAlto / 2} className="grafica-eje" textAnchor="middle" transform={`rotate(-90 12 ${m.arriba + areaAlto / 2})`}>
            {ejeY}
          </text>
        )}

        {/* Datos */}
        {tipo === 'barras' && series.map((s, si) => {
          const anchoBarra = Math.min(48, (anchoGrupo * 0.7) / series.length)
          return s.valores.map((v, i) => {
            const x = xCentro(i) - (anchoBarra * series.length) / 2 + anchoBarra * si
            return (
              <g key={`${si}-${i}`}>
                <rect x={x} y={y(v)} width={anchoBarra - 2} height={y(0) - y(v)} rx="3" fill={COLORES[si % COLORES.length]} />
                <text x={x + (anchoBarra - 2) / 2} y={y(v) - 5} className="grafica-valor" textAnchor="middle">
                  {formatear(v, unidad)}
                </text>
              </g>
            )
          })
        })}

        {tipo === 'lineas' && series.map((s, si) => (
          <g key={si}>
            <polyline
              points={s.valores.map((v, i) => `${xCentro(i)},${y(v)}`).join(' ')}
              fill="none"
              stroke={COLORES[si % COLORES.length]}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {s.valores.map((v, i) => (
              <g key={i}>
                <circle cx={xCentro(i)} cy={y(v)} r="4" fill={COLORES[si % COLORES.length]} />
                <text x={xCentro(i)} y={y(v) - 9} className="grafica-valor" textAnchor="middle">
                  {formatear(v, unidad)}
                </text>
              </g>
            ))}
          </g>
        ))}

        {/* Eje X */}
        <line x1={m.izquierda} x2={ancho - m.derecha} y1={y(0)} y2={y(0)} className="grafica-base" />
        {etiquetas.map((e, i) => (
          <text key={e} x={xCentro(i)} y={alto - m.abajo + 18} className="grafica-eje" textAnchor="middle">{e}</text>
        ))}
      </svg>

      {series.length > 1 && (
        <div className="grafica-leyenda">
          {series.map((s, si) => (
            <span key={s.nombre}>
              <i style={{ background: COLORES[si % COLORES.length] }} aria-hidden="true" /> {s.nombre}
            </span>
          ))}
        </div>
      )}
    </figure>
  )
}

export default function Recursos({ pregunta }) {
  if (!pregunta.tabla && !pregunta.grafica) return null
  return (
    <div className="recursos">
      {pregunta.tabla && <Tabla tabla={pregunta.tabla} />}
      {pregunta.grafica && <Grafica grafica={pregunta.grafica} />}
    </div>
  )
}
