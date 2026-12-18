// Inglés (banco de repaso, parte 2) — preguntas originales con la estructura de
// la prueba Saber 11 del ICFES: avisos (parte 1 y 2), definiciones (parte 2),
// conversaciones cortas (parte 3), textos con espacios (partes 4 y 7) y
// comprensión de lectura (partes 5 y 6).

const PRUEBA = 'Inglés'
const FUENTE = 'Texto elaborado para este simulacro.'
const op = (...textos) => textos.map((texto, i) => ({ letra: 'ABCD'[i], texto }))

const TEXTO_MASCOTA = `My family has a dog. His name (11) ______ Toby. He is three years old and he loves (12) ______ in the park. Yesterday he ran away, (13) ______ we found him two hours later at the neighbor's house. Toby is (14) ______ dog in the world for me. I take care of him (15) ______ my sister is at school.`

const TEXTO_BOGOTA = `Bogotá is the capital of Colombia and one of the (16) ______ cities in South America. More than seven million people live there. The city is about 2,600 meters (17) ______ sea level, so it is usually cool. Many tourists visit the historic center, (18) ______ they can see colonial buildings and museums. If you visit Bogotá, you (19) ______ try ajiaco, a traditional soup. Don't forget to bring a jacket, (20) ______ the weather can change very quickly.`

const TEXTO_SUPERMERCADO = `In 2025, a small supermarket in Medellín decided to stop using plastic bags and packaging. Customers bring their own bags, jars and bottles, and they buy products like rice, beans, oil and soap by weight. The owner, Julián Restrepo, got the idea after a trip to the coast, where he saw beaches covered with plastic.

At first, some customers complained. "They said it was uncomfortable to carry jars," Julián explains. To solve this, the supermarket started to lend reusable containers that customers return on their next visit. Now the shop has twice as many customers as before, and other businesses in the neighborhood have asked Julián for advice.

Not everyone is convinced, however. Some people say that this kind of shop is only for people who have time and money, because the products are sometimes more expensive.`

const TEXTO_BOMBERA = `My name is Sandra and I am a firefighter in Cali. People think my job is only about putting out fires, but that is just a small part of it. We also rescue animals, help people in car accidents and teach children what to do in an emergency. I work for twenty-four hours and then I rest for forty-eight. The most difficult part is not the danger; it's seeing people lose their homes. But when we save someone, I know I chose the right profession.`

const TEXTO_EN_LINEA = `Learning online has become very common among Colombian students. A survey of 1,000 high school students found that 85% use video platforms to review topics they didn't understand in class. However, only 30% said they could concentrate for more than twenty minutes while studying online.

Teachers recommend short study sessions, turning off notifications and taking notes by hand. "The internet is a great library," says one teacher, "but a library is useless if you don't know how to find the right book."`

