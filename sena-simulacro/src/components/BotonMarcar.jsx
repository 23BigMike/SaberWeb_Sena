import { obtenerMarcadas, alternarMarcada, CLAVE_MARCADAS } from '../utils/marcadas.js'
import { useDatos } from '../utils/useDatos.js'

const CLAVES = [CLAVE_MARCADAS]

// Botón ⭐ para guardar una pregunta y repasarla después
export default function BotonMarcar({ preguntaId, compacto = false }) {
  const marcadas = useDatos(obtenerMarcadas, CLAVES)
  const marcada = marcadas.includes(preguntaId)

  return (
    <button
      type="button"
      className={`btn-marcar ${marcada ? 'marcada' : ''} ${compacto ? 'compacto' : ''}`}
      aria-pressed={marcada}
      aria-label={marcada ? 'Quitar de preguntas guardadas' : 'Guardar pregunta para repasar'}
      title={marcada ? 'Quitar de preguntas guardadas' : 'Guardar para repasar después'}
      onClick={(e) => {
        e.stopPropagation()
        alternarMarcada(preguntaId)
      }}
    >
      <span aria-hidden="true">{marcada ? '⭐' : '☆'}</span>
      {!compacto && <span>{marcada ? 'Guardada' : 'Guardar'}</span>}
    </button>
  )
}
