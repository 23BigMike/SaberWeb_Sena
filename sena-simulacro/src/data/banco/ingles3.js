// Inglés (banco de repaso, parte 1) — preguntas originales con la estructura de
// la prueba Saber 11 del ICFES: avisos (parte 1 y 2), definiciones (parte 2),
// conversaciones cortas (parte 3), textos con espacios (partes 4 y 7) y
// comprensión de lectura (partes 5 y 6).

const PRUEBA = 'Inglés'
const FUENTE = 'Texto elaborado para este simulacro.'
const op = (...textos) => textos.map((texto, i) => ({ letra: 'ABCD'[i], texto }))

const TEXTO_PUEBLO = `I (1) ______ in a small town near the mountains. Every morning I (2) ______ up at six o'clock because school starts at seven. My best friend, Camila, lives (3) ______ my house, so we walk to school together. Last year we (4) ______ a project about the river, and we won a prize. Next year, we (5) ______ study at the university in the city.`

const TEXTO_GUITARRA = `Hi everyone! My name is Andrés and I (6) ______ been learning to play the guitar for two years. At first it was very difficult, (7) ______ I didn't give up. Now I can play more than twenty songs. My teacher says I play (8) ______ than most of her students. Next month I am going to play at a school concert. I (9) ______ nervous, but I'm also excited. If you want to learn an instrument, my advice is simple: practice a little (10) ______ day!`

const TEXTO_CAFE = `María Ortiz is 24 years old and she grows coffee on her family's farm in the mountains of Huila. When she finished school, many of her friends moved to Bogotá to look for jobs, but María decided to stay. "I wanted to continue my grandfather's work, but in a different way," she says.

María took online courses about organic farming and started to grow coffee without chemicals. At the beginning, her father did not agree. He thought the plants would get sick. But after two years, the farm produced better coffee, and a company from Canada started to buy it at a higher price.

Today María teaches other young farmers in her town. "You don't need to leave the countryside to have a good future," she says. Her next goal is to open a small café on the farm for tourists.`

const TEXTO_SUENO = `Why do teenagers find it so hard to wake up early? Scientists say it is not because they are lazy. During adolescence, the body's internal clock changes: the brain starts producing melatonin, the hormone that makes us sleepy, about two hours later than in children and adults. This means many teenagers are not tired until 11 p.m. or later.

The problem is that most schools start very early. A teenager who goes to sleep at midnight and wakes up at 5:30 a.m. sleeps only five and a half hours, while experts recommend between eight and ten. Lack of sleep can affect memory, mood and concentration.

Some schools in other countries have started classes later, at 8:30 or 9:00 a.m. The results have been positive: students arrive on time more often and their grades improve. However, changing school times is not easy, because it also affects parents' work schedules and school transport.`

const TEXTO_CORREO = `Hi Laura,

Thanks for inviting me to your birthday party on Saturday! I'd love to come, but I have a problem. My grandmother is visiting us this weekend and my mom wants the whole family to have lunch together on Saturday. The lunch finishes at about four o'clock, so I can come to your party after that, if that's OK.

Can you send me your new address? I don't know how to get to your new apartment.

See you soon,
Daniela`

