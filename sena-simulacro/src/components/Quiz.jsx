import { useState, useEffect, useCallback } from 'react'
import QuestionCard from './QuestionCard.jsx'
import questions from '../data/questions.js'
import { TIEMPO_POR_PREGUNTA, PREGUNTAS_POR_SIMULACRO } from '../data/pruebas.js'
import '../styles/Quiz.css'

function mezclar(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Selecciona preguntas equilibradas: el mismo número de cada prueba
// (2 por prueba con 10 preguntas y 5 pruebas). Si sobran cupos, se llenan al azar.
function seleccionarPreguntas() {
  const porPrueba = {}
  for (const q of mezclar(questions)) {
    (porPrueba[q.prueba] ??= []).push(q)
  }
  const grupos = Object.values(porPrueba)
  const cupo = Math.floor(PREGUNTAS_POR_SIMULACRO / grupos.length)

  const elegidas = grupos.flatMap(g => g.slice(0, cupo))
  const restantes = mezclar(grupos.flatMap(g => g.slice(cupo)))
  elegidas.push(...restantes.slice(0, PREGUNTAS_POR_SIMULACRO - elegidas.length))

  return mezclar(elegidas)
}

export default function Quiz({ preguntasFijas, onFinalizar, onSalir }) {
  // Si llegan preguntas fijas (modo repaso), se usan esas en otro orden
  const [preguntas] = useState(() => preguntasFijas?.length ? mezclar(preguntasFijas) : seleccionarPreguntas())
  const [indice, setIndice]         = useState(0)
  const [tiempo, setTiempo]         = useState(TIEMPO_POR_PREGUNTA)
  const [respondida, setRespondida] = useState(false)
  const [respuestas, setRespuestas] = useState([]) // {preguntaId, correcta, seleccionada, ...}

  const preguntaActual = preguntas[indice]
  const progreso = (indice / preguntas.length) * 100
  const correctas = respuestas.filter(r => r.correcta).length
  const tiempoAgotado = tiempo <= 0 && !respondida

  const handleSiguiente = useCallback((esCorrecta, seleccionada) => {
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
      })
      return
    }

    setRespuestas(nuevasRespuestas)
    setIndice(i => i + 1)
    setTiempo(TIEMPO_POR_PREGUNTA)
    setRespondida(false)
  }, [indice, preguntas, preguntaActual, respuestas, onFinalizar])

  // Temporizador: se detiene cuando la pregunta ya fue respondida
  useEffect(() => {
    if (respondida || tiempo <= 0) return
    const id = setTimeout(() => setTiempo(t => t - 1), 1000)
    return () => clearTimeout(id)
  }, [tiempo, respondida])

  // Si el tiempo se agota sin responder, pasar como incorrecta
  useEffect(() => {
    if (!tiempoAgotado) return
    const id = setTimeout(() => handleSiguiente(false, null), 1800)
    return () => clearTimeout(id)
  }, [tiempoAgotado, handleSiguiente])

  const timerClass = respondida ? 'pausado' : tiempo <= 10 ? 'danger' : tiempo <= 20 ? 'warning' : ''

  return (
    <div className="quiz-page">
      <div className="container-simulacro">
        {/* Header con progreso y timer */}
        <div className="quiz-header">
          <div className="quiz-pregunta-num">
            {preguntasFijas?.length > 0 && <span className="quiz-modo-repaso">🔁 Repaso</span>}
            {indice + 1} / {preguntas.length}
          </div>

          <div className="quiz-progress-bar">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progreso}%` }} />
            </div>
          </div>

          <div className={`quiz-timer ${timerClass}`} aria-label={`Tiempo restante: ${tiempo} segundos`}>
            <span className="timer-icon">⏱</span>
            {String(tiempo).padStart(2, '0')}s
          </div>

          <div className="quiz-score-live">
            ✅ {correctas}
          </div>

          <button className="btn-salir" onClick={onSalir}>
            ✕ Salir
          </button>
        </div>

        {/* Aviso tiempo agotado */}
        {tiempoAgotado && (
          <div className="aviso-tiempo animate-fade" role="alert">
            ⏰ ¡Tiempo agotado! Pasando a la siguiente pregunta...
          </div>
        )}

        {/* Card de pregunta */}
        <QuestionCard
          key={preguntaActual.id}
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
