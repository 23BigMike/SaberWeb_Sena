import { useEffect, useState } from 'react'
import { getPrueba } from '../data/pruebas.js'
import { aciertosPorPrueba, puntajeGlobal } from '../utils/puntaje.js'
import Recursos from './Recursos.jsx'
import HabilidadesReforzar from './HabilidadesReforzar.jsx'
import { aciertosPorHabilidad, habilidadesAReforzar } from '../data/habilidades.js'
import '../styles/Result.css'
import '../styles/Docente.css'

function getMedalla(pct) {
  if (pct >= 90) return { emoji: '🏆', titulo: '¡Excelente!',    bg: 'linear-gradient(135deg,#f59e0b,#d97706)', sub: 'Rendimiento sobresaliente' }
  if (pct >= 70) return { emoji: '🥇', titulo: '¡Muy bien!',     bg: 'linear-gradient(135deg,#22c55e,#16a34a)', sub: 'Buen desempeño' }
  if (pct >= 50) return { emoji: '🥈', titulo: 'Bien hecho',     bg: 'linear-gradient(135deg,#3b82f6,#2563eb)', sub: 'Sigue practicando' }
  return         { emoji: '📖', titulo: '¡Sigue adelante!', bg: 'linear-gradient(135deg,#64748b,#475569)', sub: 'Más práctica, mejores resultados' }
}

// Muestra la pregunta completa con la respuesta marcada, la correcta y la explicación
function RevisionPregunta({ pregunta, seleccionada }) {
  return (
    <div className="revision">
      {pregunta.contexto && (
        <div className="revision-contexto">{pregunta.contexto}</div>
      )}
      <Recursos pregunta={pregunta} />
      <div className="revision-enunciado">{pregunta.enunciado}</div>
      <ul className="revision-opciones">
        {pregunta.opciones.map(op => {
          const esCorrecta = op.letra === pregunta.respuestaCorrecta
          const esElegida = op.letra === seleccionada
          const clase = esCorrecta ? 'correcta' : esElegida ? 'incorrecta' : ''
          return (
            <li key={op.letra} className={clase}>
              <strong>{op.letra}.</strong> {op.texto}
              {esCorrecta && <span className="revision-tag">Correcta</span>}
              {esElegida && !esCorrecta && <span className="revision-tag">Tu respuesta</span>}
            </li>
          )
        })}
      </ul>
      {seleccionada && seleccionada !== pregunta.respuestaCorrecta && pregunta.explicacionOpciones?.[seleccionada] && (
        <div className="revision-explicacion incorrecta">
          <strong>¿Por qué no la {seleccionada}?</strong> {pregunta.explicacionOpciones[seleccionada]}
        </div>
      )}
      <div className="revision-explicacion">
        <strong>Explicación:</strong> {pregunta.explicacion}
      </div>
      {pregunta.evalua && (
        <div className="revision-evalua">🎯 <strong>¿Qué evalúa?</strong> {pregunta.evalua}</div>
      )}
    </div>
  )
}

const MENSAJES_ENVIO = {
  enviando: '📤 Enviando tu resultado a tu docente…',
  enviado: '✅ Resultado enviado a tu docente',
  pendiente: '⏳ Sin conexión: tu resultado se enviará a tu docente la próxima vez que abras la app',
  'grupo-invalido': '⚠️ No se pudo enviar: el grupo ya no existe. Revisa el código con tu docente',
}

