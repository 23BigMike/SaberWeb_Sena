// questions.js - Banco de preguntas Pruebas Saber 11
// Las 16 preguntas iniciales están basadas en los ejemplos explicados del ICFES.
// Las demás (src/data/banco/) son originales, con el formato y las competencias del examen.

const preguntasIniciales = [
  // ========== LECTURA CRÍTICA ==========
  {
    id: 1,
    prueba: "Lectura Crítica",
    dificultad: "Alta",
    contexto: `Uno de los escenarios donde empezó a codearse el vallenato con la música que escuchaba y bailaba la burguesía —valses, mazurcas, canciones napolitanas— fue el de las colitas. Era este el nombre que recibían las 'colas' o finales de fiesta de la clase adinerada: bodas, bautizos, cumpleaños, festejos religiosos… Durante el sarao, mientras los señores se divertían con la música europea que interpretaba una precaria orquesta provinciana, los trabajadores pasaban la fiesta en la cocina y los galpones a punta de acordeón, guacharaca y caja. Despachada la orquesta, los de atrás eran invitados a pasar adelante, y patrones y vaqueros se sentaban a tomar y cantar juntos. Se ha discutido acerca del papel que cumplieron las colitas en esta historia. Algunos dicen que estos remates de fiesta fueron el pabellón de maternidad del vallenato, pues combinaron ritmos europeos y nativos: entre ambos dieron a luz los aires vallenatos. "Las colitas son el ancestro directo del vallenato moderno", afirma López Michelsen.

Pero parece más acertado pensar que las colitas no ayudaron a formar el género, sino a divulgarlo. Para empezar, esta clase de fiestas improvisadas no se conocieron en toda la región, sino tan sólo en la zona del Valle de Upar. En El Paso no hubo colitas. En muchos lugares del río tampoco. Y, por otra parte, los historiadores indican que las colitas surgieron a comienzos del siglo XX, cuando ya el vallenato había empezado a coger ritmo con el trío del instrumental clásico.`,
    fuente: "Samper, D. y Tafur M. (1997). 100 años de vallenato. Bogotá: MTM Ediciones.",
    enunciado: "El autor introduce la cita de López Michelsen con el fin de presentar la opinión de un conocedor del vallenato y",
    opciones: [
      { letra: "A", texto: "reforzar la tesis principal del texto, según la cual las colitas fueron divulgadoras del género." },
      { letra: "B", texto: "señalar una posición discutible sobre el papel que desempeñaron las colitas en el origen del género." },
      { letra: "C", texto: "legitimar la tesis principal del texto, según la cual las colitas originaron el vallenato moderno." },
      { letra: "D", texto: "convencer al lector de que las colitas fueron las únicas divulgadoras del vallenato moderno." },
    ],
    respuestaCorrecta: "B",
    explicacion: "La opción B es correcta porque la cita de López Michelsen es una posición discutible. Justo después de la cita, el texto afirma: 'Pero parece más acertado pensar que las colitas no ayudaron a formar el género, sino a divulgarlo', lo que contradice la postura de Michelsen.",
    explicacionOpciones: {
      A: "No es válida, dado que la idea de que las colitas fueron divulgadoras del género no coincide con la opinión de López Michelsen, quien sugiere que las colitas dieron origen al vallenato.",
      C: "No es válida pues la tesis principal del texto no sostiene que las colitas originaron el vallenato moderno, sino que ayudaron a divulgarlo.",
      D: "No es válida, porque si bien el texto menciona que las colitas fueron divulgadoras del género, no afirma que fueron las únicas.",
    },
    evalua: "Identificar el fin con el que se incluye la opinión de un conocedor del tema y reconocer las estrategias discursivas en un texto.",
  },
  {
    id: 2,
    prueba: "Lectura Crítica",
    dificultad: "Media",
    contexto: `Si las fotografías permiten la posesión imaginaria de un pasado irreal, también ayudan a tomar posesión de un espacio donde la gente está insegura. Así, la fotografía se desarrolla en conjunción con una de las actividades modernas más características: el turismo. Por primera vez en la historia, grupos numerosos de gente abandonan sus entornos habituales por breves periodos. Parece decididamente anormal viajar por placer sin llevar una cámara. Las fotografías son la prueba irrecusable de que se hizo la excursión, se cumplió el programa, se gozó del viaje.

El acto fotográfico, un modo de certificar la experiencia, es también un modo de rechazarla: cuando se confina a la búsqueda de lo fotogénico, cuando se convierte la experiencia en una imagen, un recuerdo. El viaje se transforma en una estrategia para acumular fotos. La propia actividad fotográfica es tranquilizadora, y mitiga esa desorientación general que se suele agudizar con los viajes. El método seduce sobre todo a gente subyugada a una ética de trabajo implacable: alemanes, japoneses y estadounidenses.`,
    fuente: "Sontag, S. (2009). Sobre la fotografía. Barcelona: Debolsillo.",
    enunciado: `Considere el siguiente resumen del texto anterior: "La autora analiza la relación entre el turismo y la fotografía, teniendo en cuenta que los cosmopolitas ven en sus viajes al acto de fotografiar como una necesidad. Según ella, ese acto acaba por convertirse en una práctica trivial con la que solo se busca mitigar la desorientación general que causan los viajes. Así, la fotografía se convierte para los cosmopolitas japoneses, estadounidenses y alemanes en una especie de reemplazo del trabajo al que están acostumbrados". El anterior resumen se puede describir como inadecuado porque`,
    opciones: [
      { letra: "A", texto: "expone ideas contrarias a las afirmaciones principales del texto." },
      { letra: "B", texto: "se centra en un tipo particular de turistas y no en los turistas en general." },
      { letra: "C", texto: "omite el tono irónico y burlón con que la autora se refiere al arte de la fotografía." },
      { letra: "D", texto: "se detiene en presentar información en extremo detallada y secundaria del texto." },
    ],
    respuestaCorrecta: "B",
    explicacion: "El resumen solo menciona a los turistas cosmopolitas, omitiendo que el texto afirma: 'el acto de fotografiar satisface las mismas necesidades para los cosmopolitas que para los turistas de clase media'. Por eso el resumen es inadecuado.",
    explicacionOpciones: {
      A: "No es válida, ya que el resumen presenta las ideas principales del texto, a pesar de que omita la mención a los turistas de clase media.",
      C: "No es válida puesto que en un resumen no se imita el tono con el que el autor aborda el texto.",
      D: "No es válida dado que el resumen no expone detalles secundarios; presenta ideas generales y fundamentales.",
    },
    evalua: "Comprender cómo se articulan las partes de un texto para darle un sentido global.",
  },
  {
    id: 3,
    prueba: "Lectura Crítica",
    dificultad: "Baja",
    contexto: `"Las fotografías son la prueba irrecusable de que se hizo la excursión, se cumplió el programa, se gozó del viaje. Las fotografías documentan secuencias de consumo realizadas en ausencia de la familia, los amigos, los vecinos."`,
    fuente: "Sontag, S. (2009). Sobre la fotografía. Barcelona: Debolsillo.",
    enunciado: "En la frase 'Las fotografías son la prueba irrecusable de que se hizo la excursión, se cumplió el programa, se gozó del viaje', ¿cuál de las siguientes palabras es un sinónimo de la palabra 'irrecusable'?",
    opciones: [
      { letra: "A", texto: "Inminente." },
      { letra: "B", texto: "Concluyente." },
      { letra: "C", texto: "Irremplazable." },
      { letra: "D", texto: "Cuestionable." },
    ],
    respuestaCorrecta: "B",
    explicacion: "La palabra 'irrecusable' se refiere a algo que no se puede poner en duda o es incuestionable, es decir, algo que es concluyente. Las fotografías son prueba definitiva e indiscutible del viaje realizado.",
    explicacionOpciones: {
      A: "No es válida: 'inminente' se asigna a algo que está pronto a suceder, lo que no coincide con el contexto, pues las pruebas hacen parte del pasado.",
      C: "No es válida: 'irremplazable' hace alusión a lo que no se puede reemplazar. Ese significado no se acerca a la idea de prueba irrefutable.",
      D: "No es válida: esta opción expresa todo lo contrario, pues lo cuestionable se pone en duda o discusión.",
    },
    evalua: "Identificar y entender los contenidos locales que conforman un texto (significado de palabras en contexto).",
  },

  // ========== MATEMÁTICAS ==========
  {
    id: 4,
    prueba: "Matemáticas",
    dificultad: "Media",
    contexto: `Un colegio necesita enviar 5 estudiantes como representantes a un foro sobre la contaminación del medio ambiente. Se decidió que 2 estudiantes sean de grado décimo y 3 de grado undécimo. En décimo hay 5 estudiantes preparados para el foro y en undécimo hay 4.`,
    enunciado: "¿Cuántos grupos diferentes pueden formarse para enviar al foro?",
    opciones: [
      { letra: "A", texto: "9" },
      { letra: "B", texto: "14" },
      { letra: "C", texto: "20" },
      { letra: "D", texto: "40" },
    ],
    respuestaCorrecta: "D",
    explicacion: "Se aplica el principio de multiplicación y combinaciones: Para elegir 2 de 5 estudiantes de décimo: C(5,2) = 5!/(2!×3!) = 10 posibilidades. Para elegir 3 de 4 estudiantes de undécimo: C(4,3) = 4!/(3!×1!) = 4 posibilidades. Total: 10 × 4 = 40 grupos diferentes.",
    explicacionOpciones: {
      A: "Incorrecto. 9 sería la simple suma de candidatos (5+4), que no contempla las combinaciones posibles.",
      B: "Incorrecto. 14 no corresponde a ninguna operación válida de combinatoria para este problema.",
      C: "Incorrecto. 20 sería solo el resultado de C(5,2) × 4 = 10 × 2, aplicando mal la combinatoria del undécimo.",
    },
    evalua: "Plantear e implementar estrategias que lleven a soluciones adecuadas frente a un problema de combinatoria.",
  },
  {
    id: 5,
    prueba: "Matemáticas",
    dificultad: "Alta",
    contexto: `Entre los 16 estudiantes de un salón de clases se va a rifar una boleta para ingresar a un parque de diversiones. Cada estudiante debe escoger un número del 3 al 18. El sorteo se efectúa de la siguiente manera: se depositan 6 balotas en una urna, cada una numerada del 1 al 6; se extrae una balota, se mira el número y se vuelve a depositar en la urna. El experimento se repite dos veces más. La suma de los tres puntajes obtenidos determina el número ganador de la rifa.`,
    enunciado: "Si en la primera extracción del sorteo se obtuvo 2, es más probable que el estudiante que escogió el número 10 gane la rifa a que la gane el estudiante con el número 7, porque",
    opciones: [
      { letra: "A", texto: "al ser mayor el número escogido, es mayor la probabilidad de ganar." },
      { letra: "B", texto: "el primer estudiante tiene una posibilidad más de ganar que el segundo." },
      { letra: "C", texto: "es más probable seguir obteniendo números pares." },
      { letra: "D", texto: "es mayor la diferencia entre 10 y 18 que entre 2 y 7." },
    ],
    respuestaCorrecta: "B",
    explicacion: "Con primera extracción = 2: Para llegar a 10, las combinaciones posibles son (2,2,6), (2,3,5), (2,4,4), (2,5,3), (2,6,2) = 5 posibilidades. Para llegar a 7: (2,1,4), (2,2,3), (2,3,2), (2,4,1) = 4 posibilidades. Por tanto, el estudiante que eligió 10 tiene una posibilidad más de ganar.",
    explicacionOpciones: {
      A: "Incorrecto. Un número mayor no implica mayor probabilidad; depende de las combinaciones posibles.",
      C: "Incorrecto. Las extracciones son independientes; obtener un par antes no hace más probable obtener otro.",
      D: "Incorrecto. La diferencia entre los extremos no determina la probabilidad de ganar.",
    },
    evalua: "Validar procedimientos y estrategias matemáticas utilizadas para dar solución a problemas de probabilidad.",
  },
  {
    id: 6,
    prueba: "Matemáticas",
    dificultad: "Media",
    contexto: `Un octágono regular es un polígono de ocho lados y ocho ángulos internos congruentes. Se tiene un octágono regular inscrito en una circunferencia de radio 2. El octágono está compuesto por 8 triángulos congruentes isósceles, donde los segmentos OQ y OP miden 2 (son radios). Los ángulos <OQP y <OPQ miden 67,5° cada uno, y el ángulo <QOP mide 45° (porque 180° - 67,5° - 67,5° = 45°).`,
    enunciado: "Con la expresión x = (2 × sen 45°) / sen 67,5° se puede calcular en el octágono la medida del",
    opciones: [
      { letra: "A", texto: "ángulo OPQ." },
      { letra: "B", texto: "segmento PQ." },
      { letra: "C", texto: "ángulo QOP." },
      { letra: "D", texto: "segmento OQ." },
    ],
    respuestaCorrecta: "B",
    explicacion: "Aplicando la Ley del Seno al triángulo OPQ: sen(67,5°)/2 = sen(45°)/PQ. Despejando PQ: PQ = (2 × sen 45°) / sen 67,5°. Por tanto, la expresión calcula la medida del segmento PQ.",
    explicacionOpciones: {
      A: "Incorrecto. El ángulo OPQ = 67,5° es un dato ya conocido, no se calcula con esa expresión.",
      C: "Incorrecto. El ángulo QOP = 45° también es un dato que se obtuvo previamente por suma de ángulos.",
      D: "Incorrecto. El segmento OQ = 2 es el radio de la circunferencia, dato que ya se conoce.",
    },
    evalua: "Comprender y transformar la información cuantitativa y esquemática presentada en distintos formatos (Ley del Seno).",
  },

  // ========== SOCIALES Y CIUDADANAS ==========
  {
    id: 7,
    prueba: "Sociales y Ciudadanas",
    dificultad: "Alta",
    contexto: `Como argumento a favor del vegetarianismo, una persona afirma que consumir carne es nocivo para los humanos porque el animal, del cual se obtiene esta, sufre en el proceso, y esto produce energías negativas que se transmiten al consumidor y perjudican su salud. Otra persona, igualmente a favor del vegetarianismo, sostiene que el consumo de productos de origen animal es un acto amoral, en la medida en que resulta del abuso e insensibilidad del ser humano ante los demás seres vivos.`,
    enunciado: "¿Cuál de las siguientes afirmaciones sobre la relación entre las opiniones presentadas NO es correcta?",
    opciones: [
      { letra: "A", texto: "Son similares, porque ambas van en contra del consumo de carne." },
      { letra: "B", texto: "Son complementarias, porque ambas promueven el vegetarianismo cuando argumentan la obligación de proteger a los animales." },
      { letra: "C", texto: "Son diferentes, porque la primera aboga por la salud del ser humano y la segunda, por el bienestar de los animales." },
      { letra: "D", texto: "Son disímiles, porque la primera se centra en cómo el animal afecta al ser humano y la segunda, en cómo el ser humano afecta al animal." },
    ],
    respuestaCorrecta: "B",
    explicacion: "La opción B NO puede derivarse correctamente del texto, porque aunque ambas opiniones se pronuncian a favor del vegetarianismo, solo una de las posturas (la segunda) se relaciona con la protección a los animales. Además, el hecho de favorecer el vegetarianismo no equivale a argumentar 'la obligación de proteger a los animales'.",
    explicacionOpciones: {
      A: "Sí es válida: ambas personas se pronuncian a favor del vegetarianismo, lo que equivale a oponerse al consumo de carne.",
      C: "Sí es válida: la primera sustenta su argumento en los efectos nocivos para la salud humana; la segunda, en criterios éticos en favor de los animales.",
      D: "Sí es válida: difieren en sus razones. La primera resalta los efectos del consumo sobre el ser humano; la segunda, que el consumo es amoral con los animales.",
    },
    evalua: "Contextualizar y evaluar usos de fuentes y argumentos, identificando posibilidades y limitaciones de cada postura.",
  },
  {
    id: 8,
    prueba: "Sociales y Ciudadanas",
    dificultad: "Media",
    contexto: `"Es posible y conveniente para la nación y para el conservatismo buscar un entendimiento claro y firme con el Partido Liberal sobre la única base que éste somete a su consideración y a la discusión de todos los colombianos: la de que se regrese a la normalidad institucional mediante un acuerdo de los dos partidos tradicionales, que agrupan a la casi totalidad de colombianos en sus filas, por el cual se haga imposible que el gobierno civil y nacional que haya de suceder al de las Fuerzas Armadas se convierta en una hegemonía de partido, y recaiga la nación en los peligros y las tragedias anteriores".`,
    fuente: "Biblioteca Luis Ángel Arango - Documentos históricos colombianos.",
    enunciado: "De acuerdo al texto anterior, ¿cuál de las siguientes razones explicaría que este fragmento pertenece al periodo del Frente Nacional?",
    opciones: [
      { letra: "A", texto: "El autor propone un acuerdo entre los partidos tradicionales como alternativa política ante la amenaza del fascismo, la dictadura militar y los totalitarismos." },
      { letra: "B", texto: "Da cuenta de la voluntad de paz y conciliación de los colombianos en el periodo de la dictadura de las Fuerzas Armadas encabezadas por el general Rojas Pinilla." },
      { letra: "C", texto: "Da cuenta del acuerdo realizado por los partidos tradicionales como salida a la crisis social producida por la violencia y los sectarismos bipartidistas de la década de los años 1950." },
      { letra: "D", texto: "El autor advierte de los peligros inherentes a un modelo democrático electoral polarizado por dos partidos políticos tradicionales, antagónicos y excluyentes." },
    ],
    respuestaCorrecta: "C",
    explicacion: "La opción C responde adecuadamente porque describe el propósito y marco temporal del Frente Nacional (1958-1974): un acuerdo entre partidos tradicionales para superar la crisis de violencia y el sectarismo bipartidista de los años 1950, posterior a la dictadura militar.",
    explicacionOpciones: {
      A: "No hay nada en el contexto que permita inferir que el autor propone un acuerdo por amenaza del fascismo o totalitarismos.",
      B: "Presenta un desfase temporal: la dictadura de Rojas Pinilla fue (1953-1957), anterior al periodo del Frente Nacional.",
      D: "Esta afirmación tampoco puede realizarse a partir de la información del fragmento presentado.",
    },
    evalua: "Inscribir una fuente primaria en un contexto histórico, político o cultural específico de Colombia.",
  },
  {
    id: 9,
    prueba: "Sociales y Ciudadanas",
    dificultad: "Media",
    contexto: `El gobierno decidió construir una represa que es indispensable para generar electricidad para todo el país. La represa solo puede construirse en un sitio en el que hay un asentamiento indígena. En principio, al hacer las consultas respectivas con esta comunidad, ellos se negaban a la construcción de la represa. Sin embargo, después de un largo proceso de conciliación con la comunidad, se acordó la construcción de la represa y que los indígenas se asentaran en otro territorio.`,
    enunciado: "Según la Constitución política de Colombia, ¿cómo procedió el Gobierno en esta situación?",
    opciones: [
      { letra: "A", texto: "Actuó en contra de los derechos de las comunidades indígenas." },
      { letra: "B", texto: "Favoreció a la comunidad indígena en contra del interés general." },
      { letra: "C", texto: "Mostró respeto por la comunidad indígena en función del bien común." },
      { letra: "D", texto: "Debió hacer una consulta popular para resolver este problema." },
    ],
    respuestaCorrecta: "C",
    explicacion: "El gobierno privilegió el bien común (electricidad para todo el país) y al mismo tiempo mostró respeto por la posición de la comunidad indígena al iniciar un largo proceso de conciliación. La reubicación fue producto del consenso, no de la imposición.",
    explicacionOpciones: {
      A: "El gobierno demostró respetar los derechos de las comunidades al iniciar procesos de consulta para conocer sus opiniones.",
      B: "El interés del gobierno fue generar electricidad para todo el país (interés general). No actuó en contra de él.",
      D: "Esta opción no responde a cómo procedió el gobierno, sino a lo que debió hacer; no es pertinente a la pregunta.",
    },
    evalua: "Comprender el modelo del Estado Social de Derecho y su aplicación en Colombia (Constitución Política).",
  },

  // ========== CIENCIAS NATURALES ==========
  {
    id: 10,
    prueba: "Ciencias Naturales",
    dificultad: "Media",
    contexto: `En un metal que pierde electrones, la cantidad de protones es mayor que la de electrones y, por tanto, la carga total es positiva. Se tienen dos esferas metálicas idénticas: una esfera (1) inicialmente con carga +Q y otra esfera (2) inicialmente neutra. Al ponerlas en contacto y luego separarlas, se observa que las dos esferas quedan con cargas iguales +Q/2.`,
    enunciado: "Con base en la información anterior, ¿qué sucedió al poner las esferas en contacto?",
    opciones: [
      { letra: "A", texto: "De la esfera 2 pasaron electrones hacia la esfera 1." },
      { letra: "B", texto: "De la esfera 2 pasaron protones hacia la esfera 1." },
      { letra: "C", texto: "De la esfera 1 pasaron electrones hacia la esfera 2." },
      { letra: "D", texto: "De la esfera 1 pasaron protones hacia la esfera 2." },
    ],
    respuestaCorrecta: "A",
    explicacion: "Cuando electrones de la esfera 2 (neutra) pasan a la esfera 1 (cargada positivamente +Q), la esfera 2 queda con deficiencia de electrones y queda cargada positivamente (+Q/2). La esfera 1 recibe electrones, reduciendo su deficiencia y su carga positiva a +Q/2.",
    explicacionOpciones: {
      B: "Los protones no se mueven en los metales. Además, transferir protones positivos a la esfera 1 aumentaría su carga positiva, no la reduciría.",
      C: "Si electrones pasaran a la esfera 2, esta quedaría cargada negativamente, no positivamente como muestra el resultado.",
      D: "Los protones no se transfieren en metales. El estudiante confunde el rol de protones y electrones en la transferencia de carga.",
    },
    evalua: "Asociar fenómenos naturales (transferencia de carga eléctrica) con conceptos del conocimiento científico.",
  },
  {
    id: 11,
    prueba: "Ciencias Naturales",
    dificultad: "Alta",
    contexto: `Un estudiante desea comparar los valores de las densidades de tres líquidos (agua, etanol y aceite) y para ello hace tres mediciones de una misma masa de líquido (100 g) a tres temperaturas. Los resultados del Agua: 6°C→0.99999 g/cm³, 17°C→0.99886 g/cm³, 22°C→0.99786 g/cm³. Del Etanol: 3°C→0.80374 g/cm³, 8°C→0.79956 g/cm³, 34°C→0.77756 g/cm³. Del Aceite: 10°C→0.92252 g/cm³, 20°C→0.91553 g/cm³, 30°C→0.90852 g/cm³.`,
    enunciado: "Con base en la información anterior, ¿por qué el experimento está mal planteado?",
    opciones: [
      { letra: "A", texto: "Porque las temperaturas empleadas no son las mismas, por lo que no se pueden hacer comparaciones entre las densidades de los tres líquidos." },
      { letra: "B", texto: "Porque no se pueden hacer comparaciones sin medir diferentes volúmenes de los tres líquidos en las temperaturas indicadas." },
      { letra: "C", texto: "Porque es necesario realizar otras mediciones a temperaturas más altas, para saber si el valor de la densidad sigue cambiando." },
      { letra: "D", texto: "Porque el aceite posee propiedades físicas y químicas muy diferentes del agua y del etanol y esto hace que no se puedan comparar." },
    ],
    respuestaCorrecta: "A",
    explicacion: "Para comparar densidades de tres líquidos, deben emplearse las mismas temperaturas de medición. La densidad de un líquido varía con la temperatura (aunque la masa sea igual, el volumen cambia), por lo que medir a temperaturas diferentes hace las comparaciones inválidas.",
    explicacionOpciones: {
      B: "No es válida: el método para medir densidad puede ser variado; los datos ya están en la tabla y los volúmenes no son necesarios directamente.",
      C: "No es válida: contemplar temperaturas adicionales no corrige el problema del diseño experimental.",
      D: "No es válida: aunque las propiedades difieran, son medibles en todos los líquidos y sí se pueden comparar.",
    },
    evalua: "Utilizar habilidades de pensamiento científico para evaluar predicciones y diseñar experimentos.",
  },
  {
    id: 12,
    prueba: "Ciencias Naturales",
    dificultad: "Baja",
    contexto: `Los ecosistemas se consideran sistemas abiertos porque en su mantenimiento es fundamental el flujo de materia y energía que intercambian de manera constante con su medio externo. Para que un ecosistema sea abierto necesita TANTO entradas como salidas de energía o materia.`,
    enunciado: "De acuerdo con la información anterior, ¿cuál modelo representa precisamente un ecosistema abierto?",
    opciones: [
      { letra: "A", texto: "Un lago que solo recibe energía solar, sin ninguna salida de materia o energía al exterior." },
      { letra: "B", texto: "Un lago que recibe energía solar y materia orgánica de ríos, pero sin ninguna salida al exterior." },
      { letra: "C", texto: "Un lago que recibe energía solar y materia orgánica de ríos, Y del cual también salen materia a través de la pesca y salidas a ríos." },
      { letra: "D", texto: "Un lago del cual solo salen pesca y materia orgánica a través de ríos, sin ninguna entrada del exterior." },
    ],
    respuestaCorrecta: "C",
    explicacion: "Un ecosistema abierto debe tener TANTO entradas como salidas de energía y materia. Solo el modelo C cumple esta condición: recibe energía solar y materia orgánica (entradas), y también libera materia a través de la pesca y flujos a ríos (salidas).",
    explicacionOpciones: {
      A: "Incorrecto: solo presenta entrada de energía, pero no tiene salidas. No es un sistema abierto completo.",
      B: "Incorrecto: solo presenta entradas de energía y materia, pero no tiene salidas. Le falta un componente del sistema abierto.",
      D: "Incorrecto: solo presenta salidas de energía y materia, pero no tiene entradas. También incompleto.",
    },
    evalua: "Modelar fenómenos de la naturaleza basándose en la relación entre conceptos científicos (ecosistemas abiertos).",
  },

  // ========== INGLÉS ==========
  {
    id: 13,
    prueba: "Inglés",
    dificultad: "Baja",
    contexto: `Match the descriptions with the correct word from the list:\nA. glasses | B. handbags | C. pajamas | D. scarf | E. skirt | F. socks | G. watch | H. hat\n\nTopic: Clothes and accessories`,
    enunciado: "A woman carries her things in one of these.",
    opciones: [
      { letra: "A", texto: "glasses" },
      { letra: "B", texto: "handbags" },
      { letra: "C", texto: "pajamas" },
      { letra: "D", texto: "scarf" },
    ],
    respuestaCorrecta: "B",
    explicacion: "La opción B (handbags = bolsos/carteras) es la correcta porque un bolso de mano es el objeto que las mujeres usan generalmente para llevar sus cosas. Ninguna otra opción se ajusta a esta descripción.",
    explicacionOpciones: {
      A: "'Glasses' son gafas/anteojos, usados para ver mejor, no para llevar cosas.",
      C: "'Pajamas' son pijamas, ropa para dormir, no relacionadas con llevar objetos.",
      D: "'Scarf' es una bufanda, accesorio para el cuello, no para guardar cosas.",
    },
    evalua: "Relacionar definiciones en inglés con el vocabulario correcto (comprensión lectora básica en inglés).",
  },
  {
    id: 14,
    prueba: "Inglés",
    dificultad: "Baja",
    contexto: `Clothes and accessories vocabulary match:\nA. glasses | B. handbags | C. pajamas | D. scarf | E. skirt | F. socks | G. watch`,
    enunciado: "With this, your neck won't be cold.",
    opciones: [
      { letra: "A", texto: "glasses" },
      { letra: "B", texto: "handbags" },
      { letra: "C", texto: "skirt" },
      { letra: "D", texto: "scarf" },
    ],
    respuestaCorrecta: "D",
    explicacion: "'Scarf' (bufanda) es el accesorio correcto porque protege el cuello del frío. La descripción 'with this, your neck won't be cold' indica claramente que se trata de una prenda para el cuello.",
    explicacionOpciones: {
      A: "'Glasses' son gafas para los ojos, no protegen el cuello del frío.",
      B: "'Handbags' son bolsos, no tienen relación con proteger el cuello.",
      C: "'Skirt' es una falda, prenda para la parte inferior del cuerpo.",
    },
    evalua: "Relacionar descripciones en inglés con vocabulario de ropa y accesorios.",
  },
  {
    id: 15,
    prueba: "Inglés",
    dificultad: "Media",
    contexto: `Complete the conversation (shopping context):\nSeller and customer are in a store.`,
    enunciado: "How much is that umbrella?",
    opciones: [
      { letra: "A", texto: "Anything else?" },
      { letra: "B", texto: "50 dollars." },
      { letra: "C", texto: "Cash only!" },
      { letra: "D", texto: "What color do you want?" },
    ],
    respuestaCorrecta: "B",
    explicacion: "La respuesta correcta es B ('50 dollars') porque la pregunta '¿Cuánto cuesta esa sombrilla?' requiere una respuesta sobre el precio. Aunque las demás opciones son gramaticalmente correctas, solo B responde directamente a la pregunta formulada.",
    explicacionOpciones: {
      A: "'Anything else?' es algo que el vendedor pregunta después de seleccionar un artículo, pero no responde cuánto cuesta.",
      C: "'Cash only!' puede decirlo el vendedor cuando el cliente va a pagar, pero no responde la pregunta del precio.",
      D: "'What color do you want?' pregunta por el color, no responde sobre el precio de la sombrilla.",
    },
    evalua: "Completar conversaciones en inglés eligiendo la respuesta más adecuada al contexto comunicativo.",
  },
  {
    id: 16,
    prueba: "Inglés",
    dificultad: "Media",
    contexto: `Jonathan's Trip to Colombia:\n"I went to Colombia last summer. My journey began on the Caribbean coast and ended on the border with Ecuador. Colombia is a splendid country, extremely diverse and full of wonderful people... In South Colombia there is a city called Pereira; just outside you can find Villa Maria - a hidden paradise that takes a long time to get to... This is just one attraction of many in Colombia. I could write pages on the country and not get bored. Some of those reading may be stimulated to do the same."`,
    enunciado: "What is the writer trying to do in this article?",
    opciones: [
      { letra: "A", texto: "Convincing people to buy a Colombian coffee farm." },
      { letra: "B", texto: "Telling readers to run a coffee business in Colombia." },
      { letra: "C", texto: "Inviting tourists to write about places they visit in Colombia." },
      { letra: "D", texto: "Encouraging tourists to visit Colombia." },
    ],
    respuestaCorrecta: "D",
    explicacion: "La opción D es la correcta porque el propósito general del artículo es motivar al lector a visitar Colombia. El autor describe sus experiencias positivas y al final dice que 'Some of those reading may be stimulated to do the same' (visitar Colombia).",
    explicacionOpciones: {
      A: "El autor describe la finca cafetera pero no pretende convencer a nadie de comprarla.",
      B: "El autor describe el negocio del café pero no invita a los lectores a administrar una empresa cafetera.",
      C: "El texto no invita a los lectores a escribir sobre sus viajes a Colombia.",
    },
    evalua: "Comprender la idea general e intención del autor en un texto en inglés (comprensión lectora inferencial).",
  },
];


// Preguntas adicionales por prueba (src/data/banco/)
import lecturaCritica from './banco/lecturaCritica.js';
import matematicas from './banco/matematicas.js';
import sociales from './banco/sociales.js';
import cienciasNaturales from './banco/cienciasNaturales.js';
import ingles from './banco/ingles.js';
import lecturaCritica2 from './banco/lecturaCritica2.js';
import matematicas2 from './banco/matematicas2.js';
import sociales2 from './banco/sociales2.js';
import cienciasNaturales2 from './banco/cienciasNaturales2.js';
import ingles2 from './banco/ingles2.js';
// Banco de repaso: 400 preguntas con los tipos de pregunta más frecuentes en los
// cuadernillos publicados por el ICFES (2021-2026)
import bancoRepaso from './banco/repaso.js';

const questions = [
  ...preguntasIniciales,
  ...lecturaCritica,
  ...matematicas,
  ...sociales,
  ...cienciasNaturales,
  ...ingles,
  ...lecturaCritica2,
  ...matematicas2,
  ...sociales2,
  ...cienciasNaturales2,
  ...ingles2,
  ...bancoRepaso,
];

export default questions;
