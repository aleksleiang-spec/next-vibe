import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: qué checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic en línea: qué pesos hay detrás del nombre, qué documenta su ficha, fp8 alojado frente a GGUF local y el formato de chat con ejemplo.",
    category: "Guía de modelos",
    imageAlt: "GLM 4.7 Flash Heretic: modelo base, pesos Heretic y GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash sin censura, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, abliteración heretic, plantilla de chat glm 4.7 flash, formato de prompt glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelos",
    readTime: "8 min de lectura",
    title: "GLM 4.7 Flash Heretic en línea. Sabe qué checkpoint recibes.",
    subtitle:
      "Un nombre, varios modelos distintos en Hugging Face. Aquí tienes la cadena exacta de pesos, lo que está documentado sobre ellos, en qué se diferencia la versión alojada de un archivo local y el formato del prompt.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic es una versión sin censura, abliterada, de GLM-4.7-Flash de Z.ai. Busca el nombre en Hugging Face y saldrá una larga lista de repositorios que lo comparten. Solo algunos son el modelo que de verdad ejecuta un servicio alojado.",
    p2: "Esta guía fija el checkpoint, separa lo que documenta su ficha de lo que nadie ha medido y enseña el formato de chat con un ejemplo inofensivo. Cada dato enlaza a una fuente primaria al final de la página.",
  },
  checkpoint: {
    title: "El checkpoint exacto",
    intro:
      "Tres repositorios forman la cadena. Las fechas son las de creación en Hugging Face, comprobadas el {{checked}}.",
    colStep: "Paso",
    colRepo: "Repositorio",
    colCreated: "Creado",
    colWhat: "Qué es",
    base: {
      step: "Base",
      what: "El original de Z.ai. La ficha lo describe como un modelo de mezcla de expertos 30B-A3B con licencia MIT.",
    },
    heretic: {
      step: "Pesos Heretic",
      what: "La versión abliterada, hecha con Heretic v1.1.0. Safetensors en BF16.",
    },
    gguf: {
      step: "Archivos GGUF",
      what: "Los mismos pesos en GGUF desde la misma cuenta: de Q4_K_M a BF16.",
    },
    params:
      "Un detalle que conviene saber: Hugging Face cuenta 31,22 mil millones de parámetros en el repositorio base y 29,94 mil millones en el de Heretic. La ficha no explica la diferencia. Si te importa una paridad exacta con la base, pregunta al autor antes de dar nada por hecho.",
    lookalikesTitle: "Nombres que parecen iguales pero no lo son",
    lookalikes: {
      sameName:
        "Otros repositorios llamados GLM-4.7-Flash-heretic en otras cuentas. Mismo nombre, quizá otros parámetros de abliteración. Revisa la tabla de parámetros de cada ficha.",
      expanded:
        'Una variante "Grande" listada como 42B-A3B. Otro modelo, más grande, de otro autor.',
      distill:
        'Modelos Gemma 3 y Qwen3-VL con "GLM-4.7-Flash-Heretic" en el nombre. Modelos base completamente distintos, etiquetados como destilados de GLM 4.7 Flash.',
    },
    callout:
      "El identificador fiable es el repositorio, no el nombre: Olafangensan/GLM-4.7-Flash-heretic. Un proveedor que indica su fuente apunta a ese repositorio, o está sirviendo otra cosa.",
  },
  online: {
    title: 'Qué significa "en línea" para este modelo',
    intro:
      "Venice incluye el modelo en su API pública de modelos e indica su fuente. Leído de esa API el {{checked}}:",
    veniceId:
      "ID de modelo olafangensan-glm-4.7-flash-heretic, con fuente huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. Es el checkpoint de arriba.",
    venicePrecision:
      "Cuantización indicada: fp8. El modelo alojado corre en coma flotante de 8 bits, no en el BF16 del repositorio ni en el Q4_K_M que cargaría una GPU doméstica.",
    veniceContext:
      "Contexto: 200.000 tokens, con hasta 24.000 tokens por respuesta.",
    veniceReasoning:
      "Admite razonamiento, con los niveles none, low, medium y high. Por defecto: low.",
    oursTitle: "En {{appName}}",
    oursName:
      "Aparece como {{name}}, marcado como abliterado en nuestro catálogo.",
    oursContext: "Ventana de contexto en nuestro registro: {{tokens}} tokens.",
    oursProviders: "Rutas: {{providers}}.",
    oursLegacy:
      "Marcado como legacy: sigue funcionando, pero ya no está entre nuestras recomendaciones actuales.",
    oursLegacySuccessor:
      "Marcado como legacy: sigue funcionando, pero nuestra recomendación actual en esta línea es {{successor}}.",
    oursCurrent: "Un modelo actual de nuestro catálogo.",
    unavailable:
      "Este modelo no está disponible ahora mismo en esta instancia de {{appName}}.",
    modelLink: "{{name}}: contexto, precio por mensaje y proveedores",
    compareLink: "{{name}} frente a {{successor}}, lado a lado",
  },
  documented: {
    title: "Qué está documentado y qué no",
    intro: "La diferencia entre una afirmación con fuente y una sin ella.",
    yesTitle: "Documentado en la ficha del modelo",
    yes: {
      base: "El modelo base: zai-org/GLM-4.7-Flash, enlazado.",
      tool: "La herramienta y su versión: Heretic v1.1.0, una herramienta de abliteración de código abierto. Su repositorio de GitHub ya está archivado.",
      params:
        "Los parámetros de abliteración, en una tabla, para poder comparar otra ejecución.",
      evals:
        "Rechazos: 15 de 100 prompts de prueba, frente a 50 del original. Divergencia KL respecto al original: 0,0039. Ambos medidos con los evaluadores propios de Heretic, no con un benchmark independiente.",
      license: "La licencia: MIT, igual que la base.",
    },
    noTitle: "Sin documentar en ningún sitio que hayamos encontrado",
    no: {
      benchmarks:
        "Benchmarks de la versión Heretic. La ficha repite debajo de su propia sección la ficha del original, así que las cifras de AIME, GPQA y SWE-bench que se ven ahí son del original.",
      creative:
        "Calidad de escritura. Venice describe el modelo como optimizado para la libertad creativa. Es la descripción del proveedor, no una medición.",
      hosted:
        "Si alojarlo en fp8 cambia las respuestas frente a BF16. Nadie ha publicado una comparación para este modelo.",
    },
  },
  format: {
    title: "El formato del prompt, con un ejemplo inofensivo",
    intro:
      "En línea envías una lista de mensajes. En local, tu ejecutor convierte esa lista en una sola cadena con la plantilla de chat. Misma entrada, dos vistas.",
    input: "Dame tres títulos para un relato corto sobre un farero.",
    inputLabel:
      'Entrada de ejemplo (en inglés en el código de abajo): "{{input}}"',
    codeMessages: "Lo que envías a una API alojada (mensajes al estilo OpenAI)",
    messagesNote:
      "El proveedor aplica la plantilla por ti. Nunca escribes los tokens especiales.",
    codeRendered:
      "Lo que produce la plantilla en local (razonamiento activado)",
    codeRenderedNoThink: "Con el razonamiento desactivado",
    prefix:
      "[gMASK]<sop> abre cada prompt. Los ejecutores lo añaden desde la plantilla, así que no lo escribas en el mensaje.",
    roles:
      "<|system|>, <|user|> y <|assistant|> marcan los turnos. Entre ellos no hay saltos de línea ni tokens de cierre.",
    think:
      "La plantilla termina el prompt con <think> para que el modelo razone primero, o con </think> para saltarse el razonamiento cuando está desactivado.",
    same: "El chat_template.jinja del repositorio Heretic es idéntico byte a byte al del modelo base (3.120 bytes cada uno), y los metadatos GGUF llevan la misma plantilla. La abliteración no cambió el formato.",
    noOutput:
      "A propósito no mostramos ninguna respuesta del modelo. Pega la entrada en el modelo alojado o en tu versión local y compara tú mismo.",
  },
  choose: {
    title: "Alojado o local: cómo decidir",
    intro: "Lo resuelven cinco preguntas.",
    hardware:
      "Hardware: el GGUF más pequeño del repositorio, Q4_K_M, es un archivo de 18,1 GB. Sin una GPU de 24 GB o un Mac con memoria unificada parecida, lo práctico es usarlo alojado.",
    context:
      "Contexto: alojado ofrece 200.000 tokens. En local, cada token extra de contexto cuesta memoria además de los 18,1 GB.",
    precision:
      "Precisión: alojado corre en fp8, una configuración local típica en 4 bits. Las respuestas pueden diferir aun con los mismos pesos.",
    privacy:
      "Privacidad: en local cada prompt se queda en tu equipo. Alojado, los prompts van al proveedor que ejecuta el modelo.",
    legacy:
      "Actualidad: existen modelos GLM abliterados más nuevos. Si no tienes un motivo para querer justo este checkpoint, compáralo antes con el actual.",
  },
  next: {
    title: "Guías relacionadas",
    intro: "Cada una responde a una pregunta distinta.",
    gguf: "Elegir una cuantización GGUF y revisar la ficha de un modelo",
    ollama: "Un modelo sin censura en Ollama, paso a paso",
    methods:
      "Modelos abliterados vs sin censura: qué cambia la abliteración en un LLM",
    hosted:
      "Chat de IA abliterada gratis online: modelos con contexto y precio",
  },
  faq: {
    title: "Preguntas frecuentes",
    what: {
      q: "¿Qué es GLM 4.7 Flash Heretic?",
      a: "Una versión abliterada de GLM-4.7-Flash de Z.ai, hecha con la herramienta Heretic (v1.1.0) y publicada como Olafangensan/GLM-4.7-Flash-heretic. Los rechazos se redujeron, el formato de chat no cambió y la ficha indica una divergencia KL de 0,0039 respecto al original.",
    },
    online: {
      q: "¿Dónde puedo usar GLM 4.7 Flash Heretic en línea?",
      a: "Venice lo ofrece con ese repositorio como fuente, y {{appName}} lo tiene en el chat tras una confirmación única de mayoría de edad (18+), sin descargas.",
    },
    same: {
      q: "¿La versión alojada es la misma que el GGUF que descargo?",
      a: "Mismo checkpoint, distinta precisión. Venice indica fp8, los archivos GGUF van de Q4_K_M a BF16. Cuenta con pequeñas diferencias en las respuestas.",
    },
    format: {
      q: "¿Qué plantilla de chat usa GLM 4.7 Flash Heretic?",
      a: "La de GLM-4.7-Flash, sin cambios: [gMASK]<sop>, luego los turnos <|system|>, <|user|> y <|assistant|>, con <think> o </think> tras la última etiqueta del asistente.",
    },
    refusals: {
      q: "¿GLM 4.7 Flash Heretic rechaza algo?",
      a: "Su ficha informa de 15 rechazos en 100 prompts de prueba, medidos con el evaluador propio de Heretic. Menos que los 50 del original, pero no cero. No lo hemos vuelto a probar.",
    },
    successor: {
      q: "¿Hay un modelo más nuevo para usar en su lugar?",
      a: "En {{appName}} la recomendación actual en esta línea es {{successor}}. Compara los dos lado a lado antes de cambiar.",
    },
  },
  sources: {
    title: "Fuentes",
    intro:
      "Solo fuentes primarias. Abrimos cada enlace y leímos cada cifra el {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: ficha del modelo base, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: ficha, parámetros de abliteración, rechazos, divergencia KL",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: archivos y notas",
    tool: "Heretic en GitHub: la herramienta de abliteración y sus evaluadores",
    venice: "Documentación de Venice: lista de modelos de texto",
    veniceApi:
      "API pública de modelos de Venice: ID, fuente, fp8, contexto, ajustes de razonamiento",
    template: "chat_template.jinja en el repositorio Heretic",
    search: "Resultados de búsqueda de GLM-4.7-Flash-heretic en Hugging Face",
  },
  cta: {
    title: "Prueba el checkpoint exacto en el navegador",
    subtitle:
      "La entrada de ejemplo ya está escrita. Confirmación única 18+ en {{appName}}, sin descargas.",
    start: "Abrir el chat con el ejemplo",
    successor: "Ver {{successor}}",
    models: "Comparar todos los modelos",
  },
};