const ingles4 = [
  // ===== Avisos y vocabulario (partes 1 y 2) =====
  {
    id: 5041, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'CLOSED ON SUNDAYS',
    enunciado: 'What does this notice mean?',
    opciones: op('You can\'t go in on Sundays.', 'It is only open on Sundays.', 'It closes early every day.'),
    respuestaCorrecta: 'A',
    explicacion: '"Closed on Sundays" significa "cerrado los domingos".',
    explicacionOpciones: {
      B: 'Dice lo contrario.',
      C: 'El aviso solo habla de los domingos.',
    },
    evalua: 'Comprender avisos públicos.',
  },
  {
    id: 5042, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'TICKETS ARE NOT REFUNDABLE',
    enunciado: 'What does this notice mean?',
    opciones: op('Tickets are free.', 'You can\'t get your money back for a ticket.', 'You can change your ticket for food.'),
    respuestaCorrecta: 'B',
    explicacion: '"Refund" es devolver el dinero. "Not refundable" significa que no se devuelve el dinero.',
    explicacionOpciones: {
      A: 'El aviso no dice que sean gratis.',
      C: 'El aviso no habla de cambiarlos por comida.',
    },
    evalua: 'Comprender avisos con vocabulario comercial.',
  },
  {
    id: 5043, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'PLEASE TAKE OFF YOUR SHOES\nBEFORE ENTERING',
    enunciado: 'What does this notice mean?',
    opciones: op('You can buy shoes here.', 'Shoes are on sale today.', 'Remove your shoes before you go in.'),
    respuestaCorrecta: 'C',
    explicacion: '"Take off" significa "quitarse" (una prenda). El aviso pide quitarse los zapatos antes de entrar.',
    explicacionOpciones: {
      A: 'El aviso no vende zapatos.',
      B: 'El aviso no habla de ofertas.',
    },
    evalua: 'Comprender verbos frasales en avisos.',
  },
  {
    id: 5044, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'PLATFORM 3\nTRAINS TO THE CITY CENTRE',
    enunciado: 'Where can you see this notice?',
    opciones: op('At a train station', 'At a beach', 'At a cinema'),
    respuestaCorrecta: 'A',
    explicacion: '"Platform" (andén) y "trains" indican una estación de tren.',
    explicacionOpciones: {
      B: 'En una playa no hay andenes de tren.',
      C: 'En un cine no hay trenes.',
    },
    evalua: 'Identificar el lugar donde aparece un aviso.',
  },
  {
    id: 5045, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    contexto: 'SILENCE\nPATIENTS RESTING',
    enunciado: 'Where can you see this notice?',
    opciones: op('In a gym', 'In a hospital', 'At a concert'),
    respuestaCorrecta: 'B',
    explicacion: '"Patients" son los pacientes, que descansan (resting) en un hospital.',
    explicacionOpciones: {
      A: 'En un gimnasio no hay pacientes.',
      C: 'En un concierto no se pide silencio por pacientes.',
    },
    evalua: 'Identificar el lugar donde aparece un aviso.',
  },
  {
    id: 5046, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "You wear these on your feet, under your shoes."',
    opciones: op('Gloves', 'Socks', 'Hats', 'Belts'),
    respuestaCorrecta: 'B',
    explicacion: '"Socks" son las medias, que se ponen en los pies debajo de los zapatos.',
    explicacionOpciones: {
      A: '"Gloves" son guantes (para las manos).',
      C: '"Hats" son sombreros (para la cabeza).',
      D: '"Belts" son cinturones.',
    },
    evalua: 'Reconocer vocabulario de prendas de vestir.',
  },
  {
    id: 5047, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "A person who writes news for a newspaper or a website."',
    opciones: op('Farmer', 'Engineer', 'Chef', 'Journalist'),
    respuestaCorrecta: 'D',
    explicacion: '"Journalist" es periodista.',
    explicacionOpciones: {
      A: '"Farmer" es agricultor.',
      B: '"Engineer" es ingeniero.',
      C: '"Chef" es cocinero.',
    },
    evalua: 'Relacionar profesiones con su definición.',
  },
  {
    id: 5048, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "A machine in the kitchen that keeps food cold."',
    opciones: op('Oven', 'Microwave', 'Fridge', 'Washing machine'),
    respuestaCorrecta: 'C',
    explicacion: '"Fridge" (refrigerator) es la nevera.',
    explicacionOpciones: {
      A: '"Oven" es horno: calienta.',
      B: '"Microwave" es microondas: calienta.',
      D: 'Lava ropa.',
    },
    evalua: 'Reconocer vocabulario del hogar.',
  },
  {
    id: 5049, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-vocabulario', fuente: FUENTE,
    enunciado: 'Which word matches this description? "The money you pay every month to live in a house or apartment that belongs to another person."',
    opciones: op('Rent', 'Tax', 'Salary', 'Change'),
    respuestaCorrecta: 'A',
    explicacion: '"Rent" es el arriendo.',
    explicacionOpciones: {
      B: '"Tax" es impuesto, que se paga al Estado.',
      C: '"Salary" es el salario, que se recibe por trabajar.',
      D: '"Change" es el cambio (las vueltas).',
    },
    evalua: 'Reconocer vocabulario de la vida cotidiana.',
  },

  // ===== Conversaciones (parte 3) =====
  {
    id: 5050, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Thank you for your help!\n— ______',
    opciones: op('I\'m sorry.', 'You\'re welcome.', 'Yes, please.'),
    respuestaCorrecta: 'B',
    explicacion: 'A "Thank you" se responde "You\'re welcome" (de nada).',
    explicacionOpciones: {
      A: 'Es una disculpa.',
      C: 'Acepta un ofrecimiento.',
    },
    evalua: 'Responder a agradecimientos.',
  },
  {
    id: 5051, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— What\'s the weather like today?\n— ______',
    opciones: op('I like it a lot.', 'It\'s Monday.', 'It\'s sunny and hot.'),
    respuestaCorrecta: 'C',
    explicacion: '"What\'s the weather like?" pregunta por el clima. Aquí "like" no significa "gustar".',
    explicacionOpciones: {
      A: 'Confunde "like" (como) con "like" (gustar).',
      B: 'Responde qué día es.',
    },
    evalua: 'Comprender preguntas sobre el clima.',
  },
  {
    id: 5052, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— How long does it take to get to school?\n— ______',
    opciones: op('About twenty minutes by bus.', 'It\'s a very long school.', 'At seven o\'clock.'),
    respuestaCorrecta: 'A',
    explicacion: '"How long does it take…?" pregunta cuánto tiempo toma algo.',
    explicacionOpciones: {
      B: 'Confunde "how long" con el tamaño.',
      C: 'Responde "What time…?" (a qué hora).',
    },
    evalua: 'Comprender preguntas sobre duración.',
  },
  {
    id: 5053, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Do you mind if I open the window?\n— ______',
    opciones: op('It\'s on the left.', 'Not at all. Go ahead.', 'Yes, I opened it.'),
    respuestaCorrecta: 'B',
    explicacion: '"Do you mind…?" significa "¿te molesta…?". "Not at all" (para nada) da permiso.',
    explicacionOpciones: {
      A: 'Responde "Where is the window?".',
      C: 'Está en pasado y no responde a la petición de permiso.',
    },
    evalua: 'Responder a peticiones de permiso.',
  },
  {
    id: 5054, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Excuse me, could you tell me where the bank is?\n— ______',
    opciones: op('I don\'t have any money.', 'Yes, I could.', 'Sure. It\'s next to the supermarket.'),
    respuestaCorrecta: 'C',
    explicacion: 'Es una petición cortés de indicaciones; se responde dando la ubicación.',
    explicacionOpciones: {
      A: 'No responde a la pregunta.',
      B: 'Es una respuesta literal que no da la información pedida.',
    },
    evalua: 'Dar y pedir indicaciones.',
  },
  {
    id: 5055, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— I failed my math exam.\n— ______',
    opciones: op('Oh no! I\'m sorry to hear that.', 'Congratulations!', 'Me too. I passed it.'),
    respuestaCorrecta: 'A',
    explicacion: '"Fail" significa "perder" o "reprobar". Ante una mala noticia se responde con empatía.',
    explicacionOpciones: {
      B: 'Se felicita ante una buena noticia.',
      C: 'Es contradictorio: "me too" (yo también) y "I passed" (aprobé).',
    },
    evalua: 'Responder a malas noticias.',
  },
  {
    id: 5056, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-conversacion', fuente: FUENTE,
    enunciado: 'Complete the conversation.\n— Whose bag is this?\n— ______',
    opciones: op('It\'s blue.', 'It\'s Pedro\'s.', 'It\'s on the table.'),
    respuestaCorrecta: 'B',
    explicacion: '"Whose" pregunta de quién es algo. "Pedro\'s" indica posesión.',
    explicacionOpciones: {
      A: 'Responde "What color…?".',
      C: 'Responde "Where…?".',
    },
    evalua: 'Comprender preguntas de posesión.',
  },

  // ===== Gramática en contexto (partes 4 y 7) =====
  {
    id: 5057, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-gramatica', contexto: TEXTO_MASCOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (11).',
    opciones: op('is', 'are', 'be'),
    respuestaCorrecta: 'A',
    explicacion: '"His name" es singular (it): "His name is Toby".',
    explicacionOpciones: {
      B: '"Are" se usa con sujetos en plural o con "you".',
      C: '"Be" es la forma base.',
    },
    evalua: 'Usar el verbo "to be".',
  },
  {
    id: 5058, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_MASCOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (12).',
    opciones: op('play', 'playing', 'played'),
    respuestaCorrecta: 'B',
    explicacion: 'Después de "love" se usa el verbo con -ing (o con "to"): "he loves playing".',
    explicacionOpciones: {
      A: '"Loves play" no es correcto.',
      C: '"Loves played" no es correcto.',
    },
    evalua: 'Usar gerundios después de verbos de gusto.',
  },
  {
    id: 5059, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_MASCOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (13).',
    opciones: op('because', 'or', 'but'),
    respuestaCorrecta: 'C',
    explicacion: 'Se escapó, pero lo encontraron: hay contraste, que se expresa con "but".',
    explicacionOpciones: {
      A: 'Encontrarlo no es la causa de que se escapara.',
      B: '"Or" presenta alternativas.',
    },
    evalua: 'Usar conectores en contexto.',
  },
  {
    id: 5060, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-gramatica', contexto: TEXTO_MASCOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (14).',
    opciones: op('better', 'the best', 'good'),
    respuestaCorrecta: 'B',
    explicacion: '"In the world" indica que se compara con todos: se usa el superlativo "the best".',
    explicacionOpciones: {
      A: '"Better" es comparativo y necesitaría "than".',
      C: '"Is good dog" no es correcto y no expresa la comparación.',
    },
    evalua: 'Usar superlativos.',
  },
  {
    id: 5061, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_MASCOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (15).',
    opciones: op('when', 'but', 'so'),
    respuestaCorrecta: 'A',
    explicacion: '"When" indica el momento: lo cuida cuando su hermana está en el colegio.',
    explicacionOpciones: {
      B: 'No hay contraste entre las ideas.',
      C: 'No es una consecuencia.',
    },
    evalua: 'Usar conectores de tiempo.',
  },
  {
    id: 5062, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-gramatica', contexto: TEXTO_BOGOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (16).',
    opciones: op('big', 'biggest', 'bigger', 'most big'),
    respuestaCorrecta: 'B',
    explicacion: '"One of the… cities" exige un superlativo: "one of the biggest cities".',
    explicacionOpciones: {
      A: '"Big" no es superlativo.',
      C: '"Bigger" es comparativo.',
      D: 'Con adjetivos cortos se usa -est, no "most".',
    },
    evalua: 'Usar superlativos con "one of the".',
  },
  {
    id: 5063, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_BOGOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (17).',
    opciones: op('above', 'on', 'in', 'under'),
    respuestaCorrecta: 'A',
    explicacion: '"Above sea level" significa "sobre el nivel del mar".',
    explicacionOpciones: {
      B: 'No se dice "on sea level" para expresar altura.',
      C: 'No se dice "in sea level".',
      D: '"Under" significaría por debajo del nivel del mar.',
    },
    evalua: 'Usar preposiciones en expresiones fijas.',
  },
  {
    id: 5064, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-gramatica', contexto: TEXTO_BOGOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (18).',
    opciones: op('who', 'when', 'where', 'what'),
    respuestaCorrecta: 'C',
    explicacion: '"Where" introduce información sobre un lugar: el centro histórico, donde se ven edificios coloniales.',
    explicacionOpciones: {
      A: '"Who" se refiere a personas.',
      B: '"When" se refiere a tiempo.',
      D: '"What" no funciona como pronombre relativo en esta oración.',
    },
    evalua: 'Usar pronombres relativos.',
  },
  {
    id: 5065, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_BOGOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (19).',
    opciones: op('did', 'was', 'have', 'should'),
    respuestaCorrecta: 'D',
    explicacion: '"Should" expresa un consejo o recomendación: "you should try ajiaco".',
    explicacionOpciones: {
      A: '"You did try" está en pasado y no tiene sentido con "If you visit".',
      B: '"You was try" no es correcto.',
      C: '"You have try" no es correcto.',
    },
    evalua: 'Usar verbos modales para dar consejos.',
  },
  {
    id: 5066, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-gramatica', contexto: TEXTO_BOGOTA, fuente: FUENTE,
    enunciado: 'Choose the correct word for gap (20).',
    opciones: op('because', 'but', 'although', 'so'),
    respuestaCorrecta: 'A',
    explicacion: 'El clima puede cambiar rápido: esa es la razón para llevar chaqueta. Se usa "because".',
    explicacionOpciones: {
      B: 'No hay contraste.',
      C: '"Although" (aunque) indica oposición.',
      D: '"So" introduciría una consecuencia, pero el cambio del clima es la causa.',
    },
    evalua: 'Usar conectores de causa.',
  },

  // ===== Comprensión de lectura (partes 5 y 6) =====
  {
    id: 5067, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_SUPERMERCADO, fuente: FUENTE,
    enunciado: 'What did the supermarket decide to do in 2025?',
    opciones: op(
      'Stop using plastic bags and packaging.',
      'Sell products only to tourists.',
      'Open a new shop on the coast.',
      'Close for a year.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"A small supermarket in Medellín decided to stop using plastic bags and packaging".',
    explicacionOpciones: {
      B: 'No se menciona a los turistas.',
      C: 'La costa es donde el dueño tuvo la idea.',
      D: 'No cerró.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 5068, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_SUPERMERCADO, fuente: FUENTE,
    enunciado: 'Where did Julián get the idea for his supermarket?',
    opciones: op(
      'From a TV program.',
      'From his customers.',
      'On a trip to the coast, where he saw beaches covered with plastic.',
      'In a supermarket in another country.',
    ),
    respuestaCorrecta: 'C',
    explicacion: '"Julián Restrepo got the idea after a trip to the coast, where he saw beaches covered with plastic".',
    explicacionOpciones: {
      A: 'No se menciona la televisión.',
      B: 'Los clientes se quejaron después.',
      D: 'No se menciona otro país.',
    },
    evalua: 'Identificar el origen de una idea en un texto.',
  },
  {
    id: 5069, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_SUPERMERCADO, fuente: FUENTE,
    enunciado: 'How did the supermarket solve the customers\' complaint?',
    opciones: op(
      'By giving free plastic bags.',
      'By lending reusable containers that customers return later.',
      'By closing on weekends.',
      'By selling fewer products.',
    ),
    respuestaCorrecta: 'B',
    explicacion: '"The supermarket started to lend reusable containers that customers return on their next visit".',
    explicacionOpciones: {
      A: 'Iría en contra de su idea.',
      C: 'No se menciona.',
      D: 'No se menciona.',
    },
    evalua: 'Relacionar problemas y soluciones en un texto.',
  },
  {
    id: 5070, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_SUPERMERCADO, fuente: FUENTE,
    enunciado: 'According to the text, what is one criticism of this kind of shop?',
    opciones: op(
      'It uses too much plastic.',
      'It has very few customers.',
      'It is too far from the city.',
      'It is only for people with time and money, because some products are more expensive.',
    ),
    respuestaCorrecta: 'D',
    explicacion: '"Some people say that this kind of shop is only for people who have time and money, because the products are sometimes more expensive".',
    explicacionOpciones: {
      A: 'Precisamente no usa plástico.',
      B: 'Ahora tiene el doble de clientes.',
      C: 'Está en Medellín.',
    },
    evalua: 'Identificar puntos de vista contrarios en un texto.',
  },
  {
    id: 5071, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_SUPERMERCADO, fuente: FUENTE,
    enunciado: 'In the second paragraph, the word "complained" means',
    opciones: op(
      'said they were not happy about something.',
      'paid more money.',
      'bought more products.',
      'said thank you.',
    ),
    respuestaCorrecta: 'A',
    explicacion: '"Complain" es quejarse. Los clientes dijeron que era incómodo cargar frascos.',
    explicacionOpciones: {
      B: 'No tiene relación con pagar.',
      C: 'No tiene relación con comprar.',
      D: 'Es lo contrario de quejarse.',
    },
    evalua: 'Deducir el significado de una palabra por el contexto.',
  },
  {
    id: 5072, prueba: PRUEBA, dificultad: 'Baja', habilidad: 'ing-lectura', contexto: TEXTO_BOMBERA, fuente: FUENTE,
    enunciado: 'What is Sandra\'s job?',
    opciones: op('She is a firefighter.', 'She is a teacher.', 'She is a doctor.'),
    respuestaCorrecta: 'A',
    explicacion: '"I am a firefighter in Cali" (bombera).',
    explicacionOpciones: {
      B: 'Enseña a los niños qué hacer en emergencias, pero no es profesora.',
      C: 'Ayuda en accidentes, pero no es médica.',
    },
    evalua: 'Identificar información explícita.',
  },
  {
    id: 5073, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_BOMBERA, fuente: FUENTE,
    enunciado: 'According to Sandra, putting out fires is',
    opciones: op('the only thing she does.', 'just a small part of her job.', 'something she never does.'),
    respuestaCorrecta: 'B',
    explicacion: '"People think my job is only about putting out fires, but that is just a small part of it".',
    explicacionOpciones: {
      A: 'También rescata animales, ayuda en accidentes y enseña.',
      C: 'Sí lo hace; es parte de su trabajo.',
    },
    evalua: 'Comprender aclaraciones en un texto.',
  },
  {
    id: 5074, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_BOMBERA, fuente: FUENTE,
    enunciado: 'How long does Sandra rest after a work shift?',
    opciones: op('Twenty-four hours', 'One week', 'Forty-eight hours'),
    respuestaCorrecta: 'C',
    explicacion: '"I work for twenty-four hours and then I rest for forty-eight".',
    explicacionOpciones: {
      A: 'Es lo que dura su turno de trabajo.',
      B: 'No se menciona.',
    },
    evalua: 'Ubicar datos específicos.',
  },
  {
    id: 5075, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_BOMBERA, fuente: FUENTE,
    enunciado: 'What is the most difficult part of the job for Sandra?',
    opciones: op('The danger.', 'Seeing people lose their homes.', 'Working with children.'),
    respuestaCorrecta: 'B',
    explicacion: '"The most difficult part is not the danger; it\'s seeing people lose their homes".',
    explicacionOpciones: {
      A: 'Dice explícitamente que no es el peligro.',
      C: 'No lo presenta como algo difícil.',
    },
    evalua: 'Comprender información con negación y contraste.',
  },
  {
    id: 5076, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_BOMBERA, fuente: FUENTE,
    enunciado: 'How does Sandra feel about her profession?',
    opciones: op('She thinks she made the right choice.', 'She wants to change jobs.', 'She is bored with it.'),
    respuestaCorrecta: 'A',
    explicacion: '"When we save someone, I know I chose the right profession".',
    explicacionOpciones: {
      B: 'Nada indica que quiera cambiar.',
      C: 'Nada indica aburrimiento.',
    },
    evalua: 'Inferir actitudes y sentimientos.',
  },
  {
    id: 5077, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_EN_LINEA, fuente: FUENTE,
    enunciado: 'What percentage of the students use video platforms to review topics?',
    opciones: op('30 %', '85 %', '20 %', '100 %'),
    respuestaCorrecta: 'B',
    explicacion: '"85% use video platforms to review topics they didn\'t understand in class".',
    explicacionOpciones: {
      A: 'Es el porcentaje que logra concentrarse más de veinte minutos.',
      C: 'Veinte son los minutos, no un porcentaje.',
      D: 'No se menciona.',
    },
    evalua: 'Ubicar datos numéricos en un texto.',
  },
  {
    id: 5078, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_EN_LINEA, fuente: FUENTE,
    enunciado: 'What problem does the survey show?',
    opciones: op(
      'Most students don\'t use the internet.',
      'Teachers don\'t use videos in class.',
      'Many students find it hard to concentrate for a long time when they study online.',
      'Students take too many notes by hand.',
    ),
    respuestaCorrecta: 'C',
    explicacion: 'Solo el 30 % puede concentrarse más de veinte minutos; es decir, el 70 % no lo logra.',
    explicacionOpciones: {
      A: 'El 85 % usa plataformas de video.',
      B: 'No se dice.',
      D: 'Tomar notas a mano es una recomendación.',
    },
    evalua: 'Inferir conclusiones a partir de datos.',
  },
  {
    id: 5079, prueba: PRUEBA, dificultad: 'Media', habilidad: 'ing-lectura', contexto: TEXTO_EN_LINEA, fuente: FUENTE,
    enunciado: 'Which of these is NOT a recommendation from the teachers?',
    opciones: op(
      'Study in short sessions.',
      'Turn off notifications.',
      'Take notes by hand.',
      'Study for many hours without breaks.',
    ),
    respuestaCorrecta: 'D',
    explicacion: 'Los profesores recomiendan sesiones cortas, lo contrario de estudiar muchas horas sin descanso.',
    explicacionOpciones: {
      A: 'Sí es una recomendación.',
      B: 'Sí es una recomendación.',
      C: 'Sí es una recomendación.',
    },
    evalua: 'Identificar información que no aparece en un texto.',
  },
  {
    id: 5080, prueba: PRUEBA, dificultad: 'Alta', habilidad: 'ing-lectura', contexto: TEXTO_EN_LINEA, fuente: FUENTE,
    enunciado: 'What does the teacher mean by "a library is useless if you don\'t know how to find the right book"?',
    opciones: op(
      'Having a lot of information is not enough; you need to know how to search for it and choose it.',
      'Libraries should close because of the internet.',
      'Books are always better than the internet.',
      'There is no useful information on the internet.',
    ),
    respuestaCorrecta: 'A',
    explicacion: 'El profesor compara internet con una gran biblioteca: tiene mucha información, pero hay que saber buscar y elegir.',
    explicacionOpciones: {
      B: 'Usa la biblioteca como comparación; no propone cerrarlas.',
      C: 'No compara libros e internet en esos términos.',
      D: 'Dice que internet es "a great library".',
    },
    evalua: 'Interpretar comparaciones y lenguaje figurado.',
  },
]

export default ingles4
