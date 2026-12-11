// Inglés — preguntas originales elaboradas para este simulacro,
// siguiendo la estructura de la prueba de Inglés Saber 11 del ICFES:
// avisos, vocabulario, conversaciones cortas, gramática en contexto
// y comprensión de lectura (niveles A- a B+ del Marco Común Europeo).

const PRUEBA = 'Inglés'
const FUENTE = 'Texto elaborado para este simulacro.'

const TEXTO_PRIMA = `My cousin Laura (1) ______ in Medellín. Every morning she (2) ______ the metro to go to work. Last year she (3) ______ a course in graphic design, and now she works (4) ______ a small company that makes websites.`

const TEXTO_PLASTICO = `Every year, millions of tons of plastic end up in the oceans. Most of this plastic comes from the land: bottles, bags and packaging that are not recycled are carried by rivers to the sea.

Sea animals often confuse small pieces of plastic with food. Turtles, for example, eat plastic bags because they look like jellyfish.

Some countries have banned single-use plastic bags, and in many cities people now bring their own bags to the supermarket. Scientists say these actions help, but they are not enough: we also need to produce less plastic in the first place.`

const ingles = [
  {
    id: 501, prueba: PRUEBA, dificultad: 'Baja',
    contexto: 'PLEASE KEEP YOUR VOICE DOWN.\nSTUDENTS ARE TAKING EXAMS.',
    enunciado: 'Where can you see this notice?',
    opciones: [
      { letra: 'A', texto: 'At a school.' },
      { letra: 'B', texto: 'At a football stadium.' },
      { letra: 'C', texto: 'At a supermarket.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: 'The notice mentions "students" and "exams", so it is at a school.',
    explicacionOpciones: {
      B: 'Stadiums are noisy places and there are no exams there.',
      C: 'Supermarkets do not have students taking exams.',
    },
    evalua: 'Comprender avisos públicos e identificar dónde se encuentran.',
  },
  {
    id: 502, prueba: PRUEBA, dificultad: 'Baja',
    contexto: 'DO NOT FEED THE ANIMALS',
    enunciado: 'Where can you see this notice?',
    opciones: [
      { letra: 'A', texto: 'At a bank.' },
      { letra: 'B', texto: 'At a zoo.' },
      { letra: 'C', texto: 'At a restaurant.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'A zoo has animals that visitors should not feed.',
    explicacionOpciones: {
      A: 'There are no animals at a bank.',
      C: 'At a restaurant, people are fed, not animals.',
    },
    evalua: 'Comprender avisos públicos e identificar dónde se encuentran.',
  },
  {
    id: 503, prueba: PRUEBA, dificultad: 'Media',
    contexto: 'TICKETS ARE NOT REFUNDABLE\nAFTER THE MOVIE STARTS',
    enunciado: 'What does this notice mean?',
    opciones: [
      { letra: 'A', texto: 'You can watch the movie for free.' },
      { letra: 'B', texto: 'You cannot get your money back once the movie begins.' },
      { letra: 'C', texto: 'You must buy your ticket after the movie starts.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"Not refundable" means that the money is not returned. This applies once the movie has started.',
    explicacionOpciones: {
      A: 'The notice talks about tickets that were paid for.',
      C: 'The notice does not say when to buy tickets.',
    },
    evalua: 'Comprender el significado de avisos.',
  },
  {
    id: 504, prueba: PRUEBA, dificultad: 'Baja',
    enunciado: 'You use this to cut paper.',
    opciones: [
      { letra: 'A', texto: 'Ruler' },
      { letra: 'B', texto: 'Scissors' },
      { letra: 'C', texto: 'Eraser' },
      { letra: 'D', texto: 'Glue' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Scissors (tijeras) are used to cut paper.',
    explicacionOpciones: {
      A: 'A ruler (regla) is used to measure or draw lines.',
      C: 'An eraser (borrador) is used to remove pencil marks.',
      D: 'Glue (pegante) is used to stick things together.',
    },
    evalua: 'Reconocer vocabulario a partir de descripciones.',
  },
  {
    id: 505, prueba: PRUEBA, dificultad: 'Baja',
    enunciado: 'This person flies a plane.',
    opciones: [
      { letra: 'A', texto: 'Driver' },
      { letra: 'B', texto: 'Sailor' },
      { letra: 'C', texto: 'Pilot' },
      { letra: 'D', texto: 'Waiter' },
    ],
    respuestaCorrecta: 'C',
    explicacion: 'A pilot (piloto) flies a plane.',
    explicacionOpciones: {
      A: 'A driver (conductor) drives a car or a bus.',
      B: 'A sailor (marinero) works on a ship.',
      D: 'A waiter (mesero) works in a restaurant.',
    },
    evalua: 'Reconocer vocabulario a partir de descripciones.',
  },
  {
    id: 506, prueba: PRUEBA, dificultad: 'Media',
    contexto: '— Would you mind closing the window?',
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: 'Not at all.' },
      { letra: 'B', texto: 'Yes, it is a window.' },
      { letra: 'C', texto: 'I closed it yesterday.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Would you mind...?" asks if something bothers you. "Not at all" means "it doesn\'t bother me, I\'ll do it".',
    explicacionOpciones: {
      B: 'It does not answer the request.',
      C: 'The request is about now, not yesterday.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 507, prueba: PRUEBA, dificultad: 'Media',
    contexto: '— How long have you lived in this city?',
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: 'About two kilometers.' },
      { letra: 'B', texto: 'Since 2019.' },
      { letra: 'C', texto: 'I live in a house.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"How long have you...?" asks about a period of time. "Since 2019" says when it started.',
    explicacionOpciones: {
      A: 'It talks about distance, not time.',
      C: 'It talks about the type of home, not time.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 508, prueba: PRUEBA, dificultad: 'Media',
    contexto: "— I'm sorry I'm late.",
    enunciado: 'Choose the best response.',
    opciones: [
      { letra: 'A', texto: "You're welcome." },
      { letra: 'B', texto: "Don't worry, we haven't started yet." },
      { letra: 'C', texto: 'Yes, I am late.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'When someone apologizes, an appropriate answer is to say it is not a problem.',
    explicacionOpciones: {
      A: '"You\'re welcome" is an answer to "Thank you", not to an apology.',
      C: 'It repeats the idea incorrectly; the other person is the one who is late.',
    },
    evalua: 'Comprender intercambios comunicativos cortos.',
  },
  {
    id: 509, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_PRIMA, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (1).',
    opciones: [
      { letra: 'A', texto: 'live' },
      { letra: 'B', texto: 'lives' },
      { letra: 'C', texto: 'living' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'With "she" (third person singular) in the present simple, the verb takes -s: "she lives".',
    explicacionOpciones: {
      A: '"Live" is used with I, you, we or they.',
      C: '"Living" needs an auxiliary verb ("is living").',
    },
    evalua: 'Usar estructuras gramaticales en contexto.',
  },
  {
    id: 510, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_PRIMA, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (2).',
    opciones: [
      { letra: 'A', texto: 'takes' },
      { letra: 'B', texto: 'took' },
      { letra: 'C', texto: 'taking' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"Every morning" indicates a routine, so we use the present simple: "she takes".',
    explicacionOpciones: {
      B: '"Took" is past tense, but the sentence describes a routine.',
      C: '"Taking" needs an auxiliary verb.',
    },
    evalua: 'Usar estructuras gramaticales en contexto.',
  },
  {
    id: 511, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_PRIMA, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (3).',
    opciones: [
      { letra: 'A', texto: 'finishes' },
      { letra: 'B', texto: 'finished' },
      { letra: 'C', texto: 'finish' },
    ],
    respuestaCorrecta: 'B',
    explicacion: '"Last year" refers to the past, so we use the past simple: "she finished".',
    explicacionOpciones: {
      A: '"Finishes" is present tense.',
      C: '"Finish" is the base form and does not agree with "last year".',
    },
    evalua: 'Usar estructuras gramaticales en contexto.',
  },
  {
    id: 512, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_PRIMA, fuente: FUENTE,
    enunciado: 'Choose the correct word for space (4).',
    opciones: [
      { letra: 'A', texto: 'of' },
      { letra: 'B', texto: 'for' },
      { letra: 'C', texto: 'on' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'In English we say "to work for a company" (trabajar para una empresa).',
    explicacionOpciones: {
      A: '"Work of a company" is not correct.',
      C: '"Work on" means working on a task or project, not for an employer.',
    },
    evalua: 'Usar preposiciones correctamente en contexto.',
  },
  {
    id: 513, prueba: PRUEBA, dificultad: 'Baja',
    contexto: TEXTO_PLASTICO, fuente: FUENTE,
    enunciado: 'According to the text, where does most of the plastic in the oceans come from?',
    opciones: [
      { letra: 'A', texto: 'From ships.' },
      { letra: 'B', texto: 'From the land.' },
      { letra: 'C', texto: 'From sea animals.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text says: "Most of this plastic comes from the land".',
    explicacionOpciones: {
      A: 'Ships are not mentioned in the text.',
      C: 'Animals are victims of the plastic, not its source.',
    },
    evalua: 'Identificar información explícita en un texto.',
  },
  {
    id: 514, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_PLASTICO, fuente: FUENTE,
    enunciado: 'Why do turtles eat plastic bags?',
    opciones: [
      { letra: 'A', texto: 'Because they like the taste of plastic.' },
      { letra: 'B', texto: 'Because the bags look like jellyfish.' },
      { letra: 'C', texto: 'Because there is no other food in the sea.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text says turtles eat plastic bags "because they look like jellyfish".',
    explicacionOpciones: {
      A: 'The text does not mention taste.',
      C: 'The text does not say there is no other food.',
    },
    evalua: 'Identificar relaciones de causa y efecto en un texto.',
  },
  {
    id: 515, prueba: PRUEBA, dificultad: 'Media',
    contexto: TEXTO_PLASTICO, fuente: FUENTE,
    enunciado: 'In the last paragraph, "these actions" refers to',
    opciones: [
      { letra: 'A', texto: 'banning single-use bags and bringing your own bags.' },
      { letra: 'B', texto: 'turtles eating jellyfish.' },
      { letra: 'C', texto: 'rivers carrying plastic to the sea.' },
    ],
    respuestaCorrecta: 'A',
    explicacion: '"These actions" refers to what was just mentioned: banning single-use bags and people bringing their own bags.',
    explicacionOpciones: {
      B: 'That is not an action to help the environment.',
      C: 'That is the cause of the problem, not a solution.',
    },
    evalua: 'Identificar referentes en un texto.',
  },
  {
    id: 516, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_PLASTICO, fuente: FUENTE,
    enunciado: 'What is the scientists\' opinion in the text?',
    opciones: [
      { letra: 'A', texto: 'Banning plastic bags has solved the problem.' },
      { letra: 'B', texto: 'Current actions help, but it is also necessary to produce less plastic.' },
      { letra: 'C', texto: 'People should stop going to the supermarket.' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'Scientists say the actions "help, but they are not enough: we also need to produce less plastic".',
    explicacionOpciones: {
      A: 'The text says these actions are "not enough".',
      C: 'The text does not suggest that.',
    },
    evalua: 'Identificar la opinión de los actores en un texto.',
  },
  {
    id: 517, prueba: PRUEBA, dificultad: 'Alta',
    contexto: TEXTO_PLASTICO, fuente: FUENTE,
    enunciado: 'What is the best title for the text?',
    opciones: [
      { letra: 'A', texto: 'How Turtles Hunt Jellyfish' },
      { letra: 'B', texto: 'Plastic in the Ocean: Causes, Effects and Solutions' },
      { letra: 'C', texto: 'The History of Supermarkets' },
    ],
    respuestaCorrecta: 'B',
    explicacion: 'The text explains where the plastic comes from (causes), how it affects animals (effects) and what is being done (solutions).',
    explicacionOpciones: {
      A: 'Turtles are only one example in the text.',
      C: 'Supermarkets are only mentioned briefly.',
    },
    evalua: 'Identificar la idea global de un texto.',
  },
]

export default ingles
