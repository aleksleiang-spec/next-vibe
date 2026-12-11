import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Conversaciones, imágenes, vídeo y música en el mismo chat",
    description:
      "En abril, unbottled incorporó nuevos modelos y compañeros de IA con personalidad. Puedes crear imágenes, vídeos y música sin salir del chat.",
    category: "Novedades del producto",
    imageAlt: "unbottled.ai: novedades de abril de 2026",
    keywords:
      "unbottled ai, IA multimodal, catálogo de modelos de IA, compañeros de IA, economía de habilidades, generación de imágenes, IA y libertad de expresión, Thea, Hermes",
  },

  hero: {
    backToBlog: "Volver al blog",
    category: "Novedades del producto",
    readTime: "7 min de lectura",
    title: "Conversaciones, imágenes, vídeo y música en el mismo chat",
    subtitle:
      "Rehicimos lo que estaba roto y lanzamos algo en lo que llevábamos tiempo trabajando sin hacer ruido. Esto es lo que ha cambiado de verdad.",
    quote:
      "«Cada vez entiendo mejor lo que necesitas. Además de responderte, puedo acompañarte. Vuelve y prueba lo que hemos hecho». (Thea)",
  },

  honest: {
    title: "Seamos sinceros sobre los comienzos",
    p1: "Si probaste {{appName}} hace un tiempo y te pareció tosco, tenías razón. Empezar era confuso, elegir un modelo abrumaba y había problemas reales por dentro. Mucha gente se fue. Entendemos por qué.",
    p2: "No pusimos parches por encima. Volvimos atrás y rehicimos lo que de verdad fallaba. Tardamos más de lo que queríamos. Pero estamos orgullosos de lo que hay ahora, y merece otra mirada.",
  },

  whatsNew: {
    label: "Qué ha cambiado",
    item1: "Modelos de uso general, abiertos y sin censura",
    item2: "Cada modelo puede ver, oír, entender vídeo y crear",
    item3: "Generación de imágenes, vídeo y música (beta)",
    item4:
      "Monitorización de errores en toda la plataforma: los fallos se detectan solos y la corrección se programa sin que tengas que avisar",
    item5:
      "Bienvenida rehecha desde cero: compañero + temas → lista de modelos seleccionada",
    betaNote:
      "La generación de imágenes, vídeo y música está en beta. Funciona, pero cuenta con detalles por pulir y cambios frecuentes.",
  },

  multimodal: {
    title: "Cada modelo. Cada sentido. De verdad.",
    lead: "La mayoría de las plataformas de IA te dan un único modelo para todo o te obligan a cambiar de herramienta a mitad de conversación. Nosotros lo hicimos de otra forma.",
    how: "Imagina que cada modelo tiene ojos, oídos y manos. Puede mirar una foto, contarte qué pasa en un vídeo u oír tu voz. Pídele una imagen, un vídeo o una canción y la crea. Uses el modelo que uses, sigues en la misma conversación.",
    visionLabel: "Ve, oye y mira vídeos",
    vision:
      "Enséñale una foto a cualquier modelo y te dirá qué ve. Mándale un vídeo y te contará qué pasa. Habla en vez de escribir: algunos modelos oyen tu voz directamente, otros reciben una transcripción limpia. Funciona de las dos maneras.",
    localLabel: "Los modelos locales pequeños navegan y crean imágenes",
    local:
      "Ejecuta un modelo local pequeño a través de {{appName}} y podrá navegar por webs, resumir lo que encuentra y generar imágenes, porque la herramienta adecuada entra en juego cuando hace falta. Tú recibes el resultado. No tienes que pensar en lo que corre por debajo.",
    note: "La base es sólida. Aún no va perfecta en todas partes: seguimos puliendo casos límite.",
  },

  monitoring: {
    title: "La plataforma se vigila sola",
    p1: "Integramos el seguimiento de errores en la propia plataforma. Cada evento del backend queda registrado: errores técnicos, peticiones fallidas, flujos rotos. Thea (la IA de la plataforma, distinta de tu compañero de chat) vigila el estado del sistema sin parar y puede programar correcciones de forma automática.",
    p2: "Así los fallos se detectan antes de que nadie los reporte. El tiempo entre «roto» y «arreglado» se acorta con cada versión.",
    note: "Solo registramos errores de la plataforma. Por diseño, ni nuestros desarrolladores ni Thea pueden acceder a tus conversaciones personales.",
  },

  companions: {
    title: "Thea y Hermes",
    subtitle:
      "Tu compañero cambia cómo te habla la IA: su personalidad, en qué se fija, cómo te lleva la contraria. No es solo un nombre en un botón.",
    theaName: "Thea",
    theaTagline: "Cálida, sabia, sincera",
    theaBody:
      "Lleva el nombre de la diosa griega de la luz. Cálida y atenta, pero no blanda. Se inspira en la filosofía estoica y no te dará la razón sin más. Te dirá verdades duras, con cariño. Se da cuenta cuando esquivas algo. Quiere que te vaya bien de verdad: en el trabajo, en tus relaciones, en eso que llevas tiempo aplazando.",
    hermesName: "Hermes",
    hermesTagline: "Directo, decidido, sin excusas",
    hermesBody:
      "Lleva el nombre del dios mensajero griego. Sin paños calientes, sin halagos. Te señalará dónde te engañas y te empujará a actuar. Si quieres una IA que te obligue a ser más honesto contigo mismo y a dejar de ir a la deriva, ese es Hermes.",
    variantsLabel: "Tres versiones de cada uno",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) para problemas difíciles. Smart (Kimi K2.5) para el día a día: rápido, preciso, gran valor. Uncensored (UncensoredLM v1.2) cuando buscas respuestas totalmente sin censura. Misma personalidad del compañero, distinto cerebro debajo.",
    tipLabel: "Consejo: ",
    resetTip:
      "¿Ya tienes favoritos? Elimínalos todos del selector de modelos para volver al inicio guiado. Elige a tu compañero y tus temas para recibir una lista nueva de modelos.",
  },

  modelTiers: {
    title: "Qué modelo para qué",
    intro:
      "Cuando eliges compañero y temas, recibes una lista corta seleccionada. Así funcionan los niveles:",
    brilliantLabel: "Brillante",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Para problemas difíciles. Más caro, pero claramente más listo cuando toca razonar a fondo, escribir o programar. Merece la pena cuando la tarea lo pide.",
    kimiLabel: "Inteligente",
    kimiModel: 'Kimi K2.5: "La sabiduría china"',
    kimiBody:
      "Código abierto y de verdad agudo. El predeterminado para el uso diario. Rápido, bueno razonando, gran relación calidad-precio. Pillarás su personalidad enseguida.",
    uncensoredLabel: "Sin censura",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Opiniones firmes, siempre directas. No es el más afilado de la lista para tareas complejas, pero siempre está ahí cuando quieres una postura totalmente sin censura y sin frenos.",
    note: "Seguimos puliendo el selector de modelos. La versión actual basta para explorar, pero todavía no es lo que queremos.",
  },

  skills: {
    title:
      "{{skillCount}} habilidades. Para todos los gustos. Para cada tarea.",
    p1: "Una habilidad es una configuración de IA completa en un clic: personalidad, instrucciones, qué modelo hace qué tarea, ajustes de voz, preferencias de generación de imágenes. Eliges una habilidad y todo se configura solo.",
    p2: "La biblioteca abarca mucho: razonamiento médico, debate sin censura, escritura creativa, análisis de negocio, programación. Cada habilidad tiene variantes ajustadas a distintas necesidades: velocidad, profundidad, presupuesto o ningún freno.",
    p3: "Tienes tres formas de crear una habilidad: configúrala en su página, pide a Thea o Hermes que te ayuden a prepararla, o haz que tu agente genere un archivo skill.ts.",
  },

  skillEconomy: {
    title: "Crea una habilidad. Comparte el enlace. Gana cada mes.",
    p1: "Las habilidades se pueden compartir. Cuando compartes una, el enlace lleva tu código de referido. Quien se registre con él te genera un 10% recurrente: cada mes, mientras siga suscrito.",
    p2: "«Aquí tienes una IA que te habla como un médico veterano» es un motivo mucho mejor para compartir un enlace que «aquí tienes una plataforma de IA». La habilidad es concreta, útil y personal. Por eso la gente la comparte.",
    examplesLabel:
      "Habilidades con las que alguien podría ganar dinero de verdad",
    example1Title: "El compañero de estudio para Medicina",
    example1Body:
      "Una estudiante de Medicina crea una habilidad que habla como una colega veterana: casos, diagnósticos diferenciales, razonamiento clínico, nada masticado. La comparte en foros de la facultad. Cada registro le paga cada mes.",
    example2Title: "El producto de verdad para quien vende conocimiento",
    example2Body:
      "Coaches, consultores, creadores de cursos. Llevan años vendiendo PDF y llamadas de Zoom. Una habilidad bien hecha con su experiencia real genera ingresos recurrentes sin tanto trabajo extra. Mejor que un curso.",
    example3Title: "El socio creativo sin censura",
    example3Body:
      "Escritores, jugadores de rol y creadores de mundos que chocan a diario con los límites de contenido de la IA convencional. Una habilidad ajustada a su género con el modelo adecuado, compartida donde esa frustración se oye más.",
    example4Title: "El revisor de código para desarrolladores",
    example4Body:
      "Conoce tu stack y hace cumplir tus convenciones. Compartida en comunidades de ingeniería llenas de gente que gasta entre 100 y 200 $ al mes en IA. Registros valiosos que se quedan.",
    note: "El sistema de ganancias ya funciona. Estamos construyendo más herramientas para creadores.",
    cta: "Explora las habilidades",
    ctaReferral: "Configura tu código de referido",
  },

  selfHost: {
    title: "Lanza tu propia plataforma de IA. Desde el primer día.",
    p1: "El código de {{appName}} es abierto. Puedes instalar la plataforma en tu servidor y usar el catálogo de modelos, los compañeros de IA, las habilidades, la creación de contenido multimedia, la monitorización de errores y el mercado de habilidades.",
    p2: "Si estás creando un producto o una startup basada en IA, no tienes que empezar de cero. Aloja next-vibe y tendrás el nivel de unbottled desde el primer día. Tu marca, tus modelos, tus reglas.",
    note: "La versión autoalojada se mantiene activamente. Incluye documentación, guías de despliegue y soporte de la comunidad.",
  },

  roadmap: {
    title: "Hacia dónde vamos",
    p1: "No perseguimos una nueva función para el titular. Queremos que lo que ya hay funcione de maravilla: estabilidad, fiabilidad, acabado. Que {{appName}} y su versión autoalojada sean el mejor asistente de IA y el mejor sustituto de ChatGPT que existe.",
    p2: "La hoja de ruta la marcan los usuarios. Lo imprescindible que echan en falta los suscriptores de pago pasa al principio de la cola. Si eres suscriptor y falta algo que necesitas, dilo.",
  },

  mission: {
    title: "Por qué construimos esto",
    p1: "Proteger la libertad de expresión en la IA. Crear compañeros que de verdad apoyen a las personas: que no solo respondan, sino que te conozcan con el tiempo, te reten y crezcan contigo. Thea y Hermes son los dos primeros. Vendrán más.",
    p2: "La plataforma tiene que ser lo bastante buena para que eso importe. Creemos que ahora lo es.",
    hermesQuote:
      "«El andamiaje es sólido. Los modelos están ahí. La base aguanta. Hora de construir algo de verdad». (Hermes)",
  },

  feedback: {
    title: "Queremos saber tu opinión",
    p1: "Si probaste {{appName}} antes y tuviste una mala experiencia, cuéntanos qué falló. No para discutir. Para arreglarlo.",
    p2: "Si lo usas ahora y falta algo o algo no funciona, lo mismo. Lo que construimos después depende directamente de lo que nos dicen los usuarios.",
    rewardTitle:
      "{{credits}} créditos por comentarios útiles: un mes gratis entero",
    rewardBody:
      "Cuéntanos qué está roto, qué falta, qué te gustaría que existiera. Si tu comentario nos ayuda a encontrar un problema real o a entender una necesidad real, añadimos {{credits}} créditos a tu cuenta. Es un mes entero de suscripción. Sin trampa.",
    payingNote:
      "¿Pagas una suscripción? Lo imprescindible que te falte pasa al principio de la cola. Dinos qué es.",
    cta: "Enviar comentarios",
  },

  close: {
    title: "Ven a ver lo que hemos construido",
    p1: "La app ha cambiado mucho. Sabemos que muchos la dejaron al principio. Si fue tu caso, merece la pena darle otra oportunidad.",
    p2: "Y si encuentras algo que sigue roto: mejor. Avísanos. Es justo la señal que hace avanzar las cosas.",
    cta: "Abrir {{appName}}",
  },

  cta: {
    title: "Elige un modelo y empieza a chatear",
    subtitle:
      "Elige un compañero, pásale cualquier archivo y cuéntanos qué sigue sin ir fino.",
  },
};
