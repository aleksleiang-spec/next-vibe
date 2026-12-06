import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfics con IA: de la biblia a la revisión | {{appName}}",
    description:
      "Fanfics con IA fieles al canon: una biblia que el modelo lee en cada turno, un control de continuidad por capítulo y una revisión final. Prompts incluidos.",
    category: "Guía de escritura",
    imageAlt:
      "Biblia de la historia, control de continuidad y revisión para fanfics con IA",
    keywords:
      "IA para hacer fanfics sin censura, fanfic con IA, escribir fanfics con IA, IA escritora sin censura, IA para historias sin filtro, biblia de la historia IA, continuidad IA, fanfiction IA, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de escritura",
    readTime: "9 min de lectura",
    title: "Fanfics con IA que respetan el canon: biblia, revisión y pulido",
    subtitle:
      "Un método en cuatro pasos para fanfics largos con una IA sin censura, aplicado a un mundo inventado para la ocasión. Todos los prompts listos para copiar.",
  },
  intro: {
    lead: "Los fanfics escritos con IA se desvían siempre por lo mismo. El modelo recuerda el canon a medias, los personajes pierden su voz y el día seis llega antes que el tres. Un prompt más ingenioso no lo arregla. Lo arreglan una biblia de la historia, un control de continuidad tras cada capítulo y una revisión que controlas tú.",
    p2: "Abajo tienes el método en cuatro pasos, aplicado a un mundo inventado para esta guía, con los prompts exactos. Después: cuál de los {{fictionCount}} modelos de ficción de {{appName}} usar en cada paso, qué dicen los archivos de fanfics y el derecho de autor sobre los textos escritos con ayuda de IA, y dónde sigue fallando este método.",
  },
  problems: {
    title: "Por qué se desmoronan los fanfics largos con IA",
    intro: "Cuatro fallos. Todos se corrigen con estructura.",
    canon:
      "Deriva del canon. El modelo conoce el fandom a trozos y rellena los huecos con inventos dichos con mucha seguridad. Un color de ojos equivocado en el capítulo dos acaba siendo una trama en el diez.",
    voice:
      "Personajes fuera de sí. Sin una guía de voz por escrito, todos acaban sonando como el mismo narrador educado.",
    timeline:
      "Cronología rota. En chats largos los primeros capítulos salen de la memoria del modelo. Los hechos se repiten o pasan en el orden equivocado.",
    soften:
      "Canon suavizado. Si la obra original tiene guerra, duelo o un villano brutal, los asistentes convencionales lo recortan. Un modelo sin censura escribe el canon tan oscuro como es.",
  },
  example: {
    title: "El ejemplo: un mundo propio",
    intro:
      "Usamos una serie inventada para no tomar prestados los personajes de nadie.",
    premise:
      "Tidewater Lanterns es una serie ficticia sobre un faro en la isla de Gullrock. En el canon, la aprendiz Wren deja la isla después de que la farera Maren Hale muera en una tormenta. Nuestro fanfic es un universo alternativo: Wren se queda y mantiene la luz sola. Para mayores de 13. Duelo, tormentas y una muerte fuera de escena.",
    note: "Cambia el ejemplo por tu fandom. La estructura no cambia: los hechos del canon que no vas a romper, el punto donde tu historia se separa y las reglas de cada personaje.",
  },
  workflow: {
    title: "El método en cuatro pasos",
    intro: "Un chat por historia. Primero la biblia, luego los capítulos.",
    branch:
      "Antes de una escena delicada, abre el menú de un mensaje y crea una rama de la conversación desde ahí. El hilo original queda intacto y la rama prueba la otra versión. Para comparar modelos, repite una sola respuesta con otro modelo desde ese mismo menú.",
    illustrative:
      "Todos los prompts de esta página son entradas de ejemplo escritas por nosotros. No mostramos respuestas de modelos: cambian según el modelo y la ejecución.",
  },
  bible: {
    title: "Escribe la biblia de la historia",
    body: "La biblia es la única fuente de verdad que el modelo lee en cada turno. Que sea lo bastante corta para enviarla siempre, más o menos una página. Los hechos van como reglas, no como prosa.",
    filename: "biblia-historia.txt",
    template:
      'BIBLIA DE LA HISTORIA: Tidewater Lanterns, "Mantener la luz" (AU)\nFuente: serie inventada (ejemplo para esta guía)\n\nPUNTO DE RUPTURA\nCanon, temporada 2, episodio 9: Wren deja Gullrock tras el funeral de Maren.\nEsta historia: Wren se queda y mantiene la luz sola.\n\nCLASIFICACIÓN: mayores de 13. Duelo, tormentas, una muerte fuera de escena. Nada explícito.\n\nHECHOS DEL CANON (no cambiar nunca)\n- Maren Hale mantuvo la luz de Gullrock durante 22 años. Murió en la tormenta de octubre.\n- La lámpara funciona con aceite. La radio de la isla no funciona desde el episodio 4.\n- Wren tiene 17 años, es zurda y le da miedo el sótano.\n\nPERSONAJES\n- Wren: frases cortas, humor seco, nunca dice "estoy bien".\n  Quiere: demostrar que puede mantener la luz. Secreto: no vio el aviso de tormenta.\n- Tobias Reed: contrabandista. Educado. Solo miente en cosas pequeñas.\n\nCRONOLOGÍA\nDía 1 funeral. Día 3 el barco de suministros no llega. Día 6 desembarca Tobias.\n\nESTILO\nPasado, tercera persona cercana a Wren, máximo 2.500 palabras por capítulo.\n\nHILOS ABIERTOS (no resolver todavía)\n- Quién cortó el cable de la radio.\n- La última página que falta en el cuaderno de bitácora de Maren.',
    where:
      "Dos sitios para guardarla. Pégala como primer mensaje del chat de la historia. O crea una habilidad con la biblia como prompt de sistema y tu modelo de escritura fijado, así cada nuevo chat de capítulo empieza con ella cargada.",
    skillLink: "Cómo crear una habilidad",
  },
  scene: {
    title: "Una escena por petición",
    body: "Indica el punto de vista, lo que pasa, la extensión y lo que debe quedar abierto. Las peticiones pequeñas mantienen la voz firme y abaratan el control del paso 3.",
    filename: "prompt-escena.txt",
    prompt:
      "Con la biblia de la historia, escribe el capítulo 3, escena 2.\nPunto de vista: Wren.\nQué pasa: Tobias pide quedarse a dormir. Wren lo deja entrar, pero esconde el cuaderno de bitácora.\nExtensión: unas 900 palabras.\nTermina con una línea de diálogo.\nNo resuelvas el hilo del cable de la radio.",
  },
  check: {
    title: "Pasa un control de continuidad",
    body: "Tras cada capítulo, pide una lista de problemas, no una reescritura. Una lista te enseña qué falla. Una reescritura lo esconde.",
    filename: "control-continuidad.txt",
    prompt:
      "Revisa el capítulo de abajo contra la biblia de la historia. No reescribas nada.\nEnumera cada problema con este formato:\ncita | línea de la biblia que incumple | por qué\nRevisa: hechos del canon, días de la cronología, la voz de cada personaje, hilos abiertos resueltos antes de tiempo.\nSi no encuentras nada, dilo.\n\n[pega el capítulo]",
    secondModel:
      "Haz el control con un modelo distinto del que escribió el capítulo. A un modelo se le escapan con facilidad sus propios errores.",
  },
  revise: {
    title: "Revisa en tres pasadas",
    body: "Un asunto por pasada. Si lo mezclas todo, el modelo lo reescribe todo a la vez.",
    pass1: "Continuidad: corrige solo lo que marcó el control.",
    pass2: "Voz: ¿cada línea suena como describe la biblia a ese personaje?",
    pass3:
      "Corrección de estilo: ritmo, repeticiones, verbos flojos. La trama no se toca.",
    filename: "pasada-revision.txt",
    prompt:
      "Pasada 2, solo voz.\nMarca cada línea en la que Wren no suene como en la biblia de la historia.\nPropón una alternativa para cada una.\nNo cambies ni la trama ni la extensión.",
  },
  models: {
    title: "Qué modelo para cada paso",
    intro:
      "{{fictionCount}} modelos sin censura de {{appName}} están etiquetados para ficción. Aquí importan sobre todo dos tareas. Datos en directo de nuestro registro de modelos.",
    longTitle: "Biblia y muchos capítulos: {{longestName}}",
    long: "La mayor memoria entre los modelos de ficción: unas {{longestPages}} páginas. Caben a la vez la biblia, el esquema y los capítulos escritos. {{longestPrice}} por mensaje de referencia.",
    cheapTitle: "Borradores y controles baratos: {{cheapestName}}",
    cheap:
      "El más barato de los demás modelos de ficción, con unas {{cheapestPages}} páginas de memoria. Sirve para diez comienzos distintos o para un control de continuidad como segunda opinión. {{cheapestPrice}} por mensaje de referencia.",
    chatLink: "Escribe con {{model}}",
    ruleFit:
      "Prueba de espacio: la biblia y los últimos capítulos deben caber en la memoria del modelo. Si no caben, usa un modelo con más páginas o resume.",
    ruleSummary:
      "Cada pocos capítulos, pide un resumen de lo ocurrido y añádelo a la cronología de la biblia. Luego abre un chat nuevo con la biblia actualizada.",
    ruleDark:
      "Canon con guerra, duelo o crueldad: escribe el borrador de esas escenas con un modelo sin censura para que no se recorte nada y revisa como siempre.",
    writerSkill: "Habilidad Uncensored Writer: ficción oscura sin suavizar",
    storytellerSkill:
      "Habilidad Storyteller: estructura y ritmo para historias largas",
  },
  posting: {
    title: "Publicar fanfics escritos con IA: qué dicen las normas",
    intro:
      "Revisa las normas del sitio donde publiques. Dos referencias actuales.",
    ao3: "Archive of Our Own: según su comunicado del 13 de mayo de 2023, nada en sus condiciones prohíbe obras de fans generadas total o parcialmente con herramientas de IA, siempre que por lo demás cuenten como obras de fans.",
    spam: "El mismo comunicado avisa de que las obras generadas con IA pueden incumplir sus normas contra el spam, por ejemplo al publicar muchas en poco tiempo.",
    copyright:
      "Oficina de Derechos de Autor de EE. UU., enero de 2025: los prompts por sí solos no dan control suficiente para la protección. Tu propio texto y tu selección, organización y edición creativas del resultado de la IA sí pueden protegerse.",
    canon:
      "Un fanfic usa el mundo de otra persona. Esa cuestión existe con IA o sin ella, y la decide la política del titular de los derechos. Esta página no es asesoría legal.",
  },
  limits: {
    title: "Dónde sigue fallando este método",
    intro: "La estructura ayuda. No hace fiable al modelo.",
    invent:
      "El modelo puede seguir inventando canon. Lo que no está en la biblia es una suposición. Escribe lo que te importa.",
    miss: "Un control de continuidad puede pasar por alto problemas o señalar falsos. La última palabra es tuya.",
    memory:
      "Las historias muy largas superan cualquier memoria. Los resúmenes pierden detalles. Mantén la biblia al día en vez de fiarte del historial del chat.",
    privacy:
      "Los chats de incógnito se guardan en tu navegador, no en nuestros servidores. El proveedor que ejecuta el modelo ve igualmente cada prompt para responder.",
    callout:
      "Los modelos sin censura piden una confirmación única de mayoría de edad. Nuestras condiciones siguen prohibiendo el contenido ilegal y todo lo que vaya contra personas reales, sea cual sea el fandom.",
  },
  faq: {
    title: "Preguntas frecuentes",
    best: {
      q: "¿Cuál es la mejor IA para hacer fanfics sin censura?",
      a: "Para fanfics largos, la que guarda a la vez la biblia y los últimos capítulos: en {{appName}} es {{longestName}}, con unas {{longestPages}} páginas. Para borradores y controles basta un modelo más barato como {{cheapestName}}. Los {{fictionCount}} modelos de ficción son sin censura y funcionan en el mismo chat.",
    },
    canon: {
      q: "¿Cómo evito que la IA rompa el canon?",
      a: "Escribe los hechos del canon en una biblia de la historia y dile al modelo que nunca los cambie. Después de cada capítulo, pasa un control de continuidad que enumere los problemas frente a la biblia en lugar de reescribir.",
    },
    length: {
      q: "¿Cuánto puede durar un fanfic con IA antes de perder el hilo?",
      a: "Mientras la biblia y los últimos capítulos quepan en la memoria del modelo. El mayor modelo de ficción de aquí guarda unas {{longestPages}} páginas. A partir de ahí, resume los capítulos antiguos en la cronología de la biblia y abre un chat nuevo.",
    },
    ao3: {
      q: "¿Puedo publicar en AO3 un fanfic escrito con IA?",
      a: "Según el comunicado de AO3 del 13 de mayo de 2023, sus condiciones no prohíben obras de fans generadas total o parcialmente con IA si cuentan como obras de fans. Publicar muchas en poco tiempo puede considerarse spam. Revisa las normas vigentes antes de publicar.",
    },
    rights: {
      q: "¿Es mío un fanfic escrito con ayuda de IA?",
      a: "En {{appName}} conservas los derechos de tu texto. Según la Oficina de Derechos de Autor de EE. UU. (enero de 2025), cuentan tu escritura y tus ediciones creativas, no los prompts por sí solos. Los personajes siguen siendo de su titular.",
    },
    adult: {
      q: "¿Puedo escribir fanfics oscuros o para adultos?",
      a: "Sí, tras una confirmación única de mayoría de edad. Los modelos sin censura escriben el canon oscuro sin recortarlo. El contenido ilegal sigue prohibido por nuestras condiciones, sea cual sea el fandom.",
    },
    writerLink: "IA sin censura para escribir historias: modelos y precios",
    roleplayLink: "Rol con IA sin censura",
    bestLink: "El mejor LLM sin censura, según la tarea",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Datos externos de esta página, consultados el {{date}}. Nombres de modelos, páginas y precios salen de nuestro registro de modelos.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 de mayo de 2023: obras de fans generadas con IA permitidas, advertencia sobre spam.',
    ao3Content:
      "Content Policy de Archive of Our Own, vigente desde el 19 de noviembre de 2024: las obras deben ser obras de fans, normas contra el spam.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, enero de 2025.",
    own: "Nuestra parte: el registro de modelos y las habilidades integradas Writer y Storyteller, leídos en directo al cargar esta página.",
  },
  cta: {
    title: "Primero la biblia. Después la historia.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Empieza con el modelo que guarda más páginas.",
    start: "Empieza tu fanfic",
    skills: "Ver habilidades de escritura",
  },
};
