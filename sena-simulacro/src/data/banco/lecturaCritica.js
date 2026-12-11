// Lectura Crítica — preguntas originales elaboradas para este simulacro,
// siguiendo las competencias de la guía de orientación Saber 11 del ICFES:
// 1) identificar y entender contenidos locales, 2) comprender cómo se articulan
// las partes de un texto, 3) reflexionar a partir de un texto y evaluar su contenido.

const PRUEBA = 'Lectura Crítica'
const FUENTE = 'Texto elaborado para este simulacro.'

const TEXTO_BICICLETAS = `En muchas ciudades latinoamericanas la bicicleta dejó de ser un juguete de domingo para convertirse en un medio de transporte. Sin embargo, la infraestructura no ha crecido al mismo ritmo que el número de ciclistas: las ciclorrutas se interrumpen sin aviso, terminan en avenidas de alta velocidad o comparten espacio con vendedores y peatones.

Algunos funcionarios sostienen que basta con pintar carriles para promover el uso de la bicicleta. No obstante, la experiencia de varias ciudades muestra que un carril pintado, sin separación física, apenas reduce los accidentes. Lo que realmente transforma la movilidad es una red continua, protegida y conectada con el transporte público. Pintar líneas es más barato, pero sale más caro en vidas.`

const TEXTO_IGNORANCIA = `Para muchos filósofos de la Antigüedad, reconocer la propia ignorancia era el primer paso del conocimiento. Quien cree saberlo todo no pregunta, y quien no pregunta no aprende. Por eso, el diálogo filosófico no buscaba derrotar al adversario, sino mostrar, a través de preguntas sucesivas, que las certezas que parecían firmes descansaban sobre supuestos no examinados.

El resultado de estas conversaciones no siempre era una respuesta definitiva; con frecuencia los interlocutores terminaban más confundidos que al principio. Pero esa confusión no era un fracaso: era la condición para empezar a pensar de verdad.`

const TEXTO_ABUELA = `Cuando mi abuela abrió la caja de lata, el olor a papel viejo llenó la cocina. Adentro había cartas amarradas con una cinta azul, fotografías con los bordes doblados y un boleto de tren a Santa Marta fechado en 1962. "Nunca lo usé", dijo, y se quedó mirando la ventana como si el tren todavía pudiera pasar.

Yo no pregunté nada. Había aprendido que en esa casa los silencios también contaban historias.`

const TEXTO_ENCUESTA = `Encuesta sobre hábitos de lectura en jóvenes de 15 a 19 años de un municipio colombiano (2025):

• Leen por gusto al menos un libro al año: 48 %
• Leen principalmente en pantallas (celular, tableta o computador): 71 %
• Se informan de noticias a través de redes sociales: 64 %
• Verifican la fuente de las noticias que leen: 22 %`

const TEXTO_UNIFORME = `Opinión 1: "El uniforme escolar reduce las diferencias visibles entre estudiantes de distintos ingresos y evita que la ropa se convierta en motivo de burla o de competencia. Además, fortalece el sentido de pertenencia a la institución."

Opinión 2: "Obligar a todos a vestir igual no elimina la desigualdad; solo la oculta. Además, el uniforme puede ser un gasto adicional para familias que ya tienen ropa suficiente para sus hijos."`

const TEXTO_SUENO = `Durante el sueño, el cerebro no se apaga. Al contrario, consolida los recuerdos del día, elimina sustancias de desecho y regula hormonas relacionadas con el apetito y el estado de ánimo. Por eso, los adolescentes que duermen menos de siete horas suelen tener más dificultades para concentrarse.

Aunque muchos creen que pueden "recuperar" el sueño perdido durante el fin de semana, los especialistas advierten que dormir de más el sábado no compensa por completo los efectos de varias noches de descanso insuficiente.`

const TEXTO_RIO = `Mi pueblo tiene un río que ya no canta:
lo callaron las dragas y el mercurio.
Los peces se fueron sin despedirse
y los niños aprendieron a nadar en los recuerdos.`

