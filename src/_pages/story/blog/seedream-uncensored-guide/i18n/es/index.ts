import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW: qué permite y qué usar en su lugar",
    description:
      "¿Seedream es sin censura? Cómo manejan Seedream 4.5 y 5.5 el NSFW, por qué son Abiertos y qué modelos sin censura elegir para lo explícito.",
    category: "Modelos de imagen",
    imageAlt:
      "Modelos de imagen Seedream junto a modelos de imagen sin censura",
    keywords:
      "Seedream 4.5 NSFW, Seedream sin censura, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternativa NSFW a Seedream, generador de imágenes sin censura, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Modelos de imagen",
    readTime: "6 min de lectura",
    title:
      "¿Seedream sin censura? Qué permiten 4.5 y 5.5, y qué usar en su lugar",
    subtitle:
      "Seedream es un gran editor, no un modelo sin censura. Niveles y precios por imagen en vivo, y los modelos que sí aceptan prompts explícitos.",
  },
  intro: {
    lead: "Seedream no es un modelo sin censura. {{newName}} y {{oldName}} son modelos de imagen de ByteDance con filtros ligeros; para imágenes explícitas, {{appName}} tiene modelos de imagen sin censura en la misma app.",
    p2: "Eso no lo hace inútil para creadores de contenido adulto. Es muy bueno editando, con las caras y combinando varias imágenes de referencia. Úsalo para lo que hace bien y cambia de modelo para lo demás.",
  },
  answer: {
    title: "La respuesta corta",
    tier: "Los dos modelos Seedream están en nuestro nivel Abierto: menos restricciones que los modelos convencionales, pero no sin censura. Los prompts explícitos pueden ser rechazados en origen.",
    instead:
      "Para imágenes NSFW usa {{lustifyName}} (unos {{lustifyPrice}} por imagen) o {{chromaName}} (unos {{chromaPrice}}). Los dos están en el nivel Sin censura.",
    edit: "Para editar una imagen existente sin censura, usa {{editName}}. Acepta tu imagen como entrada.",
  },
  models: {
    title: "Los modelos, con precios en vivo",
    intro:
      "Nivel, edición y precio por imagen, leídos de nuestro registro de medios al cargar la página.",
    colModel: "Modelo",
    colTier: "Nivel",
    colEdits: "Acepta imágenes",
    colPrice: "Por imagen",
    colTry: "Probar",
    yes: "Sí",
    no: "No",
    legacy: "Heredado: sustituido por un modelo más nuevo",
    tryLink: "Abrir en Crear",
    footnote:
      "Cada nombre enlaza a su ficha completa. Precio por imagen generada al tamaño predeterminado.",
  },
  seedream: {
    title: "En qué destaca Seedream",
    intro:
      "Usa Seedream donde es fuerte: {{newName}} cuesta unos {{newPrice}} por imagen.",
    edit: "Ediciones que mantienen al sujeto: cambia el fondo, la luz o la ropa sin tocar la cara.",
    refs: "{{newName}} acepta varias imágenes de referencia a la vez y las combina en una sola: un producto, una modelo y un escenario.",
    old: "{{oldName}} es la versión anterior. La mantenemos para flujos de trabajo existentes; {{newName}} la sustituyó y cuesta menos.",
    weak: "Dónde se detiene: desnudos explícitos y contenido sexual. Esos prompts pueden volver rechazados.",
  },
  tiers: {
    title: "Abierto o Sin censura: qué significan las etiquetas",
    intro:
      "Cada modelo de nuestro catálogo tiene uno de tres niveles. Seedream y los modelos NSFW están en niveles distintos.",
    openTitle: "Abierto (Seedream)",
    open: "Filtros ligeros. Acepta la mayoría de temas atrevidos, pero ByteDance y el proveedor por el que lo enrutamos mantienen sus propias normas de contenido. Nosotros no añadimos nada, y tampoco podemos desactivar las suyas.",
    uncensoredTitle:
      "Sin censura ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Sin restricciones de contenido por parte del modelo. Están entrenados o ajustados para contenido adulto y aceptan prompts explícitos tal cual, tras confirmar una sola vez que eres mayor de 18.",
    callout:
      "Nunca añadimos un filtro de contenido ni una capa de rechazo. Si un modelo Abierto se niega, es cosa del modelo o del proveedor de origen, no nuestra. Cambia a un modelo Sin censura en lugar de reformular.",
  },
  workflow: {
    title: "Un flujo de trabajo que usa los dos",
    intro:
      "Muchos creadores combinan un buen editor con un generador sin censura. Cuatro pasos.",
    oneTitle: "Genera la escena",
    one: "Usa {{lustifyName}} o {{chromaName}} para la imagen explícita. Describe pose, luz y estilo con palabras sencillas.",
    twoTitle: "Retoca detalles sin censura",
    two: "¿Quieres cambiar algo de esa imagen? Pásala a {{editName}}: edita tu imagen en vez de empezar de cero.",
    threeTitle: "Usa Seedream para lo apto",
    three:
      "Fotos de producto, portadas, avances y todo lo que deba pasar en plataformas convencionales: {{newName}} es barato y mantiene las caras.",
    fourTitle: "Cambia una sola cosa por intento",
    four: "Los modelos de imagen tienen azar. Mantén el prompt, cambia un detalle y compara. Funciona mejor que reescribirlo todo.",
    createLink: "Abrir {{lustifyName}} en Crear",
    chatLink: "O pide imágenes dentro de un chat",
  },
  price: {
    title: "Cuánto cuesta",
    intro:
      "Las imágenes se pagan con los mismos créditos que el chat. {{newName}} cuesta unos {{newPrice}} y {{lustifyName}} unos {{lustifyPrice}} por imagen.",
    guest:
      "Sin cuenta: {{guestCredits}} créditos gratis al mes, suficientes para unas cuantas imágenes de prueba.",
    free: "Cuenta gratuita: {{freeCredits}} créditos al mes, {{maxCredits}} con la newsletter.",
    plans:
      "Planes: {{planList}} al mes. Todos los planes incluyen todos los modelos de imagen.",
    consent:
      "Los modelos sin censura piden confirmar una sola vez que eres mayor de 18 antes del primer uso.",
    pricingLink: "Ver planes y precios de créditos",
    modelLink: "{{model}}: especificaciones y precio en vivo",
  },
  faq: {
    title: "Preguntas frecuentes",
    nsfw: {
      q: "¿Seedream 4.5 puede crear imágenes NSFW?",
      a: "No de forma fiable. Clasificamos {{oldName}} y {{newName}} en el nivel Abierto: filtros ligeros, y el modelo y el proveedor de origen mantienen sus propias normas de contenido. Para imágenes explícitas usa {{lustifyName}} o {{chromaName}}.",
    },
    filter: {
      q: "¿{{appName}} añade un filtro a Seedream?",
      a: "No. No añadimos filtro de contenido a ningún modelo. Los rechazos de Seedream vienen del modelo o del proveedor que hay detrás.",
    },
    which: {
      q: "¿Qué modelo de imagen no tiene censura?",
      a: "{{lustifyName}} y {{chromaName}} para imágenes nuevas, {{editName}} para editar. Los tres están en nuestro nivel Sin censura.",
    },
    legacy: {
      q: "¿Seedream 4.5 o 5.5?",
      a: "{{newName}}. Sustituyó a {{oldName}}, acepta varias imágenes de referencia y cuesta menos por imagen.",
    },
    edit: {
      q: "¿Puedo editar mi propia foto sin censura?",
      a: "Sí, con {{editName}}. Sube la imagen y di qué cambiar. Antes te pide confirmar una sola vez que eres mayor de 18.",
    },
    free: {
      q: "¿Puedo probarlo gratis?",
      a: "Sí. {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con cuenta. Da para varias imágenes de prueba en los modelos más baratos.",
    },
    lustifyLink: "Guía de Lustify v8: controles, precio y límites",
    imageLink: "Generadores de imágenes con IA sin censura y sus precios",
    videoLink: "Seedance 2.5 o Wan 3.0 para vídeo",
  },
  sources: {
    title: "Fuentes",
    intro:
      "De dónde salen los datos de esta página. Niveles y precios se leen en vivo de nuestro registro.",
    registry:
      "Nuestro registro de modelos de imagen (código abierto): niveles, estado heredado, límites de imágenes de referencia y rutas.",
    openrouter:
      "API de modelos de OpenRouter: los modelos Seedream y sus precios de lista por imagen.",
    veniceModels:
      "Lista de modelos de imagen de Venice: Lustify v8, Chroma y el modelo de edición sin censura.",
  },
  cta: {
    title: "Crea la imagen que Seedream rechaza",
    subtitle:
      "{{lustifyName}} y {{chromaName}} aceptan prompts explícitos. {{guestCredits}} créditos gratis al mes, sin necesidad de cuenta.",
    start: "Abrir {{lustifyName}}",
    chat: "Iniciar un chat",
  },
};
