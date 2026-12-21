import { useState } from 'react'
import questions from '../data/questions.js'
import { PRUEBAS, getPrueba, DIFICULTADES } from '../data/pruebas.js'
import { HABILIDADES } from '../data/habilidades.js'
import { obtenerHistorial, resumirHistorial, CLAVE_HISTORIAL } from '../utils/historial.js'
import { obtenerSeguimiento, coberturaBanco, aciertosPorDificultad, CLAVE_SEGUIMIENTO } from '../utils/seguimiento.js'
import { obtenerMarcadas, CLAVE_MARCADAS } from '../utils/marcadas.js'
import { obtenerPreferencias, guardarPreferencias, CLAVE_PREFERENCIAS } from '../utils/preferencias.js'
import { calcularRacha } from '../utils/logros.js'
import { useDatos } from '../utils/useDatos.js'
import GraficaEvolucion from './GraficaEvolucion.jsx'
import RespaldoProgreso from './RespaldoProgreso.jsx'
import { AUTOR, PROYECTO } from '../data/autor.js'
import '../styles/Banco.css'
import '../styles/Estadisticas.css'

const CLAVES = [CLAVE_HISTORIAL, CLAVE_SEGUIMIENTO, CLAVE_MARCADAS, CLAVE_PREFERENCIAS]
const leerTodo = () => ({
  historial: obtenerHistorial(),
  seguimiento: obtenerSeguimiento(),
  marcadas: obtenerMarcadas(),
  preferencias: obtenerPreferencias(),
})
const pct = s => (s?.total ? Math.round((s.correctas / s.total) * 100) : null)
const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

// Barra horizontal con su etiqueta y su valor (un solo color: la identidad la da el texto)
function Barra({ etiqueta, valor, detalle, accion }) {
  return (
    <div className="est-barra">
      <span className="est-barra-etiqueta">{etiqueta}</span>
      <span className="est-barra-track" aria-hidden="true">
        <span className="est-barra-fill" style={{ width: `${Math.max(valor ?? 0, valor ? 2 : 0)}%` }} />
      </span>
      <span className="est-barra-valor">{valor === null ? '—' : `${valor}%`}</span>
      {detalle && <span className="est-barra-detalle">{detalle}</span>}
      {accion}
    </div>
  )
}

