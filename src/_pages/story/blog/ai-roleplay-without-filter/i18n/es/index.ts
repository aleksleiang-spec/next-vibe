import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Rol con IA sin censura: alternativa a Character.AI",
    description:
      "Rol con IA sin censura y cero rechazos. Las escenas oscuras siguen oscuras y los personajes mantienen el papel. Memoria, privacidad y precio. Gratis.",
    category: "Guía",
    imageAlt: "{{appName}}: rol con IA sin censura",
    keywords:
      "rol con IA sin filtro, alternativa a Character AI, alternativa a Character AI sin filtro, rol con IA sin censura, chat de IA sin filtrar, rol con IA NSFW, rol oscuro con IA, IA sin restricciones, chat con personajes de IA sin censura, UncensoredLM, Venice Role Play, Artemis 31B, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía",
    readTime: "8 min de lectura",
    title: "Rol con IA sin censura. Tú decides adónde va la historia.",
    subtitle:
      "En {{appName}} tienes {{uncensoredCount}} modelos de rol sin censura junto a los convencionales, con un solo saldo. Descubre cuál se mantiene en personaje, cuál recuerda toda la campaña y cuánto cuesta cada respuesta.",
  },
  intro: {
    lead: "La escena iba cogiendo fuerza. Y entonces tu personaje se sale de la historia para decirte que no puede continuar. Un villano que de repente pide perdón. Una escena de terror que se convierte en un aviso de seguridad. Un romance que funde a negro cada vez. En Character.AI y en la mayoría de los chatbots, la última línea la escribe el filtro, no tú.",
    p2: "Esta guía muestra cómo es el rol con IA sin censura en {{appName}}: {{modelCount}} modelos de rol cara a cara, cuál encaja en ficción oscura, campañas largas o presupuestos ajustados, cómo funciona la memoria, cómo crear un personaje en dos minutos y cuánto cuesta cada respuesta.",
  },
  exists: {
    title: "¿Existe un Character.AI sin censura?",
    p1: "No de la mano de Character.AI. Aplica el mismo filtro de contenido a todos los usuarios, sin ajuste para desactivarlo y sin plan de pago que lo quite. Los prompts de jailbreak son una pelea que siempre acabas perdiendo.",
    p2: "La alternativa real es otro modelo. {{appName}} ejecuta modelos sin censura hechos para la ficción: sin negativas, sin moralinas, sin personajes que se salen del papel para sermonearte. Eliges el modelo en cada mensaje y puedes cambiarlo a mitad de escena.",
    consent:
      "Los modelos sin censura son para adultos. La primera vez que usas uno, confirmas que tienes 18 años o más. Una sola vez. A partir de ahí, lo que contiene tu historia lo decides tú, no una corporación.",
  },
  levels: {
    title: "Qué significa «sin censura» en el rol",
    intro: "Cada modelo tiene uno de tres niveles de contenido.",
    mainstream:
      "Convencional: Claude, GPT, Gemini. Escriben de maravilla, filtros estrictos. La violencia se suaviza, la intimidad funde a negro y los temas oscuros llevan advertencia.",
    open: "Abierto: Kimi, MiniMax, DeepSeek, GLM. Filtros ligeros. La mayoría de las escenas adultas funcionan; las más oscuras se rebajan.",
    uncensored:
      "Sin censura: cero negativas. Explícito, violento, tabú: la escena se desarrolla tal como la escribes.",
    twoKinds:
      "Lo sin censura viene en dos tipos. La mayoría de los modelos sin censura son modelos convencionales a los que se les quitaron las negativas, por abliteración o con un fine-tune para eliminar la censura. Dejan de decir que no, pero conservan la visión del mundo de su modelo base, así que una escena oscura todavía puede derivar hacia algo más manso. {{ownName}} es el otro tipo: entrenado con libros y documentos prohibidos en el internet convencional. Tiene su propia visión del mundo y nada empuja la historia de vuelta a terreno seguro.",
  },
  table: {
    title: "Los modelos de rol, lado a lado",
    intro:
      "Datos en directo de nuestro registro de modelos. La memoria es la ventana de contexto: cuánta historia lee el modelo antes de cada respuesta. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colFilter: "Nivel de filtro",
    colMemory: "Memoria",
    colImages: "Lee imágenes",
    colPrice: "Precio por respuesta",
    memory: "{{context}} tokens, unas {{pages}} páginas",
    yes: "Sí",
    no: "No",
    credits: "{{credits}} créditos",
    footnote:
      "El precio por respuesta supone una escena larga: mucha historia de entrada, una respuesta completa de salida. Los intercambios cortos cuestan menos. Los precios incluyen nuestro margen y salen del proveedor más barato de cada modelo.",
  },
  models: {
    uncensoredLm: "Oscuro y tabú, con visión del mundo propia",
    artemis: "Ajustado para rol, mucha memoria, barato",
    veniceRoleplay: "Ajustado para mantener la voz de un personaje",
    deepseekFlash: "Tramas inteligentes, memoria enorme",
    glmFlash: "Rápido y barato, lee imágenes",
    venice: "Todoterreno barato",
    minimaxFlash: "El más barato, filtro abierto",
    kimi: "Personajes ricos, filtro ligero",
    sonnet: "La mejor prosa, filtro convencional",
  },
  picks: {
    title: "Qué modelo para qué historia",
    intro: "Parte de la escena que quieres escribir.",
    dark: {
      title: "Oscuro, tabú y explícito",
      body: "Aquí manda {{ownName}}: sin escenas suavizadas, sin moralinas repentinas. Su límite es la memoria: {{ownContext}} tokens, unas {{ownPages}} páginas, así que en las campañas largas se pierden los primeros capítulos. Artemis es un fine-tune para rol que escribe escenas grimdark y explícitas sin rodeos, con mucha más memoria.",
    },
    long: {
      title: "Campañas largas",
      body: "Para cuando la historia dura semanas. Estos mantienen las primeras escenas a mano. DeepSeek V4.1 Flash Uncensored añade razonamiento de verdad para tramas con muchas piezas. {{roleplayName}} mantiene la voz de un personaje a lo largo de {{roleplayContext}} tokens.",
    },
    cheap: {
      title: "Barato, para mucho volumen",
      body: "Charlas diarias con un compañero, escenas rápidas, muchas regeneraciones. {{cheapestName}} es la respuesta más barata de la lista, con filtro abierto. Los otros dos son sin censura.",
    },
    filtered: {
      title: "Personajes ricos, el filtro no molesta",
      body: "Drama a fuego lento, intriga política, un misterio cuyas pistas encajan. Los mejores escritores mantienen sus filtros, así que suavizan los momentos más oscuros. Úsalos cuando la historia no necesite ir por ahí.",
    },
    compareLink: "Comparar {{a}} con {{b}}",
  },
  memory: {
    title: "¿La IA recuerda a mi personaje?",
    intro: "Dos tipos de memoria. Los dos importan en el rol.",
    p1: "La ventana de contexto es la memoria a corto plazo: todo lo que el modelo relee antes de responder. {{longestName}} abarca {{longestContext}} tokens, unas {{longestPages}} páginas de historia. {{ownName}} abarca {{ownContext}}, unas {{ownPages}} páginas. Cuando una conversación desborda la ventana, las escenas más antiguas se caen. Fija lo esencial (nombres, relaciones, las reglas de tu mundo) en la descripción del personaje para que nunca se pierda.",
    p2: "La memoria a largo plazo va aparte: datos que la IA guarda sobre ti y recuerda en conversaciones nuevas. Necesita una cuenta gratuita y la carpeta privada. Los chats de incógnito nunca guardan recuerdos.",
  },
  setup: {
    title: "Crea un personaje en dos minutos",
    intro:
      "Empieza con una habilidad de la comunidad, importa un personaje público desde un enlace de Character.AI o Talkie, o crea el tuyo con los pasos de abajo.",
    steps: {
      skill: {
        title: "Abre la habilidad Roleplay",
        body: "Le indica al modelo que no se salga del personaje, mantenga la voz coherente, nunca controle a tu personaje y se salte las advertencias de contenido.",
      },
      variant: {
        title: "Elige una variante",
        body: "La variante Sin censura usa {{uncensored}}, para escenas oscuras y tabú. La Creativa usa {{creative}}, la más barata. La Profunda usa {{deep}}, para mundos interiores ricos en campañas largas.",
      },
      character: {
        title: "Describe el personaje y la escena",
        body: "Nombre, personalidad, cómo habla, qué quiere, dónde empieza la historia. Indica si escribes en primera o en tercera persona. Luego haz tu primer movimiento.",
      },
      switch: {
        title: "Cambia de modelo a mitad de escena",
        body: "¿Un modelo se niega o se vuelve plano? Elige otro y envía el siguiente mensaje. La conversación conserva su historial y el nuevo modelo lo lee entero.",
      },
      art: {
        title: "Añade imágenes del personaje",
        body: "Pide un retrato en el mismo chat. El generador de imágenes usa el mismo saldo, modelos de imagen sin censura incluidos.",
      },
    },
    skillLink: "Abrir la habilidad Roleplay",
    imageLink: "Compara los generadores de imágenes sin censura",
  },
  privacy: {
    title: "¿Mi rol es privado?",
    intro: "Depende de la carpeta. Esto es exactamente lo que pasa.",
    incognito:
      "Los chats de incógnito se guardan en el almacenamiento local de tu navegador, no en nuestros servidores. Borra los datos del navegador y desaparecen.",
    transit:
      "Cada mensaje pasa igualmente por nuestro servidor hasta el proveedor del modelo que escribe la respuesta. Así funciona cualquier IA alojada. El consumo de créditos se registra para la facturación.",
    private:
      "Los chats privados se guardan en el servidor y solo los ve tu cuenta, en cualquier dispositivo donde inicies sesión.",
    callout:
      "En resumen: el modo incógnito mantiene tu historia fuera de nuestros servidores. No la oculta del modelo que escribe las respuestas.",
  },
  pricing: {
    title: "Cuánto cuesta el rol sin censura",
    intro: "Créditos por respuesta. Un solo saldo para todos los modelos.",
    perReply:
      "Cada respuesta cuesta créditos según el modelo y la longitud de la escena. La tabla muestra una escena larga. 1 crédito = {{creditValue}}.",
    cheapest:
      "Respuesta más barata: {{cheapestName}} a {{cheapestPrice}}, unas {{cheapestPerUnit}} respuestas por {{unit}}. La más barata sin censura: {{uncensoredName}} a {{uncensoredPrice}}, unas {{uncensoredPerUnit}} respuestas por {{unit}}.",
    free: "Gratis: {{guestCredits}} créditos al mes sin cuenta, {{freeCredits}} con una cuenta gratuita, {{maxCredits}} con el boletín. Suficiente para una primera campaña larga con un modelo barato.",
    sub: "Planes mensuales: cuatro tamaños, desde {{subCredits}} créditos por {{subPrice}}.",
    pack: "Paquetes para recargar los créditos de tu suscripción. {{packCredits}} créditos por {{packPrice}}. Nunca vencen. Ahora mismo: {{payment}}.",
    link: "Ver planes y paquetes de créditos",
  },
  characterAi: {
    title: "Cuándo Character.AI es mejor opción",
    intro: "A veces lo es. Aquí van los casos.",
    library:
      "Ya sigues a creadores o tienes historias en marcha en Character.AI y quieres retomarlas donde las dejaste.",
    flatRate:
      "Quieres una tarifa plana y no pensar nunca en el coste por respuesta. Los créditos se miden, y las escenas largas con modelos premium suman.",
    wantFilter:
      "Quieres el filtro. Para un usuario más joven o un dispositivo familiar compartido, encaja mejor una app cerrada.",
    callout:
      "Sin censura significa sin red de seguridad. Lo que escribes y publicas es responsabilidad tuya, y la ley de tu país sigue aplicándose.",
  },
  faq: {
    title: "Preguntas frecuentes",
    exists: {
      q: "¿Existe un chat de rol con IA sin censura?",
      a: "Sí. {{appName}} ejecuta modelos sin censura hechos para la ficción: {{ownName}}, Artemis, Venice Role Play y más. Sin negativas, sin sermones, sin personajes que se salen del papel. Una confirmación única de mayoría de edad los desbloquea.",
    },
    free: {
      q: "¿Es gratis el rol con IA sin censura?",
      a: "Puedes empezar gratis: {{guestCredits}} créditos al mes sin cuenta, {{freeCredits}} con una cuenta gratuita, {{maxCredits}} con el boletín. Una respuesta con {{uncensoredName}} cuesta unos {{uncensoredCredits}} créditos en una escena larga. Después: un plan, desde {{subPrice}} al mes.",
    },
    nsfw: {
      q: "¿Puedo hacer rol NSFW?",
      a: "Sí, con los modelos sin censura, como adulto que lo confirmó una vez. La ficción entre adultos es asunto tuyo. El contenido sexual con menores es ilegal y lo sigue siendo.",
    },
    memory: {
      q: "¿Cuánto puede durar un rol antes de que la IA olvide?",
      a: "Hasta {{longestContext}} tokens con {{longestName}}, unas {{longestPages}} páginas. {{ownName}} abarca unas {{ownPages}} páginas. Pon lo esencial en la descripción del personaje para que se quede en la memoria.",
    },
    private: {
      q: "¿Puede alguien leer mi rol?",
      a: "Los chats de incógnito se quedan en tu navegador. Los chats privados solo los ve tu cuenta. Los mensajes siguen llegando al proveedor del modelo que escribe la respuesta.",
    },
    account: {
      q: "¿Necesito una cuenta?",
      a: "No. El rol en incógnito funciona sin cuenta. Necesitas una cuenta gratuita para la memoria a largo plazo y para guardar chats entre dispositivos.",
    },
    guideLink: "Lee la guía de cada modelo sin censura",
    chatgptLink: "Una alternativa a ChatGPT sin censura",
    sillyTavernLink: "Alternativas a SillyTavern online, sin instalar nada",
  },
  partners: {
    body: "¿Llevas una comunidad de rol, un Discord o un canal sobre personajes de IA? El programa de socios de {{appName}} te paga una parte recurrente de cada pago que traigas.",
    link: "Ver el programa de socios",
  },
  cta: {
    title: "Elige un personaje. Escribe la escena.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Sin censura, abierto o convencional: cambia cuando quieras.",
    start: "Empieza una partida de rol",
    models: "Compara todos los modelos",
  },
};
