import { useState } from 'react'
import { obtenerNotas, guardarNota, CLAVE_NOTAS, MAXIMO_CARACTERES } from '../utils/notas.js'
import { useDatos } from '../utils/useDatos.js'
import Boton from './Boton.jsx'
import Campo from './Campo.jsx'

const CLAVES = [CLAVE_NOTAS]

// Nota personal del estudiante sobre una pregunta (se guarda en el navegador)
export default function NotaPregunta({ preguntaId }) {
  const notas = useDatos(obtenerNotas, CLAVES)
  const guardada = notas[preguntaId] ?? ''
  const [editando, setEditando] = useState(false)
  const [texto, setTexto] = useState(guardada)

  const abrir = () => {
    setTexto(guardada)
    setEditando(true)
  }
  const guardar = () => {
    guardarNota(preguntaId, texto)
    setEditando(false)
  }

  if (editando) {
    return (
      <div className="nota-pregunta">
        <Campo
          como="textarea"
          etiqueta="📝 Mi nota"
          value={texto}
          maxLength={MAXIMO_CARACTERES}
          rows={3}
          placeholder="Ej.: recordar que la tesis suele estar en el primer párrafo…"
          onChange={e => setTexto(e.target.value)}
        />
        <div className="nota-acciones">
          <span className="nota-contador">{texto.length}/{MAXIMO_CARACTERES}</span>
          <Boton tamano="pequeno" onClick={() => setEditando(false)}>Cancelar</Boton>
          <Boton variante="primario" tamano="pequeno" onClick={guardar}>Guardar nota</Boton>
        </div>
      </div>
    )
  }

  return guardada ? (
    <div className="nota-pregunta nota-guardada">
      <span className="nota-etiqueta">📝 Mi nota</span>
      <p>{guardada}</p>
      <Boton tamano="pequeno" onClick={abrir}>Editar nota</Boton>
    </div>
  ) : (
    <button type="button" className="btn-marcar" onClick={abrir}>
      <span aria-hidden="true">📝</span> <span>Agregar nota</span>
    </button>
  )
}