export default function Estadisticas({ onVolver, onIniciar, onPracticar, onRepasoInteligente, onPracticarMarcadas }) {
  const { historial, seguimiento, marcadas, preferencias } = useDatos(leerTodo, CLAVES)
  const [verTabla, setVerTabla] = useState(false)
  const resumen = resumirHistorial(historial)
  const cobertura = coberturaBanco(questions, seguimiento)
  const porDificultad = aciertosPorDificultad(questions, seguimiento)
  const racha = calcularRacha(historial)
  const metaPorcentaje = Math.round(preferencias.meta / 5)

  if (!resumen) {
    return (
      <div className="banco-page">
        <div className="container-simulacro">
          <button className="banco-volver" onClick={onVolver}>← Volver al inicio</button>
          <h1 className="section-title banco-titulo">📊 Mis estadísticas</h1>
          <div className="banco-vacio est-vacio">
            <p>Aún no tienes simulacros. Haz el primero y aquí verás tu evolución, tus habilidades y tu avance en el banco.</p>
            <button className="btn-start-main" onClick={onIniciar}>🚀 Hacer mi primer simulacro</button>
            <RespaldoProgreso hayHistorial={false} />
          </div>
        </div>
      </div>
    )
  }

  const evolucion = [...historial].slice(0, 20).reverse()
  const ultimoGlobal = historial.find(i => typeof i.global === 'number')?.global ?? null
  const habilidades = Object.entries(resumen.porHabilidad)
    .filter(([clave, s]) => HABILIDADES[clave] && s.total > 0)
    .map(([clave, s]) => ({ clave, ...HABILIDADES[clave], ...s, porcentaje: pct(s) }))
    .sort((a, b) => a.porcentaje - b.porcentaje)

  const tiles = [
    { valor: resumen.intentos, etiqueta: 'Simulacros' },
    { valor: resumen.respondidas, etiqueta: 'Preguntas respondidas' },
    { valor: `${resumen.promedio}%`, etiqueta: 'Promedio de aciertos' },
    { valor: resumen.mejorGlobal ?? '—', etiqueta: 'Mejor puntaje global', sub: resumen.mejorGlobal ? '/500' : '' },
    { valor: resumen.segundosPorPregunta ? `${resumen.segundosPorPregunta}s` : '—', etiqueta: 'Tiempo por pregunta' },
    { valor: `${cobertura.porcentaje}%`, etiqueta: `Del banco visto (${cobertura.vistas}/${cobertura.total})` },
    { valor: `🔥 ${racha.actual}`, etiqueta: 'Días seguidos' },
    { valor: marcadas.length, etiqueta: 'Preguntas guardadas' },
  ]

  return (
    <div className="banco-page est-page">
      <div className="container-simulacro">
        <button className="banco-volver" onClick={onVolver}>← Volver al inicio</button>
        <div className="solo-impresion reporte-encabezado">
          <strong>{PROYECTO.nombre} — Mis estadísticas</strong>
          <span>{formatoFecha.format(new Date())}</span>
          <span>Aplicación desarrollada por {AUTOR.nombre}</span>
        </div>
        <h1 className="section-title banco-titulo">📊 Mis estadísticas</h1>
        <p className="section-subtitle">Tu avance completo, calculado con todos tus simulacros. Se guarda solo en este navegador.</p>

        <div className="est-tiles">
          {tiles.map(t => (
            <div className="est-tile" key={t.etiqueta}>
              <div className="est-tile-num">{t.valor}{t.sub && <small>{t.sub}</small>}</div>
              <div className="est-tile-label">{t.etiqueta}</div>
            </div>
          ))}
        </div>

        <div className="est-acciones">
          <button className="est-btn principal" onClick={() => onRepasoInteligente(10)}>🧠 Repaso inteligente</button>
          <button className="est-btn" disabled={!marcadas.length} onClick={onPracticarMarcadas}>
            ⭐ Practicar guardadas ({marcadas.length})
          </button>
          <button className="est-btn" onClick={() => window.print()}>🖨️ Imprimir / PDF</button>
        </div>

        {/* Evolución y meta */}
        <section className="est-card" aria-labelledby="titulo-evolucion">
          <div className="est-card-cabecera">
            <h2 id="titulo-evolucion">Evolución de tus resultados</h2>
            <label className="est-meta">
              Meta de puntaje global: <strong>{preferencias.meta}</strong>/500
              <input
                type="range" min="150" max="450" step="10" value={preferencias.meta}
                onChange={e => guardarPreferencias({ meta: Number(e.target.value) })}
                aria-label="Meta de puntaje global"
              />
            </label>
          </div>
          <p className="est-nota">
            Porcentaje de aciertos de tus últimos {evolucion.length} simulacros. La línea punteada es tu meta
            ({preferencias.meta}/500 ≈ {metaPorcentaje} % de aciertos).
            {ultimoGlobal !== null && (ultimoGlobal >= preferencias.meta
              ? ` ✅ Tu último puntaje global (${ultimoGlobal}) ya alcanza la meta.`
              : ` Te faltan ${preferencias.meta - ultimoGlobal} puntos según tu último puntaje global (${ultimoGlobal}).`)}
          </p>
          <GraficaEvolucion intentos={evolucion} metaPorcentaje={metaPorcentaje} />
          <button className="est-tabla-toggle" aria-expanded={verTabla} onClick={() => setVerTabla(v => !v)}>
            {verTabla ? 'Ocultar tabla' : 'Ver datos en tabla'}
          </button>
          {verTabla && (
            <div className="est-tabla-contenedor">
              <table className="acerca-tabla est-tabla">
                <thead><tr><th scope="col">Fecha</th><th scope="col">Correctas</th><th scope="col">%</th><th scope="col">Global</th><th scope="col">Modo</th></tr></thead>
                <tbody>
                  {historial.map(i => (
                    <tr key={i.fecha}>
                      <td>{formatoFecha.format(new Date(i.fecha))}</td>
                      <td>{i.correctas}/{i.total}</td>
                      <td>{i.porcentaje}%</td>
                      <td>{i.global ?? '—'}</td>
                      <td>{i.modo === 'examen' ? 'Examen' : 'Estudio'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="est-columnas">
          <section className="est-card" aria-labelledby="titulo-pruebas">
            <h2 id="titulo-pruebas">Aciertos por prueba</h2>
            {Object.keys(PRUEBAS).map(nombre => {
              const s = resumen.porPrueba[nombre]
              return (
                <Barra key={nombre} etiqueta={<>{getPrueba(nombre).icono} {nombre}</>} valor={pct(s)}
                  detalle={s ? `${s.correctas}/${s.total}` : 'sin datos'} />
              )
            })}
          </section>

          <section className="est-card" aria-labelledby="titulo-dificultad">
            <h2 id="titulo-dificultad">Aciertos por dificultad</h2>
            {DIFICULTADES.slice(1).map(d => (
              <Barra key={d} etiqueta={d} valor={pct(porDificultad[d])}
                detalle={porDificultad[d] ? `${porDificultad[d].correctas}/${porDificultad[d].total}` : 'sin datos'} />
            ))}
            <h2 className="est-subtitulo">Banco visto por prueba</h2>
            {Object.keys(PRUEBAS).map(nombre => {
              const c = cobertura.porPrueba[nombre] ?? { vistas: 0, total: 0 }
              return (
                <Barra key={nombre} etiqueta={<>{getPrueba(nombre).icono} {nombre}</>}
                  valor={c.total ? Math.round((c.vistas / c.total) * 100) : null}
                  detalle={`${c.vistas}/${c.total}`} />
              )
            })}
          </section>
        </div>

        <section className="est-card" aria-labelledby="titulo-habilidades">
          <h2 id="titulo-habilidades">Todas tus habilidades</h2>
          <p className="est-nota">De la más débil a la más fuerte. Practica las que estén por debajo del 70 %.</p>
          {habilidades.map(h => (
            <Barra key={h.clave}
              etiqueta={<>{getPrueba(h.prueba).icono} {h.nombre}</>}
              valor={h.porcentaje}
              detalle={`${h.correctas}/${h.total}`}
              accion={<button className="est-practicar" onClick={() => onPracticar(h)} aria-label={`Practicar ${h.nombre}`}>Practicar</button>}
            />
          ))}
        </section>

        <section className="est-card" aria-labelledby="titulo-respaldo">
          <h2 id="titulo-respaldo">Respaldo</h2>
          <p className="est-nota">Descarga tu progreso completo (historial, preguntas vistas, guardadas y meta) para llevarlo a otro equipo.</p>
          <RespaldoProgreso />
        </section>
      </div>
    </div>
  )
}
