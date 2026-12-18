// Lectura Crítica (banco de repaso, parte 2) — textos y preguntas originales con
// los tipos de texto más frecuentes en los cuadernillos Saber 11 del ICFES:
// ensayos, entrevistas, fábulas, textos filosóficos, tablas, cartas al director,
// microrrelatos, posturas enfrentadas, divulgación científica y reseñas.

const PRUEBA = 'Lectura Crítica'
const FUENTE = 'Texto elaborado para este simulacro.'
const op = (...textos) => textos.map((texto, i) => ({ letra: 'ABCD'[i], texto }))

const TEXTO_PANTALLAS = `Durante años se pensó que leer en una pantalla era lo mismo que leer en papel. Varias investigaciones recientes matizan esa idea: cuando se trata de textos largos y complejos, los lectores en papel suelen comprender y recordar mejor que quienes leen en pantalla. Una posible explicación es que en la pantalla tendemos a leer en diagonal, saltando de un párrafo a otro como si buscáramos solo lo esencial.

Esto no significa que las pantallas sean enemigas de la lectura. Para buscar un dato, consultar un diccionario o leer una noticia breve, resultan muy prácticas. El problema aparece cuando trasladamos ese hábito de lectura rápida a textos que exigen atención sostenida. Quizá la pregunta no sea si leer en papel o en pantalla, sino cómo leer en cada uno.`

const TEXTO_ABEJAS = `—¿Por qué deberíamos preocuparnos por las abejas?
—Porque buena parte de los cultivos que comemos depende de la polinización. Sin abejas, frutas como el aguacate, el mango o la fresa serían mucho más escasas y caras.
—Pero hay quienes dicen que la naturaleza siempre se adapta.
—La naturaleza se adapta, sí, pero no al ritmo que nosotros necesitamos. Otras especies pueden polinizar, pero no con la misma eficiencia ni a la misma escala. Adaptarse puede tomar miles de años; una cosecha perdida es un problema de este año.
—¿Qué puede hacer una persona común?
—Sembrar flores nativas en el balcón, evitar los insecticidas en el jardín y comprar miel a apicultores locales. Parece poco, pero si lo hacen miles de personas, deja de ser poco.`

const TEXTO_FABULA = `Un colibrí bebía néctar de flor en flor cuando vio a una tortuga que avanzaba lentamente hacia el río.
—¡Qué vida tan aburrida la tuya! —le dijo—. Yo visito cien flores en lo que tú das diez pasos.
La tortuga no se detuvo.
—Es cierto —respondió—. Pero tú debes comer cada pocos minutos para no caer rendido, y yo llevo mi casa conmigo y puedo esperar semanas.
Al caer la tarde, el colibrí, agotado, buscaba todavía una flor abierta. La tortuga ya dormía junto al río.`

const TEXTO_LIBERTAD = `Algunos filósofos del siglo XX sostuvieron que el ser humano está «condenado a ser libre». Con esta expresión querían decir que no podemos dejar de elegir: incluso cuando decidimos no decidir, estamos tomando una decisión. Para ellos, no hay una naturaleza humana fija que determine lo que debemos ser; somos lo que hacemos con nuestra vida.

Esta idea tiene una consecuencia incómoda: si somos libres, también somos responsables. No podemos culpar por completo a la sociedad, a la familia o al destino de lo que elegimos. La libertad, así entendida, no es un regalo cómodo, sino una carga que produce angustia.`

const TABLA_TIEMPO_LIBRE = {
  titulo: 'Actividades en el tiempo libre de 200 jóvenes (cada uno podía elegir varias)',
  encabezados: ['Actividad', 'Número de jóvenes'],
  filas: [['Redes sociales', 150], ['Ver series', 120], ['Videojuegos', 110], ['Deporte', 90], ['Leer', 40]],
}

const TEXTO_CARTA = `Señor director:

Le escribo como usuaria diaria del transporte público de mi ciudad. Cada mañana espero más de cuarenta minutos un bus que, cuando llega, viene tan lleno que no puedo subir. La empresa asegura en sus anuncios que la frecuencia es de diez minutos. O sus relojes funcionan distinto a los nuestros o sus anuncios describen otra ciudad.

No pido milagros: pido que se cumpla lo que se promete y que se publiquen los horarios reales, para que podamos organizar nuestro día. Quienes dependemos del bus no tenemos otra alternativa.

Atentamente,
Marta Ríos, lectora`

const TEXTO_MICRORRELATO = `Cuando el último árbol del parque fue talado, la alcaldía instaló en su lugar una pantalla gigante que mostraba, día y noche, un bosque. Los niños aprendieron los nombres de los pájaros mirándola. Un día se fue la luz.`

