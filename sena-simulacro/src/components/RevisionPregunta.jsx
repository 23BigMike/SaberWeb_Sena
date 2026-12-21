import Recursos from './Recursos.jsx'
import BotonMarcar from './BotonMarcar.jsx'
import NotaPregunta from './NotaPregunta.jsx'
import '../styles/Result.css'

// Muestra la pregunta completa con la respuesta correcta y la explicación.
// seleccionada: la opción que marcó el estudiante (opcional; en el banco de preguntas no hay).
export default function RevisionPregunta({ pregunta, seleccionada = null }) {
  return (
    <div className="revision">
      {pregunta.contexto && (
        <div className="revision-contexto">{pregunta.contexto}</div>
      )}
      {pregunta.fuente && <div className="revision-fuente">Fuente: {pregunta.fuente}</div>}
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
      <div className="revision-acciones"><NotaPregunta preguntaId={pregunta.id} /><BotonMarcar preguntaId={pregunta.id} /></div>
    </div>
  )
}
