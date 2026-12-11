// Lectura Crítica (ampliación) — preguntas originales elaboradas para este simulacro.

const PRUEBA = 'Lectura Crítica'
const FUENTE = 'Texto elaborado para este simulacro.'

const TEXTO_IA = `La llegada de la inteligencia artificial a los colegios ha despertado dos reacciones opuestas. Para algunos docentes, herramientas capaces de redactar ensayos en segundos son una amenaza: los estudiantes dejarán de pensar por sí mismos. Para otros, prohibirlas es tan inútil como lo fue prohibir la calculadora; lo sensato es enseñar a usarlas con criterio.

Ambas posturas comparten, sin embargo, un supuesto discutible: que la tecnología determina por sí sola lo que ocurre en el aula. La historia de la educación sugiere otra cosa. El tablero, el libro de texto o internet no transformaron la enseñanza por su sola presencia, sino por las prácticas que los maestros construyeron alrededor de ellos. Con la inteligencia artificial ocurrirá lo mismo: su efecto dependerá menos de lo que la herramienta puede hacer que de las preguntas que la escuela decida hacerle.`

const TEXTO_CARICATURA = `Descripción de una caricatura:

Un hombre de corbata riega con una manguera un pequeño árbol sembrado en una maceta. A su alrededor, hasta donde alcanza la vista, solo hay troncos cortados. Detrás de él, un gran letrero dice: "Programa de reforestación — Maderas El Progreso S.A.".`

const TEXTO_ZORRO = `El zorro llegó al gallinero y encontró la puerta abierta. "Qué descuido", pensó, y entró. Las gallinas, en lugar de huir, lo rodearon y le ofrecieron maíz. Desconcertado, el zorro comió, agradeció y se fue.

A la noche siguiente volvió, y la siguiente también. Con el tiempo olvidó a qué había venido la primera vez. Las gallinas, en cambio, nunca lo olvidaron.`

const TEXTO_AUTONOMIA = `Ser mayor de edad, en sentido intelectual, no depende de los años cumplidos, sino de la capacidad de pensar por cuenta propia. Muchas personas permanecen toda su vida en una especie de minoría de edad: dejan que otros —el libro, el experto, la costumbre— decidan por ellas qué creer y cómo actuar.

No lo hacen por falta de inteligencia, sino por comodidad y por miedo. Pensar por uno mismo exige valor, porque implica equivocarse sin tener a quién culpar.`

const TABLA_AGUA = {
  titulo: 'Consumo de agua en tres municipios (datos ficticios)',
  encabezados: ['Municipio', 'Litros por persona al día', 'Habitantes'],
  filas: [
    ['A', 180, 20000],
    ['B', 95, 60000],
    ['C', 120, 35000],
  ],
}

const TEXTO_NOTICIA = `El pasado martes, el concejo municipal aprobó la construcción de un nuevo parque en el barrio San José. La obra costará 2.000 millones de pesos y estará lista en 2027. Sin duda, se trata de la mejor decisión que ha tomado el concejo en los últimos diez años.`

const TEXTO_CLASICOS = `Se suele decir que los clásicos son libros que todo el mundo admira y nadie lee. Quizá el problema no sea de los lectores, sino de la manera como se les presentan: como monumentos que hay que respetar, no como conversaciones en las que se puede participar.

Un clásico no es un libro sin defectos; es un libro que sigue provocando preguntas siglos después de haber sido escrito.`