const TEXTO_IA = `Autor 1: «Las herramientas de inteligencia artificial pueden convertirse en tutores incansables. Un estudiante que no entendió una explicación en clase puede pedir otra, y otra más, sin vergüenza de preguntar. Prohibirlas sería tan absurdo como haber prohibido la calculadora».

Autor 2: «La calculadora resuelve operaciones, pero no escribe ensayos ni piensa por nosotros. Si un estudiante entrega a una máquina la tarea de argumentar, nunca aprenderá a hacerlo. No se trata de prohibir, sino de diseñar tareas en las que la herramienta no pueda reemplazar el pensamiento propio».`

const TEXTO_MANGLARES = `Los manglares son bosques que crecen donde el río se encuentra con el mar. Sus raíces, que parecen zancos, frenan el oleaje y protegen las costas de la erosión y de las tormentas. Además, sirven de criadero para peces, cangrejos y camarones de los que dependen muchas comunidades pesqueras.

A pesar de ello, en las últimas décadas se han talado grandes extensiones de manglar para construir estanques de camarón, hoteles y carreteras. Paradójicamente, al destruir el manglar para criar camarones, se destruye el lugar donde los camarones silvestres se reproducen.`

const TEXTO_RESENA = `«El último tren» (película, 2025) cuenta la historia de una maquinista que debe conducir el último viaje de una línea férrea que será clausurada. La fotografía es extraordinaria: los paisajes andinos parecen pintados a mano. Sin embargo, el guion se queda corto. Los personajes secundarios aparecen y desaparecen sin explicación, y el final, que pretende ser conmovedor, resulta predecible. Es una película para ver por sus imágenes, no por su historia.`

const TEXTO_ETICA = `Algunos filósofos sostienen que una acción es correcta si produce el mayor bienestar para el mayor número de personas. Según esta idea, lo que importa son las consecuencias.

Sus críticos responden con un ejemplo: si un médico pudiera salvar a cinco pacientes trasplantándoles los órganos de un visitante sano, el cálculo de consecuencias parecería justificarlo, aunque casi todos sentimos que sería un acto monstruoso. Para estos críticos, existen derechos de las personas que no pueden sacrificarse, sin importar cuántos se beneficien.`