const ingles3 = [
  // ===== Avisos y vocabulario (partes 1 y 2) =====
  {
    id: 5001, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'NO PARKING',
    enunciado: 'What does this notice mean?',
    opciones: op('You can\'t leave your car here.', 'You can park here for free.', 'Cars are sold here.'),
    respuestaCorrecta: 'A',
    explicacion: '"No parking" significa "prohibido estacionar": no se puede dejar el carro en ese lugar.',
    explicacionOpciones: {
      B: 'El aviso prohíbe estacionar.',
      C: 'El aviso no habla de vender carros.',
    },
    evalua: 'Comprender avisos públicos.',
  },
  {
    id: 5002, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'PLEASE KEEP QUIET\nEXAM IN PROGRESS',
    enunciado: 'Where can you see this notice?',
    opciones: op('In a stadium', 'In a school', 'In a restaurant'),
    respuestaCorrecta: 'B',
    explicacion: '"Exam in progress" significa "examen en curso". Los exámenes se presentan en colegios o universidades.',
    explicacionOpciones: {
      A: 'En un estadio no se presentan exámenes ni se pide silencio.',
      C: 'En un restaurante no se presentan exámenes.',
    },
    evalua: 'Identificar el lugar donde aparece un aviso.',
  },
  {
    id: 5003, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'FRESH BREAD\nEVERY MORNING',
    enunciado: 'Where can you see this notice?',
    opciones: op('At a bank', 'At a hospital', 'At a bakery'),
    respuestaCorrecta: 'C',
    explicacion: '"Fresh bread every morning" (pan fresco todas las mañanas) es un aviso típico de una panadería (bakery).',
    explicacionOpciones: {
      A: 'Un banco no vende pan.',
      B: 'Un hospital no anuncia pan fresco.',
    },
    evalua: 'Identificar el lugar donde aparece un aviso.',
  },
  {
    id: 5004, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'PLEASE DO NOT\nFEED THE ANIMALS',
    enunciado: 'What does this notice mean?',
    opciones: op('Don\'t give food to the animals.', 'The animals are hungry, so buy food for them.', 'You can eat with the animals.'),
    respuestaCorrecta: 'A',
    explicacion: '"Feed" significa "alimentar". El aviso pide no darles comida a los animales.',
    explicacionOpciones: {
      B: 'El aviso pide lo contrario.',
      C: 'El aviso no invita a comer con los animales.',
    },
    evalua: 'Comprender avisos públicos.',
  },
  {
    id: 5005, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'LIFT OUT OF ORDER\nPLEASE USE THE STAIRS',
    enunciado: 'What does this notice mean?',
    opciones: op('The stairs are closed.', 'The elevator isn\'t working.', 'You can order food upstairs.'),
    respuestaCorrecta: 'B',
    explicacion: '"Lift" es "ascensor" (en inglés británico) y "out of order" significa "fuera de servicio". Hay que usar las escaleras.',
    explicacionOpciones: {
      A: 'El aviso pide usar las escaleras, así que están abiertas.',
      C: '"Order" aquí no significa "pedir"; "out of order" significa "dañado".',
    },
    evalua: 'Comprender avisos públicos con expresiones idiomáticas.',
  },
  {
    id: 5006, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "You use this to cut paper."',
    opciones: op('Spoon', 'Pillow', 'Scissors', 'Ruler'),
    respuestaCorrecta: 'C',
    explicacion: '"Scissors" son las tijeras, que se usan para cortar papel.',
    explicacionOpciones: {
      A: '"Spoon" es cuchara.',
      B: '"Pillow" es almohada.',
      D: '"Ruler" es regla: sirve para medir, no para cortar.',
    },
    evalua: 'Relacionar palabras con su definición.',
  },
  {
    id: 5007, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "A person who looks after people\'s teeth."',
    opciones: op('Lawyer', 'Waiter', 'Pilot', 'Dentist'),
    respuestaCorrecta: 'D',
    explicacion: '"Dentist" es el odontólogo, que cuida los dientes (teeth).',
    explicacionOpciones: {
      A: '"Lawyer" es abogado.',
      B: '"Waiter" es mesero.',
      C: '"Pilot" es piloto.',
    },
    evalua: 'Relacionar profesiones con su definición.',
  },
  {
    id: 5008, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "The meal you eat in the evening."',
    opciones: op('Breakfast', 'Dinner', 'Lunch', 'Dessert'),
    respuestaCorrecta: 'B',
    explicacion: '"Dinner" es la comida de la noche (la cena).',
    explicacionOpciones: {
      A: '"Breakfast" es el desayuno.',
      C: '"Lunch" es el almuerzo.',
      D: '"Dessert" es el postre, no una comida del día.',
    },
    evalua: 'Reconocer vocabulario cotidiano.',
  },
  {
    id: 5009, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "A place where you can see old and important objects from the past."',
    opciones: op('Museum', 'Gym', 'Airport', 'Pharmacy'),
    respuestaCorrecta: 'A',
    explicacion: 'En un museo (museum) se exhiben objetos antiguos e importantes.',
    explicacionOpciones: {
      B: '"Gym" es el gimnasio.',
      C: '"Airport" es el aeropuerto.',
      D: '"Pharmacy" es la farmacia.',
    },
    evalua: 'Relacionar lugares con su definición.',
  },

  // ===== Conversaciones (parte 3) =====
  {
    id: 5010, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— How are you?\n— ______',
    opciones: op('Fine, thanks. And you?', 'I\'m sixteen.', 'At home.'),
    respuestaCorrecta: 'A',
    explicacion: '"How are you?" pregunta cómo está la persona. La respuesta natural es "Fine, thanks".',
    explicacionOpciones: {
      B: 'Responde "How old are you?" (¿cuántos años tienes?).',
      C: 'Responde "Where are you?" (¿dónde estás?).',
    },
    evalua: 'Responder adecuadamente en conversaciones cotidianas.',
  },
  {
    id: 5011, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Would you like a cup of coffee?\n— ______',
    opciones: op('Yes, I do.', 'No, thanks. I\'ve just had one.', 'Because it\'s cold.'),
    respuestaCorrecta: 'B',
    explicacion: '"Would you like…?" es un ofrecimiento. Se acepta con "Yes, please" o se rechaza amablemente, como en B.',
    explicacionOpciones: {
      A: '"Yes, I do" responde a "Do you…?", no a "Would you like…?".',
      C: 'Responde a una pregunta con "Why…?".',
    },
    evalua: 'Responder a ofrecimientos.',
  },
  {
    id: 5012, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Sorry I\'m late.\n— ______',
    opciones: op('You\'re welcome.', 'Yes, please.', 'That\'s OK. Come in.'),
    respuestaCorrecta: 'C',
    explicacion: 'Cuando alguien se disculpa por llegar tarde, se responde aceptando la disculpa: "That\'s OK".',
    explicacionOpciones: {
      A: '"You\'re welcome" responde a "Thank you".',
      B: '"Yes, please" acepta un ofrecimiento.',
    },
    evalua: 'Responder a disculpas.',
  },
  {
    id: 5013, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Can I borrow your pencil?\n— ______',
    opciones: op('Sure, here you are.', 'No, I\'m not.', 'It\'s very expensive.'),
    respuestaCorrecta: 'A',
    explicacion: '"Can I borrow…?" pide algo prestado. "Sure, here you are" significa "Claro, aquí tienes".',
    explicacionOpciones: {
      B: 'Responde a una pregunta con "Are you…?".',
      C: 'No responde a la petición.',
    },
    evalua: 'Responder a peticiones.',
  },
  {
    id: 5014, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Have you ever been to Medellín?\n— ______',
    opciones: op('Yes, I go tomorrow.', 'Yes, I went there last year.', 'No, I didn\'t went.'),
    respuestaCorrecta: 'B',
    explicacion: '"Have you ever…?" pregunta por una experiencia. Se responde "Yes" y se puede añadir cuándo ocurrió en pasado simple: "I went there last year".',
    explicacionOpciones: {
      A: 'Habla del futuro; no responde si ya ha ido.',
      C: 'Es incorrecta: después de "didn\'t" va el verbo en forma base ("didn\'t go").',
    },
    evalua: 'Usar el presente perfecto y el pasado simple en conversación.',
  },
  {
    id: 5015, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— What do you do?\n— ______',
    opciones: op('I\'m doing my homework now.', 'I\'m fine, thanks.', 'I\'m a nurse at the city hospital.'),
    respuestaCorrecta: 'C',
    explicacion: '"What do you do?" pregunta por la ocupación o el trabajo de alguien.',
    explicacionOpciones: {
      A: 'Responde "What are you doing?" (¿qué estás haciendo?).',
      B: 'Responde "How are you?".',
    },
    evalua: 'Comprender preguntas frecuentes y sus respuestas.',
  },
  {
    id: 5016, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Shall we go to the cinema tonight?\n— ______',
    opciones: op('Good idea! What time?', 'Yes, we went.', 'I watched it last night at home yesterday.'),
    respuestaCorrecta: 'A',
    explicacion: '"Shall we…?" es una invitación o sugerencia. Se acepta con "Good idea!".',
    explicacionOpciones: {
      B: 'Está en pasado y no responde a la invitación.',
      C: 'No responde a la invitación y repite el tiempo ("last night… yesterday").',
    },
    evalua: 'Responder a sugerencias e invitaciones.',
  },

  // ===== Gramática en contexto (partes 4 y 7) =====
  {
    id: 5017, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-gramatica', contexto: TEXTO_PUEBLO, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (1).',
    opciones: op('live', 'lives', 'living'),
    respuestaCorrecta: 'A',
    explicacion: 'Con el sujeto "I", el presente simple usa la forma base: "I live".',
    explicacionOpciones: {
      B: '"Lives" se usa con he, she o it.',
      C: '"Living" necesita un auxiliar: "I am living".',
    },
    evalua: 'Usar el presente simple.',
  },
  {
    id: 5018, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-gramatica', contexto: TEXTO_PUEBLO, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (2).',
    opciones: op('gets', 'get', 'got'),
    respuestaCorrecta: 'B',
    explicacion: '"Every morning" indica una rutina (presente simple). Con "I" se usa "get": "I get up at six".',
    explicacionOpciones: {
      A: '"Gets" se usa con he, she o it.',
      C: '"Got" es pasado y el texto habla de una rutina actual.',
    },
    evalua: 'Usar el presente simple para rutinas.',
  },
  {
    id: 5019, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_PUEBLO, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (3).',
    opciones: op('under', 'between', 'next to'),
    respuestaCorrecta: 'C',
    explicacion: '"Next to" significa "al lado de": como viven cerca, caminan juntas al colegio.',
    explicacionOpciones: {
      A: '"Under" (debajo de) no tiene sentido para una casa.',
      B: '"Between" (entre) necesita dos referencias: "between X and Y".',
    },
    evalua: 'Usar preposiciones de lugar.',
  },
  {
    id: 5020, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_PUEBLO, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (4).',
    opciones: op('did', 'do', 'doing'),
    respuestaCorrecta: 'A',
    explicacion: '"Last year" indica pasado: "we did a project".',
    explicacionOpciones: {
      B: '"Do" es presente.',
      C: '"Doing" necesita un auxiliar.',
    },
    evalua: 'Usar el pasado simple.',
  },
  {
    id: 5021, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_PUEBLO, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (5).',
    opciones: op('were', 'are going to', 'have'),
    respuestaCorrecta: 'B',
    explicacion: '"Next year" indica futuro. "Be going to" expresa planes: "we are going to study".',
    explicacionOpciones: {
      A: '"Were" es pasado.',
      C: '"Have study" no es una estructura correcta.',
    },
    evalua: 'Expresar planes futuros con "going to".',
  },
  {
    id: 5022, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_GUITARRA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (6).',
    opciones: op('have', 'has', 'am', 'was'),
    respuestaCorrecta: 'A',
    explicacion: '"I have been learning… for two years" es presente perfecto continuo: una acción que empezó en el pasado y continúa. Con "I" se usa "have".',
    explicacionOpciones: {
      B: '"Has" se usa con he, she o it.',
      C: '"I am been" no es correcto.',
      D: '"I was been" no es correcto.',
    },
    evalua: 'Usar el presente perfecto continuo.',
  },
  {
    id: 5023, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-gramatica', contexto: TEXTO_GUITARRA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (7).',
    opciones: op('because', 'but', 'so', 'or'),
    respuestaCorrecta: 'B',
    explicacion: 'Era difícil, pero no se rindió: hay una oposición, que se expresa con "but".',
    explicacionOpciones: {
      A: '"Because" indica causa: "era difícil porque no me rendí" no tiene sentido.',
      C: '"So" indica consecuencia: no rendirse no es consecuencia de la dificultad.',
      D: '"Or" presenta alternativas.',
    },
    evalua: 'Usar conectores en contexto.',
  },
  {
    id: 5024, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-gramatica', contexto: TEXTO_GUITARRA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (8).',
    opciones: op('good', 'well', 'better', 'best'),
    respuestaCorrecta: 'C',
    explicacion: '"Than" exige un comparativo. El comparativo de "well" es "better": "I play better than most of her students".',
    explicacionOpciones: {
      A: '"Good" no es comparativo, y es adjetivo, no adverbio.',
      B: '"Well" no es comparativo.',
      D: '"Best" es superlativo y no se usa con "than".',
    },
    evalua: 'Usar comparativos.',
  },
  {
    id: 5025, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-gramatica', contexto: TEXTO_GUITARRA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (9).',
    opciones: op('is', 'be', 'are', 'am'),
    respuestaCorrecta: 'D',
    explicacion: 'Con "I" el verbo "to be" en presente es "am": "I am nervous".',
    explicacionOpciones: {
      A: '"Is" se usa con he, she o it.',
      B: '"Be" es la forma base.',
      C: '"Are" se usa con you, we o they.',
    },
    evalua: 'Usar el verbo "to be".',
  },
  {
    id: 5026, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_GUITARRA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (10).',
    opciones: op('every', 'all', 'many', 'much'),
    respuestaCorrecta: 'A',
    explicacion: '"Every day" significa "todos los días". "Every" va con sustantivos en singular.',
    explicacionOpciones: {
      B: 'Se diría "all day" (todo el día), sin "a little" antes; aquí no tiene sentido.',
      C: '"Many" va con sustantivos en plural: "many days".',
      D: '"Much" va con sustantivos incontables.',
    },
    evalua: 'Usar cuantificadores.',
  },

  // ===== Comprensión de lectura (partes 5 y 6) =====
  {
    id: 5027, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'Where does María live?',
    opciones: op('On a farm in Huila.', 'In Bogotá.', 'In Canada.'),
    respuestaCorrecta: 'A',
    explicacion: '"She grows coffee on her family\'s farm in the mountains of Huila".',
    explicacionOpciones: {
      B: 'Sus amigos se fueron a Bogotá; ella se quedó.',
      C: 'Canadá es el país de la empresa que compra su café.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 5028, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'Why did María decide to stay in her town?',
    opciones: op(
      'She couldn\'t find a job in Bogotá.',
      'She wanted to continue her grandfather\'s work in a different way.',
      'Her father made her stay.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"I wanted to continue my grandfather\'s work, but in a different way".',
    explicacionOpciones: {
      A: 'El texto no dice que buscara trabajo en Bogotá.',
      C: 'Fue decisión de ella ("María decided to stay").',
    },
    evalua: 'Identificar las razones de una persona en un texto.',
  },
  {
    id: 5029, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'What did María\'s father think at the beginning?',
    opciones: op(
      'That organic coffee was a great idea.',
      'That María should move to Canada.',
      'That the plants would get sick without chemicals.',
    ),
    respuestaCorrecta: 'C',
    explicacion: '"Her father did not agree. He thought the plants would get sick".',
    explicacionOpciones: {
      A: 'Al principio no estaba de acuerdo.',
      B: 'El texto no dice eso.',
    },
    evalua: 'Comprender opiniones expresadas en un texto.',
  },
  {
    id: 5030, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'What happened after two years?',
    opciones: op(
      'A Canadian company started buying her coffee at a higher price.',
      'The farm closed.',
      'Her father sold the farm.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"After two years, the farm produced better coffee, and a company from Canada started to buy it at a higher price".',
    explicacionOpciones: {
      B: 'La finca siguió funcionando.',
      C: 'El texto no lo menciona.',
    },
    evalua: 'Identificar la secuencia de hechos.',
  },
  {
    id: 5031, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'What is the main message of the text?',
    opciones: op(
      'Coffee only grows in Huila.',
      'Young people can have a good future in the countryside.',
      'Chemicals are necessary to grow good coffee.',
    ),
    respuestaCorrecta: 'B',
    explicacion: 'La historia de María muestra que se puede prosperar en el campo: "You don\'t need to leave the countryside to have a good future".',
    explicacionOpciones: {
      A: 'El texto no lo afirma.',
      C: 'María produjo mejor café sin químicos.',
    },
    evalua: 'Identificar la idea principal de un texto.',
  },
  {
    id: 5032, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_CAFE, fuente: FUENTE,
    enunciado: 'In the last paragraph, the word "goal" means',
    opciones: op('a point in a football match.', 'a problem.', 'something you want to achieve.'),
    respuestaCorrecta: 'C',
    explicacion: '"Her next goal is to open a small café": aquí "goal" significa "meta" u "objetivo".',
    explicacionOpciones: {
      A: 'Es otro significado de "goal" (gol), que no corresponde al contexto.',
      B: 'Abrir un café no es un problema, sino un objetivo.',
    },
    evalua: 'Deducir el significado de una palabra por el contexto.',
  },
  {
    id: 5033, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'According to the text, why do teenagers find it hard to wake up early?',
    opciones: op(
      'Because they are lazy.',
      'Because their internal clock changes and they produce melatonin later.',
      'Because they drink too much coffee.',
      'Because they start school too late.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"The body\'s internal clock changes: the brain starts producing melatonin… about two hours later".',
    explicacionOpciones: {
      A: 'El texto dice "it is not because they are lazy".',
      C: 'El café no se menciona.',
      D: 'El texto dice que los colegios empiezan muy temprano.',
    },
    evalua: 'Identificar causas en un texto.',
  },
  {
    id: 5034, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'How many hours of sleep do experts recommend for teenagers?',
    opciones: op('Five and a half', 'Two', 'Eleven', 'Between eight and ten'),
    respuestaCorrecta: 'D',
    explicacion: '"Experts recommend between eight and ten".',
    explicacionOpciones: {
      A: 'Es lo que duerme el adolescente del ejemplo.',
      B: 'Son las horas de retraso de la melatonina.',
      C: 'Se menciona "11 p.m." como hora, no como horas de sueño.',
    },
    evalua: 'Ubicar datos específicos en un texto.',
  },
  {
    id: 5035, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'What happened in the schools that started classes later?',
    opciones: op(
      'Students arrived on time more often and their grades improved.',
      'Students slept during the classes.',
      'Students stopped doing homework.',
      'Students\' grades got worse.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"The results have been positive: students arrive on time more often and their grades improve".',
    explicacionOpciones: {
      B: 'El texto no lo dice.',
      C: 'El texto no lo dice.',
      D: 'Las notas mejoraron.',
    },
    evalua: 'Identificar resultados descritos en un texto.',
  },
  {
    id: 5036, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_SUENO, fuente: FUENTE,
    enunciado: 'Why is it not easy to change school times?',
    opciones: op(
      'Because teachers want to start earlier.',
      'Because students prefer to start early.',
      'Because it also affects parents\' work schedules and school transport.',
      'Because it is against the law.',
    ),
    respuestaCorrecta: 'C',
    explicacion: '"Changing school times is not easy, because it also affects parents\' work schedules and school transport".',
    explicacionOpciones: {
      A: 'No se menciona a los profesores.',
      B: 'El texto sugiere lo contrario.',
      D: 'No se menciona ninguna ley.',
    },
    evalua: 'Comprender razones y dificultades presentadas en un texto.',
  },
  {
    id: 5037, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-lectura', contexto: TEXTO_CORREO, fuente: FUENTE,
    enunciado: 'Why is Daniela writing to Laura?',
    opciones: op('To answer an invitation.', 'To invite Laura to a party.', 'To ask for a birthday present.'),
    respuestaCorrecta: 'A',
    explicacion: 'Daniela responde a la invitación de Laura: "Thanks for inviting me to your birthday party".',
    explicacionOpciones: {
      B: 'Es Laura quien invitó a Daniela.',
      C: 'No pide regalos.',
    },
    evalua: 'Identificar el propósito de un texto.',
  },
  {
    id: 5038, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CORREO, fuente: FUENTE,
    enunciado: 'What is Daniela\'s problem?',
    opciones: op('She is sick.', 'She has a family lunch on Saturday.', 'She doesn\'t like parties.'),
    respuestaCorrecta: 'B',
    explicacion: '"My mom wants the whole family to have lunch together on Saturday".',
    explicacionOpciones: {
      A: 'No dice que esté enferma.',
      C: 'Dice "I\'d love to come".',
    },
    evalua: 'Identificar información explícita en un correo.',
  },
  {
    id: 5039, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CORREO, fuente: FUENTE,
    enunciado: 'When can Daniela arrive at the party?',
    opciones: op('In the morning.', 'At lunchtime.', 'After four o\'clock.'),
    respuestaCorrecta: 'C',
    explicacion: '"The lunch finishes at about four o\'clock, so I can come to your party after that".',
    explicacionOpciones: {
      A: 'Por la mañana no se menciona.',
      B: 'A la hora del almuerzo está con su familia.',
    },
    evalua: 'Inferir información temporal.',
  },
  {
    id: 5040, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_CORREO, fuente: FUENTE,
    enunciado: 'What does Daniela ask Laura to send her?',
    opciones: op('Her phone number.', 'Her new address.', 'A map of the city.'),
    respuestaCorrecta: 'B',
    explicacion: '"Can you send me your new address? I don\'t know how to get to your new apartment".',
    explicacionOpciones: {
      A: 'No pide el teléfono.',
      C: 'Pide la dirección, no un mapa de la ciudad.',
    },
    evalua: 'Identificar peticiones en un texto.',
  },
]

export default ingles3
