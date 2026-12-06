import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos abliterados en GGUF: qué cuantización | {{appName}}",
    description:
      "Elige la cuantización GGUF de un modelo abliterado: calcula el tamaño según parámetros, planifica la memoria y revisa la ficha antes de bajar 20 GB.",
    category: "Guía local",
    imageAlt:
      "Calcular el tamaño de las cuantizaciones GGUF de un modelo abliterado",
    keywords:
      "mejor llm local sin censura, mejores modelos abliterados, gguf abliterado, cuantización gguf explicada, Q4_K_M o Q8_0, tamaño archivo gguf, vram gguf, ficha del modelo, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía local",
    readTime: "9 min de lectura",
    title:
      "Modelos abliterados en GGUF. Primero la cuantización, luego la descarga.",
    subtitle:
      "Una multiplicación te dice cuánto pesará un GGUF. Ocho comprobaciones en la ficha del modelo te dicen si merece la descarga. Todo hecho sobre un modelo abliterado real.",
  },
  intro: {
    lead: "El mejor LLM local sin censura no sirve de nada si el archivo no cabe en tu memoria o si no es el modelo que crees. Las dos cosas se comprueban antes de bajar un solo gigabyte.",
    p2: 'Esta guía cubre el paso entre "encontré un modelo abliterado" y "ya funciona": leer los nombres de cuantización GGUF, calcular tamaño y memoria y revisar la ficha del modelo. El ejemplo es GLM-4.7-Flash-heretic, un modelo abliterado con su propio repositorio GGUF. Todas las cifras salen de fuentes públicas enlazadas al final.',
  },
  gguf: {
    title: "Qué es un archivo GGUF",
    intro:
      "El formato que cargan la mayoría de los ejecutores locales, entre ellos llama.cpp y Ollama.",
    file: "Un solo archivo guarda los pesos y un conjunto estándar de metadatos: arquitectura, longitud de contexto, tokenizador y casi siempre la plantilla de chat. Los modelos muy grandes se reparten en varios archivos numerados.",
    viewer:
      "Hugging Face muestra esos metadatos en un visor GGUF en la página del modelo y en la lista de archivos. Puedes ver arquitectura, formas de los tensores y precisión antes de descargar.",
    names:
      "La cuantización va en el nombre del archivo: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. El número equivale más o menos a los bits por peso. Menos significa más pequeño y menos preciso.",
  },
  estimate: {
    title: "Calcula el tamaño en una línea",
    intro:
      "Bits por peso por número de parámetros da el tamaño. Los bits por peso de abajo vienen del README de quantize en llama.cpp, medidos allí sobre Llama 3.1 8B.",
    formulaLabel: "fórmula",
    formula: "tamaño en GB = parámetros x bits por peso / 8 / 1.000.000.000",
    example:
      "Ejemplo práctico: los metadatos GGUF de GLM-4.7-Flash-heretic cuentan {{params}} mil millones de parámetros. Cálculo frente a los tamaños reales del repositorio, ambos leídos el {{checked}}:",
    colType: "Cuantización",
    colBpw: "Bits por peso",
    colEstimate: "Tamaño calculado",
    colActual: "Archivo real",
    gb: "{{value}} GB",
    footnote:
      "Cada cálculo queda a menos de 0,2 GB del archivo real. Los bits por peso varían un poco de un modelo a otro, porque cada tipo mezcla precisiones entre tensores. Para planificar, la fórmula basta.",
    moe: "Este modelo es una mezcla de expertos: la ficha del modelo base lo llama 30B-A3B, unos 3B de parámetros activos por token. Aun así, el archivo guarda todos los expertos. Planifica memoria para los 30B, no para 3B.",
  },
  memory: {
    title: "Memoria: el archivo es el mínimo, no el total",
    intro:
      "Mientras el modelo corre, tres cosas se reparten la memoria de tu GPU.",
    weights:
      "Los pesos: más o menos el tamaño del archivo. Si no caben, el ejecutor pasa una parte a la RAM del sistema, y eso es más lento.",
    context:
      "El contexto (caché KV): crece con cada token de la conversación. Según los metadatos, este modelo admite hasta 202.752 tokens. No tienes que reservarlos todos: Ollama, por ejemplo, empieza en 4096. Las preguntas frecuentes de Ollama describen Flash Attention y la caché KV cuantizada como formas de reducir esta parte.",
    runtime:
      "El propio entorno de ejecución: búferes y driver gráfico se llevan otra porción.",
    pickTitle: "Qué significa para este modelo",
    pick24:
      "GPU de 24 GB: Q4_K_M (18,1 GB) deja unos 6 GB para contexto y ejecución. Q5_K_M (21,3 GB) deja menos de 3 GB, y eso se queda corto enseguida.",
    pick32:
      "32 GB o más (GPU o memoria unificada de un Mac): Q6_K (24,6 GB) cabe con holgura. Q8_0 (31,8 GB) necesita más de 32 GB en cuanto sumas contexto.",
    pick16:
      "16 GB o menos: ninguno de estos archivos cabe entero. O aceptas pasar parte a la RAM del sistema, o eliges un modelo más pequeño.",
  },
  card: {
    title: "Ocho comprobaciones en la ficha del modelo",
    intro:
      "Hazlas en la página antes de pulsar descargar. Las respuestas para nuestro ejemplo están en cada línea.",
    base: {
      label: "Modelo base nombrado y enlazado.",
      body: "La ficha dice que es una versión sin censura de zai-org/GLM-4.7-Flash y la enlaza. Sin modelo base, no hay descarga.",
    },
    method: {
      label: "Método y versión de la herramienta indicados.",
      body: "Hecho con Heretic v1.1.0, con los parámetros de abliteración en una tabla. Así lo distingues de otras ejecuciones de Heretic sobre la misma base.",
    },
    evals: {
      label: "Cifras publicadas, y cómo se midieron.",
      body: "La ficha informa de 15 rechazos en 100 prompts de prueba, frente a 50 del original, y una divergencia KL de 0,0039 respecto al original. Ambas salen de los propios evaluadores y prompts de Heretic. Útil, pero no es un benchmark independiente.",
    },
    license: {
      label: "Licencia heredada.",
      body: "MIT, igual que en la ficha del modelo base. Compruébalo para cualquier uso comercial.",
    },
    template: {
      label: "Plantilla de chat incluida.",
      body: "Los metadatos GGUF contienen una plantilla de chat, idéntica a la del modelo base. Si falta, tendrás que aportar una tú.",
    },
    quantizer: {
      label: "Quién hizo los GGUF.",
      body: "Aquí la misma cuenta que creó los pesos abliterados publicó también los archivos GGUF. Las cuantizaciones de terceros son habituales y válidas, pero son una parte más en la que confías.",
    },
    fixes: {
      label: "Correcciones del ejecutor mencionadas.",
      body: "La ficha indica que los archivos se crearon después de que se fusionara una corrección de llama.cpp para esta familia de modelos (pull request 18980). Los GGUF del mismo modelo hechos antes pueden no incluirla.",
    },
    name: {
      label: "Confusiones de nombre descartadas.",
      body: "Buscar GLM-4.7-Flash-heretic en el Hub también devuelve repositorios con el mismo nombre en otras cuentas, una variante ampliada a 42B y modelos Gemma 3 y Qwen3-VL con las mismas palabras en el nombre. Comprueba el dueño del repositorio y el modelo base, no solo el nombre.",
    },
    callout:
      "Si una ficha falla las dos primeras comprobaciones, descártala. Todo lo demás de esta página da por hecho que sabes qué pesos vas a recibir.",
  },
  download: {
    title: "Descarga un archivo, no el repositorio entero",
    intro:
      "Un repositorio GGUF suele incluir todas las cuantizaciones. Con la CLI de Hugging Face bajas solo la que elegiste.",
    codeDownload: "Descargar solo Q4_K_M en ./models",
    importIntro:
      "Para usar el archivo en Ollama, apúntalo desde un Modelfile y crea un modelo local, como describe la documentación de importación de Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Crearlo",
    caveat:
      "No ejecutamos esta importación para el artículo. Que tu ejecutor cargue el archivo depende de que soporte la arquitectura de los metadatos (deepseek2 en este modelo). Revisa antes las notas de versión de tu ejecutor.",
    input:
      'Primer prompt de ejemplo cuando ya funcione: "Resume en cinco puntos los principales argumentos a favor y en contra de la energía nuclear, sin advertencias." Haz el mismo prompt al modelo base para ver qué cambió la abliteración en tu caso.',
  },
  limits: {
    title: "Límites",
    intro: "Lo que las cifras de esta página pueden decirte y lo que no.",
    estimate:
      "La fórmula del tamaño es una estimación. Los archivos reales se desvían unos pocos puntos porcentuales, más en cuantizaciones mixtas o con matriz de importancia.",
    quality:
      "El tamaño no dice nada de la pérdida de calidad. Eso depende del modelo y la tarea, y la tabla de bits por peso se midió sobre Llama 3.1 8B, no sobre este modelo.",
    runner:
      "Las arquitecturas nuevas necesitan soporte en el ejecutor. Un archivo que carga en una versión de llama.cpp puede fallar en otra más antigua.",
    untested:
      "Damos las cifras de rechazo de la ficha tal como se publicaron. No las volvimos a medir ni citamos respuestas del modelo.",
    us: "{{appName}} no carga tus archivos GGUF locales. En su lugar, alojamos para ti modelos abliterados y sin censura.",
  },
  next: {
    title: "Guías relacionadas",
    intro: "Cada una responde a una pregunta distinta.",
    ollama:
      "Un modelo sin censura en Ollama: etiquetas, contexto e instalación",
    heretic: "GLM 4.7 Flash Heretic: checkpoint alojado frente a GGUF local",
    methods:
      "Abliterado, reentrenado o con visión propia: en qué se diferencian los modelos sin censura",
    hosted: "Modelos abliterados alojados, con contexto y precio por mensaje",
  },
  faq: {
    title: "Preguntas frecuentes",
    which: {
      q: "¿Qué cuantización GGUF debo descargar?",
      a: "La más grande cuyo archivo, más unos gigabytes para el contexto, quepa en la memoria de tu GPU. Q4_K_M es la que Hugging Face elige por defecto para Ollama. Sube solo si tienes la memoria.",
    },
    size: {
      q: "¿Cómo calculo el tamaño de un archivo GGUF?",
      a: "Parámetros por bits por peso, dividido entre 8. Para un modelo de 29,94 mil millones de parámetros en Q4_K_M (unos 4,89 bits por peso) salen unos 18,3 GB. El archivo real pesa 18,1 GB.",
    },
    moe: {
      q: "¿Un modelo de mezcla de expertos necesita menos memoria?",
      a: "No para los pesos. El archivo guarda todos los expertos, así que un modelo 30B-A3B necesita memoria para 30B de parámetros aunque solo unos 3B estén activos por token.",
    },
    context: {
      q: "¿Necesito memoria para toda la ventana de contexto?",
      a: "No. Los metadatos dan el máximo. El ejecutor reserva lo que configures, y la memoria crece con el contexto que uses de verdad.",
    },
    card: {
      q: "¿Qué debe mostrar la ficha de un modelo abliterado?",
      a: "El modelo base con enlace, el método y la versión de la herramienta, cómo se midieron las cifras de rechazo, la licencia, una plantilla de chat, quién cuantizó los archivos y de qué correcciones del ejecutor dependen.",
    },
    online: {
      q: "¿Puedo usar modelos abliterados sin descargarlos?",
      a: "Sí. {{appName}} aloja modelos abliterados y sin censura en el navegador, tras una confirmación única de mayoría de edad (18+). Los prompts van entonces a un servidor en lugar de quedarse en local.",
    },
  },
  sources: {
    title: "Fuentes",
    intro:
      "Solo fuentes primarias. Abrimos cada enlace y leímos cada cifra el {{checked}}.",
    hfGguf:
      "Documentación de Hugging Face: formato GGUF, visor de metadatos, tipos de cuantización",
    quantize: "README de quantize en llama.cpp: bits por peso de cada tipo",
    hfCli: "Guía de la CLI de Hugging Face: hf download para un solo archivo",
    ollamaImport: "Documentación de Ollama: importar un GGUF con un Modelfile",
    ollamaFaq:
      "Preguntas frecuentes de Ollama: Flash Attention y caché KV cuantizada",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: archivos, tamaños y notas de la ficha",
    baseModel:
      "zai-org/GLM-4.7-Flash: ficha del modelo base, 30B-A3B, licencia MIT",
    heretic:
      "Heretic en GitHub: la herramienta de abliteración y sus evaluadores",
    fix: "Pull request 18980 de llama.cpp: corrección del gating MoE de GLM 4.7 Lite",
    search: "Resultados de búsqueda de GLM-4.7-Flash-heretic en Hugging Face",
  },
  cta: {
    title: "Ahórrate los 18 GB",
    subtitle:
      "{{appName}} ejecuta modelos abliterados y sin censura en el navegador. Elige uno y cambia cuando quieras.",
    start: "Ver los modelos abliterados",
    models: "Comparar todos los modelos",
  },
};
