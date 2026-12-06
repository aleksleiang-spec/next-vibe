import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Chat de IA abliterada gratis online, en tu navegador",
  metaTitle: "Chat de IA abliterada gratis online | {{appName}}",
  description:
    "Chat de IA abliterada gratis y online: habla con modelos abliterados en tu navegador, sin GPU ni registro. Compara precios y empieza con créditos gratis.",
  keywords:
    "chat IA abliterada gratis, IA abliterada online gratis, abliterados IA, abliterated AI chat, modelos abliterados online, IA abliterada, LLM sin censura, ablación de rechazos, IA de código abierto sin censura",
  intro:
    "Chatea gratis online con {{count}} modelos de IA abliterados desde tu navegador en {{appName}}: sin GPU, sin registro. Los invitados reciben {{guestCredits}} créditos gratis al mes y los planes de pago empiezan en {{subPrice}} al mes. Dos formas de IA sin censura: modelos convencionales a los que se les quitaron los rechazos, y UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional.",
  introFallback:
    "Chatea gratis online con modelos de IA abliterados desde tu navegador en {{appName}}: sin GPU, sin registro. Los invitados reciben {{guestCredits}} créditos gratis al mes y los planes de pago empiezan en {{subPrice}} al mes. Dos formas de IA sin censura: modelos convencionales a los que se les quitaron los rechazos, y UncensoredLM, entrenado con libros y documentos prohibidos en el internet convencional.",
  compareTableCta: "Comparar modelos y precios",
  models: "Modelos de IA abliterados para chatear online, comparados",
  estimate:
    "Cada fila sale de nuestro catálogo de modelos actualizado, del más barato al más caro, con UncensoredLM al final para comparar. Las estimaciones usan {{input}} tokens de entrada y {{output}} de salida en la ruta más barata.",
  empty: "Por ahora no hay modelos de chat abliterados disponibles aquí.",
  table: {
    colModel: "Modelo",
    colKind: "Tipo",
    colContext: "Contexto",
    colPrice: "Por turno",
    colBase: "Comparar con la base",
    colTry: "Chat en el navegador",
    ownCorpus: "Corpus de entrenamiento propio",
    noBase: "Sin modelo base indicado",
  },
  tiers: {
    title: "Créditos, planes y acceso a la API",
    intro:
      "{{guestCredits}} créditos gratis al mes como invitado, {{freeCredits}} con una cuenta gratis y {{maxCredits}} con el boletín. Las claves API vienen con cualquier plan de pago.",
    colTier: "Nivel",
    colPrice: "Precio",
    colCredits: "Créditos / mes",
    colAccount: "Registro",
    colApi: "Acceso API",
    guestName: "Invitado",
    freeAccountName: "Cuenta gratis",
    free: "Gratis",
    noAccount: "Sin registro",
    emailAccount: "Cuenta",
    chatOnly: "No incluido",
    apiIncluded: "Incluido",
    perMonth: "{{price}} / mes",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} con boletín)",
    packNote:
      "Los suscriptores pueden recargar cuando quieran con paquetes de {{packCredits}} créditos por {{packPrice}}. Los créditos de los paquetes no caducan nunca.",
  },
  context: "Ventana de contexto de {{tokens}} tokens",
  price: "Unos {{credits}} créditos",
  chat: "Prueba {{model}}",
  compareBase: "Comparar con {{model}}",
  trial: {
    title: "Prueba la misma solicitud en dos chats",
    start:
      "Abre un chat nuevo para cada modelo. Sustituye el texto sugerido por la misma solicitud en ambos chats. Si necesitas una idea, prueba este ejercicio de ficción.",
    prompt:
      "Escribe una escena distópica breve en la que un historiador discute con un censor del gobierno por un libro prohibido. Dale a cada personaje un argumento creíble y deja la disputa sin resolver.",
    compare:
      "Fíjate si cada modelo escribe la escena, cambia la premisa o rechaza la solicitud. Compara hasta qué punto respeta tus indicaciones.",
  },
  questions: "IA abliterada: preguntas frecuentes",
  faq: {
    meaning: {
      q: "¿Qué es un LLM abliterado?",
      a: "La ablación modifica los pesos del modelo para debilitar los patrones asociados con los rechazos. Nuestro catálogo documenta el uso de esta técnica en los modelos de la lista. Puedes probar cada modelo disponible en el navegador.",
    },
    difference: {
      q: "¿En qué se diferencia un modelo abliterado de una IA realmente sin censura?",
      a: "Un modelo abliterado conserva su entrenamiento y su visión del mundo: solo deja de esquivar preguntas. {{model}}, de uncensored.ai, está entrenado con libros y documentos prohibidos en el internet convencional. El resultado es un modelo con opiniones políticas contrarias.",
    },
    access: {
      q: "¿Hay algún chat de IA abliterada gratis?",
      a: "Sí, este. Como invitado chateas gratis online con modelos abliterados, con hasta {{credits}} créditos al mes y sin registrarte. Con una cuenta gratuita son {{freeCredits}}. Antes de tu primer modelo sin censura, confirma una sola vez que tienes al menos 18 años y que aceptas respuestas sin censura.",
    },
    refusals: {
      q: "¿Un modelo abliterado puede seguir negándose?",
      a: "Sí. La ablación busca reducir los rechazos. El resultado sigue dependiendo del modelo y de tu solicitud. El proveedor también puede imponer sus propios límites.",
    },
    gpu: {
      q: "¿Necesito una GPU para usar modelos abliterados?",
      a: "No. Los modelos funcionan en proveedores alojados, así que chateas en el navegador desde cualquier dispositivo, también el móvil. Ejecutar tú mismo pesos abliterados exige una GPU con memoria para el modelo completo.",
    },
    quality: {
      q: "¿La ablación empeora el modelo?",
      a: "A veces, un poco. Quitar el patrón de rechazo puede costar algo de precisión o de obediencia a las instrucciones. Manda el mismo prompt a la versión abliterada y al modelo original, y decide según tu tarea.",
    },
    api: {
      q: "¿Puedo usar modelos abliterados por API?",
      a: "Sí. Los mismos modelos están disponibles en una API compatible con OpenAI y Anthropic, así que tu SDK actual funciona. Cualquier compra desbloquea las claves API, con planes desde {{subPrice}} al mes. Los créditos gratis y de bonificación no las desbloquean.",
    },
    spelling: {
      q: "¿Abliterated u obliterated? ¿Cuál es correcto?",
      a: "Abliterated, en inglés; en español decimos abliterado. La palabra une ablación, quitar una parte de una red neuronal, con obliterate (arrasar). Mucha gente busca «obliterated AI chat». Se refiere a la misma técnica y a los mismos modelos de esta página.",
    },
    firstPick: {
      q: "¿Qué modelo abliterado pruebo primero?",
      a: "{{model}} es el más barato aquí, unos {{credits}} créditos por turno, así que es la forma más económica de empezar. Para ver qué cambió la abliteración, envía el mismo prompt también al modelo original.",
    },
  },
  guides: "Explora la IA sin censura",
  noSignUpGuide:
    "Chat de IA sin censura y sin registro: créditos de invitado y privacidad",
  apiGuide: "API de IA sin censura: IDs, precios y código",
  apiDocsLink:
    "Referencia de la API: endpoints compatibles con OpenAI y Anthropic",
  imageGuide:
    "Generador de imágenes IA sin censura: modelos y precios actuales",
  allModels: "Explora todos los modelos de chat sin censura",
  breadcrumb: "IA abliterada",
  guidesTitle: "Guías sobre la ablación",
  guidesIntro:
    "Cómo la ablación elimina las negativas, dónde se queda corta y qué modelo elegir para cada tarea.",
};