export default function Result({ estadisticas, envio, onReintentar, onRepasar, onPracticar, onInicio }) {
  const [animated, setAnimated] = useState(false)
  const [abiertas, setAbiertas] = useState(() => new Set())
  const { total, correctas, incorrectas, porcentaje, respuestas, preguntas, esRepaso, config } = estadisticas
  const modoExamen = config?.modo === 'examen'
  const aReforzar = habilidadesAReforzar(aciertosPorHabilidad(respuestas), { limite: 3 })

  const preguntasPorId = Object.fromEntries(preguntas.map(p => [p.id, p]))
  const preguntasFalladas = respuestas.filter(r => !r.correcta).map(r => preguntasPorId[r.preguntaId]).filter(Boolean)

  const alternar = (i) => setAbiertas(prev => {
    const nuevo = new Set(prev)
    if (nuevo.has(i)) nuevo.delete(i)
    else nuevo.add(i)
    return nuevo
  })

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  const medalla = getMedalla(porcentaje)

  // Stats por prueba y puntaje estimado (0 a 500, solo si están las 5 pruebas)
  const porPrueba = aciertosPorPrueba(respuestas)
  const global = puntajeGlobal(porPrueba)

  // SVG circle progress
  const radio = 58
  const circunferencia = 2 * Math.PI * radio
  const offset = animated ? circunferencia - (porcentaje / 100) * circunferencia : circunferencia
  const scoreColor = porcentaje >= 70 ? '#22c55e' : porcentaje >= 50 ? '#3b82f6' : '#f59e0b'

  return (
    <div className="result-page">
      <div className="container-simulacro">

        {/* Card principal */}
        <div className="result-hero-card animate-fade">
          <div className="result-hero-header" style={{ background: medalla.bg }}>
            <span className="result-emoji">{medalla.emoji}</span>
            <div className="result-titulo">{medalla.titulo}</div>
            <div className="result-subtitulo">{medalla.sub}</div>
            <div className="result-modo">
              {modoExamen && '📝 Modo examen · '}
              {esRepaso ? '🔁 Repaso de errores · no se guarda en tu historial' : '💾 Resultado guardado en tu historial'}
            </div>
            {envio && MENSAJES_ENVIO[envio] && (
              <div className="result-modo result-envio" role="status">{MENSAJES_ENVIO[envio]}</div>
            )}
          </div>

          {/* Círculo de puntuación */}
          <div className="score-circle-wrapper">
            <div className="score-circle">
              <svg viewBox="0 0 136 136">
                <circle className="score-bg-circle" cx="68" cy="68" r={radio} />
                <circle
                  className="score-progress-circle"
                  cx="68" cy="68" r={radio}
                  stroke={scoreColor}
                  strokeDasharray={circunferencia}
                  strokeDashoffset={offset}
                  style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }}
                />
              </svg>
              <div className="score-inner">
                <div className="score-number" style={{ color: scoreColor }}>{porcentaje}%</div>
                <div className="score-label">Puntaje</div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-num" style={{ color: '#22c55e' }}>{correctas}</div>
              <div className="stat-label">✅ Correctas</div>
            </div>
            <div className="stat-item">
              <div className="stat-num" style={{ color: '#ef4444' }}>{incorrectas}</div>
              <div className="stat-label">❌ Incorrectas</div>
            </div>
            <div className="stat-item">
              <div className="stat-num" style={{ color: '#3b82f6' }}>{total}</div>
              <div className="stat-label">📋 Total</div>
            </div>
          </div>

          {/* Puntaje estimado al estilo ICFES */}
          <div className="puntaje-icfes">
            {global !== null ? (
              <>
                <div className="puntaje-icfes-label">Puntaje global estimado</div>
                <div className="puntaje-icfes-valor">
                  <strong>{global}</strong> <span>/ 500</span>
                </div>
                <div className="puntaje-icfes-barra" aria-hidden="true">
                  <div style={{ width: animated ? `${(global / 500) * 100}%` : '0%' }} />
                </div>
                <p className="puntaje-icfes-nota">
                  Estimación con la fórmula del ICFES (Lectura Crítica, Matemáticas, Sociales y Ciencias pesan 3; Inglés pesa 1).
                  El examen real usa un modelo estadístico, así que tómalo como referencia.
                </p>
              </>
            ) : (
              <p className="puntaje-icfes-nota">
                💡 El puntaje global de 0 a 500 se calcula cuando el simulacro incluye las 5 pruebas.
                Abajo puedes ver tu puntaje de 0 a 100 en cada prueba practicada.
              </p>
            )}
          </div>
        </div>

        {/* Dashboard por prueba */}
        <div className="result-dashboard animate-fade" style={{ animationDelay: '.1s' }}>
          <div className="dashboard-title">
            <span>📊</span> Desempeño por prueba
          </div>
          {Object.entries(porPrueba).map(([prueba, stats]) => {
            const cfg = getPrueba(prueba)
            const pct = Math.round((stats.correctas / stats.total) * 100)
            return (
              <div className="prueba-stat-row" key={prueba}>
                <div className="prueba-stat-icon" style={{ background: cfg.bg }}>
                  {cfg.icono}
                </div>
                <div className="prueba-stat-info">
                  <div className="prueba-stat-name">
                    {prueba}
                    <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '.75rem', marginLeft: '.4rem' }}>
                      ({stats.correctas}/{stats.total})
                    </span>
                  </div>
                  <div className="prueba-stat-bar-track">
                    <div
                      className="prueba-stat-bar-fill"
                      style={{
                        width: animated ? `${pct}%` : '0%',
                        background: cfg.color,
                      }}
                    />
                  </div>
                </div>
                <div className="prueba-stat-pct" style={{ color: cfg.color }} title="Puntaje estimado de 0 a 100">
                  {pct}<span className="prueba-stat-escala">/100</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Habilidades con más errores en este intento */}
        {aReforzar.length > 0 && (
          <div className="result-dashboard animate-fade" style={{ animationDelay: '.15s' }}>
            <HabilidadesReforzar
              items={aReforzar}
              onPracticar={onPracticar}
              descripcion="Las habilidades en las que más fallaste en este intento, con un consejo para mejorar."
            />
          </div>
        )}

        {/* Detalle respuestas: cada pregunta se puede abrir para revisarla */}
        <div className="result-detail animate-fade" style={{ animationDelay: '.2s' }}>
          <div className="dashboard-title" style={{ marginBottom: '.25rem' }}>
            <span>📋</span> Revisa tus respuestas
          </div>
          <p className="detail-ayuda">Toca una pregunta para ver el enunciado completo y la explicación.</p>
          {respuestas.map((r, i) => {
            const cfg = getPrueba(r.prueba)
            const abierta = abiertas.has(i)
            const pregunta = preguntasPorId[r.preguntaId]
            return (
              <div className={`detail-item ${abierta ? 'abierta' : ''}`} key={r.preguntaId}>
                <button
                  className="detail-toggle"
                  onClick={() => alternar(i)}
                  aria-expanded={abierta}
                >
                  <div
                    className="detail-num"
                    style={{ background: cfg.bg, color: cfg.color }}
                  >
                    {i + 1}
                  </div>
                  <div className="detail-info">
                    <div className="detail-enunciado">{r.enunciado}</div>
                    <div className="detail-respuestas">
                      {r.seleccionada
                        ? `Tu respuesta: ${r.seleccionada} · Correcta: ${r.respuestaCorrecta}`
                        : `Sin responder · Correcta: ${r.respuestaCorrecta}`
                      }
                      {' · '}{r.prueba} · {r.dificultad}
                    </div>
                  </div>
                  <div className="detail-check">{r.correcta ? '✅' : '❌'}</div>
                  <div className="detail-flecha">{abierta ? '▲' : '▼'}</div>
                </button>
                {abierta && pregunta && <RevisionPregunta pregunta={pregunta} seleccionada={r.seleccionada} />}
              </div>
            )
          })}
        </div>

        {/* Acciones */}
        <div className="result-actions animate-fade" style={{ animationDelay: '.3s' }}>
          {preguntasFalladas.length > 0 && (
            <button className="btn-repasar" onClick={() => onRepasar(preguntasFalladas)}>
              <span>🎯</span> Repasar mis errores ({preguntasFalladas.length})
            </button>
          )}
          <button className="btn-reintentar" onClick={onReintentar}>
            <span>🔄</span> Nuevo simulacro
          </button>
          <button className="btn-inicio" onClick={onInicio}>
            <span>🏠</span> Inicio
          </button>
        </div>

      </div>
    </div>
  )
}
