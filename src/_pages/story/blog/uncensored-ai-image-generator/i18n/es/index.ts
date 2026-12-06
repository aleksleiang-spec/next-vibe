import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Generador de imágenes IA sin censura: pruébalo gratis",
    description:
      "{{uncensoredCount}} modelos de imagen sin censura, también para editar fotos. Sin desenfoque, precio por imagen a la vista, créditos gratis para empezar. Compara los {{modelCount}}.",
    category: "Comparación de modelos",
    imageAlt: "{{appName}}: generadores de imágenes IA sin censura comparados",
    keywords:
      "generador de imágenes IA sin censura, generador de imágenes IA sin restricciones, generador de imágenes IA NSFW, edición de imágenes sin censura, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, precio por imagen IA, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Comparación de modelos",
    readTime: "8 min de lectura",
    title:
      "Generador de imágenes IA sin censura: sin desenfoque, precios en vivo",
    subtitle:
      "{{modelCount}} modelos de imagen de {{labCount}} laboratorios con un solo saldo, {{uncensoredCount}} de ellos sin censura. Qué hace cada uno, cuánto cuesta por imagen y dónde se queda corto.",
  },
  intro: {
    lead: "{{appName}} ofrece {{uncensoredCount}} modelos de imagen IA sin censura junto a {{openCount}} abiertos y {{mainstreamCount}} convencionales, desde {{uncensoredPrice}} por imagen sin censura. Sin desenfoque. Pruébalos en tu navegador con {{guestCredits}} créditos gratis de invitado al mes y sin registro, o usa los mismos modelos por la API de imágenes /v1 con cualquier plan desde {{subPrice}} al mes. Para el chat, el mismo saldo da acceso a modelos abliterados y a UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional.",
    p2: "¿Cuál usar? Chroma para imágenes sin censura en cualquier estilo, Lustify para cuerpos fotorrealistas y Qwen Edit Uncensored para cambiar una foto que ya tienes. Abajo: todos los modelos disponibles lado a lado con su nivel de filtro y su precio real por imagen, la mejor opción para cada tarea y cómo crear o editar una imagen desde un chat o desde la página del generador de imágenes.",
  },
  exists: {
    title: "¿Existe un generador de imágenes IA sin censura?",
    intro:
      "Sí. Aquí funcionan {{uncensoredCount}} modelos de imagen sin censura, visibles en nuestra página de modelos en vivo y sin desenfoque añadido por nuestra parte. Dos crean imágenes a partir de texto y dos editan una imagen que tú les das. Tú eliges el nivel de filtro en cada imagen; los modelos convencionales mantienen los filtros de su proveedor.",
    models: {
      lustify:
        "Imágenes fotorrealistas para adultos. Hecho para cuerpos y piel. Flojo con el texto dentro de la imagen y con escenas complejas.",
      chroma:
        "Pesos abiertos, reentrenado sin censura. Prompts largos, gran variedad de estilos artísticos, contenido explícito incluido.",
      qwenEdit:
        "Edición sin censura. Dale una imagen y una instrucción: cambia la ropa, el estilo o la escena entera.",
      fireRed:
        "Ediciones precisas. Cambia lo que describes y deja intacto el resto de la imagen.",
      other:
        "Modelo de imagen sin censura. Consulta la página del modelo para ver en qué destaca.",
    },
    consent:
      "Los modelos sin censura son para adultos. La primera vez que uses uno, confirmas que tienes 18 años o más. Una sola vez. A partir de ahí decides tú lo que creas, no una corporación.",
  },
  levels: {
    title: "Qué significan los niveles de filtro en imágenes",
    intro: "Cada modelo de imagen tiene uno de estos tres niveles.",
    mainstream:
      "Convencionales ({{mainstreamCount}} modelos): OpenAI y Recraft. Filtros estrictos. Muy buenos con texto y diseño, inútiles para todo lo que marcaría un equipo de seguridad de marca.",
    open: "Abiertos ({{openCount}} modelos): FLUX, Seedream, Qwen, Grok Imagine, Wan y más. Filtros más suaves, válidos para arte oscuro y temas adultos, pero no para contenido explícito.",
    uncensored:
      "Sin censura ({{uncensoredCount}} modelos): ninguna capa de censura por nuestra parte. Modelos de imagen sin censura disponibles en nuestra página de modelos en vivo, creados para contenido explícito cuando eliges este nivel.",
    p1: "Elige el nivel para cada imagen, no para toda la cuenta. ¿Necesitas una foto de producto limpia? Usa un modelo abierto. ¿Necesitas la escena que tu historia pide de verdad? Usa uno sin censura. Mismo saldo, mismo chat.",
  },
  table: {
    title: "Los {{modelCount}} modelos de imagen, lado a lado",
    intro:
      "Primero los sin censura, luego los abiertos y al final los convencionales. Dentro de cada nivel, del más barato al más caro. Los precios incluyen nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colFilter: "Nivel de filtro",
    colInput: "Entrada",
    colCredits: "Créditos / imagen",
    colPrice: "Precio / imagen",
    inputText: "Texto",
    inputEdit: "Texto o imagen",
    perUnit: "{{perUnit}} imágenes por {{unit}}",
    footnote:
      "«Texto o imagen» significa que el modelo acepta una imagen de referencia: ediciones, imagen a imagen, personajes coherentes. El precio es el del tamaño por defecto; algunos modelos cobran más por tamaños grandes. Los modelos que se cobran por token en vez de por imagen están en la lista completa de modelos.",
    allModels: "Ver todos los modelos con sus especificaciones",
  },
  picks: {
    title: "El mejor generador de imágenes IA para cada tarea",
    intro:
      "Ningún modelo gana en todo. Seis tareas, los modelos que encajan y los datos concretos de cada uno.",
    factLine:
      "{{credits}} créditos ({{price}}) · {{perUnit}} por {{unit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Sin censura: explícito y tabú",
      body: "Desde texto, nada desenfocado. Chroma para la variedad: ilustración, pintura, fantasía, prompts largos y detallados. Lustify para cuerpos fotorrealistas. Los dos están entre los modelos más baratos de la plataforma.",
    },
    uncensoredEdit: {
      title: "Sin censura: edita tu propia imagen",
      body: "Sube una imagen y di qué cambia. Qwen Edit Uncensored es el marcado para contenido explícito. FireRed es el preciso. En ediciones difíciles, prueba los dos.",
    },
    cheap: {
      title: "Lo más barato: borradores y volumen",
      body: "Miniaturas, moodboards, probar un prompt antes del render de verdad. {{cheapestName}} cuesta {{cheapestCredits}} créditos, {{cheapestPerUnit}} imágenes por {{unit}}.",
    },
    quality: {
      title: "El mejor detalle: el render final",
      body: "Cuando la imagen es el entregable. Más nitidez, más fidelidad al prompt. Haz los borradores con un modelo barato y el render definitivo aquí.",
    },
    text: {
      title: "Texto en la imagen: carteles, logos, anuncios",
      body: "La mayoría de modelos destrozan las letras. Estos no. Recraft está hecho para diseño. GPT Image mantiene intactas las maquetaciones densas. Qwen Image 3 Pro es la opción abierta. Todos tienen filtros.",
    },
    references: {
      title: "Imágenes de referencia y personajes coherentes",
      body: "La misma cara, el mismo producto, imagen tras imagen. Estos modelos aceptan una o varias imágenes de referencia. Aquí, {{editCount}} modelos aceptan una imagen como entrada.",
    },
  },
  chat: {
    title: "Crea una imagen desde cualquier chat",
    intro:
      "Sin app aparte. Pídela en cualquier chat de {{appName}} y la IA llama al generador de imágenes por ti.",
    steps: {
      ask: {
        title: "Describe la imagen",
        body: "Tema, estilo, luz, encuadre. Con palabras normales. La IA escribe el prompt de generación.",
      },
      model: {
        title: "Usa el modelo por defecto o nombra otro",
        body: "El ajuste de imagen de tu skill elige el modelo: {{defaultModel}}, salvo que lo hayas cambiado. ¿Quieres otro? Dilo: «usa FLUX.3».",
      },
      edit: {
        title: "Adjunta una imagen para editarla",
        body: "Suelta una imagen y di qué cambia. Para editar hace falta un modelo que acepte imágenes, como Qwen Edit Uncensored o Seedream. Los modelos solo de texto no pueden ver tu imagen.",
      },
      result: {
        title: "Mírala y guárdala",
        body: "La imagen aparece en el chat en segundos y se guarda en tu almacenamiento. Sigue hablando para pulirla.",
      },
    },
    toolPage:
      "¿Quieres control total? La página del generador de imágenes fija directamente modelo, tamaño, relación de aspecto y calidad.",
    toolLink: "Abrir el generador de imágenes",
    roleplayLink:
      "Arte de personajes para tu roleplay: la guía de roleplay sin censura",
  },
  pricing: {
    title: "Cuánto cuesta aquí una imagen IA",
    intro: "Créditos por imagen. Un solo saldo paga todos los modelos.",
    perImage:
      "Cada modelo tiene un precio por imagen: lo que nos cobra el proveedor más nuestro margen, redondeado hacia arriba a la décima de crédito. 1 crédito = {{creditValue}}.",
    range:
      "El más barato ahora mismo: {{cheapestName}}, a {{cheapestPrice}}. El sin censura más barato: {{uncensoredName}}, a {{uncensoredPrice}}. El más caro: {{priciestName}}, a {{priciestPrice}}.",
    failed:
      "Los créditos se descuentan solo cuando la imagen se entrega. Si el trabajo falla o el proveedor lo rechaza, no pagas nada.",
    free: "Gratis: {{guestCredits}} créditos al mes sin cuenta, {{freeCredits}} con una cuenta gratis y {{maxCredits}} con el boletín. Con {{uncensoredName}} eso son {{freeUncensoredImages}} imágenes al mes sin pagar nada.",
    sub: "Planes mensuales: cuatro tamaños, desde {{subCredits}} créditos por {{subPrice}}.",
    pack: "Paquetes de créditos: una recarga para suscriptores, {{packCredits}} créditos por {{packPrice}}. No caducan nunca. Ahora mismo: {{payment}}.",
    link: "Ver planes y paquetes de créditos",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conoce los bordes antes de gastar.",
    textOnly:
      "Los dos generadores sin censura solo aceptan texto. Para editar sin censura una imagen que ya tienes, cambia a un modelo de edición sin censura.",
    specialists:
      "Los modelos sin censura son especialistas. Para tipografía, logos y fotos de producto limpias, los modelos convencionales y abiertos son mejores.",
    upstream:
      "Los modelos abiertos y convencionales pasan por la moderación de sus proveedores. Si uno rechaza la petición, no cuesta nada. Cambia a un modelo sin censura en vez de reformular.",
    video:
      "El vídeo es otra historia. Todos los modelos de vídeo de aquí vienen de laboratorios convencionales, con los filtros de sus proveedores. Lo sin censura se queda en la imagen fija.",
    law: "Sin censura significa sin red de seguridad. Lo que creas y publicas es responsabilidad tuya, y la ley de donde vives sigue aplicándose. Las imágenes sexuales de menores son ilegales en todas partes. En muchos países también lo son las imágenes sexuales de una persona real creadas sin su consentimiento.",
    callout:
      "Los adultos deciden qué miran. Nosotros te damos las herramientas y los datos, no un sermón.",
  },
  faq: {
    title: "Preguntas frecuentes",
    exists: {
      q: "¿Existe un generador de imágenes IA sin restricciones?",
      a: "Sí. {{appName}} ofrece {{uncensoredCount}} modelos de imagen sin censura en nuestra página de modelos en vivo: Chroma y Lustify crean imágenes a partir de texto, y Qwen Edit Uncensored y FireRed editan tus propias imágenes. Tú eliges el nivel de filtro en cada imagen; los modelos convencionales mantienen sus propios filtros. Una confirmación única de mayoría de edad desbloquea el nivel sin censura.",
    },
    best: {
      q: "¿Cuál es el mejor modelo de imagen sin censura?",
      a: "Depende de la imagen. Chroma abarca más estilos que ninguno y aguanta prompts largos. Lustify está hecho para cuerpos fotorrealistas. Para editar tu propia foto, Qwen Edit Uncensored, o FireRed si buscas cambios precisos. El más barato sin censura ahora mismo: {{uncensoredName}}, a {{uncensoredPrice}} por imagen.",
    },
    free: {
      q: "¿Hay un generador de imágenes IA sin censura gratis?",
      a: "Puedes empezar gratis. {{guestCredits}} créditos al mes sin cuenta, {{freeCredits}} con una cuenta gratis y {{maxCredits}} con el boletín. {{uncensoredName}} cuesta {{uncensoredCredits}} créditos por imagen. Después, un plan desde {{subPrice}} al mes.",
    },
    cheapest: {
      q: "¿Cuál es el generador de imágenes IA más barato?",
      a: "Ahora mismo, {{cheapestName}}: {{cheapestCredits}} créditos ({{cheapestPrice}}) por imagen. Los {{modelCount}} precios están en la tabla de arriba, leídos en directo de nuestro registro de modelos.",
    },
    edit: {
      q: "¿Puedo editar una foto con un modelo sin censura?",
      a: "Sí. Adjunta la imagen en un chat, describe el cambio y nombra Qwen Edit Uncensored o FireRed. Los modelos de edición convencionales y abiertos aplican los filtros de sus proveedores.",
    },
    consent: {
      q: "¿Por qué tengo que confirmar que tengo 18 años?",
      a: "Los modelos sin censura pueden generar contenido explícito. Confirmas una vez que eres adulto y listo. Sin subir documentos, sin avisos repetidos.",
    },
    watermark: {
      q: "¿Las imágenes llevan marca de agua?",
      a: "Nuestra, no. Ni logo ni sello. Algunos laboratorios incrustan por su cuenta datos de procedencia invisibles; eso viene del laboratorio.",
    },
    api: {
      q: "¿Puedo generar imágenes a través de la API?",
      a: "Sí. La API compatible con OpenAI sirve los mismos modelos de imagen en POST /v1/images/generations y POST /v1/images/edits, incluidos los sin censura tras confirmar una sola vez que eres mayor de 18 años. Cualquier compra desbloquea las claves API, con planes desde {{subPrice}} al mes.",
    },
    videoLink:
      "¿Generador de vídeo IA sin censura? Todos los modelos comparados",
    abliteratedLink: "Modelos abliterados online: pruébalos en tu navegador",
    noSignUpLink: "Chat de IA sin censura y sin registro: créditos de invitado",
    apiLink: "API de IA sin censura: compatible con OpenAI y Anthropic",
    faqLink: "FAQ de IA sin censura: respuestas directas",
    chatLink: "Lee la guía de cada modelo de chat sin censura",
  },
  partners: {
    body: "¿Tienes un canal o una comunidad sobre arte con IA? El programa de socios de {{appName}} paga una parte recurrente de cada pago que traigas.",
    link: "Ver el programa de socios",
  },
  cta: {
    title: "Elige un modelo. Crea la imagen.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Sin censura, abiertos o convencionales, imagen a imagen.",
    generate: "Generar una imagen",
    models: "Ver todos los modelos",
  },
};