const lecturaCritica4 = [
  // --- Leer en pantalla (ensayo) ---
  {
    id: 1041, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_PANTALLAS, fuente: FUENTE,
    enunciado: 'Según el texto, ¿en qué caso los lectores en papel suelen comprender mejor que los lectores en pantalla?',
    opciones: op(
      'Cuando leen noticias breves.',
      'Cuando leen textos largos y complejos.',
      'Cuando buscan un dato puntual.',
      'Cuando consultan un diccionario.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El texto dice: "cuando se trata de textos largos y complejos, los lectores en papel suelen comprender y recordar mejor".',
    explicacionOpciones: {
      A: 'Para noticias breves, el texto dice que las pantallas son prácticas.',
      C: 'Buscar un dato es uno de los usos en que la pantalla resulta práctica.',
      D: 'Consultar un diccionario también se menciona como uso práctico de la pantalla.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 1042, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_PANTALLAS, fuente: FUENTE,
    enunciado: 'La oración "Esto no significa que las pantallas sean enemigas de la lectura" cumple la función de',
    opciones: op(
      'matizar lo dicho antes para evitar una conclusión exagerada.',
      'presentar una nueva investigación.',
      'contradecir los datos de las investigaciones.',
      'concluir que las pantallas son mejores que el papel.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Tras mostrar una desventaja de las pantallas, el autor aclara que no por eso son malas en general y menciona usos en que sí sirven.',
    explicacionOpciones: {
      B: 'No se presenta ninguna investigación nueva.',
      C: 'El autor no niega los datos; los precisa.',
      D: 'El autor no afirma que las pantallas sean mejores.',
    },
    evalua: 'Reconocer la función de una oración en el desarrollo del texto.',
  },
  {
    id: 1043, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_PANTALLAS, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes recomendaciones se deriva del texto?',
    opciones: op(
      'Nadie debería leer en pantalla.',
      'La lectura en papel siempre es más rápida.',
      'Los diccionarios en línea no son confiables.',
      'Para estudiar un capítulo difícil, conviene leer con atención sostenida, sin saltar párrafos.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El texto señala que el problema es leer en diagonal textos que exigen atención; la recomendación lógica es leer con atención los textos complejos.',
    explicacionOpciones: {
      A: 'El texto reconoce que las pantallas son útiles para ciertos usos.',
      B: 'El texto habla de comprensión, no de rapidez.',
      C: 'El texto menciona los diccionarios como un uso práctico de la pantalla.',
    },
    evalua: 'Derivar implicaciones de las ideas de un texto.',
  },
  {
    id: 1044, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_PANTALLAS, fuente: FUENTE,
    enunciado: 'La última oración del texto',
    opciones: op(
      'resume que el papel es superior a la pantalla.',
      'introduce un ejemplo de lectura en diagonal.',
      'replantea la discusión: lo importante es cómo leemos en cada soporte.',
      'presenta una cifra que respalda la tesis.',
    ),
    respuestaCorrecta: 'C',
    explicacion: '"Quizá la pregunta no sea si leer en papel o en pantalla, sino cómo leer en cada uno": cambia el foco de la discusión.',
    explicacionOpciones: {
      A: 'Precisamente evita escoger uno de los dos soportes.',
      B: 'No da un ejemplo.',
      D: 'No hay cifras.',
    },
    evalua: 'Identificar la función del cierre de un texto.',
  },

  // --- Entrevista sobre las abejas ---
  {
    id: 1045, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_ABEJAS, fuente: FUENTE,
    enunciado: 'Según la entrevistada, la desaparición de las abejas afectaría principalmente',
    opciones: op(
      'la disponibilidad y el precio de algunos alimentos.',
      'la producción de electricidad.',
      'la calidad del agua de los ríos.',
      'la cantidad de lluvias.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Dice que sin abejas frutas como el aguacate, el mango o la fresa "serían mucho más escasas y caras".',
    explicacionOpciones: {
      B: 'No se menciona la electricidad.',
      C: 'No se menciona el agua.',
      D: 'No se mencionan las lluvias.',
    },
    evalua: 'Identificar información explícita en una entrevista.',
  },
  {
    id: 1046, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_ABEJAS, fuente: FUENTE,
    enunciado: 'Ante la idea de que "la naturaleza siempre se adapta", la entrevistada',
    opciones: op(
      'la rechaza por completo y dice que la naturaleza no se adapta.',
      'la acepta en parte, pero señala que la adaptación es demasiado lenta para nuestras necesidades.',
      'la acepta y concluye que no hay motivo de preocupación.',
      'evita responder y cambia de tema.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"La naturaleza se adapta, sí, pero no al ritmo que nosotros necesitamos": concede la idea y la limita.',
    explicacionOpciones: {
      A: 'Dice "se adapta, sí".',
      C: 'Insiste en que sí hay motivos de preocupación.',
      D: 'Responde directamente a la objeción.',
    },
    evalua: 'Reconocer cómo se responde a una objeción.',
  },
  {
    id: 1047, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-estructura', contexto: TEXTO_ABEJAS, fuente: FUENTE,
    enunciado: '¿Qué tipo de texto es el anterior?',
    opciones: op(
      'Un relato con un narrador que cuenta una historia.',
      'Un ensayo con tesis y conclusión, sin interlocutores.',
      'Un poema dialogado.',
      'Una entrevista organizada en preguntas y respuestas.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El texto alterna preguntas de un entrevistador y respuestas de una persona que conoce el tema.',
    explicacionOpciones: {
      A: 'No hay narrador ni historia.',
      B: 'Hay dos interlocutores.',
      C: 'Está escrito en prosa, no en verso.',
    },
    evalua: 'Reconocer la estructura de un tipo de texto.',
  },
  {
    id: 1048, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_ABEJAS, fuente: FUENTE,
    enunciado: 'La frase final "si lo hacen miles de personas, deja de ser poco" busca',
    opciones: op(
      'criticar a quienes siembran flores en sus balcones.',
      'afirmar que las acciones individuales no sirven.',
      'animar al lector a actuar, mostrando que las acciones individuales suman.',
      'pedir dinero para proteger a las abejas.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Responde a la idea de que las acciones individuales son insignificantes: sumadas, tienen efecto.',
    explicacionOpciones: {
      A: 'Sembrar flores es una de sus recomendaciones.',
      B: 'Dice lo contrario.',
      D: 'No se habla de donaciones.',
    },
    evalua: 'Reconocer la intención persuasiva de un enunciado.',
  },

  // --- Fábula ---
  {
    id: 1049, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_FABULA, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes enseñanzas se desprende mejor de la fábula?',
    opciones: op(
      'El que madruga obtiene su recompensa.',
      'Cada forma de vida tiene sus ventajas; la rapidez no siempre es superior.',
      'Los animales lentos son más inteligentes que los rápidos.',
      'No conviene alimentarse de néctar.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El colibrí presume de su rapidez, pero termina agotado; la tortuga, lenta, tiene otras ventajas y descansa tranquila.',
    explicacionOpciones: {
      A: 'La fábula no habla de madrugar.',
      C: 'No compara inteligencias; muestra ventajas distintas.',
      D: 'Es una lectura demasiado literal.',
    },
    evalua: 'Identificar la enseñanza global de un texto narrativo.',
  },
  {
    id: 1050, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_FABULA, fuente: FUENTE,
    enunciado: 'El colibrí considera aburrida la vida de la tortuga porque',
    opciones: op(
      'ella se mueve muy lentamente.',
      'ella vive sola junto al río.',
      'ella no come néctar.',
      'ella duerme todo el día.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Le dice: "Yo visito cien flores en lo que tú das diez pasos": se burla de su lentitud.',
    explicacionOpciones: {
      B: 'El colibrí no menciona la soledad.',
      C: 'El colibrí no menciona la alimentación de la tortuga.',
      D: 'La tortuga duerme solo al final del día.',
    },
    evalua: 'Comprender las razones de un personaje.',
  },
  {
    id: 1051, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_FABULA, fuente: FUENTE,
    enunciado: 'Frente a la burla del colibrí, la actitud de la tortuga es',
    opciones: op(
      'agresiva, porque insulta al colibrí.',
      'triste, porque se siente inferior.',
      'indiferente, porque no le responde.',
      'serena, porque reconoce lo que dice el colibrí y expone sus propias ventajas.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Responde "Es cierto" y explica con calma sus ventajas, sin detenerse ni ofenderse.',
    explicacionOpciones: {
      A: 'No hay insultos.',
      B: 'Nada indica tristeza.',
      C: 'Sí le responde.',
    },
    evalua: 'Analizar la actitud de un personaje.',
  },

  // --- Libertad (texto filosófico) ---
  {
    id: 1052, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_LIBERTAD, fuente: FUENTE,
    enunciado: 'Según el texto, la expresión "condenado a ser libre" significa que',
    opciones: op(
      'la libertad es un castigo impuesto por la ley.',
      'quien es libre termina en la cárcel.',
      'el ser humano no puede evitar elegir, ni siquiera cuando decide no decidir.',
      'en realidad nadie es libre.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El texto lo explica: "no podemos dejar de elegir: incluso cuando decidimos no decidir, estamos tomando una decisión".',
    explicacionOpciones: {
      A: '"Condenado" es figurado; no habla de leyes.',
      B: 'Es una lectura literal equivocada.',
      D: 'Dice lo contrario: somos inevitablemente libres.',
    },
    evalua: 'Comprender el sentido de una expresión filosófica.',
  },
  {
    id: 1053, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-estructura', contexto: TEXTO_LIBERTAD, fuente: FUENTE,
    enunciado: 'En el texto, la relación entre libertad y responsabilidad es de',
    opciones: op(
      'consecuencia: si somos libres, entonces somos responsables.',
      'oposición: a más libertad, menos responsabilidad.',
      'igualdad: libertad y responsabilidad son lo mismo.',
      'independencia: una no tiene que ver con la otra.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Esta idea tiene una consecuencia incómoda: si somos libres, también somos responsables".',
    explicacionOpciones: {
      B: 'El texto las une, no las opone.',
      C: 'Una se deriva de la otra; no son idénticas.',
      D: 'El texto las relaciona directamente.',
    },
    evalua: 'Identificar relaciones lógicas entre ideas.',
  },
  {
    id: 1054, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_LIBERTAD, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes afirmaciones contradice la postura presentada en el texto?',
    opciones: op(
      'Una persona que no vota también está tomando una decisión.',
      'El carácter de cada persona está fijado desde que nace, y sus actos no dependen de sus elecciones.',
      'Cada persona construye lo que es a través de lo que hace.',
      'Culpar a otros de todas nuestras decisiones es una forma de evadir la responsabilidad.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El texto afirma que "no hay una naturaleza humana fija que determine lo que debemos ser". Decir que todo está fijado desde el nacimiento lo contradice.',
    explicacionOpciones: {
      A: 'Coincide con "decidir no decidir también es decidir".',
      C: 'Coincide con "somos lo que hacemos con nuestra vida".',
      D: 'Coincide con que no podemos culpar por completo a otros.',
    },
    evalua: 'Evaluar qué afirmaciones son coherentes con una postura.',
  },
  {
    id: 1055, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_LIBERTAD, fuente: FUENTE,
    enunciado: '¿Por qué el texto afirma que la libertad es "una carga que produce angustia"?',
    opciones: op(
      'Porque está prohibida en muchos países.',
      'Porque solo algunas personas pueden ejercerla.',
      'Porque la sociedad castiga a quienes son libres.',
      'Porque implica hacerse responsable de las propias decisiones sin poder culpar a otros.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Si somos libres, somos responsables de lo que elegimos y no podemos culpar a la sociedad, la familia o el destino: eso pesa.',
    explicacionOpciones: {
      A: 'El texto no habla de prohibiciones legales.',
      B: 'El texto dice que todos estamos condenados a ser libres.',
      C: 'El texto no habla de castigos sociales.',
    },
    evalua: 'Explicar el sentido de una afirmación a partir del texto.',
  },

  // --- Tabla: tiempo libre (texto discontinuo) ---
  {
    id: 1056, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', tabla: TABLA_TIEMPO_LIBRE, fuente: FUENTE,
    enunciado: 'Según la tabla, ¿qué actividad realiza el mayor número de jóvenes?',
    opciones: op('Ver series', 'Videojuegos', 'Redes sociales', 'Deporte'),
    respuestaCorrecta: 'C',
    explicacion: 'Redes sociales: 150 jóvenes, la cifra más alta.',
    explicacionOpciones: {
      A: '120 jóvenes, menos que redes sociales.',
      B: '110 jóvenes.',
      D: '90 jóvenes.',
    },
    evalua: 'Extraer información de una tabla.',
  },
  {
    id: 1057, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', tabla: TABLA_TIEMPO_LIBRE, fuente: FUENTE,
    enunciado: 'Un periódico publica el titular: "Solo el 20 % de los jóvenes lee en su tiempo libre: el resto odia la lectura". Este titular es inadecuado porque',
    opciones: op(
      'el porcentaje real de jóvenes que leen es 40 %.',
      'la encuesta dice cuántos leen, pero no informa qué opinan sobre la lectura los demás.',
      'según la encuesta, leer es la actividad preferida.',
      'con estos datos no se puede calcular ningún porcentaje.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '40 de 200 es efectivamente 20 %, pero no leer en el tiempo libre no significa "odiar la lectura": la encuesta no preguntó por gustos u opiniones.',
    explicacionOpciones: {
      A: '40 ÷ 200 = 20 %; el cálculo del titular es correcto.',
      C: 'Leer es la actividad menos elegida.',
      D: 'Sí se pueden calcular porcentajes.',
    },
    evalua: 'Evaluar si una conclusión se apoya en los datos.',
  },
  {
    id: 1058, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', tabla: TABLA_TIEMPO_LIBRE, fuente: FUENTE,
    enunciado: 'La suma de los datos de la tabla es 510, aunque se encuestó a 200 jóvenes. ¿Cómo se explica?',
    opciones: op(
      'Cada joven podía elegir más de una actividad.',
      'La encuesta tiene un error de suma.',
      'En realidad se encuestó a 510 jóvenes.',
      'También se contaron las respuestas de los padres.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El título aclara que cada joven podía elegir varias actividades; por eso un mismo joven aparece en varias filas.',
    explicacionOpciones: {
      B: 'No hay error: las respuestas múltiples explican la diferencia.',
      C: 'El título dice que fueron 200 jóvenes.',
      D: 'No se menciona a los padres.',
    },
    evalua: 'Interpretar las condiciones de una encuesta presentada en una tabla.',
  },

  // --- Carta al director ---
  {
    id: 1059, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-estructura', contexto: TEXTO_CARTA, fuente: FUENTE,
    enunciado: '¿Qué tipo de texto es el anterior?',
    opciones: op(
      'Una noticia objetiva sobre el transporte.',
      'Un cuento sobre una mujer que espera el bus.',
      'Una carta de opinión dirigida a un medio, en la que una ciudadana presenta una queja.',
      'Un manual de uso del transporte público.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Empieza con "Señor director", la autora firma como lectora y expresa una queja con su opinión.',
    explicacionOpciones: {
      A: 'Es subjetivo y está en primera persona.',
      B: 'Es un caso real expuesto como queja, no una ficción.',
      D: 'No da instrucciones.',
    },
    evalua: 'Reconocer el tipo de texto y su estructura.',
  },
  {
    id: 1060, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_CARTA, fuente: FUENTE,
    enunciado: 'La frase "O sus relojes funcionan distinto a los nuestros o sus anuncios describen otra ciudad" es',
    opciones: op(
      'una ironía para señalar que la empresa no dice la verdad sobre la frecuencia de los buses.',
      'una explicación técnica sobre los relojes de la empresa.',
      'un elogio a la puntualidad de la empresa.',
      'una pregunta que la autora le hace al director.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'La autora no cree que los relojes funcionen distinto: con ironía señala que lo anunciado (10 minutos) no coincide con la realidad (más de 40).',
    explicacionOpciones: {
      B: 'Es una expresión irónica, no técnica.',
      C: 'Es una crítica.',
      D: 'Es una afirmación, no una pregunta.',
    },
    evalua: 'Reconocer estrategias discursivas como la ironía.',
  },
  {
    id: 1061, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_CARTA, fuente: FUENTE,
    enunciado: '¿Qué solicita concretamente la autora de la carta?',
    opciones: op(
      'Que se elimine el transporte público.',
      'Que le regalen pasajes como compensación.',
      'Que el periódico despida a su director.',
      'Que se cumpla la frecuencia prometida y se publiquen los horarios reales.',
    ),
    respuestaCorrecta: 'D',
    explicacion: '"Pido que se cumpla lo que se promete y que se publiquen los horarios reales".',
    explicacionOpciones: {
      A: 'Ella depende del bus; no quiere eliminarlo.',
      B: 'No pide compensaciones.',
      C: 'Se dirige al director para publicar su queja, no contra él.',
    },
    evalua: 'Identificar la petición de un texto.',
  },

  // --- Microrrelato ---
  {
    id: 1062, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_MICRORRELATO, fuente: FUENTE,
    enunciado: '¿Qué sugiere la última oración del microrrelato?',
    opciones: op(
      'Que los pájaros volvieron al parque.',
      'Que sin electricidad el "bosque" desapareció y quedó en evidencia lo que se había perdido.',
      'Que los niños se fueron a dormir temprano.',
      'Que la alcaldía arregló la pantalla de inmediato.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'Si el bosque era solo una imagen, al irse la luz no queda nada: ni árboles ni pájaros.',
    explicacionOpciones: {
      A: 'No hay árboles reales a los cuales volver.',
      C: 'El texto no lo dice, y no tiene que ver con su sentido.',
      D: 'El texto termina sin decirlo.',
    },
    evalua: 'Hacer inferencias a partir del final de un relato.',
  },
  {
    id: 1063, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_MICRORRELATO, fuente: FUENTE,
    enunciado: '¿Qué crítica plantea el microrrelato?',
    opciones: op(
      'La sustitución de la naturaleza real por representaciones artificiales.',
      'El alto costo de la energía eléctrica.',
      'La mala calidad de las pantallas públicas.',
      'La falta de parques infantiles en las ciudades.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Se tala el último árbol y se reemplaza por una imagen de bosque; los niños conocen la naturaleza solo a través de una pantalla.',
    explicacionOpciones: {
      B: 'El corte de luz revela el problema, pero no es el tema.',
      C: 'La pantalla funcionaba bien.',
      D: 'El parque existe; lo que falta es la naturaleza.',
    },
    evalua: 'Interpretar la crítica implícita de un texto literario.',
  },
  {
    id: 1064, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_MICRORRELATO, fuente: FUENTE,
    enunciado: '¿Qué efecto produce el final breve "Un día se fue la luz"?',
    opciones: op(
      'Explica en detalle lo que les ocurrió a los niños.',
      'Introduce un nuevo personaje.',
      'Crea un cierre abrupto que deja al lector imaginar las consecuencias.',
      'Expone una moraleja de manera explícita.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El relato termina sin explicar qué pasó después; el lector debe completar el sentido.',
    explicacionOpciones: {
      A: 'No da detalles.',
      B: 'No aparece nadie nuevo.',
      D: 'La enseñanza queda implícita.',
    },
    evalua: 'Analizar el efecto de un recurso narrativo.',
  },

  // --- Inteligencia artificial (posturas enfrentadas) ---
  {
    id: 1065, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: '¿En qué se diferencian las posturas de los dos autores?',
    opciones: op(
      'El autor 1 quiere prohibir la inteligencia artificial y el autor 2 quiere permitirla sin límites.',
      'Ambos piden prohibirla en las aulas.',
      'El autor 2 defiende la calculadora y el autor 1 la rechaza.',
      'El autor 1 destaca la inteligencia artificial como apoyo al aprendizaje; el autor 2 advierte que puede reemplazar el pensamiento del estudiante.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El autor 1 la ve como tutor incansable; el autor 2 teme que el estudiante delegue en ella la tarea de pensar.',
    explicacionOpciones: {
      A: 'El autor 1 rechaza la prohibición, y el autor 2 no pide permitirla sin límites.',
      B: 'Ninguno pide prohibirla.',
      C: 'El autor 1 usa la calculadora como ejemplo positivo.',
    },
    evalua: 'Comparar las posturas de dos textos.',
  },
  {
    id: 1066, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: '¿Cómo responde el autor 2 a la comparación con la calculadora que hace el autor 1?',
    opciones: op(
      'Acepta la comparación por completo.',
      'Señala que la comparación falla, porque la calculadora no realiza tareas de pensamiento como argumentar.',
      'Propone prohibir también la calculadora.',
      'No se refiere a la comparación.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"La calculadora resuelve operaciones, pero no escribe ensayos ni piensa por nosotros": muestra que los dos casos no son equivalentes.',
    explicacionOpciones: {
      A: 'La cuestiona.',
      C: 'No dice nada sobre prohibir la calculadora.',
      D: 'Su primera oración responde precisamente a esa comparación.',
    },
    evalua: 'Evaluar la validez de una analogía.',
  },
  {
    id: 1067, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: '¿En qué coinciden los dos autores?',
    opciones: op(
      'En que no se deben prohibir las herramientas de inteligencia artificial.',
      'En que la inteligencia artificial piensa por los estudiantes.',
      'En que la calculadora debería prohibirse.',
      'En que las tareas escolares no deben cambiar.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El autor 1 dice que prohibirlas sería absurdo; el autor 2, que "no se trata de prohibir".',
    explicacionOpciones: {
      B: 'Solo el autor 2 advierte ese riesgo.',
      C: 'Ninguno lo propone.',
      D: 'El autor 2 propone justamente cambiar las tareas.',
    },
    evalua: 'Identificar puntos de acuerdo entre posturas distintas.',
  },
  {
    id: 1068, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_IA, fuente: FUENTE,
    enunciado: 'En el texto del autor 2, la estructura "No se trata de prohibir, sino de…" sirve para',
    opciones: op(
      'dar un ejemplo de tarea escolar.',
      'narrar una experiencia personal.',
      'descartar una opción y presentar su propia propuesta.',
      'citar a una autoridad en educación.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Con "no… sino…" rechaza la prohibición y plantea la alternativa: diseñar tareas que la herramienta no pueda resolver por el estudiante.',
    explicacionOpciones: {
      A: 'No describe ninguna tarea concreta.',
      B: 'No hay narración.',
      D: 'No cita a nadie.',
    },
    evalua: 'Reconocer estructuras argumentativas.',
  },

  // --- Manglares (divulgación científica) ---
  {
    id: 1069, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_MANGLARES, fuente: FUENTE,
    enunciado: 'Según el texto, ¿qué función cumplen las raíces de los manglares?',
    opciones: op(
      'Frenan el oleaje y protegen las costas de la erosión.',
      'Producen sal para el mar.',
      'Sirven de alimento a los camarones.',
      'Impiden que los ríos lleguen al mar.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Sus raíces… frenan el oleaje y protegen las costas de la erosión y de las tormentas".',
    explicacionOpciones: {
      B: 'No se menciona.',
      C: 'El manglar es criadero, no alimento.',
      D: 'Los manglares crecen donde el río se encuentra con el mar.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 1070, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_MANGLARES, fuente: FUENTE,
    enunciado: '¿Por qué el autor usa la palabra "Paradójicamente" en la última oración?',
    opciones: op(
      'Porque introduce un ejemplo positivo.',
      'Porque talar el manglar para criar camarones destruye el lugar donde los camarones se reproducen: el resultado es contrario al propósito.',
      'Porque presenta la causa de las tormentas.',
      'Porque resume todo el texto.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'Una paradoja es una situación contradictoria: se busca producir camarones destruyendo su criadero natural.',
    explicacionOpciones: {
      A: 'Es una situación negativa.',
      C: 'No habla de las causas de las tormentas.',
      D: 'Señala una contradicción; no resume el texto.',
    },
    evalua: 'Comprender el sentido de un conector en el texto.',
  },
  {
    id: 1071, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_MANGLARES, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes títulos recoge mejor el contenido del texto?',
    opciones: op(
      '«Cómo criar camarones en casa».',
      '«Los hoteles más lujosos de la costa».',
      '«Las tormentas del Caribe».',
      '«Manglares: protectores de la costa en peligro».',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El primer párrafo explica los beneficios de los manglares y el segundo la amenaza que sufren.',
    explicacionOpciones: {
      A: 'El texto no da instrucciones de cría.',
      B: 'Los hoteles solo se mencionan como causa de la tala.',
      C: 'Las tormentas son un detalle.',
    },
    evalua: 'Reconocer el sentido global de un texto.',
  },

  // --- Reseña ---
  {
    id: 1072, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_RESENA, fuente: FUENTE,
    enunciado: '¿Qué aspecto de la película elogia el autor de la reseña?',
    opciones: op('El guion', 'La fotografía', 'El final', 'Los personajes secundarios'),
    respuestaCorrecta: 'B',
    explicacion: '"La fotografía es extraordinaria: los paisajes andinos parecen pintados a mano".',
    explicacionOpciones: {
      A: 'Dice que el guion se queda corto.',
      C: 'Dice que el final es predecible.',
      D: 'Dice que aparecen y desaparecen sin explicación.',
    },
    evalua: 'Identificar valoraciones explícitas.',
  },
  {
    id: 1073, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_RESENA, fuente: FUENTE,
    enunciado: '¿Cuál es la valoración general que hace el autor de la película?',
    opciones: op(
      'Es una obra maestra en todos sus aspectos.',
      'Es una película totalmente fallida.',
      'Es valiosa visualmente, pero su historia es débil.',
      'Vale la pena sobre todo por su historia.',
    ),
    respuestaCorrecta: 'C',
    explicacion: '"Es una película para ver por sus imágenes, no por su historia".',
    explicacionOpciones: {
      A: 'Critica el guion y el final.',
      B: 'Elogia la fotografía.',
      D: 'Dice lo contrario.',
    },
    evalua: 'Sintetizar la postura de un texto valorativo.',
  },
  {
    id: 1074, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_RESENA, fuente: FUENTE,
    enunciado: '¿Qué tipo de texto es y cuál es su propósito?',
    opciones: op(
      'Una reseña crítica que informa sobre una película y la valora.',
      'Una noticia sobre la clausura de una línea férrea.',
      'El guion de una película.',
      'Un anuncio publicitario para vender boletas.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Resume brevemente el argumento y da una valoración con aspectos positivos y negativos.',
    explicacionOpciones: {
      B: 'La clausura es el argumento de la película, no una noticia.',
      C: 'No tiene diálogos ni escenas.',
      D: 'Un anuncio no señalaría defectos.',
    },
    evalua: 'Reconocer el tipo y el propósito de un texto.',
  },

  // --- Ética (texto filosófico) ---
  {
    id: 1075, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_ETICA, fuente: FUENTE,
    enunciado: 'Según la primera postura del texto, para saber si una acción es correcta hay que fijarse en',
    opciones: op(
      'la intención de quien la realiza.',
      'sus consecuencias para el bienestar del mayor número de personas.',
      'lo que dicen las leyes.',
      'lo que indica la tradición.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"Una acción es correcta si produce el mayor bienestar para el mayor número… lo que importa son las consecuencias".',
    explicacionOpciones: {
      A: 'La intención no se menciona como criterio.',
      C: 'No se mencionan las leyes.',
      D: 'No se menciona la tradición.',
    },
    evalua: 'Identificar la tesis de una postura filosófica.',
  },
  {
    id: 1076, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-estructura', contexto: TEXTO_ETICA, fuente: FUENTE,
    enunciado: '¿Qué función cumple el ejemplo del médico en el texto?',
    opciones: op(
      'Mostrar una consecuencia inaceptable de la primera postura para cuestionarla.',
      'Apoyar la primera postura con un caso real.',
      'Informar sobre los avances de los trasplantes.',
      'Criticar el trabajo de los médicos.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Los críticos usan el ejemplo para mostrar que, si solo importaran las consecuencias, se justificaría algo que casi todos consideran monstruoso.',
    explicacionOpciones: {
      B: 'Es un caso hipotético usado en contra de esa postura.',
      C: 'No es un texto sobre medicina.',
      D: 'El médico es parte de una situación imaginaria; no se critica a los médicos.',
    },
    evalua: 'Reconocer el uso de contraejemplos en un argumento.',
  },
  {
    id: 1077, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_ETICA, fuente: FUENTE,
    enunciado: '¿Qué idea sostienen los críticos de la primera postura?',
    opciones: op(
      'Que salvar a cinco personas siempre es correcto.',
      'Que los médicos actúan de forma monstruosa.',
      'Que el bienestar de las personas no importa en absoluto.',
      'Que hay límites morales, como los derechos de las personas, que no dependen del cálculo de consecuencias.',
    ),
    respuestaCorrecta: 'D',
    explicacion: '"Existen derechos de las personas que no pueden sacrificarse, sin importar cuántos se beneficien".',
    explicacionOpciones: {
      A: 'Es lo que justificaría la primera postura.',
      B: 'El ejemplo es hipotético.',
      C: 'No dicen que el bienestar no importe; dicen que tiene límites.',
    },
    evalua: 'Identificar los supuestos de una postura.',
  },

  // --- Preguntas sueltas ---
  {
    id: 1078, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', fuente: FUENTE,
    enunciado: 'En la oración "El testigo dio una versión ambigua de los hechos", la palabra "ambigua" significa que la versión',
    opciones: op('era falsa.', 'era muy detallada.', 'podía entenderse de varias maneras.', 'era muy breve.'),
    respuestaCorrecta: 'C',
    explicacion: 'Algo ambiguo admite más de una interpretación.',
    explicacionOpciones: {
      A: 'Ambiguo no significa falso.',
      B: 'Una versión detallada suele ser más clara, no ambigua.',
      D: 'La extensión no tiene que ver con la ambigüedad.',
    },
    evalua: 'Identificar el significado de una palabra en contexto.',
  },
  {
    id: 1079, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', fuente: FUENTE,
    contexto: '«No le creas a Pedro cuando dice que fumar hace daño: él mismo fuma».',
    enunciado: '¿Qué problema tiene el razonamiento anterior?',
    opciones: op(
      'Generaliza a partir de un solo caso.',
      'Ataca a la persona en lugar de evaluar si su afirmación es verdadera.',
      'Se basa en la opinión de una autoridad.',
      'Confunde la causa con el efecto.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'Que Pedro fume no hace falsa su afirmación. Descalificar el argumento por quien lo dice es una falacia contra la persona (ad hominem).',
    explicacionOpciones: {
      A: 'No se extrae una regla general de un caso.',
      C: 'Al contrario: descalifica a quien habla.',
      D: 'No hay una relación causa-efecto invertida.',
    },
    evalua: 'Identificar falacias en un argumento.',
  },
  {
    id: 1080, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', fuente: FUENTE,
    contexto: 'Aviso en una biblioteca: «Se prestan máximo tres libros por persona durante quince días. Los diccionarios y las enciclopedias solo pueden consultarse en la sala».',
    enunciado: 'Según el aviso, ¿cuál de las siguientes situaciones está permitida?',
    opciones: op(
      'Llevarse un diccionario a casa por una semana.',
      'Llevarse cuatro libros durante diez días.',
      'Llevarse una enciclopedia por un día.',
      'Llevarse dos novelas y un libro de historia durante diez días.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Son tres libros (el máximo) por menos de quince días, y ninguno es diccionario ni enciclopedia.',
    explicacionOpciones: {
      A: 'Los diccionarios solo se consultan en la sala.',
      B: 'Supera el máximo de tres libros.',
      C: 'Las enciclopedias solo se consultan en la sala.',
    },
    evalua: 'Aplicar la información de un texto a situaciones concretas.',
  },
]

export default lecturaCritica4
