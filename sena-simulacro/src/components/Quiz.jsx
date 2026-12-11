import { useState, useEffect, useCallback, useRef } from 'react'
import QuestionCard from './QuestionCard.jsx'
import questions from '../data/questions.js'
import { TIEMPO_POR_PREGUNTA, CONFIG_ESTANDAR } from '../data/pruebas.js'
import { mezclar, seleccionarPreguntas, mezclarOpciones } from '../utils/seleccion.js'
import '../styles/Quiz.css'

function prepararPreguntas(config, preguntasFijas) {
  // Modo repaso: las preguntas falladas, en otro orden
  const base = preguntasFijas?.length ? mezclar(preguntasFijas) : seleccionarPreguntas(questions, config)
  // Las opciones se mezclan en cada intento para que no se memorice la letra
  return base.map(mezclarOpciones)
}

export default function Quiz({ config = CONFIG_ESTANDAR, preguntasFijas, onFinalizar, onSalir }) {
  const [preguntas] = useState(() => prepararPreguntas(config, preguntasFijas))
  const [indice, setIndice]         = useState(0)
  const [tiempo, setTiempo]         = useState(TIEMPO_POR_PREGUNTA)
  const [respondida, setRespondida] = useState(false)
  const [respuestas, setRespuestas] = useState([]) // {preguntaId, correcta, seleccionada, ...}
  const avanzando = useRef(false) // evita saltar dos preguntas con un doble clic

  const conTiempo = config.conTiempo !== false
  const esRepaso = preguntasFijas?.length > 0
  const preguntaActual = preguntas[indice]
  const progreso = (indice / preguntas.length) * 100
  const correctas = respuestas.filter(r => r.correcta).length
  const tiempoAgotado = conTiempo && tiempo <= 0 && !respondida

  const handleSiguiente = useCallback((esCorrecta, seleccionada) => {
    if (avanzando.current) return
    avanzando.current = true

    const nuevasRespuestas = [...respuestas, {
      preguntaId: preguntaActual.id,
      enunciado: preguntaActual.enunciado,
      prueba: preguntaActual.prueba,
      dificultad: preguntaActual.dificultad,
      correcta: esCorrecta,
      seleccionada,
      respuestaCorrecta: preguntaActual.respuestaCorrecta,
    }]

    if (indice + 1 >= preguntas.length) {
      const totalCorrectas = nuevasRespuestas.filter(r => r.correcta).length
      onFinalizar({
        total: preguntas.length,
        correctas: totalCorrectas,
        incorrectas: preguntas.length - totalCorrectas,
        respuestas: nuevasRespuestas,
        preguntas,
        porcentaje: Math.round((totalCorrectas / preguntas.length) * 100),
        config,
      })
      return
    }

    setRespuestas(nuevasRespuestas)
    setIndice(i => i + 1)
    setTiempo(TIEMPO_POR_PREGUNTA)
    setRespondida(false)
  }, [indice, preguntas, preguntaActual, respuestas, onFinalizar, config])

  // Al cambiar de pregunta se permite avanzar de nuevo
  useEffect(() => { avanzando.current = false }, [indice])

  // Temporizador: se detiene cuando la pregunta ya fue respondida
  useEffect(() => {
    if (!conTiempo || respondida || tiempo <= 0) return
    const id = setTimeout(() => setTiempo(t => t - 1), 1000)
    return () => clearTimeout(id)
  }, [tiempo, respondida, conTiempo])

  // Si el tiempo se agota sin responder, pasar como incorrecta
  useEffect(() => {
    if (!tiempoAgotado) return
    const id = setTimeout(() => handleSiguiente(false, null), 1800)
    return () => clearTimeout(id)
  }, [tiempoAgotado, handleSiguiente])

  if (!preguntaActual) {
    return (
      <div className="quiz-page">
        <div className="container-simulacro">
          <div className="aviso-tiempo" role="alert">No hay preguntas con esa configuración. Prueba con otras opciones.</div>
          <button className="btn-salir" onClick={onSalir}>← Volver al inicio</button>
        </div>
      </div>
    )
  }

  const timerClass = respondida ? 'pausado' : tiempo <= 10 ? 'danger' : tiempo <= 20 ? 'warning' : ''
  // Aviso para lectores de pantalla (solo en momentos clave, no cada segundo)
  const avisoTiempo = tiempoAgotado ? 'Tiempo agotado' : (conTiempo && !respondida && tiempo === 10 ? 'Quedan 10 segundos' : '')

  return (
    <div className="quiz-page">
      <div className="container-simulacro">
        {/* Header con progreso y timer */}
        <div className="quiz-header">
          <div className="quiz-pregunta-num">
            {esRepaso && <span className="quiz-modo-repaso">🔁 Repaso</span>}
            <span className="sr-only">Pregunta </span>{indice + 1} / {preguntas.length}
          </div>

          <div className="quiz-progress-bar">
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Progreso del simulacro"
              aria-valuemin={0}
              aria-valuemax={preguntas.length}
              aria-valuenow={indice}
            >
              <div className="progress-fill" style={{ width: `${progreso}%` }} />
            </div>
          </div>

          {conTiempo ? (
            <div className={`quiz-timer ${timerClass}`} aria-label={`Tiempo restante: ${tiempo} segundos`}>
              <span className="timer-icon" aria-hidden="true">⏱</span>
              {String(tiempo).padStart(2, '0')}s
            </div>
          ) : (
            <div className="quiz-timer pausado" title="Modo sin tiempo">
              <span aria-hidden="true">∞</span> Sin tiempo
            </div>
          )}

          <div className="quiz-score-live" aria-label={`${correctas} respuestas correctas`}>
            <span aria-hidden="true">✅</span> {correctas}
          </div>

          <button className="btn-salir" onClick={onSalir}>
            <span aria-hidden="true">✕</span> Salir
          </button>
        </div>

        <div className="sr-only" aria-live="assertive">{avisoTiempo}</div>

        {/* Aviso tiempo agotado */}
        {tiempoAgotado && (
          <div className="aviso-tiempo animate-fade">
            <span aria-hidden="true">⏰</span> ¡Tiempo agotado! Pasando a la siguiente pregunta...
          </div>
        )}

        {/* Card de pregunta */}
        <QuestionCard
          key={`${preguntaActual.id}-${indice}`}
          pregunta={preguntaActual}
          numeroPregunta={indice + 1}
          totalPreguntas={preguntas.length}
          bloqueada={tiempoAgotado}
          onResponder={() => setRespondida(true)}
          onSiguiente={handleSiguiente}
        />
      </div>
    </div>
  )
}
