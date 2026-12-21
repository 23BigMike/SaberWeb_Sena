import { useEffect, useState } from 'react'
import { obtenerPreferencias, CLAVE_PREFERENCIAS } from '../utils/preferencias.js'
import { useDatos } from '../utils/useDatos.js'
import { hayVoz, textoParaLeer, idiomaDe } from '../utils/voz.js'

const CLAVES = [CLAVE_PREFERENCIAS]

// Botón para escuchar la pregunta (útil para estudiantes con baja visión o dislexia)
export default function LeerEnVozAlta({ pregunta }) {
  const { voz } = useDatos(obtenerPreferencias, CLAVES)
  const [leyendo, setLeyendo] = useState(false)

  // Al cambiar de pregunta o salir, se detiene la lectura
  useEffect(() => () => { if (hayVoz()) window.speechSynthesis.cancel() }, [pregunta.id])

  if (!voz || !hayVoz()) return null

  const alternar = () => {
    const sintesis = window.speechSynthesis
    if (leyendo) {
      sintesis.cancel()
      setLeyendo(false)
      return
    }
    sintesis.cancel()
    const frase = new window.SpeechSynthesisUtterance(textoParaLeer(pregunta))
    frase.lang = idiomaDe(pregunta)
    frase.rate = 0.95
    frase.onend = () => setLeyendo(false)
    frase.onerror = () => setLeyendo(false)
    sintesis.speak(frase)
    setLeyendo(true)
  }

  return (
    <button
      type="button"
      className={`btn-marcar ${leyendo ? 'marcada' : ''}`}
      onClick={alternar}
      aria-pressed={leyendo}
      aria-label={leyendo ? 'Detener lectura en voz alta' : 'Leer la pregunta en voz alta'}
      title={leyendo ? 'Detener lectura' : 'Escuchar la pregunta'}
    >
      <span aria-hidden="true">{leyendo ? '⏹' : '🔊'}</span>
      <span className="hide-mobile">{leyendo ? 'Detener' : 'Escuchar'}</span>
    </button>
  )
}
