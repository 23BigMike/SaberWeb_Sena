// Lectura Crítica (banco de repaso, parte 1) — textos y preguntas originales con
// los tipos de texto más frecuentes en los cuadernillos Saber 11 del ICFES:
// filosóficos, columnas de opinión, cuentos, poemas, infografías, opiniones
// enfrentadas, caricaturas descritas, ensayos históricos y crónicas.

const PRUEBA = 'Lectura Crítica'
const FUENTE = 'Texto elaborado para este simulacro.'
const op = (...textos) => textos.map((texto, i) => ({ letra: 'ABCD'[i], texto }))

const TEXTO_AMISTAD = `Hace más de dos mil años, algunos filósofos griegos distinguieron tres clases de amistad. La primera se basa en la utilidad: dos personas se buscan porque obtienen algo una de la otra, como el comerciante que trata con amabilidad a su proveedor. La segunda se basa en el placer: nos acercamos a alguien porque su compañía nos divierte. Ambas son legítimas, pero frágiles: cuando desaparece el beneficio o la diversión, la amistad se disuelve.

La tercera clase es la amistad entre personas buenas, que se quieren por lo que el otro es y no por lo que les da. Esta amistad es escasa, porque exige tiempo y trato; no basta con desear ser amigo de alguien para serlo. Pero es también la más duradera, pues el carácter de una persona cambia mucho más despacio que su utilidad o su gracia.`

const TEXTO_CELULAR = `Cada vez más colegios prohíben el celular en el aula, y la medida suele presentarse como un remedio infalible contra la distracción. Sin duda, una notificación interrumpe la concentración, y algunos estudios indican que basta con tener el teléfono sobre el pupitre para que el rendimiento baje.

Sin embargo, prohibir es la respuesta más fácil, no necesariamente la mejor. Los estudiantes pasarán su vida adulta rodeados de pantallas; si la escuela se limita a esconderlas, renuncia a enseñarles a usarlas con criterio. Un estudiante que aprende a buscar información confiable, a silenciar notificaciones y a decidir cuándo desconectarse estará mejor preparado que uno que solo obedeció una prohibición.

No propongo dejar el celular libre en todas las clases. Propongo que la escuela deje de verlo solo como enemigo y lo convierta también en objeto de enseñanza.`

const TEXTO_PESCADOR = `Don Aurelio despertó al nieto antes de que cantaran los gallos.
—El río no espera a los dormilones —le dijo, y le pasó un tinto tan dulce que parecía jarabe.

Remaron en silencio hasta el recodo donde el agua se volvía oscura. El niño quería hablar, preguntar por qué los peces preferían ese lugar, por qué el abuelo nunca usaba reloj, pero entendió pronto que allí las palabras espantaban algo más que a los peces.

A media mañana, la canoa seguía vacía. El niño, desanimado, recogió el anzuelo.
—¿Y si hoy no pescamos nada? —preguntó al fin.
Don Aurelio sonrió sin dejar de mirar el agua:
—Entonces habremos venido a ver amanecer, que tampoco es poca cosa.`

const TEXTO_CIUDAD = `La ciudad se quita los zapatos
cuando se apagan las vitrinas;
los semáforos parpadean para nadie
y el último bus arrastra su cansancio
como un perro viejo hacia la casa.
Solo el panadero, con las manos blancas,
sabe que la noche también trabaja.`

const TEXTO_AGUA = `¿CUÁNTA AGUA GASTAMOS EN CASA?

• Ducharse 10 minutos: 100 litros
• Ducharse 5 minutos: 50 litros
• Lavar los platos con la llave abierta: 60 litros
• Lavar los platos llenando el lavaplatos: 20 litros
• Cepillarse los dientes con la llave abierta: 12 litros
• Cepillarse los dientes usando un vaso: 0,5 litros

CONSEJO: pequeños cambios diarios ahorran miles de litros al año.`

const TEXTO_TURISMO = `Opinión 1 (comerciante): «Desde que llegaron los turistas, el pueblo tiene vida. Abrieron hostales, los jóvenes ya no tienen que irse a la ciudad a buscar trabajo y por fin arreglaron la carretera».

Opinión 2 (líder ambiental): «El turismo trajo dinero, sí, pero también basura en la quebrada y arriendos que los habitantes ya no pueden pagar. Si no se regula, el pueblo terminará siendo un decorado para visitantes donde sus propios habitantes no caben».`

const TEXTO_DUDA = `Un filósofo del siglo XVII decidió poner en duda todo lo que creía saber. Los sentidos a veces nos engañan, razonó: el remo parece quebrado dentro del agua y la torre lejana parece redonda siendo cuadrada. Y si nos engañan algunas veces, no es prudente confiar plenamente en ellos. Incluso los sueños pueden ser tan vívidos que, mientras soñamos, no sabemos que lo hacemos.

Sin embargo, en medio de esta duda descubrió algo que no podía negar: mientras dudaba, estaba pensando, y si pensaba, existía. Esa certeza se convirtió en el punto de partida de su filosofía.`

