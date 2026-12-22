import { useEffect, useRef } from 'react'
import { getPrueba } from '../data/pruebas.js'
import Recursos from './Recursos.jsx'
import BotonMarcar from './BotonMarcar.jsx'
import LeerEnVozAlta from './LeerEnVozAlta.jsx'
import Boton from './Boton.jsx'
import '../styles/questionCard.css'

const DIFICULTAD_CONFIG = {
  Alta:  { color: 'var(--error-texto)', borde: 'var(--error-borde)', bg: 'var(--error-fondo)',   label: 'Alta',  punto: '🔴' },
  Media: { color: 'var(--advertencia-texto)', borde: 'var(--advertencia-borde)', bg: 'var(--advertencia-fondo)', label: 'Media', punto: '🟡' },
  Baja:  { color: 'var(--exito-texto)', borde: 'var(--exito-borde)', bg: 'var(--exito-fondo)',   label: 'Baja',  punto: '🟢' },
}

// La opción elegida la guarda el simulacro (Quiz), para poder continuar después.
// modoExamen: se puede cambiar la opción hasta continuar y no se muestra si es correcta.
export default function QuestionCard({
  pregunta, numeroPregunta, totalPreguntas, modoExamen = false,
  seleccionada = null, bloqueada, onSeleccionar, onSiguiente,
}) {
  const elegida = seleccionada !== null
  // En modo estudio, al elegir se muestra la respuesta y ya no se puede cambiar
  const respondida = elegida && !modoExamen
  const tituloRef = useRef(null)
  const siguienteRef = useRef(null)

  const prueba = getPrueba(pregunta.prueba)
  const dif = DIFICULTAD_CONFIG[pregunta.dificultad] || DIFICULTAD_CONFIG.Media
  const esCorrecta = seleccionada === pregunta.respuestaCorrecta
  const esUltima = numeroPregunta >= totalPreguntas

  const handleOpcion = (letra) => {
    if (respondida || bloqueada) return
    onSeleccionar?.(letra)
  }

  // Al llegar una pregunta nueva: subir al inicio y poner el foco en el enunciado
  useEffect(() => {
    window.scrollTo({ top: 0 })
    tituloRef.current?.focus({ preventScroll: true })
  }, [])

  // Al elegir, el foco pasa al botón "Siguiente" (Enter o Espacio para continuar)
  useEffect(() => {
    if (elegida) siguienteRef.current?.focus({ preventScroll: true })
  }, [elegida, seleccionada])

  // Atajos de teclado: A, B, C, D para responder
  useEffect(() => {
    const alPresionar = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      const letra = e.key.toUpperCase()
      if (pregunta.opciones.some(o => o.letra === letra)) {
        e.preventDefault()
        handleOpcion(letra)
      }
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  })

  const getClaseOpcion = (letra) => {
    if (modoExamen) return letra === seleccionada ? 'selected' : ''
    if (!respondida) return ''
    if (letra === pregunta.respuestaCorrecta) return 'correcto respuesta-correcta-highlight'
    if (letra === seleccionada) return 'incorrecto'
    return ''
  }

  const getEstadoOpcion = (letra) => {
    if (modoExamen) return letra === seleccionada ? ' (marcada)' : ''
    if (!respondida) return ''
    if (letra === pregunta.respuestaCorrecta) return ' (respuesta correcta)'
    if (letra === seleccionada) return ' (tu respuesta, incorrecta)'
    return ''
  }

  const getIconoOpcion = (letra) => {
    if (!respondida) return null
    if (letra === pregunta.respuestaCorrecta) return <span className="check-icon" aria-hidden="true">✅</span>
    if (letra === seleccionada) return <span className="check-icon" aria-hidden="true">❌</span>
    return null
  }

  return (
    <article className="question-card" aria-labelledby={`enunciado-${pregunta.id}`}>
      {/* Badges */}
      <div className="question-badges">
        <span className="prueba-badge" style={{ background: prueba.color }}>
          <span aria-hidden="true">{prueba.icono}</span> {pregunta.prueba}
        </span>
        <span
          className="dificultad-badge"
          style={{ background: dif.bg, color: dif.color, border: `1px solid ${dif.borde}` }}
        >
          <span aria-hidden="true">{dif.punto}</span> Dificultad {dif.label.toLowerCase()}
        </span>
        <span className="question-badges-fin"><LeerEnVozAlta pregunta={pregunta} /><BotonMarcar preguntaId={pregunta.id} /></span>
      </div>

      {/* Contexto */}
      {(pregunta.contexto || pregunta.tabla || pregunta.grafica) && (
        <div className="context-section">
          <div className="context-header">
            <span aria-hidden="true">📄</span>
            <span>Texto de contexto</span>
            <div className="context-divider" />
          </div>
          {pregunta.contexto && <div className="context-text" tabIndex={0}>{pregunta.contexto}</div>}
          <Recursos pregunta={pregunta} />
          {pregunta.fuente && (
            <div className="context-fuente">
              <span aria-hidden="true">📌</span> {pregunta.fuente}
            </div>
          )}
        </div>
      )}

      {/* Enunciado */}
      <div className="enunciado-section">
        <div className="enunciado-label">
          <span aria-hidden="true">❓</span> Pregunta {numeroPregunta} de {totalPreguntas}
        </div>
        <h2 className="enunciado-text" id={`enunciado-${pregunta.id}`} tabIndex={-1} ref={tituloRef}>
          {pregunta.enunciado}
        </h2>
      </div>

      {/* Opciones */}
      <div className="opciones-section" role="group" aria-labelledby={`enunciado-${pregunta.id}`}>
        {pregunta.opciones.map((op) => (
          <button
            key={op.letra}
            className={`opcion-btn ${getClaseOpcion(op.letra)}`}
            onClick={() => handleOpcion(op.letra)}
            disabled={respondida || bloqueada}
            aria-label={`Opción ${op.letra}: ${op.texto}${getEstadoOpcion(op.letra)}`}
            aria-pressed={modoExamen ? op.letra === seleccionada : undefined}
          >
            <div className="opcion-letra" aria-hidden="true">{op.letra}</div>
            <div className="opcion-texto">{op.texto}</div>
            {getIconoOpcion(op.letra)}
          </button>
        ))}
      </div>

      {!respondida && !bloqueada && (
        <p className="atajos-ayuda">
          <span aria-hidden="true">⌨️</span> Puedes responder con las teclas{' '}
          {pregunta.opciones.map(o => <kbd key={o.letra}>{o.letra}</kbd>)}
          {modoExamen && ' · Puedes cambiar tu respuesta antes de continuar.'}
        </p>
      )}

      {/* Feedback */}
      <div aria-live="polite">
        {respondida && (
          <div className={`feedback-panel ${esCorrecta ? 'correcto' : 'incorrecto'}`}>
            <div className={`feedback-header ${esCorrecta ? 'correcto' : 'incorrecto'}`}>
              {esCorrecta ? '✅ ¡Respuesta correcta!' : `❌ Respuesta incorrecta — La correcta era: ${pregunta.respuestaCorrecta}`}
            </div>
            <div className="feedback-explicacion">
              {esCorrecta
                ? pregunta.explicacion
                : pregunta.explicacionOpciones?.[seleccionada]
                  ? `${pregunta.explicacionOpciones[seleccionada]} \n\n✅ ${pregunta.explicacion}`
                  : pregunta.explicacion
              }
            </div>
            {pregunta.evalua && (
              <div className="feedback-evalua">
                <span aria-hidden="true">🎯</span>
                <span><strong>¿Qué evalúa?</strong> {pregunta.evalua}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {elegida && (
        <Boton
          ref={siguienteRef}
          variante="primario" tamano="grande" className="btn-siguiente"
          onClick={() => onSiguiente()}
          disabled={bloqueada}
        >
          {esUltima
            ? <><span aria-hidden="true">🏁</span><span>Ver resultados</span></>
            : <><span>Siguiente pregunta</span><span aria-hidden="true">→</span></>
          }
          <kbd className="kbd-enter" aria-hidden="true">Enter</kbd>
        </Boton>
      )}
    </article>
  )
}
