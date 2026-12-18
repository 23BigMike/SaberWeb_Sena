// repaso.js — Banco de repaso (400 preguntas, 80 por prueba).
//
// Preguntas originales que siguen los tipos de pregunta, contextos y competencias
// que más se repiten en los cuadernillos y guías de orientación Saber 11 publicados
// por el ICFES entre 2021 y 2026. No son preguntas copiadas del ICFES: sus
// condiciones de uso no permiten reproducir los cuadernillos en otras obras.
//
// Cada pregunta trae el campo `habilidad` (clave de src/data/habilidades.js).
// Rangos de id: Lectura Crítica 1001-1080, Matemáticas 2001-2080,
// Sociales 3001-3080, Ciencias 4001-4080, Inglés 5001-5080.

import lecturaCritica3 from './lecturaCritica3.js'
import lecturaCritica4 from './lecturaCritica4.js'
import matematicas3 from './matematicas3.js'
import matematicas4 from './matematicas4.js'
import sociales3 from './sociales3.js'
import sociales4 from './sociales4.js'
import cienciasNaturales3 from './cienciasNaturales3.js'
import cienciasNaturales4 from './cienciasNaturales4.js'
import ingles3 from './ingles3.js'
import ingles4 from './ingles4.js'

const bancoRepaso = [
  ...lecturaCritica3,
  ...lecturaCritica4,
  ...matematicas3,
  ...matematicas4,
  ...sociales3,
  ...sociales4,
  ...cienciasNaturales3,
  ...cienciasNaturales4,
  ...ingles3,
  ...ingles4,
]

export default bancoRepaso