const TEXTO_NOTICIAS = `Una noticia falsa no necesita ser creíble para difundirse; le basta con ser emocionante. Investigaciones sobre redes sociales han encontrado que los mensajes que provocan indignación o miedo se comparten más rápido que los que solo informan. Por eso, quienes fabrican noticias falsas no apelan a la razón, sino a las emociones.

Frente a ello, la solución más repetida es la verificación: revisar la fuente, la fecha y si otros medios confiables publican lo mismo. Es una buena práctica, pero llega tarde: cuando alguien verifica, el rumor ya dio la vuelta al país. Por eso algunos educadores proponen algo previo: aprender a desconfiar de nuestras propias reacciones. Si un titular nos enfurece de inmediato, esa misma furia debería ser una señal para detenernos antes de compartir.`

const TEXTO_CARICATURA = `Descripción de una caricatura: un hombre de corbata, sobre una tarima, habla por un megáfono frente a un grupo de personas. Detrás de él, un letrero dice: «¡Prometo agua potable para todos!». A un lado de la tarima, un niño sostiene un balde vacío junto a una llave seca. En la otra mano, el hombre sostiene una botella de agua mineral.`

const TEXTO_IMPRENTA = `Antes de la imprenta de tipos móviles, que apareció en Europa a mediados del siglo XV, un libro se copiaba a mano y podía tardar meses en terminarse. Los libros eran escasos, costosos y estaban, en su mayoría, en manos de monasterios y de familias ricas.

La imprenta no solo abarató los libros: cambió la forma en que circulaban las ideas. En pocas décadas se imprimieron millones de ejemplares, y textos que antes solo leían unos pocos llegaron a ciudades enteras. Esto facilitó la difusión de descubrimientos científicos, pero también de panfletos políticos y religiosos que alimentaron fuertes conflictos.

Algunos historiadores comparan aquel momento con la llegada de internet: en ambos casos, una tecnología multiplicó el acceso a la información y, con él, tanto el conocimiento como la confusión.`

const TEXTO_PARQUE = `En mi barrio inauguraron por tercera vez el mismo parque. La primera vez cortaron una cinta frente a un lote de tierra; la segunda, frente a dos columpios sin cadenas; la tercera, frente a los mismos columpios, ahora con cadenas pero sin piso. En cada ocasión hubo discursos, banda municipal y fotos. Los niños, que no leen periódicos, siguen jugando fútbol en la calle. Dicen que el próximo año inaugurarán el piso. Ya compré mi camisa para la ceremonia.`