const lecturaCritica = [
  {
    id: 101, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_BICICLETAS, fuente: FUENTE,
    enunciado: '¿Cuál es la tesis que defiende el autor del texto?',
    opciones: [
      { letra: 'A', texto: 'La bicicleta es un medio de transporte más barato que el automóvil.' },
      { letra: 'B', texto: 'Para que la bicicleta sea un medio de transporte seguro se necesita una red de ciclorrutas continua, protegida y conectada.' },
      { letra: 'C', texto: 'Pintar carriles exclusivos es suficiente para aumentar el número de ciclistas en las ciudades.' },
      { letra: 'D', texto: 'Los vendedores y peatones son los principales responsables de los accidentes de los ciclistas.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El autor afirma que "lo que realmente transforma la movilidad es una red continua, protegida y conectada con el transporte público". Todo el texto se organiza para sostener esa idea.',
    explicacionOpciones: {
      A: 'El texto no compara costos entre la bicicleta y el automóvil.',
      C: 'Es la postura de "algunos funcionarios", que el autor precisamente refuta.',
      D: 'Los vendedores y peatones se mencionan como un problema de infraestructura, no como responsables de los accidentes.',
    },
    evalua: 'Identificar la tesis de un texto argumentativo.',
  },
  {
    id: 102, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_BICICLETAS, fuente: FUENTE,
    enunciado: 'En el texto, la frase "Algunos funcionarios sostienen que basta con pintar carriles" cumple la función de',
    opciones: [
      { letra: 'A', texto: 'presentar la evidencia principal que apoya la tesis del autor.' },
      { letra: 'B', texto: 'introducir una postura que el autor luego refuta con un contraargumento.' },
      { letra: 'C', texto: 'mostrar que el autor y los funcionarios están de acuerdo.' },
      { letra: 'D', texto: 'definir qué es una ciclorruta protegida.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Después de esa frase aparece el conector "No obstante", que introduce la objeción del autor: un carril pintado sin separación física apenas reduce los accidentes.',
    explicacionOpciones: {
      A: 'La frase no apoya la tesis; la contradice.',
      C: 'El autor se opone a esa postura.',
      D: 'La frase no contiene ninguna definición.',
    },
    evalua: 'Reconocer estrategias argumentativas, como la presentación y refutación de posturas contrarias.',
  },
  {
    id: 103, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_BICICLETAS, fuente: FUENTE,
    enunciado: 'La expresión "Pintar líneas es más barato, pero sale más caro en vidas" significa que',
    opciones: [
      { letra: 'A', texto: 'la pintura para carriles tiene un costo muy elevado.' },
      { letra: 'B', texto: 'el ahorro económico de una solución débil se paga con más accidentes y muertes.' },
      { letra: 'C', texto: 'los ciclistas deberían pagar por la construcción de las ciclorrutas.' },
      { letra: 'D', texto: 'las ciudades deben dejar de invertir en infraestructura para bicicletas.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'La frase contrasta el costo económico (bajo) con el costo humano (alto): una solución barata pero insegura termina causando más víctimas.',
    explicacionOpciones: {
      A: 'El texto dice lo contrario: pintar líneas es más barato.',
      C: 'El texto no habla de quién debe financiar las obras.',
      D: 'El autor pide más y mejor infraestructura, no menos.',
    },
    evalua: 'Comprender el sentido de expresiones figuradas en su contexto.',
  },
  {
    id: 104, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_IGNORANCIA, fuente: FUENTE,
    enunciado: 'Según el texto, la confusión con la que terminaban muchos diálogos filosóficos era',
    opciones: [
      { letra: 'A', texto: 'una prueba de que el método de las preguntas no funcionaba.' },
      { letra: 'B', texto: 'una consecuencia de la mala preparación de los interlocutores.' },
      { letra: 'C', texto: 'la condición necesaria para empezar a reflexionar con profundidad.' },
      { letra: 'D', texto: 'una estrategia para derrotar al adversario en la discusión.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'El texto lo dice de forma explícita: "esa confusión no era un fracaso: era la condición para empezar a pensar de verdad".',
    explicacionOpciones: {
      A: 'El texto aclara que la confusión no era un fracaso.',
      B: 'No se menciona la preparación de los interlocutores.',
      D: 'El texto afirma que el diálogo no buscaba derrotar al adversario.',
    },
    evalua: 'Identificar información explícita en un texto filosófico.',
  },
  {
    id: 105, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_IGNORANCIA, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes afirmaciones CONTRADICE lo planteado en el texto?',
    opciones: [
      { letra: 'A', texto: 'Quien no se hace preguntas difícilmente aprende algo nuevo.' },
      { letra: 'B', texto: 'El objetivo del diálogo filosófico era vencer al interlocutor demostrándole su error.' },
      { letra: 'C', texto: 'Muchas certezas se apoyan en ideas que nunca han sido examinadas.' },
      { letra: 'D', texto: 'Reconocer lo que no se sabe es un punto de partida para conocer.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El texto afirma que el diálogo filosófico "no buscaba derrotar al adversario", por lo que la opción B lo contradice directamente.',
    explicacionOpciones: {
      A: 'Coincide con la frase "quien no pregunta no aprende".',
      C: 'Coincide con la idea de que las certezas "descansaban sobre supuestos no examinados".',
      D: 'Es la idea con la que abre el texto.',
    },
    evalua: 'Evaluar la coherencia entre una afirmación y el contenido de un texto.',
  },
  {
    id: 106, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_IGNORANCIA, fuente: FUENTE,
    enunciado: 'En el texto, la expresión "supuestos no examinados" se refiere a',
    opciones: [
      { letra: 'A', texto: 'ideas que se aceptan como verdaderas sin haberlas analizado críticamente.' },
      { letra: 'B', texto: 'preguntas que nadie se atreve a formular en público.' },
      { letra: 'C', texto: 'conocimientos comprobados por medio de experimentos.' },
      { letra: 'D', texto: 'temas que los filósofos antiguos consideraban prohibidos.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Un "supuesto" es algo que se da por cierto; "no examinado" indica que nunca se ha revisado. Son ideas aceptadas sin análisis.',
    explicacionOpciones: {
      B: 'La expresión no se refiere a preguntas, sino a ideas que se dan por ciertas.',
      C: 'Es lo contrario: no han sido comprobadas.',
      D: 'El texto no menciona temas prohibidos.',
    },
    evalua: 'Comprender el significado de expresiones a partir del contexto.',
  },
  {
    id: 107, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_ABUELA, fuente: FUENTE,
    enunciado: 'La frase "se quedó mirando la ventana como si el tren todavía pudiera pasar" sugiere que la abuela',
    opciones: [
      { letra: 'A', texto: 'está esperando la llegada de un familiar en tren.' },
      { letra: 'B', texto: 'recuerda con nostalgia una oportunidad que no aprovechó.' },
      { letra: 'C', texto: 'quiere vender el boleto porque ya no le sirve.' },
      { letra: 'D', texto: 'vive cerca de una estación de tren.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El boleto "nunca" se usó y la abuela mira la ventana imaginando el tren: la comparación expresa nostalgia por un viaje (y quizá una vida) que no ocurrió.',
    explicacionOpciones: {
      A: 'Nada en el texto indica que espere a alguien.',
      C: 'El texto no sugiere ninguna intención de venderlo.',
      D: 'La frase es una comparación ("como si"), no una descripción del lugar.',
    },
    evalua: 'Interpretar el sentido de recursos literarios en un texto narrativo.',
  },
  {
    id: 108, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_ABUELA, fuente: FUENTE,
    enunciado: 'Con la frase final, "en esa casa los silencios también contaban historias", el narrador da a entender que',
    opciones: [
      { letra: 'A', texto: 'en su familia estaba prohibido hablar del pasado.' },
      { letra: 'B', texto: 'su abuela tenía problemas para comunicarse.' },
      { letra: 'C', texto: 'lo que no se dice también revela experiencias y emociones de la familia.' },
      { letra: 'D', texto: 'prefería no escuchar las historias de su abuela.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'El narrador decide no preguntar porque entiende que el silencio de la abuela comunica algo: un recuerdo doloroso o significativo.',
    explicacionOpciones: {
      A: 'No se habla de una prohibición; el silencio es una forma de comunicación.',
      B: 'La abuela sí habla ("Nunca lo usé"); el silencio no es un problema de comunicación.',
      D: 'El narrador no pregunta por respeto, no por desinterés.',
    },
    evalua: 'Inferir el sentido global de un texto literario.',
  },
  {
    id: 109, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_ABUELA, fuente: FUENTE,
    enunciado: '¿Qué tipo de narrador tiene el texto?',
    opciones: [
      { letra: 'A', texto: 'Un narrador en tercera persona que conoce los pensamientos de todos los personajes.' },
      { letra: 'B', texto: 'Un narrador en primera persona que participa en la escena.' },
      { letra: 'C', texto: 'Un narrador en segunda persona que se dirige al lector.' },
      { letra: 'D', texto: 'Un narrador que solo describe objetos sin participar en la historia.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El narrador habla de "mi abuela" y dice "Yo no pregunté nada": narra en primera persona y está presente en la escena.',
    explicacionOpciones: {
      A: 'El narrador no conoce los pensamientos de la abuela; solo observa lo que hace.',
      C: 'No se dirige al lector con "tú" o "usted".',
      D: 'El narrador participa: está en la cocina y decide no preguntar.',
    },
    evalua: 'Identificar elementos de la estructura de un texto narrativo.',
  },
  {
    id: 110, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_ENCUESTA, fuente: 'Datos ficticios elaborados para este simulacro.',
    enunciado: '¿Cuál de las siguientes conclusiones se apoya en los datos de la encuesta?',
    opciones: [
      { letra: 'A', texto: 'La mayoría de los jóvenes se informa por redes sociales, pero pocos verifican la fuente de las noticias.' },
      { letra: 'B', texto: 'Los jóvenes ya no leen libros.' },
      { letra: 'C', texto: 'Leer en pantallas disminuye la comprensión lectora.' },
      { letra: 'D', texto: 'Las redes sociales publican noticias falsas.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'El 64 % se informa por redes sociales y solo el 22 % verifica la fuente. Ambas cifras sostienen la conclusión A.',
    explicacionOpciones: {
      B: 'El 48 % sí lee al menos un libro al año por gusto.',
      C: 'La encuesta no mide la comprensión lectora.',
      D: 'La encuesta no evalúa la veracidad de las noticias.',
    },
    evalua: 'Interpretar información de textos discontinuos y establecer conclusiones válidas.',
  },
  {
    id: 111, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_ENCUESTA, fuente: 'Datos ficticios elaborados para este simulacro.',
    enunciado: '¿Cuál de las siguientes afirmaciones NO se puede concluir a partir de los datos?',
    opciones: [
      { letra: 'A', texto: 'Menos de la mitad de los jóvenes encuestados lee por gusto al menos un libro al año.' },
      { letra: 'B', texto: 'Más de dos tercios de los encuestados leen principalmente en pantallas.' },
      { letra: 'C', texto: 'Los jóvenes que leen en pantallas no leen libros por gusto.' },
      { letra: 'D', texto: 'Menos de una cuarta parte de los encuestados verifica la fuente de las noticias.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'Los datos son porcentajes independientes: no permiten saber si los que leen en pantallas son los mismos que no leen libros. La relación de la opción C no se puede establecer.',
    explicacionOpciones: {
      A: 'Sí se concluye: 48 % es menos de la mitad.',
      B: 'Sí se concluye: 71 % es más de dos tercios (≈ 66,7 %).',
      D: 'Sí se concluye: 22 % es menos de una cuarta parte (25 %).',
    },
    evalua: 'Evaluar la validez de inferencias a partir de datos.',
  },
  {
    id: 112, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_UNIFORME, fuente: FUENTE,
    enunciado: '¿En qué punto principal están en desacuerdo las dos opiniones?',
    opciones: [
      { letra: 'A', texto: 'En si el uniforme debe ser de un color o de otro.' },
      { letra: 'B', texto: 'En si el uniforme realmente contribuye a disminuir la desigualdad entre los estudiantes.' },
      { letra: 'C', texto: 'En si los colegios deben existir.' },
      { letra: 'D', texto: 'En si los estudiantes deben asistir a clases.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'La opinión 1 dice que el uniforme reduce las diferencias visibles; la opinión 2 responde que no elimina la desigualdad, solo la oculta.',
    explicacionOpciones: {
      A: 'Ninguna opinión habla de colores.',
      C: 'Ninguna cuestiona la existencia de los colegios.',
      D: 'Ninguna discute la asistencia a clases.',
    },
    evalua: 'Comparar perspectivas e identificar el punto de controversia entre dos textos.',
  },
  {
    id: 113, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_UNIFORME, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes datos fortalecería el argumento de la opinión 2?',
    opciones: [
      { letra: 'A', texto: 'En los colegios con uniforme, los estudiantes siguen distinguiéndose por marcas de zapatos, celulares y accesorios.' },
      { letra: 'B', texto: 'La mayoría de los padres prefiere que sus hijos usen uniforme.' },
      { letra: 'C', texto: 'Los uniformes se fabrican con telas resistentes y duran varios años.' },
      { letra: 'D', texto: 'Los estudiantes con uniforme reportan un mayor sentido de pertenencia al colegio.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'Si las diferencias económicas siguen viéndose en otros objetos, se confirma que el uniforme "no elimina la desigualdad; solo la oculta".',
    explicacionOpciones: {
      B: 'La preferencia de los padres no dice nada sobre la desigualdad.',
      C: 'La durabilidad podría debilitar el argumento del gasto adicional.',
      D: 'Este dato apoya la opinión 1, no la 2.',
    },
    evalua: 'Evaluar qué evidencia refuerza o debilita un argumento.',
  },
  {
    id: 114, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'Según el texto, una de las funciones del cerebro durante el sueño es',
    opciones: [
      { letra: 'A', texto: 'apagarse por completo para descansar.' },
      { letra: 'B', texto: 'consolidar los recuerdos del día.' },
      { letra: 'C', texto: 'producir nuevas neuronas cada noche.' },
      { letra: 'D', texto: 'aumentar la necesidad de dormir el fin de semana.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'El texto afirma que durante el sueño el cerebro "consolida los recuerdos del día".',
    explicacionOpciones: {
      A: 'El texto dice exactamente lo contrario: "el cerebro no se apaga".',
      C: 'El texto no menciona la producción de neuronas.',
      D: 'El texto no atribuye esa función al cerebro.',
    },
    evalua: 'Identificar información explícita en un texto expositivo.',
  },
  {
    id: 115, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'En el texto, el conector "Al contrario" se usa para',
    opciones: [
      { letra: 'A', texto: 'añadir un ejemplo a la idea anterior.' },
      { letra: 'B', texto: 'oponer la creencia de que el cerebro se apaga a lo que realmente ocurre durante el sueño.' },
      { letra: 'C', texto: 'concluir el texto con un resumen.' },
      { letra: 'D', texto: 'indicar el orden temporal de los hechos.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"Al contrario" introduce una idea opuesta: el cerebro no se apaga, sino que realiza muchas funciones.',
    explicacionOpciones: {
      A: 'No añade un ejemplo; contrapone dos ideas.',
      C: 'Aparece al inicio, no al final del texto.',
      D: 'No es un conector temporal.',
    },
    evalua: 'Comprender la función de los conectores en la estructura de un texto.',
  },
  {
    id: 116, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: '¿Cuál es el propósito principal del texto?',
    opciones: [
      { letra: 'A', texto: 'Vender un medicamento para dormir mejor.' },
      { letra: 'B', texto: 'Narrar la experiencia personal de un adolescente que no duerme.' },
      { letra: 'C', texto: 'Informar sobre las funciones del sueño y corregir una creencia común.' },
      { letra: 'D', texto: 'Convencer a los adultos de que duerman los fines de semana.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'El texto explica qué hace el cerebro mientras dormimos y advierte que "recuperar" el sueño el fin de semana no compensa por completo el descanso perdido.',
    explicacionOpciones: {
      A: 'No se menciona ningún producto.',
      B: 'No es un texto narrativo ni cuenta una experiencia personal.',
      D: 'El texto cuestiona precisamente la idea de recuperar el sueño el fin de semana.',
    },
    evalua: 'Reconocer la intención comunicativa de un texto.',
  },
  {
    id: 117, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_RIO, fuente: 'Poema elaborado para este simulacro.',
    enunciado: '¿Qué denuncia principalmente el poema?',
    opciones: [
      { letra: 'A', texto: 'La falta de escuelas de natación en el pueblo.' },
      { letra: 'B', texto: 'La contaminación del río por la minería y su efecto en la comunidad.' },
      { letra: 'C', texto: 'La migración de los habitantes del pueblo hacia la ciudad.' },
      { letra: 'D', texto: 'La desaparición de la música tradicional del pueblo.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Las "dragas" y el "mercurio" están asociados a la minería. El río "ya no canta" y los peces se fueron: el poema denuncia la contaminación y sus consecuencias.',
    explicacionOpciones: {
      A: 'La natación aparece en sentido figurado, no como una carencia de escuelas.',
      C: 'Los que se van son los peces, no los habitantes.',
      D: '"Ya no canta" es una personificación del río, no una referencia a la música.',
    },
    evalua: 'Interpretar el sentido global de un texto poético.',
  },
  {
    id: 118, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_RIO, fuente: 'Poema elaborado para este simulacro.',
    enunciado: 'El verso "y los niños aprendieron a nadar en los recuerdos" sugiere que',
    opciones: [
      { letra: 'A', texto: 'los niños del pueblo son excelentes nadadores.' },
      { letra: 'B', texto: 'los niños prefieren las piscinas al río.' },
      { letra: 'C', texto: 'las nuevas generaciones ya no pueden disfrutar del río y solo lo conocen a través de la memoria de otros.' },
      { letra: 'D', texto: 'los niños olvidaron cómo era el río.' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'Nadar "en los recuerdos" es una metáfora: el río sano ya no existe, así que los niños solo pueden conocerlo por lo que les cuentan.',
    explicacionOpciones: {
      A: 'El verso es una metáfora; no habla de la habilidad para nadar.',
      B: 'El poema no menciona piscinas.',
      D: 'Es lo contrario: el río sobrevive en los recuerdos.',
    },
    evalua: 'Interpretar metáforas y relacionarlas con el sentido global del texto.',
  },
]

export default lecturaCritica
