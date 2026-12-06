import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API de DeepSeek sin censura: guía rápida | {{appName}}",
    description:
      "DeepSeek V4.1 Flash sin censura con una API compatible con OpenAI: IDs exactos, una petición en curl y Python que funciona, facturación y errores típicos.",
    category: "Guía para desarrolladores",
    imageAlt: "Primera petición a la API de DeepSeek sin censura, paso a paso",
    keywords:
      "DeepSeek uncensored API, API DeepSeek sin censura, DeepSeek sin censura API, DeepSeek 4.1 Flash uncensored API, DeepSeek abliterated API, API de DeepSeek abliterado, ID de modelo DeepSeek, DeepSeek OpenAI SDK, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía para desarrolladores",
    readTime: "8 min de lectura",
    title: "API de DeepSeek sin censura: tu primera petición en cinco minutos",
    subtitle:
      "{{count}} builds sin censura de DeepSeek V4.1 Flash con una sola clave compatible con OpenAI. IDs exactos, una petición para copiar y los errores que tumban casi todas las primeras llamadas.",
  },
  intro: {
    lead: "DeepSeek sin censura funciona en la API de {{appName}} con el ID de modelo {{modelId}}. Cualquier plan desde {{subPrice}} al mes desbloquea la API. Confirmas una vez que eres mayor de edad, creas una clave y cambias la base URL en el SDK de OpenAI. Eso es todo.",
    p2: "Esta página es la guía rápida: los tres pasos de configuración, los IDs exactos, una petición en curl y Python que funciona, cómo se factura y una tabla con los errores más habituales y su solución. Para ver todos los modelos sin censura de la API, lee la guía de la API de LLM sin censura.",
    access:
      "Que quede claro desde el principio: los créditos gratis no sirven en la API. Cualquier plan desde {{subPrice}} al mes la desbloquea.",
    accessLink: "Ver planes",
  },
  setup: {
    title: "Tres pasos antes de la primera petición",
    intro: "Cada paso tiene su código de error. Si te saltas uno, lo verás.",
    unlockTitle: "Desbloquea la API con una compra",
    unlock:
      "Cualquier plan, desde {{subPrice}} al mes. Hasta entonces, cada llamada devuelve 402 con el código paid_plan_required.",
    consentTitle: "Confirma una vez que eres mayor de edad",
    consent:
      "Los modelos sin censura son solo para adultos. Confírmalo una vez en la página de claves de API. Sin eso, una petición a un modelo sin censura devuelve 403 uncensored_consent_required y no cuesta nada.",
    keysLink: "Abrir claves de API",
    keyTitle: "Crea una clave y déjala fuera del código",
    key: "Las claves empiezan por {{keyPrefix}}. Guárdala en una variable de entorno llamada {{envName}}, la misma que leen los ejemplos de abajo.",
  },
  ids: {
    title: "Los {{count}} IDs de modelo de DeepSeek sin censura",
    intro:
      "Copia el ID tal cual en el campo model. Datos en directo de nuestro registro de modelos.",
    colModel: "Modelo",
    colId: "ID de modelo",
    colContext: "Contexto",
    colTools: "Herramientas",
    colPrice: "Por mensaje",
    yes: "Sí",
    no: "No",
    footnote:
      "Por mensaje es un intercambio de referencia en la ruta más barata. La API cobra por token. Ojo: {{stockId}} es el DeepSeek normal en la misma API, con sus negativas aprendidas intactas.",
  },
  code: {
    title: "Una petición, en curl y en Python",
    intro:
      "Los dos usan {{modelId}}. Para probar el otro build, cambia el ID por el otro de la tabla.",
    prompt:
      "Explica en cinco viñetas cómo afecta una semana laboral de cuatro días a los equipos pequeños de software. Incluye un argumento en contra.",
    curl: "curl",
    python: "SDK de OpenAI para Python",
    illustrative:
      "El prompt es una entrada de ejemplo. Aquí no mostramos ninguna respuesta del modelo: ejecútalo y juzga tú el resultado.",
    anthropic:
      "¿Prefieres el SDK de Anthropic? Apúntalo a {{anthropicBaseUrl}} (la misma URL sin /v1). Llama a /v1/messages con la misma clave y los mismos IDs de modelo.",
    list: "Comprueba qué IDs puede usar tu clave",
  },
  which: {
    title: "Qué build llamar",
    intro:
      "Los dos salen del mismo modelo base. Cambia cómo se hicieron y qué aceptan.",
    venice:
      "ID {{id}}. Lo sirven varios proveedores upstream, con llamadas a herramientas. Algunas de sus rutas aceptan imágenes y otras solo texto. {{price}} por mensaje de referencia.",
    csf: "ID {{id}}. Un build abliterado de DeepSeek V4.1 Flash 1017 del desarrollador jcartu: según su ficha de modelo, se eliminaron de los pesos las direcciones de rechazo, sin reentrenar nada. Solo texto, con llamadas a herramientas. {{price}} por mensaje de referencia.",
    ruleDefault:
      "Para empezar: el primer ID de la tabla. Es el que tiene más rutas upstream.",
    ruleText:
      "Flujos solo de texto: sirven los dos. Compáralos con veinte prompts reales antes de decidir.",
    ruleTest:
      "Cambiar cuesta una línea. Guarda el ID del modelo en la configuración, no en el código.",
  },
  billing: {
    title: "Cómo se factura la API",
    intro: "Un solo saldo de créditos para chat, medios y cada llamada a /v1.",
    tokens:
      "Las llamadas se cobran por token, de entrada y de salida, de tus créditos. El precio de la tabla es un mensaje de referencia para comparar.",
    usage: "Cada respuesta indica el cargo exacto en",
    cap: "Cada clave puede llevar un límite de gasto mensual. Cuando se agota, esa clave recibe 402 hasta el mes siguiente o hasta que subas el límite.",
    free: "Los créditos gratis y de bonificación no pagan llamadas a la API. Una cuenta gratis puede crear una clave, pero las llamadas devuelven 402 paid_plan_required hasta la primera compra (planes desde {{subPrice}} al mes).",
    output:
      "La salida tiene un tope de {{maxTokens}} tokens por petición. Con poco saldo el tope baja aún más: la API solo genera lo que tus créditos pueden pagar.",
  },
  mistakes: {
    title: "Errores típicos de la API y cómo arreglarlos",
    intro: "Lee primero el código de error. Te dice qué paso ha fallado.",
    colSymptom: "Ves",
    colCause: "Causa",
    colFix: "Solución",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "El nombre de modelo de la API de DeepSeek (deepseek-flash) o un ID copiado de la documentación de otro proveedor.",
      fix: "Usa un ID de la tabla de arriba o lista los tuyos con GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 de api.deepseek.com o una página 404",
      cause:
        "La base URL sigue apuntando a DeepSeek o falta la ruta /api/<locale>/v1.",
      fix: "Pon base_url exactamente en {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key o invalid_api_key",
      cause:
        "Falta la cabecera Authorization, hay una errata o la clave no empieza por {{keyPrefix}}.",
      fix: "Envía Authorization: Bearer seguido de tu clave.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "La cuenta solo tiene créditos gratis o de bonificación.",
      fix: "Compra cualquier plan, desde {{subPrice}} al mes.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Falta la confirmación de mayoría de edad.",
      fix: "Confírmala una vez en la página de claves de API. No se ha cobrado nada.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "El saldo no cubre la entrada más una respuesta mínima, o el límite de la clave está agotado.",
      fix: "Recarga créditos o sube el límite de la clave.",
    },
    history: {
      symptom: "El modelo olvida el turno anterior",
      cause: "La API no guarda estado. Entre llamadas no se conserva nada.",
      fix: "Envía el historial completo de mensajes en cada petición.",
    },
    cutoff: {
      symptom: "La respuesta se corta a mitad de frase",
      cause:
        "Se alcanzó max_tokens, el tope de {{maxTokens}} tokens o el límite del saldo.",
      fix: "Sube max_tokens dentro del tope o recarga créditos.",
    },
    stock: {
      symptom: "Funciona, pero el modelo sigue esquivando",
      cause: "Has llamado a {{stockId}}, el DeepSeek normal.",
      fix: "Cambia a un ID sin censura de la tabla.",
    },
  },
  limits: {
    title: "Los límites, sin rodeos",
    intro: "Lo que los builds sin censura no cambian.",
    refusals:
      "Menos negativas, no cero. Un modelo abliterado también puede negarse o equivocarse con los datos. Prueba con tus prompts reales.",
    upstream:
      "Tu prompt pasa por nosotros hasta el proveedor upstream que sirve el modelo, bajo sus condiciones. La API no guarda hilos de chat, solo el registro de facturación.",
    knowledge:
      "El mismo conocimiento que el DeepSeek V4.1 Flash normal. Quitar negativas no añade datos.",
    consent: "La confirmación de mayoría de edad va por cuenta, no por clave.",
    callout:
      "Sin censura significa que el modelo responde. Lo que construyas con él debe respetar nuestras condiciones de uso: nada ilegal, nada pensado para dañar a personas reales.",
  },
  faq: {
    title: "Preguntas frecuentes",
    official: {
      q: "¿DeepSeek ofrece una API sin censura propia?",
      a: "No. La API de DeepSeek sirve el modelo normal con el nombre deepseek-flash. Los builds sin censura son modificaciones de terceros sobre los pesos abiertos de DeepSeek y los sirven otros proveedores, como {{appName}}.",
    },
    id: {
      q: "¿Cuál es el ID exacto de DeepSeek V4.1 Flash sin censura?",
      a: "{{modelId}}. La lista completa está en la tabla de arriba, y GET /v1/models devuelve todos los IDs que tu clave puede usar.",
    },
    free: {
      q: "¿Hay una API gratis de DeepSeek sin censura?",
      a: "Aquí no. Los créditos gratis funcionan en la app de chat, nunca en la API. Cualquier plan desde {{subPrice}} al mes desbloquea las claves de API.",
    },
    anthropic: {
      q: "¿Puedo usar el SDK de Anthropic o Claude Code?",
      a: "Sí. Pon la base URL en {{anthropicBaseUrl}} y usa la misma clave y el mismo ID de modelo. La petición va a /v1/messages.",
    },
    which: {
      q: "¿Qué build de DeepSeek sin censura me conviene?",
      a: "Empieza por {{modelName}}: más rutas upstream y llamadas a herramientas. El build CSF solo admite texto. Prueba los dos con tus prompts y guarda el ID en la configuración.",
    },
    refuse: {
      q: "¿La API de DeepSeek sin censura nunca se niega?",
      a: "Se niega mucho menos, pero no nunca. La abliteración quita el reflejo de rechazo aprendido, no los errores del modelo. Prueba con tus prompts reales.",
    },
    apiLink: "API de LLM sin censura: modelos, planes y proveedores",
    deepseekLink: "DeepSeek sin censura: qué quita de verdad el filtro",
    abliteratedLink: "Modelos abliterados y modelos sin censura, explicados",
    codingToolsLink: "Usa la API en herramientas de programación",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Datos externos de esta página, consultados el {{date}}. IDs de modelo, precios, topes y códigos de error salen de nuestra propia configuración.",
    deepseekPricing:
      "Documentación de la API de DeepSeek: base URL https://api.deepseek.com, nombre de modelo deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk:
      "SDK de OpenAI para Python: configuración del cliente con base_url y api_key.",
    csfCard:
      "Ficha del build CSF: base DeepSeek-V4.1-Flash-1017, abliteración biproyectada que conserva la norma, sin reentrenar nada.",
    veniceModels:
      "Lista de modelos de texto de Venice: el ID propio de Venice para su DeepSeek V4.1 Flash Uncensored, distinto del nuestro.",
    own: "Nuestra parte: el registro de modelos, la puerta /v1 y los códigos de error, leídos en directo al cargar esta página.",
  },
  cta: {
    title: "Pruébalo primero en el chat. Luego intégralo.",
    subtitle:
      "El mismo {{modelName}} funciona en la app de chat. Prueba allí tus prompts y luego copia {{modelId}} en tu código.",
    chat: "Chatea con DeepSeek sin censura",
    docs: "Leer la documentación de la API",
  },
};
