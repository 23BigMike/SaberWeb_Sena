import { useState, useEffect, useCallback, useRef } from 'react'
import QuestionCard from './QuestionCard.jsx'
import questions from '../data/questions.js'
import { TIEMPO_POR_PREGUNTA, CONFIG_ESTANDAR } from '../data/pruebas.js'
import { habilidadDe } from '../data/habilidades.js'
import { mezclar, seleccionarPreguntas, mezclarOpciones } from '../utils/seleccion.js'
import { guardarEnCurso, borrarEnCurso } from '../utils/enCurso.js'
import '../styles/Quiz.css'

function prepararPreguntas(config, preguntasFijas) {
  // Modo repaso: las preguntas falladas, en otro orden
  const base = preguntasFijas?.length ? mezclar(preguntasFijas) : seleccionarPreguntas(questions, config)
  // Las opciones se mezclan en cada intento para que no se memorice la letra
  return base.map(mezclarOpciones)
}

// Estado inicial: un simulacro nuevo, o el que quedó guardado sin terminar
function estadoInicial(config, preguntasFijas, guardado) {
  if (guardado) {
    return {
      config: guardado.config,
      esRepaso: Boolean(guardado.esRepaso),
      preguntas: guardado.preguntas,
      indice: guardado.indice,
      respuestas: guardado.respuestas,
      seleccion: guardado.seleccion ?? null,
    }
  }
  return {
    config,
    esRepaso: preguntasFijas?.length > 0,
    preguntas: prepararPreguntas(config, preguntasFijas),
    indice: 0,
    respuestas: [],
    seleccion: null,
  }
}

export default function Quiz({ config: configProp = CONFIG_ESTANDAR, preguntasFijas, guardado, onFinalizar, onSalir }) {
  const [inicial] = useState(() => estadoInicial(configProp, preguntasFijas, guardado))
  const { config, esRepaso, preguntas } = inicial
  const [indice, setIndice]         = useState(inicial.indice)
  const [respuestas, setRespuestas] = useState(inicial.respuestas) // {preguntaId, correcta, seleccionada, ...}
  const [seleccion, setSeleccion]   = useState(inicial.seleccion)  // letra elegida en la pregunta actual
  const [tiempo, setTiempo]         = useState(TIEMPO_POR_PREGUNTA)
  const avanzando = useRef(false) // evita saltar dos preguntas con un doble clic

  const conTiempo = config.conTiempo !== false
  const modoExamen = config.modo === 'examen'
  const preguntaActual = preguntas[indice]
  // En modo estudio la pregunta queda cerrada al elegir; en modo examen se puede cambiar hasta continuar
  const respondida = !modoExamen && seleccion !== null
  const progreso = (indice / preguntas.length) * 100
  const correctas = respuestas.filter(r => r.correcta).length
  const tiempoAgotado = conTiempo && tiempo <= 0 && !respondida

  // Guarda el avance para poder continuar después
  useEffect(() => {
    if (!preguntas.length) return
    guardarEnCurso({ config, esRepaso, preguntas, indice, respuestas, seleccion })
  }, [config, esRepaso, preguntas, indice, respuestas, seleccion])

  const handleSiguiente = useCallback((seleccionada) => {
    if (avanzando.current) return
    avanzando.current = true

    const nuevasRespuestas = [...respuestas, {
      preguntaId: preguntaActual.id,
      enunciado: preguntaActual.enunciado,
      prueba: preguntaActual.prueba,
      dificultad: preguntaActual.dificultad,
      habilidad: habilidadDe(preguntaActual.id),
      correcta: seleccionada === preguntaActual.respuestaCorrecta,
      seleccionada,
      respuestaCorrecta: preguntaActual.respuestaCorrecta,
    }]

    if (indice + 1 >= preguntas.length) {
      borrarEnCurso()
      const totalCorrectas = nuevasRespuestas.filter(r => r.correcta).length
      onFinalizar({
        total: preguntas.length,
        correctas: totalCorrectas,
        incorrectas: preguntas.length - totalCorrectas,
        respuestas: nuevasRespuestas,
        preguntas,
        porcentaje: Math.round((totalCorrectas / preguntas.length) * 100),
        config,
        esRepaso,
      })
      return
    }

    setRespuestas(nuevasRespuestas)
    setIndice(i => i + 1)
    setSeleccion(null)
    setTiempo(TIEMPO_POR_PREGUNTA)
  }, [indice, preguntas, preguntaActual, respuestas, onFinalizar, config, esRepaso])

  // Al cambiar de pregunta se permite avanzar de nuevo
  useEffect(() => { avanzando.current = false }, [indice])

  // Temporizador: en modo estudio se detiene al responder
  useEffect(() => {
    if (!conTiempo || respondida || tiempo <= 0) return
    const id = setTimeout(() => setTiempo(t => t - 1), 1000)
    return () => clearTimeout(id)
  }, [tiempo, respondida, conTiempo])

  // Si el tiempo se agota: en modo estudio cuenta como incorrecta;
  // en modo examen se guarda la opción que estuviera marcada (si hay)
  useEffect(() => {
    if (!tiempoAgotado) return
    const id = setTimeout(() => handleSiguiente(modoExamen ? seleccion : null), 1800)
    return () => clearTimeout(id)
  }, [tiempoAgotado, handleSiguiente, modoExamen, seleccion])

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
            {modoExamen && <span className="quiz-modo-repaso quiz-modo-examen">📝 Examen</span>}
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

          {/* En modo examen no se muestran los aciertos hasta el final */}
          {!modoExamen && (
            <div className="quiz-score-live" aria-label={`${correctas} respuestas correctas`}>
              <span aria-hidden="true">✅</span> {correctas}
            </div>
          )}

          <button
            className="btn-salir"
            onClick={onSalir}
            title="Tu avance queda guardado para continuar después"
            aria-label="Salir. Tu avance queda guardado para continuar después"
          >
            <span aria-hidden="true">✕</span> Salir
          </button>
        </div>

        <div className="sr-only" aria-live="assertive">{avisoTiempo}</div>

        {/* Aviso tiempo agotado */}
        {tiempoAgotado && (
          <div className="aviso-tiempo animate-fade">
            <span aria-hidden="true">⏰</span> ¡Tiempo agotado!{' '}
            {modoExamen && seleccion ? 'Se guarda la opción que marcaste.' : 'Pasando a la siguiente pregunta...'}
          </div>
        )}

        {/* Card de pregunta */}
        <QuestionCard
          key={`${preguntaActual.id}-${indice}`}
          pregunta={preguntaActual}
          numeroPregunta={indice + 1}
          totalPreguntas={preguntas.length}
          modoExamen={modoExamen}
          seleccionada={seleccion}
          bloqueada={tiempoAgotado}
          onSeleccionar={setSeleccion}
          onSiguiente={() => handleSiguiente(seleccion)}
        />
      </div>
    </div>
  )
}