const lecturaCritica3 = [
  // --- Amistad (texto filosófico) ---
  {
    id: 1001, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_AMISTAD, fuente: FUENTE,
    enunciado: 'Según el texto, las amistades basadas en la utilidad y en el placer son frágiles porque',
    opciones: op(
      'dependen de un beneficio o una diversión que pueden desaparecer.',
      'solo se dan entre comerciantes y proveedores.',
      'exigen demasiado tiempo y trato.',
      'se basan en el carácter, que cambia muy rápido.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El texto dice: "cuando desaparece el beneficio o la diversión, la amistad se disuelve".',
    explicacionOpciones: {
      B: 'El comerciante es solo un ejemplo de amistad por utilidad.',
      C: 'Exigir tiempo y trato es una característica de la tercera clase de amistad.',
      D: 'El texto dice lo contrario: el carácter cambia despacio.',
    },
    evalua: 'Identificar información explícita en un texto filosófico.',
  },
  {
    id: 1002, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_AMISTAD, fuente: FUENTE,
    enunciado: '¿Qué función cumple en el texto el ejemplo del comerciante que trata con amabilidad a su proveedor?',
    opciones: op(
      'Criticar la falta de sinceridad de los comerciantes.',
      'Demostrar que la amistad por utilidad es la más duradera.',
      'Ilustrar en qué consiste la amistad basada en la utilidad.',
      'Mostrar que la amabilidad es la base de toda amistad.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El ejemplo aparece justo después de definir la amistad por utilidad y sirve para concretar esa idea.',
    explicacionOpciones: {
      A: 'El texto no juzga a los comerciantes; incluso dice que esa amistad es legítima.',
      B: 'El texto afirma que la amistad por utilidad es frágil.',
      D: 'La amabilidad del ejemplo es interesada; no es la base de toda amistad.',
    },
    evalua: 'Reconocer la función de un ejemplo dentro de un texto.',
  },
  {
    id: 1003, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_AMISTAD, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes situaciones contradice lo que el texto plantea sobre la tercera clase de amistad?',
    opciones: op(
      'Dos amigos del colegio que siguen siéndolo treinta años después, aunque ya no se necesitan.',
      'Dos personas que, después de conocerse un día, se vuelven amigos íntimos solo porque ambos lo desean.',
      'Dos vecinos que dejan de hablarse cuando uno se muda y ya no se prestan herramientas.',
      'Dos compañeros de fiesta que se distancian cuando dejan de salir juntos.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El texto afirma que la amistad entre personas buenas "exige tiempo y trato; no basta con desear ser amigo de alguien para serlo". Una amistad íntima nacida en un día solo por desearlo lo contradice.',
    explicacionOpciones: {
      A: 'Coincide con el texto: es una amistad duradera que no depende de la utilidad.',
      C: 'Coincide con la amistad por utilidad, que se disuelve cuando acaba el beneficio.',
      D: 'Coincide con la amistad por placer, que se disuelve cuando acaba la diversión.',
    },
    evalua: 'Evaluar qué situaciones son coherentes con las ideas de un texto.',
  },
  {
    id: 1004, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_AMISTAD, fuente: FUENTE,
    enunciado: 'En la última oración, la palabra "gracia" se refiere a',
    opciones: op(
      'la capacidad de una persona de resultar agradable o divertida.',
      'un favor que se hace sin esperar nada a cambio.',
      'el perdón que se concede a alguien.',
      'la belleza física de una persona.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Utilidad" retoma la primera clase de amistad y "gracia" retoma la segunda, la del placer: la compañía que divierte.',
    explicacionOpciones: {
      B: 'Es otro significado de "gracia", pero no corresponde a este contexto.',
      C: 'Es otro significado de "gracia", que no tiene relación con el texto.',
      D: 'El texto no habla de belleza física.',
    },
    evalua: 'Identificar el sentido de una palabra según el contexto.',
  },

  // --- Celular en el aula (columna de opinión) ---
  {
    id: 1005, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_CELULAR, fuente: FUENTE,
    enunciado: '¿Cuál es la tesis que defiende el autor?',
    opciones: op(
      'El celular debería estar permitido en todas las clases.',
      'Prohibir el celular es la medida más eficaz contra la distracción.',
      'Los estudios demuestran que el celular no afecta el rendimiento.',
      'La escuela debería enseñar a usar el celular con criterio, en lugar de limitarse a prohibirlo.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El autor concluye: "Propongo que la escuela deje de verlo solo como enemigo y lo convierta también en objeto de enseñanza".',
    explicacionOpciones: {
      A: 'El autor aclara: "No propongo dejar el celular libre en todas las clases".',
      B: 'El autor dice que prohibir es la respuesta más fácil, no necesariamente la mejor.',
      C: 'El autor reconoce que el celular sí puede bajar el rendimiento.',
    },
    evalua: 'Identificar la tesis de un texto argumentativo.',
  },
  {
    id: 1006, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_CELULAR, fuente: FUENTE,
    enunciado: 'La expresión "Sin embargo", al inicio del segundo párrafo, sirve para',
    opciones: op(
      'añadir otro argumento a favor de la prohibición.',
      'introducir una objeción a la idea de que prohibir es la mejor solución.',
      'concluir el texto con una síntesis.',
      'dar un ejemplo de distracción en el aula.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El primer párrafo concede que el celular distrae; con "Sin embargo" el autor pasa a cuestionar que la prohibición sea la mejor respuesta.',
    explicacionOpciones: {
      A: '"Sin embargo" indica contraste, no adición.',
      C: 'La conclusión está en el tercer párrafo.',
      D: 'Después del conector no hay un ejemplo de distracción.',
    },
    evalua: 'Reconocer la función de los conectores en la argumentación.',
  },
  {
    id: 1007, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_CELULAR, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes datos, de ser cierto, debilitaría el argumento del autor?',
    opciones: op(
      'Muchos adultos usan pantallas durante toda su jornada laboral.',
      'Las notificaciones interrumpen la concentración.',
      'Los estudiantes que reciben clases sobre uso responsable del celular no mejoran sus hábitos ni se distraen menos.',
      'Algunos colegios del país ya prohibieron el celular.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El autor sostiene que enseñar a usar el celular prepara mejor a los estudiantes. Si esa enseñanza no cambia los hábitos, su propuesta pierde fuerza.',
    explicacionOpciones: {
      A: 'Refuerza el argumento: los estudiantes vivirán rodeados de pantallas.',
      B: 'El autor ya lo concede; no debilita su propuesta.',
      D: 'Es un dato neutral; el autor no discute si existen prohibiciones.',
    },
    evalua: 'Evaluar qué información fortalece o debilita un argumento.',
  },
  {
    id: 1008, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_CELULAR, fuente: FUENTE,
    enunciado: 'En el primer párrafo, el autor reconoce que',
    opciones: op(
      'el celular puede afectar la concentración de los estudiantes.',
      'la prohibición es un remedio infalible.',
      'los estudios sobre el celular no son confiables.',
      'los estudiantes no saben usar la tecnología.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Sin duda, una notificación interrumpe la concentración": el autor admite este punto antes de presentar su postura.',
    explicacionOpciones: {
      B: 'El autor menciona esa idea para cuestionarla, no la acepta.',
      C: 'El autor cita los estudios sin ponerlos en duda.',
      D: 'El texto no afirma eso.',
    },
    evalua: 'Identificar una concesión en un texto argumentativo.',
  },

  // --- El pescador (cuento) ---
  {
    id: 1009, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_PESCADOR, fuente: FUENTE,
    enunciado: '¿Por qué el niño no hace las preguntas que quería hacer mientras reman?',
    opciones: op(
      'Porque el abuelo le prohibió hablar.',
      'Porque comprende que el silencio es parte de la experiencia en el río.',
      'Porque todavía tenía sueño.',
      'Porque ya conocía las respuestas.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El texto dice que "entendió pronto que allí las palabras espantaban algo más que a los peces": el silencio era parte del momento.',
    explicacionOpciones: {
      A: 'Nadie le prohíbe hablar; él mismo lo entiende.',
      C: 'El texto no menciona el sueño como razón.',
      D: 'El niño quería preguntar precisamente porque no sabía.',
    },
    evalua: 'Comprender las motivaciones de un personaje.',
  },
  {
    id: 1010, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_PESCADOR, fuente: FUENTE,
    enunciado: 'La respuesta final del abuelo muestra que, para él, ir a pescar',
    opciones: op(
      'es una actividad inútil.',
      'solo tiene sentido si se obtienen peces.',
      'vale también por la experiencia de estar en el río, más allá del resultado.',
      'es una obligación para alimentar a la familia.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Al decir que habrán ido "a ver amanecer, que tampoco es poca cosa", el abuelo valora la experiencia, no solo la pesca.',
    explicacionOpciones: {
      A: 'El abuelo le da valor a la salida aunque no pesquen.',
      B: 'Es lo contrario de lo que expresa el abuelo.',
      D: 'El texto no presenta la pesca como una obligación.',
    },
    evalua: 'Interpretar la visión de mundo de un personaje.',
  },
  {
    id: 1011, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_PESCADOR, fuente: FUENTE,
    enunciado: 'La expresión "las palabras espantaban algo más que a los peces" sugiere que',
    opciones: op(
      'los peces se asustan con el ruido de la canoa.',
      'el abuelo se enojaba cuando el niño hablaba.',
      'en el río había animales peligrosos.',
      'hablar habría roto la calma del momento.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Además de los peces, hablar "espantaría" la tranquilidad y el ambiente especial del lugar.',
    explicacionOpciones: {
      A: 'La expresión habla de las palabras, no de la canoa.',
      B: 'El texto no muestra al abuelo enojado.',
      C: 'No se menciona ningún animal peligroso.',
    },
    evalua: 'Interpretar el sentido figurado de una expresión.',
  },
  {
    id: 1012, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-estructura', contexto: TEXTO_PESCADOR, fuente: FUENTE,
    enunciado: '¿Qué tipo de narrador tiene el texto?',
    opciones: op(
      'Un narrador en tercera persona que conoce lo que piensa y siente el niño.',
      'El niño, que cuenta su propia historia en primera persona.',
      'Un testigo que narra en primera persona lo que vio.',
      'El abuelo, que recuerda una salida con su nieto.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El relato está en tercera persona ("despertó", "remaron") y el narrador sabe lo que el niño quería y entendió.',
    explicacionOpciones: {
      B: 'No hay "yo" narrador; al niño se le nombra en tercera persona.',
      C: 'No aparece ningún narrador en primera persona.',
      D: 'El abuelo es nombrado en tercera persona ("Don Aurelio sonrió").',
    },
    evalua: 'Identificar el tipo de narrador de un relato.',
  },

  // --- La ciudad de noche (poema) ---
  {
    id: 1013, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_CIUDAD, fuente: FUENTE,
    enunciado: 'En el poema, la expresión "la ciudad se quita los zapatos" significa que',
    opciones: op(
      'los habitantes caminan descalzos por la calle.',
      'la ciudad descansa al llegar la noche.',
      'los almacenes cierran porque no venden zapatos.',
      'la ciudad se vuelve peligrosa.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'Como una persona que llega a casa y se quita los zapatos, la ciudad entra en reposo cuando se apagan las vitrinas.',
    explicacionOpciones: {
      A: 'Es una lectura literal; la expresión es figurada.',
      C: 'Las vitrinas se apagan porque termina el día, no por los zapatos.',
      D: 'El poema no habla de peligro.',
    },
    evalua: 'Interpretar el lenguaje figurado en un poema.',
  },
  {
    id: 1014, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_CIUDAD, fuente: FUENTE,
    enunciado: '¿Qué recurso literario predomina en el poema?',
    opciones: op(
      'La personificación, porque la ciudad, los semáforos y el bus actúan como seres vivos.',
      'La hipérbole, porque exagera el tamaño de la ciudad.',
      'La onomatopeya, porque imita los sonidos del tráfico.',
      'La enumeración de datos estadísticos sobre la ciudad.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'La ciudad "se quita los zapatos", los semáforos "parpadean" y el bus "arrastra su cansancio": se atribuyen acciones humanas a objetos.',
    explicacionOpciones: {
      B: 'No hay exageraciones sobre el tamaño.',
      C: 'No hay palabras que imiten sonidos.',
      D: 'El poema no contiene datos.',
    },
    evalua: 'Reconocer recursos literarios.',
  },
  {
    id: 1015, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_CIUDAD, fuente: FUENTE,
    enunciado: 'Los dos últimos versos del poema introducen',
    opciones: op(
      'una conclusión: en la noche nadie trabaja.',
      'una crítica al trabajo del panadero.',
      'un contraste: mientras la ciudad descansa, hay quienes trabajan de noche.',
      'una descripción del amanecer.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Después de describir una ciudad que descansa, "Solo el panadero… sabe que la noche también trabaja" muestra lo opuesto: hay labores que ocurren mientras otros duermen.',
    explicacionOpciones: {
      A: 'Dice lo contrario: la noche "también trabaja".',
      B: 'El tono hacia el panadero no es crítico.',
      D: 'El poema transcurre en la noche, no en el amanecer.',
    },
    evalua: 'Analizar la relación entre las partes de un poema.',
  },

  // --- Infografía del agua (texto discontinuo) ---
  {
    id: 1016, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_AGUA, fuente: FUENTE,
    enunciado: 'Según la infografía, ¿con cuál cambio de hábito se ahorran más litros de agua cada vez?',
    opciones: op(
      'Lavar los platos llenando el lavaplatos.',
      'Cepillarse los dientes usando un vaso.',
      'Todos los cambios ahorran la misma cantidad.',
      'Ducharse 5 minutos en lugar de 10.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Ducha: 100 − 50 = 50 litros. Platos: 60 − 20 = 40 litros. Dientes: 12 − 0,5 = 11,5 litros. El mayor ahorro está en la ducha.',
    explicacionOpciones: {
      A: 'Ahorra 40 litros, menos que la ducha.',
      B: 'Ahorra 11,5 litros.',
      C: 'Los ahorros son distintos: 50, 40 y 11,5 litros.',
    },
    evalua: 'Extraer y comparar información de un texto discontinuo.',
  },
  {
    id: 1017, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_AGUA, fuente: FUENTE,
    enunciado: '¿Cuál es el propósito principal de la infografía?',
    opciones: op(
      'Persuadir a las personas para que cambien sus hábitos y ahorren agua.',
      'Informar el precio del agua en los hogares.',
      'Criticar a las empresas de acueducto.',
      'Explicar de dónde proviene el agua que llega a las casas.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'La infografía compara hábitos que gastan más y menos agua y cierra con un consejo: busca que el lector cambie sus costumbres.',
    explicacionOpciones: {
      B: 'No se menciona el precio del agua.',
      C: 'No se habla de empresas.',
      D: 'No se habla del origen del agua.',
    },
    evalua: 'Reconocer la intención comunicativa de un texto discontinuo.',
  },
  {
    id: 1018, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_AGUA, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes conclusiones se puede extraer válidamente de la infografía?',
    opciones: op(
      'Ducharse 5 minutos gasta la mitad del agua que lavar los platos con la llave abierta.',
      'Cepillarse con un vaso gasta menos de la vigésima parte del agua que con la llave abierta.',
      'Lavar los platos siempre gasta más agua que ducharse.',
      'El consejo demuestra que cada familia ahorra miles de litros al año.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '0,5 litros es 1/24 de 12 litros, que es menos de 1/20. La conclusión se apoya en los datos.',
    explicacionOpciones: {
      A: '50 litros no es la mitad de 60.',
      C: 'Lavar platos llenando el lavaplatos (20 L) gasta menos que cualquier ducha.',
      D: 'El consejo es una afirmación general, no una demostración.',
    },
    evalua: 'Evaluar la validez de conclusiones a partir de datos.',
  },

  // --- Turismo (opiniones enfrentadas) ---
  {
    id: 1019, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_TURISMO, fuente: FUENTE,
    enunciado: '¿En qué coinciden las dos opiniones?',
    opciones: op(
      'En que el turismo debe prohibirse.',
      'En que los jóvenes siguen yéndose del pueblo.',
      'En que el turismo trajo beneficios económicos al pueblo.',
      'En que los arriendos bajaron.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El comerciante habla de hostales y empleo; la líder ambiental admite: "El turismo trajo dinero, sí".',
    explicacionOpciones: {
      A: 'Ninguna propone prohibirlo; la segunda pide regularlo.',
      B: 'La opinión 1 dice que los jóvenes ya no tienen que irse.',
      D: 'La opinión 2 dice que los arriendos se volvieron impagables.',
    },
    evalua: 'Comparar puntos de vista en textos distintos.',
  },
  {
    id: 1020, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_TURISMO, fuente: FUENTE,
    enunciado: 'En la opinión 2, la expresión "un decorado para visitantes" se usa para',
    opciones: op(
      'advertir que el pueblo podría perder su vida propia y existir solo para el turismo.',
      'elogiar la belleza del pueblo.',
      'proponer la construcción de más hoteles.',
      'describir las obras de teatro que se presentan en el pueblo.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Un decorado es una apariencia sin vida real detrás. La autora advierte que el pueblo podría convertirse en escenario para turistas "donde sus propios habitantes no caben".',
    explicacionOpciones: {
      B: 'La expresión es una advertencia, no un elogio.',
      C: 'La autora critica el crecimiento sin regulación.',
      D: 'Es una lectura literal de la palabra "decorado".',
    },
    evalua: 'Interpretar expresiones figuradas en un texto argumentativo.',
  },
  {
    id: 1021, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_TURISMO, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes propuestas sería coherente con la opinión 2?',
    opciones: op(
      'Construir más hostales sin ninguna restricción.',
      'Regular el número de visitantes y controlar los arriendos y el manejo de basuras.',
      'Prohibir por completo la llegada de turistas.',
      'Cerrar la carretera para que no lleguen visitantes.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'La líder dice "Si no se regula…": acepta el turismo pero pide controlarlo para enfrentar la basura y los arriendos.',
    explicacionOpciones: {
      A: 'Es lo contrario de regular.',
      C: 'La autora reconoce que el turismo trajo dinero; no pide prohibirlo.',
      D: 'Es una medida extrema que no se desprende del texto.',
    },
    evalua: 'Derivar propuestas coherentes con una postura.',
  },

  // --- La duda (texto filosófico) ---
  {
    id: 1022, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_DUDA, fuente: FUENTE,
    enunciado: 'Según el texto, el filósofo desconfía de los sentidos porque',
    opciones: op(
      'nunca dicen la verdad.',
      'son inferiores a los sueños.',
      'le fueron enseñados en la infancia.',
      'en ocasiones presentan las cosas de forma distinta a como son.',
    ),
    respuestaCorrecta: 'D',
    explicacion: '"Si nos engañan algunas veces, no es prudente confiar plenamente en ellos": basta con que a veces engañen.',
    explicacionOpciones: {
      A: 'El texto dice "a veces", no "nunca".',
      B: 'Los sueños son otro motivo de duda, no algo superior.',
      C: 'El texto no menciona la infancia.',
    },
    evalua: 'Identificar las razones de un argumento filosófico.',
  },
  {
    id: 1023, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-estructura', contexto: TEXTO_DUDA, fuente: FUENTE,
    enunciado: '¿Qué papel cumplen los ejemplos del remo y de la torre?',
    opciones: op(
      'Sustentar la afirmación de que los sentidos pueden engañarnos.',
      'Demostrar que existimos porque pensamos.',
      'Describir el paisaje donde vivía el filósofo.',
      'Refutar la duda del filósofo.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Los dos ejemplos muestran casos en que lo que vemos no corresponde a la realidad, y apoyan la idea de que los sentidos engañan.',
    explicacionOpciones: {
      B: 'Esa conclusión viene después y no depende de esos ejemplos.',
      C: 'Son ejemplos argumentativos, no descripciones.',
      D: 'Los ejemplos refuerzan la duda, no la refutan.',
    },
    evalua: 'Reconocer la función de los ejemplos en un argumento.',
  },
  {
    id: 1024, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-estructura', contexto: TEXTO_DUDA, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes enunciados resume adecuadamente el texto?',
    opciones: op(
      'El filósofo concluyó que nada puede conocerse con certeza.',
      'El filósofo demostró que los sueños son reales.',
      'Al dudar de todo, el filósofo halló una certeza indudable: que piensa y, por tanto, existe.',
      'El filósofo construyó su filosofía confiando solo en los sentidos.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El texto presenta la duda y su resultado: una certeza (pienso, luego existo) que se vuelve punto de partida.',
    explicacionOpciones: {
      A: 'Omite que encontró una certeza.',
      B: 'Los sueños son solo un motivo de duda.',
      D: 'El filósofo desconfía de los sentidos.',
    },
    evalua: 'Seleccionar el resumen que recoge el sentido global de un texto.',
  },

  // --- Noticias falsas (texto expositivo-argumentativo) ---
  {
    id: 1025, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_NOTICIAS, fuente: FUENTE,
    enunciado: 'Según el texto, ¿por qué se difunden rápidamente las noticias falsas?',
    opciones: op(
      'Porque son creíbles.',
      'Porque provocan emociones fuertes, como indignación o miedo.',
      'Porque las publican medios confiables.',
      'Porque las personas las verifican antes de compartirlas.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"Los mensajes que provocan indignación o miedo se comparten más rápido que los que solo informan".',
    explicacionOpciones: {
      A: 'El texto dice que no necesitan ser creíbles.',
      C: 'El texto no lo afirma.',
      D: 'La verificación llega tarde, según el texto.',
    },
    evalua: 'Identificar relaciones de causa en un texto.',
  },
  {
    id: 1026, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_NOTICIAS, fuente: FUENTE,
    enunciado: '¿Qué relación hay entre el primer y el segundo párrafo?',
    opciones: op(
      'El primero explica un problema y el segundo discute posibles soluciones.',
      'El primero propone una solución y el segundo la rechaza por completo.',
      'Ambos párrafos presentan solo ejemplos de noticias falsas.',
      'El segundo contradice todo lo dicho en el primero.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El primer párrafo explica por qué se difunden las noticias falsas; el segundo ("Frente a ello…") evalúa la verificación y propone otra estrategia.',
    explicacionOpciones: {
      B: 'El primer párrafo no propone soluciones.',
      C: 'No se presentan ejemplos de noticias concretas.',
      D: 'El segundo parte de lo dicho en el primero.',
    },
    evalua: 'Comprender cómo se articulan los párrafos de un texto.',
  },
  {
    id: 1027, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_NOTICIAS, fuente: FUENTE,
    enunciado: 'De acuerdo con el autor, la verificación de fuentes',
    opciones: op(
      'es inútil y debería abandonarse.',
      'es la única solución posible.',
      'garantiza que nadie comparta noticias falsas.',
      'es útil pero insuficiente, porque suele llegar después de que el rumor se difundió.',
    ),
    respuestaCorrecta: 'D',
    explicacion: '"Es una buena práctica, pero llega tarde": el autor la valora pero señala su límite.',
    explicacionOpciones: {
      A: 'El autor dice que es una buena práctica.',
      B: 'El autor presenta otra propuesta complementaria.',
      C: 'El texto no hace esa afirmación.',
    },
    evalua: 'Reconocer la postura del autor frente a una idea.',
  },
  {
    id: 1028, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_NOTICIAS, fuente: FUENTE,
    enunciado: '¿Cuál de las siguientes acciones sigue la propuesta de los educadores mencionados en el texto?',
    opciones: op(
      'Compartir rápido un mensaje alarmante para advertir a los demás.',
      'Leer solo los titulares para ahorrar tiempo.',
      'Detenerse antes de reenviar un mensaje que provoca indignación y preguntarse por qué genera esa reacción.',
      'Dejar de usar redes sociales por completo.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Los educadores proponen desconfiar de las propias reacciones: si un titular enfurece, hay que detenerse antes de compartir.',
    explicacionOpciones: {
      A: 'Es justo la reacción que se busca evitar.',
      B: 'No tiene relación con la propuesta.',
      D: 'El texto no propone abandonar las redes.',
    },
    evalua: 'Aplicar las ideas de un texto a una situación concreta.',
  },

  // --- Caricatura (texto discontinuo descrito) ---
  {
    id: 1029, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_CARICATURA, fuente: FUENTE,
    enunciado: '¿Qué crítica plantea la caricatura?',
    opciones: op(
      'La distancia entre las promesas de algunos políticos y la realidad de las comunidades.',
      'Que los niños no deberían asistir a eventos políticos.',
      'Que el agua mineral es demasiado costosa.',
      'Que los megáfonos hacen demasiado ruido.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Mientras el político promete agua potable, el niño tiene un balde vacío y una llave seca, y el político bebe agua embotellada.',
    explicacionOpciones: {
      B: 'El niño representa a la comunidad afectada, no es el blanco de la crítica.',
      C: 'La botella simboliza el privilegio del político; el precio no es el tema.',
      D: 'El megáfono solo indica que está dando un discurso.',
    },
    evalua: 'Interpretar la crítica de una caricatura.',
  },
  {
    id: 1030, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_CARICATURA, fuente: FUENTE,
    enunciado: '¿Qué función cumple la botella de agua mineral en la mano del hombre?',
    opciones: op(
      'Indicar que el discurso es en un día caluroso.',
      'Mostrar que él no sufre la escasez de agua que promete resolver.',
      'Hacer publicidad a una marca de agua.',
      'Mostrar que él reparte agua a los asistentes.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'La botella contrasta con el balde vacío del niño: el político tiene agua garantizada mientras la comunidad no.',
    explicacionOpciones: {
      A: 'El clima no es relevante en la caricatura.',
      C: 'No se menciona ninguna marca.',
      D: 'Sostiene una sola botella; no la reparte.',
    },
    evalua: 'Identificar el sentido de los elementos de una imagen.',
  },
  {
    id: 1031, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_CARICATURA, fuente: FUENTE,
    enunciado: '¿Cuál de los siguientes titulares de prensa se relaciona mejor con la crítica de la caricatura?',
    opciones: op(
      '«Récord de ventas de agua embotellada en el país».',
      '«Nuevo modelo de megáfono llega al mercado».',
      '«Niños de la región aprenden a nadar en vacaciones».',
      '«Tres años después de prometido, el acueducto del municipio sigue sin construirse».',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'El titular describe una promesa de agua potable incumplida, que es lo que critica la caricatura.',
    explicacionOpciones: {
      A: 'Se relaciona con la botella, pero no con la promesa incumplida.',
      B: 'No tiene relación con la crítica.',
      C: 'No tiene relación con la crítica.',
    },
    evalua: 'Relacionar el mensaje de una caricatura con otros textos.',
  },

  // --- La imprenta (ensayo histórico) ---
  {
    id: 1032, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'lc-contenido', contexto: TEXTO_IMPRENTA, fuente: FUENTE,
    enunciado: 'Según el texto, antes de la imprenta los libros',
    opciones: op(
      'eran escasos y costosos porque se copiaban a mano.',
      'se vendían en todas las ciudades.',
      'eran impresos en los monasterios.',
      'se repartían de forma gratuita.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Un libro se copiaba a mano y podía tardar meses… Los libros eran escasos, costosos".',
    explicacionOpciones: {
      B: 'Eran escasos y estaban en pocas manos.',
      C: 'Los monasterios los guardaban, pero aún no se imprimían.',
      D: 'Eran costosos.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 1033, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_IMPRENTA, fuente: FUENTE,
    enunciado: '¿Cuál es la idea principal del segundo párrafo?',
    opciones: op(
      'La imprenta solo sirvió para abaratar los libros.',
      'La mayoría de los libros impresos eran panfletos.',
      'La imprenta transformó la circulación de las ideas, con efectos positivos y conflictivos.',
      'La ciencia no se benefició de la imprenta.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'El párrafo afirma que la imprenta "cambió la forma en que circulaban las ideas" y menciona efectos positivos (ciencia) y conflictivos (panfletos).',
    explicacionOpciones: {
      A: 'El párrafo dice "no solo abarató los libros".',
      B: 'El texto no dice que fueran la mayoría.',
      D: 'El texto dice que facilitó la difusión científica.',
    },
    evalua: 'Identificar la idea principal de un párrafo.',
  },
  {
    id: 1034, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_IMPRENTA, fuente: FUENTE,
    enunciado: 'La comparación con internet, en el último párrafo, busca',
    opciones: op(
      'afirmar que internet es mejor que la imprenta.',
      'mostrar que ambas tecnologías ampliaron el acceso a la información, con consecuencias tanto positivas como negativas.',
      'demostrar que la imprenta dio origen a internet.',
      'criticar a los historiadores que hacen comparaciones.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'El texto dice que ambas multiplicaron el acceso a la información "y, con él, tanto el conocimiento como la confusión".',
    explicacionOpciones: {
      A: 'No se valora una tecnología por encima de la otra.',
      C: 'La comparación es por semejanza, no por origen.',
      D: 'El autor retoma la comparación sin criticarla.',
    },
    evalua: 'Analizar el propósito de una analogía.',
  },
  {
    id: 1035, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', contexto: TEXTO_IMPRENTA, fuente: FUENTE,
    enunciado: 'En la oración "Esto facilitó la difusión de descubrimientos científicos, pero también de panfletos políticos y religiosos", la expresión "pero también" introduce',
    opciones: op(
      'otro efecto, menos positivo, de la misma causa.',
      'la causa de los descubrimientos científicos.',
      'un ejemplo de descubrimiento científico.',
      'la conclusión general del texto.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'La misma causa (la imprenta) produjo un efecto positivo y otro que "alimentó fuertes conflictos"; "pero también" marca ese contraste.',
    explicacionOpciones: {
      B: 'La causa es la imprenta, mencionada antes.',
      C: 'Los panfletos no son descubrimientos científicos.',
      D: 'La conclusión está en el último párrafo.',
    },
    evalua: 'Reconocer relaciones entre ideas marcadas por conectores.',
  },

  // --- El parque (crónica irónica) ---
  {
    id: 1036, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-evaluar', contexto: TEXTO_PARQUE, fuente: FUENTE,
    enunciado: '¿Qué tono predomina en el texto?',
    opciones: op('Solemne', 'Nostálgico', 'Irónico', 'Científico'),
    respuestaCorrecta: 'C',
    explicacion: 'El autor narra inauguraciones de una obra inconclusa como si fueran logros, y termina diciendo que ya compró la camisa para la próxima: dice lo contrario de lo que piensa.',
    explicacionOpciones: {
      A: 'El autor se burla de la solemnidad de las ceremonias.',
      B: 'No añora el pasado.',
      D: 'No usa datos ni lenguaje técnico.',
    },
    evalua: 'Identificar el tono de un texto.',
  },
  {
    id: 1037, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', contexto: TEXTO_PARQUE, fuente: FUENTE,
    enunciado: 'La frase "Ya compré mi camisa para la ceremonia" expresa',
    opciones: op(
      'una burla sobre la costumbre de inaugurar varias veces una obra inconclusa.',
      'el entusiasmo sincero del autor por el nuevo parque.',
      'que el autor trabaja en la alcaldía.',
      'que el parque por fin está terminado.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'Después de tres inauguraciones de un parque sin terminar, el autor anuncia con ironía que asistirá a la cuarta.',
    explicacionOpciones: {
      B: 'Es una frase irónica, no sincera.',
      C: 'Nada indica que sea funcionario.',
      D: 'Todavía falta el piso.',
    },
    evalua: 'Interpretar enunciados irónicos.',
  },
  {
    id: 1038, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'lc-evaluar', contexto: TEXTO_PARQUE, fuente: FUENTE,
    enunciado: '¿Cuál es la intención principal del autor?',
    opciones: op(
      'Informar el horario de la próxima inauguración.',
      'Pedir que los niños no jueguen fútbol en la calle.',
      'Elogiar a la banda municipal.',
      'Criticar que las autoridades celebren obras incompletas para ganar reconocimiento.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Discursos, banda y fotos frente a una obra sin terminar, mientras los niños siguen sin parque: el autor critica la propaganda en lugar de las obras.',
    explicacionOpciones: {
      A: 'No da horarios.',
      B: 'Menciona a los niños para mostrar que el parque no sirve.',
      C: 'La banda hace parte de lo que critica.',
    },
    evalua: 'Reconocer la intención de un texto.',
  },

  // --- Preguntas sueltas ---
  {
    id: 1039, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-estructura', fuente: FUENTE,
    enunciado: '¿Qué conector completa mejor el siguiente enunciado? "El proyecto tenía el apoyo de la comunidad; ______, no se aprobó por falta de presupuesto".',
    opciones: op('por lo tanto', 'no obstante', 'es decir', 'por ejemplo'),
    respuestaCorrecta: 'B',
    explicacion: 'Se espera que un proyecto con apoyo se apruebe, pero no se aprobó: es una relación de oposición, que se expresa con "no obstante".',
    explicacionOpciones: {
      A: 'Indica consecuencia, y el no aprobarse no es consecuencia del apoyo.',
      C: 'Indica una explicación o reformulación.',
      D: 'Introduce un ejemplo.',
    },
    evalua: 'Elegir el conector adecuado según la relación entre ideas.',
  },
  {
    id: 1040, prueba: PRUEBA, dificultad: 'Media', habilidad: 'lc-contenido', fuente: FUENTE,
    contexto: '«Como siempre, Julián llegó a tiempo: la reunión ya había terminado».',
    enunciado: 'Del enunciado anterior se puede inferir que',
    opciones: op(
      'Julián es una persona muy puntual.',
      'la reunión empezó más tarde de lo previsto.',
      'Julián suele llegar tarde.',
      'Julián fue quien organizó la reunión.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'La frase es irónica: decir que llegó "a tiempo" cuando la reunión ya había terminado, y "como siempre", indica que acostumbra llegar tarde.',
    explicacionOpciones: {
      A: 'Es la lectura literal, que contradice el final de la frase.',
      B: 'Nada indica que la reunión empezara tarde.',
      D: 'No hay información sobre quién la organizó.',
    },
    evalua: 'Hacer inferencias a partir de enunciados irónicos.',
  },
]

export default lecturaCritica3
