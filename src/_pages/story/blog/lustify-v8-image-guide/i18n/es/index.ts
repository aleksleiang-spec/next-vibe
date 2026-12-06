import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8: ajustes, precio y límites | {{appName}}",
    description:
      "Qué es Lustify v8, ajustes reales en {{appName}}, flujo para retratos, precio por imagen y cuándo conviene más Chroma o Qwen Edit Uncensored.",
    category: "Guía de modelo",
    imageAlt: "{{appName}}: guía del modelo de imagen Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, modelo de imagen sin censura, SDXL sin censura, Lustify vs Chroma, prompt Lustify, ajustes Lustify, retrato IA fotorrealista, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelo",
    readTime: "7 min de lectura",
    title: "Lustify v8: qué es y cómo sacarle partido",
    subtitle:
      "Un modelo de imagen SDXL sin censura servido por Venice.ai, aquí a {{price}} por imagen. Los ajustes que funcionan, un flujo para retratos y cuándo elegir otro modelo.",
  },
  intro: {
    lead: "Lustify v8 es la versión 8 de LUSTIFY!, un checkpoint comunitario de SDXL publicado en Civitai y creado para imágenes adultas fotorrealistas sin censura. En {{appName}} funciona a través de Venice.ai en nuestro nivel sin censura: sin desenfoque y sin capa de rechazos por nuestra parte, {{credits}} créditos ({{price}}) por imagen.",
    p2: "Esta guía no trata de contenido explícito. Explica qué es el modelo, qué ajustes tienes aquí de verdad, un flujo limpio para retratos, los límites y cómo queda frente a los demás modelos de imagen sin censura con el mismo saldo.",
    unavailable:
      "Lustify v8 no está disponible ahora mismo en esta instancia. Los datos de abajo describen el modelo; la comparativa solo muestra modelos disponibles.",
  },
  identity: {
    title: "Ficha del modelo: los datos",
    intro:
      "Comprobado el 3 de diciembre de 2026 con la lista de modelos en vivo de Venice, la página del modelo en Civitai y nuestro propio registro de modelos.",
    base: "Base: Stable Diffusion XL 1.0. Civitai publica la v8 con el nombre APEX, en abril de 2026. Venice también ofrece Lustify SDXL y Lustify v7 como modelos aparte; {{appName}} solo sirve la v8.",
    provider:
      "Proveedor: Venice.ai. La lista de modelos de Venice marca Lustify v8 como sin censura y le asigna el rasgo most_uncensored.",
    input: "Entrada: solo texto. Una imagen por petición, en formato WebP.",
    prompt:
      "Prompt: hasta 1.500 caracteres. Ese límite lo pone Venice. Un prompt más largo se rechaza antes de cobrar nada.",
    steps:
      "Pasos: Venice usa 30 por defecto y 50 como máximo. En {{appName}} no se pueden cambiar.",
    price:
      "Precio: {{credits}} créditos ({{price}}) por imagen, el precio de Venice más nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    tier: "Nivel: sin censura. Se desbloquea con una única confirmación de que eres mayor de edad.",
    modelPage: "Página del modelo Lustify v8: datos y precio",
  },
  controls: {
    title: "Los ajustes que de verdad llegan al modelo",
    intro:
      "La página del generador de imágenes muestra campos que usan otros modelos. Con Lustify v8, solo llega esto.",
    colControl: "Ajuste",
    colStatus: "Estado",
    colEffect: "Qué pasa",
    status: {
      works: "Funciona",
      noEffect: "Sin efecto",
      notAvailable: "No disponible",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Todo lo que ve el modelo. Hasta 1.500 caracteres.",
      },
      aspect: {
        name: "Relación de aspecto",
        effect:
          "Se ajusta al más cercano de cinco tamaños: {{sizes}}. También desde el chat: di «vertical» o «2:3».",
      },
      quality: {
        name: "Calidad",
        effect:
          "Con este modelo no se envía a Venice. Ni la imagen ni el precio cambian.",
      },
      reference: {
        name: "Imagen de referencia",
        effect:
          "Lustify solo acepta texto. Una imagen adjunta se rechaza con un mensaje claro, nunca se descarta en silencio.",
      },
      negative: {
        name: "Prompt negativo",
        effect:
          "El generador de imágenes no tiene ese campo. Describe lo que quieres ver, no lo que debe faltar.",
      },
      seed: {
        name: "Semilla, pasos, CFG, sampler",
        effect:
          "Los fija el proveedor. El mismo prompt dos veces da dos imágenes distintas.",
      },
      upscale: {
        name: "Escalado",
        effect:
          "Venice cobra escalados 2x y 4x en su propia API. {{appName}} no los ofrece para este modelo.",
      },
    },
  },
  workflow: {
    title: "Flujo: un retrato creativo sin contenido explícito",
    intro:
      "Encargo de ejemplo: un retrato editorial para la portada de un relato. Nada explícito. Abajo está lo que escribes tú. El resultado cambia en cada ejecución, así que júzgalo con tus propios ojos.",
    steps: {
      open: {
        title: "Abre el generador con Lustify v8",
        body: "El enlace de abajo abre el generador de imágenes con Lustify v8 ya elegido. En cualquier chat basta con «usa Lustify v8».",
      },
      prompt: {
        title: "Escribe el prompt siempre en el mismo orden",
        body: "Sujeto, ropa, lugar, luz, cámara. Una idea por frase, separadas por comas. Las frases cortas y descriptivas encajan mejor con los checkpoints SDXL que las oraciones largas.",
      },
      ratio: {
        title: "Para una portada, 2:3",
        body: "2:3 equivale a 1024×1536 píxeles. Fondo de móvil: 9:16, es decir 1024×1792. Banner: 16:9, es decir 1792×1024.",
      },
      iterate: {
        title: "Cambia una sola cosa por intento",
        body: "Sin semilla, cada intento es una imagen nueva. Cambia una frase cada vez (luz, objetivo, colores) y sabrás qué movió el resultado. {{runs}} intentos cuestan {{tenRuns}} créditos ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Retoca la elegida con un modelo de edición",
        body: "Lustify no puede recibir tu imagen de vuelta. Para cambiar la ropa o el fondo de la imagen que te quedas, adjúntala en un chat y pide Qwen Edit Uncensored o FireRed Image Edit.",
      },
    },
    exampleLabel:
      "Prompt de ejemplo (lo que escribes tú, no un resultado del modelo)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Unos 230 caracteres, muy por debajo del límite de 1.500. Relación 2:3. El prompt se deja en inglés a propósito.",
    generatorLink: "Abrir el generador de imágenes con Lustify v8",
  },
  decide: {
    title: "Cuándo encaja Lustify v8 y cuándo no",
    intro: "Elige por el trabajo, no por la etiqueta.",
    useTitle: "Usa Lustify v8 para",
    use: {
      people:
        "Personas fotorrealistas: caras, piel, cuerpos, luz natural. Para adultos o no, sin capa de rechazos ni desenfoque por nuestra parte.",
      volume:
        "Muchas variantes con poco presupuesto: a {{credits}} créditos por imagen, {{runs}} intentos cuestan {{tenRuns}} créditos.",
    },
    skipTitle: "Elige otro modelo para",
    skip: {
      styles:
        "Ilustración, pintura, anime: Chroma abarca más estilos y Venice le acepta prompts de hasta 7.500 caracteres.",
      edit: "Cambiar una imagen que ya tienes: Qwen Edit Uncensored y FireRed Image Edit aceptan una imagen como entrada.",
      text: "Rótulos, logos, carteles: nuestras notas del modelo califican a Lustify de flojo con el texto en imagen. Los modelos abiertos y mainstream lo hacen mejor.",
      scenes:
        "Escenas llenas de gente: nuestras notas también señalan las escenas complejas como punto débil. Limítate a uno o dos sujetos por prompt.",
    },
  },
  compare: {
    title: "Modelos de imagen sin censura con el mismo saldo",
    intro:
      "En vivo desde nuestro registro, del más barato al más caro. Precios con nuestro margen del {{markup}} %. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colInput: "Entrada",
    colCredits: "Créditos por imagen",
    colBestFor: "Ideal para",
    inputText: "Texto",
    inputEdit: "Texto o imagen",
    bestFor: {
      lustify: "Personas fotorrealistas",
      chroma: "Estilos artísticos, prompts largos",
      qwenEdit: "Edición sin censura de tus imágenes",
      fireRed: "Cambios precisos sin tocar el resto",
      other: "Ver la página del modelo",
    },
    allLink: "Todos los modelos de imagen con nivel de filtro y precio",
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Conócelos antes de gastar.",
    textOnly:
      "Entra texto, sale imagen. Sin imagen de referencia, sin inpainting, sin fijar una cara.",
    noSeed:
      "Sin control de semilla. No puedes repetir una imagen exacta, así que guarda las buenas.",
    prompt:
      "1.500 caracteres por prompt. Recorta adjetivos antes que el sujeto.",
    weak: "Nuestras notas del modelo lo califican de flojo con texto en imagen, escenas complejas y estilos artísticos.",
    commercial:
      "Uso comercial: nuestro catálogo lo marca como restringido por una licencia comunitaria, y la página de Civitai recoge los términos de licencia del autor. Lee ambos antes de vender algo hecho con él.",
    law: "Sin censura, la ley corre de tu cuenta. Las imágenes sexuales de menores son ilegales en todas partes. En muchos países también lo son las imágenes sexuales de una persona real sin su consentimiento.",
    callout:
      "Sin censura significa que no añadimos filtro. No significa que el modelo sirva para todo. Úsalo donde rinde.",
  },
  faq: {
    title: "Preguntas frecuentes",
    what: {
      q: "¿Qué es Lustify v8?",
      a: "La versión 8 del checkpoint LUSTIFY!, llamada APEX en Civitai: un ajuste fino comunitario de Stable Diffusion XL para imágenes adultas fotorrealistas. En {{appName}} funciona a través de Venice.ai por {{credits}} créditos por imagen.",
    },
    free: {
      q: "¿Puedo probar Lustify v8 gratis?",
      a: "Sí, dentro de los créditos gratis. {{guestCredits}} créditos al mes sin cuenta dan para {{freeImages}} imágenes con Lustify v8. Después, planes desde {{subPrice}} al mes.",
    },
    chroma: {
      q: "¿Lustify v8 o Chroma?",
      a: "Lustify v8 para personas fotorrealistas. Chroma para variedad: ilustración, pintura, fantasía y prompts de hasta 7.500 caracteres. Chroma cuesta aquí {{chromaCredits}} créditos por imagen, así que prueba el mismo prompt en los dos.",
    },
    reference: {
      q: "¿Lustify v8 puede usar una foto de referencia o mantener la misma cara?",
      a: "No. Solo acepta texto. Para trabajar con tu propia imagen, usa Qwen Edit Uncensored o FireRed Image Edit.",
    },
    negative: {
      q: "¿Lustify v8 admite prompts negativos o semillas?",
      a: "No en {{appName}}. Semilla, pasos, sampler y CFG los fija el proveedor. Tú controlas el prompt y la relación de aspecto.",
    },
    versions: {
      q: "¿Lustify v8 es lo mismo que Lustify SDXL o v7?",
      a: "No. Venice tiene Lustify SDXL, Lustify v7 y Lustify v8 como modelos separados. {{appName}} solo sirve la v8.",
    },
    commercial: {
      q: "¿Puedo vender imágenes hechas con Lustify v8?",
      a: "Comprueba dos cosas antes: nuestro catálogo marca el uso como restringido por una licencia comunitaria, y la página de Civitai recoge los términos del autor. Si dudas, no vendas.",
    },
    roleplayLink: "Personajes para tus historias: la guía de rol sin censura",
    abliteratedLink:
      "Modelos abliterados frente a modelos sin censura: la diferencia",
    faqLink: "Preguntas frecuentes sobre IA sin censura: respuestas claras",
    pricingLink: "Ver planes y paquetes de créditos",
  },
  sources: {
    title: "Fuentes",
    intro: "Fuentes primarias, comprobadas el 3 de diciembre de 2026.",
    items: {
      veniceModels:
        "API de Venice, lista en vivo de modelos de imagen: datos de Lustify v8, límite de prompt, pasos, precio.",
      civitai:
        "Civitai, página del modelo LUSTIFY!: versiones, modelo base, términos de licencia.",
      registry:
        "Nuestro registro de modelos (código abierto): nivel, entradas, precio del proveedor.",
      integration:
        "Nuestra integración con Venice (código abierto): tamaños en píxeles, control del límite de prompt, qué se envía.",
    },
  },
  cta: {
    title: "Escribe el prompt. Lánzalo.",
    subtitle:
      "Lustify v8 ya viene elegido. {{credits}} créditos por imagen, sin desenfoque por nuestra parte.",
    generate: "Abrir Lustify v8",
    models: "Comparar modelos de imagen",
  },
};
