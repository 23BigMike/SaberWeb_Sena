// Preguntas pequeñas para las pruebas automáticas
export const preguntaA = {
  id: 9001, prueba: 'Matemáticas', dificultad: 'Baja',
  enunciado: '¿Cuánto es 2 + 2?',
  opciones: [
    { letra: 'A', texto: 'Tres' },
    { letra: 'B', texto: 'Cuatro' },
    { letra: 'C', texto: 'Cinco' },
    { letra: 'D', texto: 'Seis' },
  ],
  respuestaCorrecta: 'B',
  explicacion: '2 + 2 = 4.',
  explicacionOpciones: { A: 'Falta uno.', C: 'Sobra uno.', D: 'Sobran dos.' },
}

export const preguntaB = {
  id: 9002, prueba: 'Inglés', dificultad: 'Baja',
  enunciado: 'Choose the color of the sky.',
  opciones: [
    { letra: 'A', texto: 'Blue' },
    { letra: 'B', texto: 'Green' },
    { letra: 'C', texto: 'Red' },
  ],
  respuestaCorrecta: 'A',
  explicacion: 'The sky is blue.',
}
