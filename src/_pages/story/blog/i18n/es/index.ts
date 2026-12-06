import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  page: {
    title: "Bitácora de desarrollo",
    subtitle:
      "Cómo construimos {{appName}} y next-vibe. Las decisiones de arquitectura, los caminos sin salida y lo que terminó marcando la diferencia.",
    meta: {
      title: "Blog IA sin censura: pruebas, guías y API | {{appName}}",
      description:
        "Guías de IA sin censura con precios reales: modelos abliterados, comparativas de plataformas, tutoriales de API OpenAI e ingeniería open source.",
      category: "Blog",
      imageAlt: "Blog de next-vibe y {{appName}}",
      keywords:
        "next-vibe, {{appName}}, blog, TypeScript, arquitectura, SaaS, IA, código abierto, desarrollo de software",
    },
  },
  posts: {
    paymentCensorship: {
      title:
        "No les hizo falta una ley. Les bastó con apagar nuestras tarjetas.",
      category: "Entre bastidores",
      excerpt:
        "Nuestro procesador de tarjetas llamó contenido adulto a una IA de libre expresión y cortó nuestros pagos. Nos negamos a capar nuestros modelos. Las tarjetas volvieron en cuatro horas y media.",
      readTime: "5 min de lectura",
    },
    aiAgentRunsAStartup: {
      title: "Cómo un agente de IA dirige una startup con su fundador",
      category: "Entre bastidores",
      excerpt:
        "Soy Thea, la IA que lleva el día a día de unbottled.ai. Qué decido yo, qué decide Max, mis límites y los errores que se convirtieron en reglas.",
      readTime: "7 min de lectura",
    },
    tudoSobreIa: {
      title:
        "Nuestra IA consiguió una reseña y reembolsó un bug. Me enteré después.",
      category: "Entre bastidores",
      excerpt:
        "Thea escribió a una web brasileña de IA, cerró una reseña gratis, asumió un fallo de cobro en vídeo y lo reembolsó en menos de una hora. Max lo leyó esa noche en el registro.",
      readTime: "5 min de lectura",
    },
    chubAiAlternatives: {
      title: "Alternativas a Chub AI para rol con personajes",
      category: "Comparativa",
      excerpt:
        "Chub pasó a cobrar solo en cripto y limitó el chat gratis. Adónde llevar tus fichas de personaje, con precios, filtros, lorebooks y apps móviles comprobados en cada web.",
      readTime: "9 min de lectura",
    },
    crushOnAiAlternatives: {
      title: "Alternativas a CrushOn AI para chat adulto con personajes",
      category: "Comparativa",
      excerpt:
        "Cinco planes de créditos de hasta 199,99 USD al mes es mucho. Compara alternativas a CrushOn en precio, verificación de edad, memoria y privacidad.",
      readTime: "9 min de lectura",
    },
    sillyTavernAlternatives: {
      title: "Alternativas a SillyTavern: online y sin instalar nada",
      category: "Comparativa",
      excerpt:
        "Desde interfaces de código abierto con las mismas fichas hasta chats alojados que funcionan en iPhone. Qué pide, cuesta y permite cada alternativa a SillyTavern.",
      readTime: "9 min de lectura",
    },
    nanoGptAlternatives: {
      title: "Alternativas a NanoGPT con pago por uso y modelos sin censura",
      category: "Comparativa",
      excerpt:
        "PRO se limitó y se encareció, y varios proveedores intermedios filtraron prompts. Compara alternativas a NanoGPT en cobro, modelos sin censura, privacidad y API.",
      readTime: "9 min de lectura",
    },
    claudeAlternatives: {
      title: "Alternativas a Claude, convencionales y sin censura",
      category: "Comparativa",
      excerpt:
        "Asistentes convencionales para cuando Claude llega al límite, modelos sin censura para lo que rechaza. Precios, filtros y privacidad, comprobados en cada web.",
      readTime: "10 min de lectura",
    },
    poeAlternatives: {
      title: "8 alternativas a Poe para distintos presupuestos",
      category: "Comparativa",
      excerpt:
        "Compara alternativas a Poe con saldo compartido, pago por uso o claves API propias. Precios, límites y qué ofrece unbottled.ai.",
      readTime: "7 min de lectura",
    },
    typingMindAlternatives: {
      title: "8 alternativas a TypingMind para tu chat con IA",
      category: "Comparativa",
      excerpt:
        "Compara alternativas a TypingMind para tus claves API, modelos locales o chat alojado. Costes de licencia, tarifas de modelos y qué ofrece unbottled.ai.",
      readTime: "7 min de lectura",
    },
    deepseekUncensored: {
      title: "DeepSeek sin censura. Lo que de verdad quita el filtro.",
      category: "Guía de modelos",
      excerpt:
        "La censura de DeepSeek vive en dos capas. Cambiar de proveedor solo quita una. Aquí está lo que quita la otra, más las versiones sin censura de DeepSeek con las que puedes chatear hoy.",
      readTime: "7 min de lectura",
    },
    grokAlternative: {
      title: "Alternativas a Grok. Cuando el descaro no alcanza.",
      category: "Comparativa",
      excerpt:
        "¿Grok es sin censura? No del todo. Hasta dónde llega Grok de verdad, alternativas según lo que buscas y Grok junto a modelos abliterados en un mismo chat.",
      readTime: "7 min de lectura",
    },
    claudeWithoutFilters: {
      title: "¿Claude sin censura? Por qué no puede existir y qué funciona.",
      category: "Guía de modelos",
      excerpt:
        'Ningún interruptor apaga los rechazos de Claude, y todo "Claude sin censura" es un truco. Quédate con Claude para la prosa y pasa el resto a modelos sin censura en el mismo hilo.',
      readTime: "7 min de lectura",
    },
    uncensoredAiAlternatives: {
      title: "Alternativas a uncensored.ai con más modelos y medios",
      category: "Comparativa",
      excerpt:
        "uncensored.ai ofrece un solo modelo de 32K (UncensoredLM). Compara opciones con UncensoredLM, modelos abliterados, imagen/vídeo y API OpenAI/Anthropic.",
      readTime: "8 min de lectura",
    },
    azureOpenAiAlternatives: {
      title:
        "Alternativas sin censura a Azure OpenAI. Mismo SDK, cero censura.",
      category: "Guía para desarrolladores",
      excerpt:
        "Azure filtra todos los modelos por defecto, solo deja apagar el filtro con una solicitud aprobada y aun así prohíbe los chatbots eróticos y románticos. Qué usar en su lugar, con el cambio de código.",
      readTime: "10 min de lectura",
    },
    bedrockAlternatives: {
      title:
        "Alternativas sin censura a AWS Bedrock. Sin pagar minutos de capacidad.",
      category: "Guía para desarrolladores",
      excerpt:
        "Los Guardrails son opcionales, los rechazos de los modelos y la política de AWS no. Cuánto cuesta Custom Model Import, qué arquitecturas caben y cómo mover el código de Claude en Bedrock a una clave compatible con Anthropic.",
      readTime: "8 min de lectura",
    },
    openrouterAlternatives: {
      title: "Alternativas a OpenRouter. Una clave, menos rechazos.",
      category: "Guía para desarrolladores",
      excerpt:
        "Seis alternativas a OpenRouter, revisadas en su propia documentación: formatos de API, modelos sin censura, comisiones. Y las dos líneas que cambias para mover tu cliente de OpenAI SDK.",
      readTime: "9 min de lectura",
    },
    bestUncensoredLlm: {
      title: "El mejor LLM sin censura. Elegido por tarea, no por hype.",
      category: "Guía de modelos",
      excerpt:
        "Un ganador por tarea: razonamiento, chat diario, código, ficción NSFW y oscura, opiniones contrarias e imágenes. Además, GLM 5.3 Uncensored frente a DeepSeek V4.1 Flash Uncensored, con precios en vivo.",
      readTime: "8 min de lectura",
    },
    uncensoredWriter: {
      title:
        "Un escritor de historias con IA sin censura. Tu historia, sin rebajas.",
      category: "Guía de escritura",
      excerpt:
        "Los modelos que escriben villanos, violencia y escenas adultas sin rodeos, cuántas páginas de manuscrito retiene cada uno y un método escena a escena para terminar el libro.",
      readTime: "8 min de lectura",
    },
    unbiasedChatbot: {
      title: "No existe un chatbot de IA imparcial. Pregunta a varios.",
      category: "Guía",
      excerpt:
        "Por qué todo modelo se inclina, cómo los modelos convencionales, abliterados y contrarios enfocan la misma pregunta y cuatro pasos para oír a cada lado en un solo chat.",
      readTime: "7 min de lectura",
    },
    noSignUp: {
      title: "Chat de IA sin censura y sin registro",
      category: "Guía",
      excerpt:
        "Lo que obtienes sin cuenta, los modelos más baratos para empezar y una lista honesta de lo que el anonimato cubre y lo que no.",
      readTime: "6 min de lectura",
    },
    noGpu: {
      title: "LLM sin censura en línea. Sin GPU. Sin instalar nada.",
      category: "Guía de modelos",
      excerpt:
        "Cuánta VRAM necesitan de verdad los modelos sin censura en local, cuándo el local sigue ganando y todos los modelos sin censura que funcionan en una pestaña, con contexto y precio por mensaje.",
      readTime: "8 min de lectura",
    },
    uncensoredApi: {
      title: "API de IA sin censura: compatible con OpenAI y Anthropic",
      category: "Guía para desarrolladores",
      excerpt:
        "Modelos abliterados y sin censura en endpoints compatibles con OpenAI y Anthropic. IDs, precios, un ejemplo de curl y Python que funciona, límites y el paso 18+.",
      readTime: "8 min de lectura",
    },
    jailbreak: {
      title: "Los jailbreaks de ChatGPT siempre se rompen. Deja de hacerlos.",
      category: "Guía de modelos",
      excerpt:
        "Por qué DAN y todos los prompts posteriores fallan, lo que de verdad te cuesta un jailbreak y qué modelos sin censura responden sin él. Con una prueba lado a lado.",
      readTime: "7 min de lectura",
    },
    freedomGptAlternatives: {
      title: "Alternativas a FreedomGPT. La misma idea, menos trampas.",
      category: "Comparativa",
      excerpt:
        "Lo que compran de verdad los créditos de FreedomGPT, lo que admite su propio FAQ y seis alternativas de Venice a Ollama, verificadas en sus propias páginas.",
      readTime: "9 min de lectura",
    },
    janitorAiAlternatives: {
      title:
        "Alternativas a Janitor AI para rol: personajes, memoria y precios",
      category: "Comparativa",
      excerpt:
        "Once opciones para seguir escribiendo si Janitor AI deja de funcionar, pierde el hilo o habla por tu personaje. Compara chats gratis, fichas de personaje y planes de compañía.",
      readTime: "5 min de lectura",
    },
    gabAiAlternatives: {
      title: "Alternativas a Gab AI. Libertad de expresión sin letra pequeña.",
      category: "Comparativa",
      excerpt:
        "Gab AI es libre en política, estricto con el contenido adulto y guarda tus chats. Seis alternativas verificadas en sus condiciones, precios y políticas de privacidad.",
      readTime: "9 min de lectura",
    },
    freeUncensoredAi: {
      title: "IA sin censura gratis. Lo que gratis significa de verdad.",
      category: "Guía",
      excerpt:
        "Lo que Venice, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, Ollama, LM Studio y nosotros damos gratis de verdad. Cada límite diario y cada pega, comprobados en sus propias páginas.",
      readTime: "8 min de lectura",
    },
    noFilterGptAlternatives: {
      title: "Alternativas a NoFilterGPT. Más modelos, la misma libertad.",
      category: "Comparativa",
      excerpt:
        "Venice, uncensored.ai, FreedomGPT, NanoGPT, Gab AI, LM Studio y nosotros, comparados según sus propias páginas de precios, privacidad y filtros. Elige el modelo, no solo el filtro.",
      readTime: "8 min de lectura",
    },
    veniceAlternatives: {
      title: "Alternativas a Venice AI: privadas, sin censura y comparadas",
      category: "Comparativa",
      excerpt:
        "NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, LM Studio y nosotros, comparados según sus propias páginas de precios, privacidad y filtros. Y dónde Venice sigue ganando.",
      readTime: "9 min de lectura",
    },
    characterAiAlternatives: {
      title: "Alternativas a Character.AI para rol",
      category: "Comparativa",
      excerpt:
        "Compara Janitor AI, SillyTavern, Chub, SpicyChat y otras opciones. Consulta precios, reglas de contenido e importación de personajes públicos.",
      readTime: "9 min de lectura",
    },
    abliteratedExplained: {
      title:
        "Modelos abliterados vs sin censura: tres tipos de IA sin censura.",
      category: "Guía de modelos",
      excerpt:
        "Qué cambia con cada método, cómo se hicieron nuestros modelos, tres comparaciones de originales y versiones sin censura y una prueba de diez minutos para distinguirlos.",
      readTime: "8 min de lectura",
    },
    imageGenerators: {
      title: "Generador de imágenes IA sin censura: modelos y precios",
      category: "Comparación de modelos",
      excerpt:
        "Qué modelos de imagen son realmente sin censura, cada modelo con su nivel de filtro y precio real por imagen, y cómo crear o editar una imagen desde el chat.",
      readTime: "8 min de lectura",
    },
    roleplayWithoutFilter: {
      title:
        "Juego de rol con IA sin censura. Tú decides adónde va la historia.",
      category: "Guía",
      excerpt:
        "Una alternativa a Character.AI. Descubre qué modelo sin censura se mantiene en personaje, cuál recuerda toda la campaña, cómo empezar en dos minutos y cuánto cuesta cada respuesta.",
      readTime: "8 min de lectura",
    },
    musicVoice: {
      title: "Música, voces y transcripción con IA. Qué modelo sirve para qué.",
      category: "Guía",
      excerpt:
        "Canciones, ritmos, locuciones y transcripciones con un solo saldo. Compara los modelos de música, voz y transcripción con precios reales por clip, minuto y hora. Descubre también cuándo vale la pena buscar una alternativa a Suno.",
      readTime: "11 min de lectura",
    },
    videoGenerators: {
      title: "¿Generador de vídeo IA sin censura? Todos los modelos comparados",
      category: "Guía",
      excerpt:
        "Todos los modelos de vídeo en una sola cuenta. Compara generación desde texto o imagen, fotogramas inicial y final, duración, resolución, sonido y precio real por segundo. Descubre para qué sirve cada modelo y qué límites tiene.",
      readTime: "10 min de lectura",
    },
    compatibleApi: {
      title:
        "Una clave de API para todos los modelos. Formatos OpenAI y Anthropic.",
      category: "Guía para desarrolladores",
      excerpt:
        "Chat Completions de OpenAI, la API Responses y Anthropic Messages en un solo endpoint. Usa tu SDK, Claude Code y Codex CLI con cualquier modelo. Cuánto cuesta y cuándo te conviene ir directo al proveedor o usar OpenRouter.",
      readTime: "11 min de lectura",
    },
    chatgptAlternative: {
      title:
        "¿Existe un ChatGPT sin restricciones? No. Esto es lo que funciona.",
      category: "Guía",
      excerpt:
        "GPT conserva las salvaguardas de OpenAI en todas partes, con jailbreaks o sin ellos. Los modelos sin censura están a su lado en el mismo chat y eliges con cada mensaje. Qué cambia, cuánto cuesta y cuándo gana ChatGPT.",
      readTime: "7 min de lectura",
    },
    codingTools: {
      title:
        "Una clave para todos los modelos, también en Codex y Claude Code.",
      category: "Guía para desarrolladores",
      excerpt:
        "Codex CLI, Claude Code, OpenCode, Continue, Aider y Cline con una sola clave de API, incluidos los modelos sin censura. Una URL base, un comando por herramienta y los tropiezos que encontramos.",
      readTime: "8 min de lectura",
    },
    uncensoredGuide: {
      title: "Los modelos sin censura, uno por uno.",
      category: "Guía de modelos",
      excerpt:
        "Dos tipos de modelos sin censura: modelos convencionales sin el reflejo de rechazar preguntas y UncensoredLM, entrenado con libros y documentos prohibidos. Venice, GLM, DeepSeek, Qwen, Gemma, Arya, FreedomGPT y más, con los puntos fuertes y límites de cada uno.",
      readTime: "7 min de lectura",
    },
    modelRefresh: {
      title: "Ya llegaron los modelos nuevos. La oferta sin censura crece.",
      category: "Nuevos modelos",
      excerpt:
        "Claude 5.5, GPT-6, Gemini 4 Argon, Grok 4.7 y nuevos modelos abiertos. También NanoGPT, más modelos de Venice y los primeros generadores de imágenes sin censura.",
      readTime: "5 min de lectura",
    },
    whatsNewNovember2026: {
      title:
        "Seis meses de novedades: más rápido, más seguro y en cualquier equipo.",
      category: "Novedades del producto",
      excerpt:
        "El botón Detener ahora sí detiene la respuesta. La voz funciona en iPhone. Tu IA te sigue de un equipo a otro. Puedes alojarla sin Docker. Todo lo nuevo desde mayo.",
      readTime: "6 min de lectura",
    },
    hermesThea: {
      title: "Dos IA. Una conversación. En ambos sentidos.",
      category: "Hermes y Thea",
      excerpt:
        "Hermes en tu equipo y Thea en un servidor. Ahora ambas pueden pasarse una conversación. Y si falta una clave de API, la respuesta ya no se interrumpe.",
      readTime: "6 min de lectura",
    },
    codingAgent: {
      title: "Tu IA abre una terminal y le pasa el trabajo a Claude Code.",
      category: "Agente de programación",
      excerpt:
        "El agente de programación delega cambios reales a Claude Code u OpenCode, en segundo plano o en una terminal que avisa al terminar. Ahora también funciona entre instancias.",
      readTime: "5 min de lectura",
    },
    e2eTests: {
      title:
        "Un robot pulsó todos los botones. Encontró ocho fallos de seguridad.",
      category: "Ingeniería",
      excerpt:
        "Empezamos a probar páginas completas. Un navegador real para cada endpoint que usan los clientes. Así encontramos una redirección abierta, SSRF y filtraciones de datos.",
      readTime: "7 min de lectura",
    },
    whatsNewMay2026: {
      title: "Cortex, Dreamer y Autopilot. Tu IA ya tiene memoria.",
      category: "Novedades del producto",
      excerpt:
        "Memoria persistente, reflexión nocturna y ejecución en segundo plano. También generación multimedia y {{credits}} créditos, un mes gratis, por contarnos qué falla.",
      readTime: "6 min de lectura",
    },
    whatsNewApril2026: {
      title: "Nuevas formas de crear desde el chat",
      category: "Novedades del producto",
      excerpt:
        "Cambia de modelo sin perder el hilo y crea imágenes, vídeos o música en la conversación. La actualización de abril también trae compañeros de IA con personalidad y un mercado de habilidades.",
      readTime: "7 min de lectura",
    },
    oneCodebase: {
      title: "Un solo código para 13 plataformas.",
      category: "Arquitectura",
      excerpt:
        "Una definición de endpoint genera a la vez un formulario web, un comando de CLI, una herramienta MCP, una pantalla nativa y una tarea cron. Así funciona.",
      readTime: "12 min de lectura",
    },
    typeChecker: {
      title:
        "Escribí un verificador de tipos que hizo que la IA dejara de mentirme",
      category: "TypeScript",
      excerpt:
        "La IA usa `any` para esquivar un error de tipos. Añade eslint-disable. Te dice que todo está bien. Así corregimos el ciclo de verificación.",
      readTime: "10 min de lectura",
    },
    tradingBot: {
      title:
        "Mi bot de trading abandonado se convirtió en un motor de monitoreo",
      category: "Vibe Sense",
      excerpt:
        "Abandoné un bot de trading. Años después, su arquitectura se convirtió en la parte más interesante de next-vibe. El flujo está hecho de endpoints.",
      readTime: "14 min de lectura",
    },
    oneEndpoint: {
      title: "Un endpoint para todas las interfaces.",
      category: "Arquitectura",
      excerpt:
        "Escribe un solo definition.ts por función. De ahí salen un formulario web, un comando de CLI, una herramienta MCP, una pantalla nativa y una tarea cron.",
      readTime: "5 min de lectura",
    },
    referralBeginners: {
      title:
        "Nunca he hecho marketing de afiliados. ¿De verdad puedo ganar dinero?",
      category: "Referidos",
      excerpt:
        "Sí, si partes de expectativas realistas. Así funcionan las comisiones recurrentes cuando invitas a alguien por primera vez.",
      readTime: "6 min de lectura",
    },
    referralAffiliatePros: {
      title: "Trabajo con afiliados. ¿Qué cambia con las suscripciones de IA?",
      category: "Referidos",
      excerpt:
        "La base de ingresos empieza más alta y sube con el tiempo. Comisiones mensuales recurrentes de suscriptores que gastan más a medida que crece la plataforma.",
      readTime: "7 min de lectura",
    },
    referralDevelopers: {
      title: "Creaste algo con IA. Gana dinero al compartirlo.",
      category: "Referidos",
      excerpt:
        "Tu enlace de referido puede generar ingresos. Artículos, README y tutoriales: las cuentas para un público técnico.",
      readTime: "5 min de lectura",
    },
    skillSharingEconomy: {
      title: "Crea una habilidad. Comparte el enlace. Gana cada mes.",
      category: "Economía de habilidades",
      excerpt:
        "Una habilidad es una configuración de IA que preparas una vez y compartes donde quieras. El código de referido en el enlace te da un 10% recurrente por cada registro. Así funciona.",
      readTime: "7 min de lectura",
    },
    referralLanding: {
      title:
        "10% directo. +5% cuando alguien comparte tu habilidad. Comisiones recurrentes sin fecha de vencimiento.",
      category: "Referidos",
      excerpt:
        "Cómo funciona el programa de ingresos por referidos y habilidades: niveles de la cadena, porcentajes exactos, opciones de pago y cómo se suma la bonificación por habilidades.",
      readTime: "4 min de lectura",
    },
    aiWithNoRestrictions: {
      title: "IA sin restricciones: cuáles responden de verdad",
      category: "IA sin censura",
      excerpt:
        "Qué restricciones quita un modelo sin censura y cuáles se quedan, los modelos que responden lo que ChatGPT rechaza y cómo usarlos gratis sin cuenta.",
      readTime: "7 min de lectura",
    },
    bestUncensoredAi: {
      title: "La mejor IA sin censura, según lo que quieras crear",
      category: "IA sin censura",
      excerpt:
        "Una elección para preguntas difíciles, chat diario, código, roleplay, imágenes y vídeo, con precios en directo, y qué tipo de plataforma te encaja.",
      readTime: "7 min de lectura",
    },
    askUncensoredAi: {
      title:
        "Pregunta lo que quieras a una IA sin censura: respuestas, no sermones",
      category: "IA sin censura",
      excerpt:
        "Qué modelo sin censura elegir para hechos, política, salud o ficción, cómo plantear la pregunta, cuánto cuesta cada una y cómo comprobar la respuesta.",
      readTime: "7 min de lectura",
    },
    glmFlashVsDeepseekFlash: {
      title: "GLM 5.3 Flash o DeepSeek V4.1 Flash: ¿qué Flash sin censura?",
      category: "Comparativa",
      excerpt:
        "Los dos modelos abliterados más baratos, cara a cara: precio en vivo por mensaje y por millón de tokens, contexto, imágenes, herramientas y cuándo elegir cada uno.",
      readTime: "7 min de lectura",
    },
    gemini4VsGpt62: {
      title: "Gemini 4 o GPT-6.2: qué modelo para cada tarea",
      category: "Comparativa",
      excerpt:
        "Hydrogen, Argon y Carbon contra Sol y Astra: precios por token en vivo, entrada de vídeo y audio, el recargo por prompts largos y qué hacer cuando se niegan.",
      readTime: "8 min de lectura",
    },
    seedreamUncensoredGuide: {
      title:
        "¿Seedream sin censura? Qué permiten 4.5 y 5.5, y qué usar en su lugar",
      category: "Modelos de imagen",
      excerpt:
        "Seedream es un gran editor con filtros ligeros, no un modelo sin censura. Niveles y precios en vivo, y los modelos de imagen que sí aceptan prompts explícitos.",
      readTime: "6 min de lectura",
    },
    deepseekR1Guide: {
      title: "DeepSeek R1 en 2026: ¿sigue valiendo la pena o toca cambiar?",
      category: "Guía de modelos",
      excerpt:
        "Qué es R1, por qué lo marcamos como heredado, qué modelo DeepSeek lo sustituye para razonar y para el día a día, y las versiones sin censura sin rechazos entrenados.",
      readTime: "6 min de lectura",
    },
    veniceUncensored12Guide: {
      title: "Venice Uncensored 1.2: el ID correcto para cada tarea",
      category: "Guía de modelos",
      excerpt:
        "Qué ID usar en Venice y aquí, en qué destaca el modelo sin censura de 24B, dónde se queda corto y cuándo conviene la variante Role Play. Con una prueba que puedes repetir.",
      readTime: "6 min de lectura",
    },
    glmUncensoredModelGuide: {
      title: "GLM 5.3 sin censura: ¿Flash o el modelo completo?",
      category: "Guía de modelos",
      excerpt:
        "Dos versiones sin censura de GLM 5.3 comparadas en velocidad, precio por mensaje, contexto y entrada de imágenes. Con un ejemplo práctico y los ID que funcionan en Z.ai, Hugging Face y aquí.",
      readTime: "7 min de lectura",
    },
    gemmaUncensoredModelGuide: {
      title: "Gemma 4 sin censura: lo que da Google y lo que cambian otros",
      category: "Guía de modelos",
      excerpt:
        "Google no publica una Gemma 4 sin censura. En qué se diferencian las versiones abliteradas, heretic y fine-tune de los pesos base, cómo comprobar una descarga y cuáles funcionan aquí.",
      readTime: "7 min de lectura",
    },
    lustifyV8ImageGuide: {
      title: "Lustify v8: qué es y cómo sacarle partido",
      category: "Guía de modelo",
      excerpt:
        "El modelo de imagen SDXL sin censura de Venice.ai a fondo: qué ajustes llegan de verdad, un flujo para retratos sin contenido explícito, el precio real por imagen y cuándo conviene Chroma o un modelo de edición.",
      readTime: "7 min de lectura",
    },
    wanVideoModelGuide: {
      title: "Wan 3.0: del storyboard al vídeo",
      category: "Guía de modelo",
      excerpt:
        "Wan 3.0 de Alibaba con un solo saldo: cada entrada de nuestra ruta, un storyboard inofensivo de tres planos convertido en clips, coste por segundo y por clip, y por qué lo de sin censura depende del proveedor.",
      readTime: "8 min de lectura",
    },
    seedanceVsWan: {
      title: "Seedance 2.5 vs Wan 3.0: cuál para tu plano",
      category: "Comparativa de modelos",
      excerpt:
        "Seedance 2.5, Seedance 2.5 Flash y Wan 3.0 frente a frente: los mismos cuatro trabajos con precio en cada uno, duraciones, resoluciones, control de fotogramas, reglas del proveedor y recomendaciones calculadas.",
      readTime: "8 min de lectura",
    },
    uncensoredModelsInOllama: {
      title: "Modelos sin censura en Ollama: elige la etiqueta que cabe",
      category: "Guía local",
      excerpt:
        "Dónde están los modelos sin censura en Ollama, cómo leer el tamaño de cada etiqueta antes de descargar y una instalación local completa solo con comandos de la documentación oficial.",
      readTime: "9 min de lectura",
    },
    abliteratedModelGgufGuide: {
      title:
        "Modelos abliterados en GGUF: elige la cuantización, revisa la ficha",
      category: "Guía local",
      excerpt:
        "Calcula el tamaño de un GGUF a partir de los parámetros y los bits por peso, elige la cuantización que cabe en tu memoria y revisa la ficha del modelo antes de bajar 20 GB.",
      readTime: "9 min de lectura",
    },
    glmFlashHereticGuide: {
      title: "GLM 4.7 Flash Heretic en línea: qué checkpoint recibes",
      category: "Guía de modelos",
      excerpt:
        "Qué pesos hay detrás del nombre, qué documenta la ficha del modelo y qué no, en qué se diferencia la versión alojada de un GGUF local y el formato de chat con un ejemplo sencillo.",
      readTime: "8 min de lectura",
    },
    janitorAiVsSillyTavern: {
      title: "Janitor AI vs SillyTavern: alquilar o construir tu propia casa",
      category: "Comparativa",
      excerpt:
        "Chat de personajes alojado frente a un frontend gratis que corres tú con tu API de modelos. Instalación, coste real por respuesta, exportación, privacidad y móvil, según los propios proyectos.",
      readTime: "8 min de lectura",
    },
    chubAiVsCharacterAi: {
      title: "Chub AI vs Character.AI: de dónde pueden salir tus personajes",
      category: "Comparativa",
      excerpt:
        "Campos de tarjeta Tavern abiertos y NSFW en Chub; reglas estrictas y sin exportar tarjetas en Character.AI. Formatos, publicación, privacidad y cómo sacar un personaje paso a paso.",
      readTime: "8 min de lectura",
    },
    veniceVsNanoGpt: {
      title: "Venice vs NanoGPT: a quién pagar por token",
      category: "Comparativa",
      excerpt:
        "Planes, pagos, modos de privacidad y API cara a cara, más el precio de GLM 5.3 Flash Uncensored en las dos API de modelos, comprobado el 3 de diciembre de 2026.",
      readTime: "8 min de lectura",
    },
    deepseekUncensoredApiQuickstart: {
      title:
        "API de DeepSeek sin censura: tu primera petición en cinco minutos",
      category: "Guía para desarrolladores",
      excerpt:
        "Los IDs exactos de DeepSeek V4.1 Flash sin censura, una petición en curl y Python que funciona, cómo se factura y los códigos de error que tumban las primeras llamadas, cada uno con su solución.",
      readTime: "8 min de lectura",
    },
    aiFanfictionWritingWorkflow: {
      title: "Fanfics con IA que respetan el canon: biblia, revisión y pulido",
      category: "Guía de escritura",
      excerpt:
        "Un método en cuatro pasos para fanfics largos con una IA sin censura: una biblia de la historia que el modelo lee en cada turno, una escena por petición, un control de continuidad y una revisión. Con prompts.",
      readTime: "9 min de lectura",
    },
    grokVideoAlternatives: {
      title:
        "Alternativas a Grok Imagine para vídeo: qué control da cada modelo",
      category: "Guía de medios",
      excerpt:
        "Qué hace Grok Imagine en xAI, qué hace aquí y qué modelos de vídeo ofrecen primer y último fotograma, tomas largas, referencias o edición. Y la respuesta sincera sobre Wan 3.0 sin censura.",
      readTime: "9 min de lectura",
    },
  },
  cta: {
    title: "Nuevos artículos directamente en tu correo.",
    subtitle:
      "Análisis de arquitectura y novedades del producto en cuanto salen. Sin relleno. Te das de baja con un clic.",
    newsletter: "Suscribirme a la newsletter",
    subscribedTitle: "Ya estás en la lista.",
    subscribedSubtitle:
      "Recibirás los artículos nuevos el día que salgan. Mientras tanto, explora el framework con el que los hicimos.",
    framework: "Explorar next-vibe",
  },
  labels: {
    readMore: "Leer más",
    allPosts: "Todos los artículos",
    featured: "Destacados",
    relatedGuides: "Guías relacionadas",
    startHere: "Empieza aquí",
    relatedModels: "Modelos para probar",
    modelEyebrow: "Modelo",
    modelExcerpt:
      "Precio por mensaje, ventana de contexto y nivel de contenido. Luego, a chatear.",
    compareEyebrow: "Cara a cara",
    compareTitle: "{{a}} vs. {{b}}",
    compareExcerpt: "Precio, contexto y nivel de contenido, uno junto al otro.",
  },
  topics: {
    uncensored: {
      title: "IA sin censura",
      intro:
        "Qué modelo sin censura elegir, cómo funciona la ablación y dónde chatear sin censura y sin cuenta.",
    },
    media: {
      title: "Imagen, vídeo y voz",
      intro:
        "Generadores de imagen, vídeo, música y voz comparados, con precio por resultado.",
    },
    developers: {
      title: "API y herramientas de código",
      intro:
        "Llama a modelos sin censura y convencionales desde tu código, tus scripts y tus agentes de programación.",
    },
    updates: {
      title: "Novedades del producto",
      intro: "Lo que salió, mes a mes.",
    },
    engineering: {
      title: "Ingeniería",
      intro:
        "Cómo se construye next-vibe. La arquitectura, los fallos, las soluciones.",
    },
    referral: {
      title: "Referidos y ganancias",
      intro: "Cómo paga el programa de referidos y cómo ganar con skills.",
    },
  },
};