const lecturaCritica2 = [
  {
    id: 119, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: 'Según el autor, ¿qué supuesto comparten las dos posturas sobre la inteligencia artificial en los colegios?',
    opciones: [
      { letra: 'A', texto: 'Que la inteligencia artificial debe prohibirse en las aulas.' },
      { letra: 'B', texto: 'Que la tecnología determina por sí sola lo que ocurre en el aula.' },
      { letra: 'C', texto: 'Que la calculadora perjudicó el aprendizaje de las matemáticas.' },
      { letra: 'D', texto: 'Que los docentes no saben usar la tecnología.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El texto lo dice de forma explícita: "Ambas posturas comparten, sin embargo, un supuesto discutible: que la tecnología determina por sí sola lo que ocurre en el aula".',
    explicacionOpciones: {
      A: 'Solo una de las posturas está a favor de prohibirla.',
      C: 'La calculadora se usa como comparación, no como algo que ambas posturas crean.',
      D: 'El texto no afirma eso.',
    },
    evalua: 'Identificar información explícita sobre las posturas presentes en un texto.',
  },
  {
    id: 120, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: '¿Cuál es la posición del autor frente al efecto de la inteligencia artificial en la educación?',
    opciones: [
      { letra: 'A', texto: 'Será negativo, porque los estudiantes dejarán de pensar.' },
      { letra: 'B', texto: 'Será positivo, porque es una herramienta muy poderosa.' },
      { letra: 'C', texto: 'Dependerá de las prácticas que los maestros construyan alrededor de ella.' },
      { letra: 'D', texto: 'Será nulo, porque ninguna tecnología ha cambiado la enseñanza.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'El autor afirma que su efecto "dependerá menos de lo que la herramienta puede hacer que de las preguntas que la escuela decida hacerle", es decir, de las prácticas pedagógicas.',
    explicacionOpciones: {
      A: 'Es la postura de algunos docentes, que el autor considera basada en un supuesto discutible.',
      B: 'El autor no valora la herramienta por su poder, sino por su uso.',
      D: 'El autor dice que las tecnologías sí transformaron la enseñanza, pero gracias a las prácticas.',
    },
    evalua: 'Identificar la tesis del autor y diferenciarla de otras posturas del texto.',
  },
  {
    id: 121, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: 'En el primer párrafo, la mención de la calculadora sirve para',
    opciones: [
      { letra: 'A', texto: 'presentar una analogía que usan quienes proponen enseñar a usar la inteligencia artificial.' },
      { letra: 'B', texto: 'demostrar que la calculadora es más útil que la inteligencia artificial.' },
      { letra: 'C', texto: 'criticar a los docentes que prohibieron la calculadora.' },
      { letra: 'D', texto: 'explicar cómo funciona la inteligencia artificial.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Quienes defienden enseñar a usar la IA comparan su prohibición con la de la calculadora: ambas serían inútiles. Es una analogía.',
    explicacionOpciones: {
      B: 'No se comparan la utilidad de las dos herramientas.',
      C: 'La comparación no busca criticar a esos docentes, sino apoyar una postura actual.',
      D: 'La calculadora no explica el funcionamiento de la IA.',
    },
    evalua: 'Reconocer la función de las analogías en un texto argumentativo.',
  },
  {
    id: 122, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes hallazgos DEBILITARÍA la tesis del autor?',
    opciones: [
      { letra: 'A', texto: 'En colegios con prácticas pedagógicas muy distintas, la inteligencia artificial produjo exactamente los mismos efectos.' },
      { letra: 'B', texto: 'Los colegios que diseñaron actividades críticas con la IA obtuvieron mejores resultados.' },
      { letra: 'C', texto: 'El uso del tablero cambió según la forma de enseñar de cada maestro.' },
      { letra: 'D', texto: 'Algunos estudiantes usan la inteligencia artificial para copiar tareas.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Si la IA produce los mismos efectos sin importar las prácticas, entonces la herramienta sí determinaría por sí sola lo que ocurre, lo contrario de lo que sostiene el autor.',
    explicacionOpciones: {
      B: 'Este hallazgo apoya la tesis: las prácticas marcan la diferencia.',
      C: 'También apoya la tesis del autor.',
      D: 'No dice nada sobre si el efecto depende de las prácticas.',
    },
    evalua: 'Evaluar qué evidencia debilita un argumento.',
  },
  {
    id: 123, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_CARICATURA, fuente: 'Caricatura descrita para este simulacro.',
    enunciado: '¿Qué critica principalmente la caricatura?',
    opciones: [
      { letra: 'A', texto: 'La falta de agua para regar los árboles.' },
      { letra: 'B', texto: 'La contradicción entre el discurso ambiental de la empresa y la deforestación que causa.' },
      { letra: 'C', texto: 'Que los programas de reforestación sean demasiado costosos.' },
      { letra: 'D', texto: 'Que las personas no sepan sembrar árboles.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'La empresa presume un "programa de reforestación" con un solo árbol en maceta, mientras alrededor solo hay troncos cortados. La caricatura denuncia esa incoherencia.',
    explicacionOpciones: {
      A: 'El hombre tiene una manguera; el agua no es el problema.',
      C: 'No se menciona el costo.',
      D: 'La crítica no es sobre la habilidad de sembrar.',
    },
    evalua: 'Interpretar el sentido crítico de un texto icónico (caricatura).',
  },
  {
    id: 124, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_CARICATURA, fuente: 'Caricatura descrita para este simulacro.',
    enunciado: '¿Cuál de los siguientes enunciados expresa una idea similar a la de la caricatura?',
    opciones: [
      { letra: 'A', texto: 'Algunas empresas promocionan pequeñas acciones ecológicas para ocultar el daño ambiental que causan.' },
      { letra: 'B', texto: 'Las empresas madereras son las únicas responsables de la deforestación.' },
      { letra: 'C', texto: 'Sembrar árboles en macetas es la mejor forma de reforestar.' },
      { letra: 'D', texto: 'Los letreros publicitarios contaminan el paisaje.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'La caricatura muestra un gesto "verde" mínimo usado como publicidad frente a una destrucción enorme. La opción A generaliza esa misma idea.',
    explicacionOpciones: {
      B: 'La caricatura no afirma que sean las únicas responsables.',
      C: 'Es lo contrario: el árbol en maceta resulta ridículo frente a la tala.',
      D: 'El letrero es parte de la crítica, pero no por contaminar el paisaje.',
    },
    evalua: 'Relacionar el contenido de un texto con otros enunciados que expresan ideas equivalentes.',
  },
  {
    id: 125, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_ZORRO, fuente: FUENTE,
    enunciado: 'La frase final, "Las gallinas, en cambio, nunca lo olvidaron", sugiere que las gallinas',
    opciones: [
      { letra: 'A', texto: 'no entendían que el zorro era peligroso.' },
      { letra: 'B', texto: 'actuaron de manera estratégica, conscientes del peligro que representaba el zorro.' },
      { letra: 'C', texto: 'se hicieron amigas del zorro y dejaron de temerle.' },
      { letra: 'D', texto: 'olvidaron cerrar la puerta del gallinero.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El zorro olvidó su intención (comérselas), pero las gallinas siempre la recordaron. Su amabilidad no era ingenuidad, sino una forma de protegerse.',
    explicacionOpciones: {
      A: 'La frase final indica que sí lo sabían.',
      C: 'Que "nunca lo olvidaron" muestra que mantenían presente el peligro.',
      D: 'La frase se refiere a la intención del zorro, no a la puerta.',
    },
    evalua: 'Inferir el sentido implícito de un texto narrativo.',
  },
  {
    id: 126, prueba: PRUEBA, dificultad: 'Baja', contexto: TEXTO_ZORRO, fuente: FUENTE,
    enunciado: '¿A qué tipo de texto se parece más el relato?',
    opciones: [
      { letra: 'A', texto: 'A una fábula, porque sus personajes son animales y sugiere una enseñanza.' },
      { letra: 'B', texto: 'A una noticia, porque informa sobre un hecho real.' },
      { letra: 'C', texto: 'A un texto instructivo, porque explica cómo cuidar gallinas.' },
      { letra: 'D', texto: 'A una biografía, porque narra la vida de un zorro.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Los personajes son animales con comportamientos humanos y la historia deja una enseñanza implícita, como en las fábulas.',
    explicacionOpciones: {
      B: 'No es un hecho real ni tiene estructura de noticia.',
      C: 'No da instrucciones.',
      D: 'No narra la vida completa de un personaje.',
    },
    evalua: 'Reconocer las características de los géneros textuales.',
  },
  {
    id: 127, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_AUTONOMIA, fuente: FUENTE,
    enunciado: 'Según el texto, ¿por qué muchas personas permanecen en una "minoría de edad" intelectual?',
    opciones: [
      { letra: 'A', texto: 'Por falta de inteligencia.' },
      { letra: 'B', texto: 'Por comodidad y por miedo.' },
      { letra: 'C', texto: 'Porque no han cumplido 18 años.' },
      { letra: 'D', texto: 'Porque no tienen acceso a libros.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El texto afirma: "No lo hacen por falta de inteligencia, sino por comodidad y por miedo".',
    explicacionOpciones: {
      A: 'El texto descarta expresamente esa causa.',
      C: 'El texto aclara que no depende de los años cumplidos.',
      D: 'Los libros aparecen como algo en lo que se delega el pensamiento, no como algo que falta.',
    },
    evalua: 'Identificar información explícita en un texto filosófico.',
  },
  {
    id: 128, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_AUTONOMIA, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes situaciones es un ejemplo de la "minoría de edad" descrita en el texto?',
    opciones: [
      { letra: 'A', texto: 'Una estudiante compara las propuestas de varios candidatos antes de votar.' },
      { letra: 'B', texto: 'Un joven vota por un candidato solo porque su familia siempre ha votado por ese partido, sin conocer sus propuestas.' },
      { letra: 'C', texto: 'Un estudiante consulta varias fuentes antes de escribir un ensayo.' },
      { letra: 'D', texto: 'Una persona cambia de opinión después de analizar nuevos argumentos.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El joven deja que "la costumbre" decida por él, sin pensar por cuenta propia. Es exactamente la actitud que el texto describe.',
    explicacionOpciones: {
      A: 'Comparar propuestas es pensar por cuenta propia.',
      C: 'Consultar fuentes para formarse una opinión también lo es.',
      D: 'Cambiar de opinión tras analizar argumentos muestra autonomía.',
    },
    evalua: 'Aplicar las ideas de un texto a situaciones concretas.',
  },
  {
    id: 129, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_AUTONOMIA, fuente: FUENTE,
    enunciado: 'La frase "Pensar por uno mismo exige valor, porque implica equivocarse sin tener a quién culpar" significa que',
    opciones: [
      { letra: 'A', texto: 'quien piensa por sí mismo debe asumir la responsabilidad de sus decisiones.' },
      { letra: 'B', texto: 'es mejor no equivocarse nunca.' },
      { letra: 'C', texto: 'los expertos son culpables de los errores de los demás.' },
      { letra: 'D', texto: 'solo las personas valientes son inteligentes.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Si uno decide por sí mismo, no puede culpar al experto o a la costumbre de sus errores: debe hacerse responsable. Por eso se necesita valor.',
    explicacionOpciones: {
      B: 'El texto acepta que equivocarse es parte de pensar por uno mismo.',
      C: 'El texto no culpa a los expertos.',
      D: 'El texto separa la inteligencia del valor.',
    },
    evalua: 'Comprender el sentido de una afirmación en su contexto.',
  },
  {
    id: 130, prueba: PRUEBA, dificultad: 'Media', tabla: TABLA_AGUA, fuente: 'Datos ficticios elaborados para este simulacro.',
    enunciado: '¿Cuál de las siguientes afirmaciones se sustenta en la tabla?',
    opciones: [
      { letra: 'A', texto: 'En el municipio A cada persona consume casi el doble de agua que en el municipio B.' },
      { letra: 'B', texto: 'El municipio C tiene más habitantes que el B.' },
      { letra: 'C', texto: 'En el municipio B se desperdicia más agua.' },
      { letra: 'D', texto: 'El municipio A tiene problemas de abastecimiento.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'En A cada persona usa 180 litros y en B 95. Como 95 × 2 = 190, 180 es casi el doble.',
    explicacionOpciones: {
      B: 'C tiene 35.000 habitantes y B tiene 60.000.',
      C: 'La tabla no habla de desperdicio.',
      D: 'La tabla no informa sobre el abastecimiento.',
    },
    evalua: 'Interpretar información de tablas y distinguir lo que se puede concluir de ellas.',
  },
  {
    id: 131, prueba: PRUEBA, dificultad: 'Alta', tabla: TABLA_AGUA, fuente: 'Datos ficticios elaborados para este simulacro.',
    enunciado: 'A partir de la tabla, un periódico tituló: "El municipio A es el que más agua gasta". Este titular es',
    opciones: [
      { letra: 'A', texto: 'correcto, porque en A cada persona consume más agua.' },
      { letra: 'B', texto: 'incorrecto, porque aunque cada persona de A consume más, el municipio B consume más agua en total por tener más habitantes.' },
      { letra: 'C', texto: 'correcto, porque A tiene menos habitantes.' },
      { letra: 'D', texto: 'incorrecto, porque el municipio C es el que más consume por persona.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Consumo total diario: A = 180 × 20.000 = 3,6 millones de litros; B = 95 × 60.000 = 5,7 millones; C = 120 × 35.000 = 4,2 millones. B es el que más gasta en total; el titular confunde consumo por persona con consumo total.',
    explicacionOpciones: {
      A: 'Consumir más por persona no implica consumir más en total.',
      C: 'Tener menos habitantes hace que su consumo total sea menor.',
      D: 'C consume 120 litros por persona, menos que A (180).',
    },
    evalua: 'Evaluar la validez de una conclusión a partir de datos.',
  },
  {
    id: 132, prueba: PRUEBA, dificultad: 'Baja', contexto: TEXTO_NOTICIA, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes partes del texto expresa una OPINIÓN?',
    opciones: [
      { letra: 'A', texto: '"El concejo municipal aprobó la construcción de un nuevo parque".' },
      { letra: 'B', texto: '"La obra costará 2.000 millones de pesos".' },
      { letra: 'C', texto: '"Estará lista en 2027".' },
      { letra: 'D', texto: '"Se trata de la mejor decisión que ha tomado el concejo en los últimos diez años".' },
    ],
    respuestaCorrecta: 'D',
    explicacion: 'Decir que es "la mejor decisión" es una valoración personal que no se puede comprobar; las demás son datos verificables.',
    explicacionOpciones: {
      A: 'Es un hecho que se puede verificar.',
      B: 'Es un dato verificable.',
      C: 'Es un dato sobre el plazo de la obra.',
    },
    evalua: 'Diferenciar hechos de opiniones.',
  },
  {
    id: 133, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_NOTICIA, fuente: FUENTE,
    enunciado: 'Si el texto pretende ser una noticia, la última oración',
    opciones: [
      { letra: 'A', texto: 'mejora su objetividad, porque da más información.' },
      { letra: 'B', texto: 'afecta su objetividad, porque mezcla la información con una valoración del autor.' },
      { letra: 'C', texto: 'es necesaria, porque toda noticia debe terminar con una conclusión.' },
      { letra: 'D', texto: 'no cambia nada, porque repite lo dicho antes.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Una noticia busca informar hechos de manera objetiva. Incluir la opinión del autor le resta objetividad.',
    explicacionOpciones: {
      A: 'La oración no agrega información verificable, sino una opinión.',
      C: 'Las noticias no necesitan conclusiones valorativas.',
      D: 'No repite nada; agrega un juicio nuevo.',
    },
    evalua: 'Reconocer las características de los textos informativos y evaluar su objetividad.',
  },
  {
    id: 134, prueba: PRUEBA, dificultad: 'Media', contexto: TEXTO_CLASICOS, fuente: FUENTE,
    enunciado: 'Para el autor, un clásico es',
    opciones: [
      { letra: 'A', texto: 'un libro sin defectos.' },
      { letra: 'B', texto: 'un libro que todo el mundo ha leído.' },
      { letra: 'C', texto: 'un libro que sigue provocando preguntas siglos después de escrito.' },
      { letra: 'D', texto: 'un libro escrito hace muchos siglos.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'El texto lo define así: "es un libro que sigue provocando preguntas siglos después de haber sido escrito".',
    explicacionOpciones: {
      A: 'El autor dice expresamente que un clásico no es un libro sin defectos.',
      B: 'El texto recuerda que se dice que "nadie lee" los clásicos.',
      D: 'La antigüedad sola no lo define; lo importante es que siga generando preguntas.',
    },
    evalua: 'Identificar definiciones explícitas en un texto.',
  },
  {
    id: 135, prueba: PRUEBA, dificultad: 'Alta', contexto: TEXTO_CLASICOS, fuente: FUENTE,
    enunciado: 'Del texto se puede inferir que, para que más personas lean los clásicos, el autor propondría',
    opciones: [
      { letra: 'A', texto: 'obligar a los estudiantes a memorizarlos.' },
      { letra: 'B', texto: 'presentarlos como textos con los que se puede dialogar y discutir.' },
      { letra: 'C', texto: 'reemplazarlos por libros más recientes.' },
      { letra: 'D', texto: 'construir monumentos en honor a sus autores.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El autor critica que se presenten "como monumentos que hay que respetar" y no "como conversaciones en las que se puede participar". Su propuesta implícita es lo segundo.',
    explicacionOpciones: {
      A: 'Memorizarlos reforzaría la idea de monumento intocable.',
      C: 'El autor valora los clásicos; no propone reemplazarlos.',
      D: 'Es lo contrario de lo que sugiere.',
    },
    evalua: 'Inferir propuestas implícitas a partir de la argumentación de un texto.',
  },
  {
    id: 136, prueba: PRUEBA, dificultad: 'Baja', contexto: TEXTO_CLASICOS, fuente: FUENTE,
    enunciado: 'En el texto, la expresión "monumentos que hay que respetar" se refiere a',
    opciones: [
      { letra: 'A', texto: 'estatuas de escritores famosos en las plazas.' },
      { letra: 'B', texto: 'una forma de presentar los clásicos como obras intocables y distantes.' },
      { letra: 'C', texto: 'libros que están prohibidos.' },
      { letra: 'D', texto: 'bibliotecas antiguas.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Es una metáfora: los clásicos se presentan como algo que se admira desde lejos, sin acercarse ni discutirlo.',
    explicacionOpciones: {
      A: 'La expresión es figurada, no se refiere a estatuas reales.',
      C: 'No se habla de prohibición.',
      D: 'No se refiere a lugares físicos.',
    },
    evalua: 'Interpretar expresiones figuradas en su contexto.',
  },
  {
    id: 137, prueba: PRUEBA, dificultad: 'Media',
    enunciado: '¿Qué conector completa mejor la oración? "El proyecto tenía objetivos muy claros; ________, no contó con los recursos necesarios para ejecutarse".',
    opciones: [
      { letra: 'A', texto: 'por lo tanto' },
      { letra: 'B', texto: 'sin embargo' },
      { letra: 'C', texto: 'además' },
      { letra: 'D', texto: 'es decir' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Entre "tenía objetivos claros" y "no contó con recursos" hay una relación de contraste, que se expresa con "sin embargo".',
    explicacionOpciones: {
      A: '"Por lo tanto" indica consecuencia, y la falta de recursos no es consecuencia de tener objetivos claros.',
      C: '"Además" suma ideas del mismo sentido.',
      D: '"Es decir" introduce una explicación o reformulación.',
    },
    evalua: 'Usar conectores para establecer relaciones lógicas entre ideas.',
  },
]

export default lecturaCritica2
