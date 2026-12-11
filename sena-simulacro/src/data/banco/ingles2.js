// Inglés (ampliación) — preguntas originales elaboradas para este simulacro.

const PRUEBA = 'Inglés'
const FUENTE = 'Texto elaborado para este simulacro.'

const TEXTO_VIAJE = `Last weekend my family and I (1) ______ to Cartagena. We had never been there (2) ______. The city was (3) ______ than we expected, so we drank a lot of water. If we go again, we (4) ______ visit the islands near the coast.`

const TEXTO_IDIOMAS = `Many people believe that children learn languages faster than adults. This is partly true: young children usually develop a better accent. However, studies show that teenagers and adults often learn grammar and vocabulary more quickly, because they can use strategies, such as taking notes and comparing languages.

The most important factor, experts say, is not age but exposure. A person who listens to, reads and speaks a language every day will make more progress than someone who only studies it for one hour a week. Today, the internet makes exposure easier than ever: podcasts, series and video calls allow learners to practice without leaving home.

So, is it ever too late to learn a language? According to the experts, the answer is no.`

const ingles2 = [
  {
    id: 518, prueba: PRUEBA, dificultad: 'Baja',
    contexto: 'CAUTION\nWET FLOOR',
    enunciado: 'What does this notice mean?',
    opciones: [
      { letra: 'A', texto: 'Be careful, you could slip.' },
      { letra: 'B', texto: 'Please clean the floor.' },
      { letra: 'C', texto: 'The floor is new.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Caution: wet floor" warns that the floor is wet and people could slip.',
    explicacionOpciones: {
      B: 'The notice does not ask people to clean.',
      C: 'The notice is about the floor being wet, not new.',
    },
    evalua: 'Comprender avisos públicos.',
  },
  {
    id: 519, prueba: PRUEBA, dificultad: 'Media',
    contexto: 'STAFF ONLY',
    enunciado: 'What does this notice mean?',
    opciones: [
      { letra: 'A', texto: 'Only employees can enter.' },
      { letra: 'B', texto: 'Customers must wait here.' },
      { letra: 'C', texto: 'The shop is closed.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Staff" are the people who work in a place. "Staff only" means only employees can go in.',
    explicacionOpciones: {
      B: 'The notice does not mention customers waiting.',
      C: 'The notice does not say the shop is closed.',
    },
    evalua: 'Comprender avisos públicos.',
  },
  {
    id: 520, prueba: PRUEBA, dificultad: 'Baja',
    enunciado: 'A place where you can borrow books.',
    opciones: [
      { letra: 'A', texto: 'Bookshop' },
      { letra: 'B', texto: 'Library' },
      { letra: 'C', texto: 'Bakery' },
      { letra: 'D', texto: 'Museum' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'In a library (biblioteca) you can borrow books for free. Be careful: "library" does not mean "librería".',
    explicacionOpciones: {
      A: 'In a bookshop (librería) you buy books; you do not borrow them.',
      C: 'A bakery (panadería) sells bread.',
      D: 'A museum shows art or historical objects.',
    },
    evalua: 'Reconocer vocabulario y falsos cognados.',
  },
  {
    id: 521, prueba: PRUEBA, dificultad: 'Media',
    enunciado: 'A person who takes care of sick animals.',
    opciones: [
      { letra: 'A', texto: 'Farmer' },
      { letra: 'B', texto: 'Vet' },
      { letra: 'C', texto: 'Nurse' },
      { letra: 'D', texto: 'Cook' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'A vet (veterinarian) is a doctor for animals.',
    explicacionOpciones: {
      A: 'A farmer (granjero) works on a farm and may have animals, but does not treat them as a doctor.',
      C: 'A nurse (enfermero/a) takes care of sick people.',
      D: 'A cook (cocinero/a) prepares food.',
    },
    evalua: 'Reconocer vocabulario a partir de descripciones.',
  },
  {
    id: 522, prueba: PRUEBA, dificultad: 'Media',
    contexto: '— What do you do?',
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: "I'm reading a book." },
      { letra: 'B', texto: "I'm a nurse." },
      { letra: 'C', texto: 'I do it every day.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"What do you do?" is a common way to ask about someone\'s job.',
    explicacionOpciones: {
      A: 'That answers "What are you doing (now)?".',
      C: 'It does not answer the question.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 523, prueba: PRUEBA, dificultad: 'Baja',
    contexto: '— Can I borrow your pen?',
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: 'Sure, here you are.' },
      { letra: 'B', texto: 'Yes, I can write.' },
      { letra: 'C', texto: "It's blue." },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Sure, here you are" accepts the request and gives the pen.',
    explicacionOpciones: {
      B: 'It does not answer the request to borrow the pen.',
      C: 'It describes the pen but does not answer the request.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 524, prueba: PRUEBA, dificultad: 'Media',
    contexto: '— Shall we go to the cinema tonight?',
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: 'That sounds great!' },
      { letra: 'B', texto: 'I went last year.' },
      { letra: 'C', texto: 'Yes, it is a cinema.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Shall we...?" is a suggestion. "That sounds great!" accepts it.',
    explicacionOpciones: {
      B: 'It talks about the past and does not answer the suggestion.',
      C: 'It does not respond to the invitation.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 525, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_VIAJE, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (1).',
    opciones: [
      { letra: 'A', texto: 'go' },
      { letra: 'B', texto: 'went' },
      { letra: 'C', texto: 'have gone' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"Last weekend" is a finished time in the past, so we use the past simple: "went".',
    explicacionOpciones: {
      A: '"Go" is present tense.',
      C: 'The present perfect is not used with a finished time like "last weekend".',
    },
    evalua: 'Usar tiempos verbales en contexto.',
  },
  {
    id: 526, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_VIAJE, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (2).',
    opciones: [
      { letra: 'A', texto: 'before' },
      { letra: 'B', texto: 'ago' },
      { letra: 'C', texto: 'yet' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"We had never been there before" means it was their first time. "Before" is used with the past perfect to refer to an earlier time.',
    explicacionOpciones: {
      B: '"Ago" needs a period of time before it ("two years ago").',
      C: '"Yet" is used in questions and negative sentences with the present perfect ("I haven\'t been there yet").',
    },
    evalua: 'Usar adverbios de tiempo con el pasado perfecto.',
  },
  {
    id: 527, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_VIAJE, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (3).',
    opciones: [
      { letra: 'A', texto: 'hotter' },
      { letra: 'B', texto: 'hottest' },
      { letra: 'C', texto: 'more hot' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'With "than" we use the comparative. "Hot" is a short adjective: hot → hotter.',
    explicacionOpciones: {
      B: '"Hottest" is the superlative ("the hottest city").',
      C: 'Short adjectives do not use "more".',
    },
    evalua: 'Usar adjetivos comparativos.',
  },
  {
    id: 528, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_VIAJE, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (4).',
    opciones: [
      { letra: 'A', texto: 'will' },
      { letra: 'B', texto: 'would' },
      { letra: 'C', texto: 'did' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'This is a first conditional (a real possibility in the future): "If + present simple, will + verb". "If we go again, we will visit..."',
    explicacionOpciones: {
      B: '"Would" is used in the second conditional, with the past simple ("If we went...").',
      C: '"Did" is not used before a main verb in an affirmative sentence like this.',
    },
    evalua: 'Usar oraciones condicionales.',
  },
  {
    id: 529, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'According to the text, what do young children usually do better than adults?',
    opciones: [
      { letra: 'A', texto: 'They learn grammar faster.' },
      { letra: 'B', texto: 'They develop a better accent.' },
      { letra: 'C', texto: 'They take better notes.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text says: "young children usually develop a better accent".',
    explicacionOpciones: {
      A: 'The text says teenagers and adults often learn grammar more quickly.',
      C: 'Taking notes is a strategy used by teenagers and adults.',
    },
    evalua: 'Identificar información explícita en un texto.',
  },
  {
    id: 530, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'Why do teenagers and adults often learn grammar and vocabulary more quickly?',
    opciones: [
      { letra: 'A', texto: 'Because they have more free time.' },
      { letra: 'B', texto: 'Because they can use strategies, such as taking notes.' },
      { letra: 'C', texto: 'Because they have a better accent.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text explains it is "because they can use strategies, such as taking notes and comparing languages".',
    explicacionOpciones: {
      A: 'Free time is not mentioned.',
      C: 'The text says children usually have a better accent.',
    },
    evalua: 'Identificar relaciones de causa en un texto.',
  },
  {
    id: 531, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'According to the experts, what is the most important factor in learning a language?',
    opciones: [
      { letra: 'A', texto: 'The age of the learner.' },
      { letra: 'B', texto: 'Daily exposure to the language.' },
      { letra: 'C', texto: 'Studying for one hour a week.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text says: "The most important factor, experts say, is not age but exposure".',
    explicacionOpciones: {
      A: 'The experts say it is "not age".',
      C: 'The text says one hour a week produces less progress.',
    },
    evalua: 'Identificar la idea principal de un párrafo.',
  },
  {
    id: 532, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'In the first paragraph, "This" in "This is partly true" refers to',
    opciones: [
      { letra: 'A', texto: 'the belief that children learn languages faster than adults.' },
      { letra: 'B', texto: 'the accent of young children.' },
      { letra: 'C', texto: 'the strategies of adults.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"This" refers to the idea in the previous sentence: that children learn languages faster than adults.',
    explicacionOpciones: {
      B: 'The accent is mentioned after "This", as an example.',
      C: 'The strategies are mentioned later in the paragraph.',
    },
    evalua: 'Identificar referentes en un texto.',
  },
  {
    id: 533, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'What would the writer probably recommend to a student who only studies English one hour a week?',
    opciones: [
      { letra: 'A', texto: 'To stop studying, because it is too late.' },
      { letra: 'B', texto: 'To listen to podcasts or watch series in English every day.' },
      { letra: 'C', texto: 'To wait until they are older.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The writer says daily exposure is the key and mentions podcasts and series as easy ways to practice.',
    explicacionOpciones: {
      A: 'The text says it is never too late.',
      C: 'The text says age is not the most important factor.',
    },
    evalua: 'Inferir recomendaciones a partir de las ideas de un texto.',
  },
  {
    id: 534, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: "What is the writer's main purpose?",
    opciones: [
      { letra: 'A', texto: 'To sell an online language course.' },
      { letra: 'B', texto: 'To correct a common belief about age and language learning.' },
      { letra: 'C', texto: 'To explain how to take notes.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text starts with a common belief (children learn faster), shows it is only partly true, and concludes that it is never too late.',
    explicacionOpciones: {
      A: 'No course or product is mentioned.',
      C: 'Taking notes is only mentioned as an example.',
    },
    evalua: 'Identificar la intención comunicativa de un texto.',
  },
  {
    id: 535, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'In the text, the word "exposure" is closest in meaning to',
    opciones: [
      { letra: 'A', texto: 'contact with the language.' },
      { letra: 'B', texto: 'a presentation in class.' },
      { letra: 'C', texto: 'a written exam.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'The text explains exposure as listening to, reading and speaking the language every day: being in contact with it.',
    explicacionOpciones: {
      B: '"Exposure" here does not mean "exposición" in class.',
      C: 'It is not related to exams.',
    },
    evalua: 'Deducir el significado de palabras a partir del contexto.',
  },
  {
    id: 536, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_IDIOMAS, fuente: FUENTE,
    enunciado: 'Which statement is FALSE according to the text?',
    opciones: [
      { letra: 'A', texto: 'The internet makes it easier to practice a language.' },
      { letra: 'B', texto: 'Adults cannot learn a new language.' },
      { letra: 'C', texto: 'Children usually develop a better accent.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text says adults often learn grammar faster and that it is never too late. So "Adults cannot learn a new language" is false.',
    explicacionOpciones: {
      A: 'This is true: "the internet makes exposure easier than ever".',
      C: 'This is true according to the first paragraph.',
    },
    evalua: 'Evaluar afirmaciones a partir de la información de un texto.',
  },
]

export default ingles2
