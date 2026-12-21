// voz.js — Lectura en voz alta con la síntesis de voz del navegador.
export const hayVoz = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

// Texto que se lee: contexto, enunciado y opciones
export function textoParaLeer(pregunta) {
  return [
    pregunta.contexto,
    pregunta.enunciado,
    ...pregunta.opciones.map(o => `Opción ${o.letra}. ${o.texto}`),
  ].filter(Boolean).join('. ')
}

export const idiomaDe = pregunta => (pregunta.prueba === 'Inglés' ? 'en-US' : 'es-CO')
