import { useState, useEffect, useCallback, useRef } from 'react'
import QuestionCard from './QuestionCard.jsx'
import questions from '../data/questions.js'
import { TIEMPO_POR_PREGUNTA, CONFIG_ESTANDAR } from '../data/pruebas.js'
import { habilidadDe } from '../data/habilidades.js'
import { mezclar, seleccionarPreguntas, mezclarOpciones } from '../utils/seleccion.js'
import { guardarEnCurso, borrarEnCurso } from '../utils/enCurso.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'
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
      restante: guardado.restante ?? guardado.config?.tiempoTotal ?? null,
    }
  }
  return {
    config,
    esRepaso: preguntasFijas?.length > 0,
    preguntas: prepararPreguntas(config, preguntasFijas),
    indice: 0,
    respuestas: [],
    seleccion: null,
    restante: config.tiempoTotal ?? null,
  }
}

// Respuesta guardada para los resultados
function crearRespuesta(q, seleccionada, segundos = 0) {
  return {
    preguntaId: q.id,
    enunciado: q.enunciado,
    prueba: q.prueba,
    dificultad: q.dificultad,
    habilidad: habilidadDe(q.id),
    correcta: seleccionada === q.respuestaCorrecta,
    seleccionada,
    respuestaCorrecta: q.respuestaCorrecta,
    // Segundos que tardó (máximo 10 minutos, por si dejó la pestaña abierta)
    segundos: Math.min(segundos, 600),
  }
}

// mm:ss
const reloj = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function Quiz({ config: configProp = CONFIG_ESTANDAR, preguntasFijas, guardado, onFinalizar, onSalir }) {
  const [inicial] = useState(() => estadoInicial(configProp, preguntasFijas, guardado))
  const { config, esRepaso, preguntas } = inicial
  const [indice, setIndice]         = useState(inicial.indice)
  const [respuestas, setRespuestas] = useState(inicial.respuestas) // {preguntaId, correcta, seleccionada, ...}
  const [seleccion, setSeleccion]   = useState(inicial.seleccion)  // letra elegida en la pregunta actual
  const [tiempo, setTiempo]         = useState(TIEMPO_POR_PREGUNTA)
  // Simulacro completo: un solo reloj para todo el simulacro (en segundos)
  const tiempoTotal = config.tiempoTotal ?? null
  const [restante, setRestante]     = useState(inicial.restante)
  const avanzando = useRef(false) // evita saltar dos preguntas con un doble clic
  const inicioPregunta = useRef(0) // para medir cuánto tarda en cada pregunta (se fija al mostrarla)

  const conTiempo = config.conTiempo !== false && !tiempoTotal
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
    guardarEnCurso({ config, esRepaso, preguntas, indice, respuestas, seleccion, restante })
  }, [config, esRepaso, preguntas, indice, respuestas, seleccion, restante])

  const terminar = useCallback((todas) => {
    borrarEnCurso()
    const totalCorrectas = todas.filter(r => r.correcta).length
    onFinalizar({
      total: preguntas.length,
      correctas: totalCorrectas,
      incorrectas: preguntas.length - totalCorrectas,
      respuestas: todas,
      preguntas,
      porcentaje: Math.round((totalCorrectas / preguntas.length) * 100),
      config,
      esRepaso,
    })
  }, [preguntas, onFinalizar, config, esRepaso])

  const handleSiguiente = useCallback((seleccionada) => {
    if (avanzando.current) return
    avanzando.current = true

    const segundos = Math.round((Date.now() - inicioPregunta.current) / 1000)
    const nuevasRespuestas = [...respuestas, crearRespuesta(preguntaActual, seleccionada, segundos)]

    if (indice + 1 >= preguntas.length) {
      terminar(nuevasRespuestas)
      return
    }

    setRespuestas(nuevasRespuestas)
    setIndice(i => i + 1)
    setSeleccion(null)
    setTiempo(TIEMPO_POR_PREGUNTA)
  }, [indice, preguntas, preguntaActual, respuestas, terminar])

  // Reloj general del simulacro completo (sigue corriendo aunque ya haya respondido)
  useEffect(() => {
    if (!tiempoTotal || restante <= 0) return
    const id = setTimeout(() => setRestante(t => t - 1), 1000)
    return () => clearTimeout(id)
  }, [tiempoTotal, restante])

  // Se acabó el tiempo total: se guarda lo marcado en la pregunta actual y el resto queda sin responder
  useEffect(() => {
    if (!tiempoTotal || restante > 0) return
    const id = setTimeout(() => {
      if (avanzando.current) return
      avanzando.current = true
      const pendientes = preguntas.slice(indice).map((q, i) => crearRespuesta(q, i === 0 ? seleccion : null))
      terminar([...respuestas, ...pendientes])
    }, 1800)
    return () => clearTimeout(id)
  }, [tiempoTotal, restante, preguntas, indice, seleccion, respuestas, terminar])

  // Al cambiar de pregunta se permite avanzar de nuevo
  useEffect(() => {
    avanzando.current = false
    inicioPregunta.current = Date.now()
  }, [indice])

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
          <Aviso tipo="error">No hay preguntas con esa configuración. Prueba con otras opciones.</Aviso>
          <Boton variante="peligro-suave" tamano="pequeno" onClick={onSalir}>← Volver al inicio</Boton>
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

          {tiempoTotal ? (
            <div
              className={`quiz-timer quiz-timer-total ${restante <= 60 ? 'danger' : restante <= 300 ? 'warning' : ''}`}
              aria-label={`Tiempo restante del simulacro: ${Math.floor(restante / 60)} minutos y ${restante % 60} segundos`}
            >
              <span className="timer-icon" aria-hidden="true">⏳</span>
              {reloj(Math.max(restante, 0))}
            </div>
          ) : conTiempo ? (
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

          <Boton
            variante="peligro-suave" tamano="pequeno"
            onClick={onSalir}
            title="Tu avance queda guardado para continuar después"
            aria-label="Salir. Tu avance queda guardado para continuar después"
          >
            <span aria-hidden="true">✕</span> Salir
          </Boton>
        </div>

        <div className="sr-only" aria-live="assertive">{avisoTiempo}</div>

        {tiempoTotal && restante <= 0 && (
          <Aviso tipo="error" icono="⏰" className="animate-fade">¡Se acabó el tiempo del simulacro! Calculando tus resultados…</Aviso>
        )}
        {tiempoTotal && restante > 0 && restante === 300 && <div className="sr-only" role="status">Quedan 5 minutos</div>}

        {/* Aviso tiempo agotado */}
        {tiempoAgotado && (
          <Aviso tipo="error" icono="⏰" className="animate-fade" role={undefined}>
            ¡Tiempo agotado!{' '}
            {modoExamen && seleccion ? 'Se guarda la opción que marcaste.' : 'Pasando a la siguiente pregunta...'}
          </Aviso>
        )}

        {/* Card de pregunta */}
        <QuestionCard
          key={`${preguntaActual.id}-${indice}`}
          pregunta={preguntaActual}
          numeroPregunta={indice + 1}
          totalPreguntas={preguntas.length}
          modoExamen={modoExamen}
          seleccionada={seleccion}
          bloqueada={tiempoAgotado || (Boolean(tiempoTotal) && restante <= 0)}
          onSeleccionar={setSeleccion}
          onSiguiente={() => handleSiguiente(seleccion)}
        />
      </div>
    </div>
  )
}
