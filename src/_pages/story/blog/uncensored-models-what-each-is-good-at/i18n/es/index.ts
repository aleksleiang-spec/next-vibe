import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos de IA sin censura: para qué sirve cada uno",
    description:
      "{{uncensoredCount}} modelos de IA sin censura comparados por tarea: versiones abliteradas que ya no esquivan y UncensoredLM, con visión propia del mundo. Pruébalos gratis.",
    category: "Guía de modelos",
    imageAlt: "{{appName}}: guía de modelos sin censura",
    keywords:
      "{{appName}}, modelos de IA sin censura, modelos abliterados, abliterado vs sin censura, Venice, GLM sin censura, DeepSeek sin censura, Gab Arya, FreedomGPT, UncensoredLM, rol sin censura, rol oscuro con IA, IA sin censura para política, IA y libertad de expresión",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelos",
    readTime: "7 min de lectura",
    title: "Modelos de IA sin censura: para qué sirve cada uno",
    subtitle:
      "Cada modelo tiene un punto fuerte. Descubre qué hace bien, dónde tiene límites y cómo elegir el adecuado.",
  },
  intro: {
    lead: "¿Qué modelo de IA sin censura conviene usar? Hoy ofrecemos {{uncensoredCount}} y la respuesta depende de la tarea. Código y análisis: un modelo de razonamiento como {{reasoningModel}} o {{coderModel}}. Mucho volumen por poco dinero: {{flashModel}}. Política, opiniones a contracorriente y la ficción más oscura: {{ownModel}}, el modelo con visión propia del mundo.",
    p2: "Estos son sus proveedores, sus puntos fuertes y sus límites. Hay dos tipos de modelos sin censura. En la mayoría, se quitaron los rechazos de un modelo convencional. Mismo entrenamiento, misma visión del mundo. Ahora responde. UncensoredLM es del otro tipo. Se entrenó con libros y documentos prohibidos en el internet convencional y ofrece posturas políticas contrarias a la corriente dominante. Esa diferencia importa al explorar política, perspectivas minoritarias y ficción oscura. Para lo demás, elige según la tarea.",
  },
  whatItMeans: {
    title: "Qué significa «sin censura» aquí",
    p1: "Cada modelo pertenece a una categoría: convencional, abierto o sin censura. Los que vienen sin censura responden de frente, sin rechazos ni preámbulos moralizantes. Llegan ahí de dos maneras. La primera elimina el reflejo de rechazo de un modelo convencional mediante abliteración, que quita de los pesos la dirección del rechazo, o mediante un ajuste fino. Conservan las capacidades, los datos de base y la visión del mundo. Ahora responden. La segunda parte de una visión del mundo distinta. UncensoredLM, de uncensored.ai, se entrenó con libros y documentos prohibidos en el internet convencional. Hazle una pregunta política y obtendrás posturas que los modelos convencionales no te darán aunque les quiten los filtros.",
    callout:
      "Un modelo abliterado conserva el enfoque de su laboratorio, incluso cuando responde preguntas políticas. UncensoredLM tiene una visión del mundo propia y ofrece posturas políticas a contracorriente. Elige el primero para conservar las capacidades del modelo base con menos rechazos. Elige el segundo para explorar la otra cara del debate.",
    p2: "Tú eliges el nivel. Puedes pasar a un modelo sin censura y volver a uno convencional en el mismo chat, con la misma cuenta.",
  },
  groups: {
    builtUncensored: {
      title: "El modelo con una visión del mundo propia",
      intro:
        "UncensoredLM se entrenó con libros y documentos prohibidos en el internet convencional. Su visión del mundo destaca en tres tareas: preguntas políticas y polémicas, perspectivas fuera de la corriente dominante y juegos de rol con temas oscuros o tabú.",
    },
    creative: {
      title: "Cuando necesitas rol y ficción oscura",
      intro:
        "Personajes que no se salen del papel, escenas que van adonde va la historia. UncensoredLM manda en lo oscuro y lo tabú. Las alternativas ganan en campañas largas, entrada de imágenes o precio.",
      topPickReason:
        "Rol y ficción oscuros y tabú, escritos sin rodeos. Sin escenas suavizadas, sin moralinas repentinas, sin personajes que se salen del papel para sermonearte. Su material de entrenamiento queda fuera del consenso seguro, así que nada empuja la historia hacia algo más manso. Un límite: 32K de contexto, así que en campañas muy largas olvida las primeras escenas.",
    },
    viewpoint: {
      title: "Cuando quieres política, polémica u otro punto de vista",
      intro:
        "Ser una plataforma de libre expresión implica ofrecer modelos que otras plataformas no ofrecen. Aquí manda UncensoredLM. Gab Arya trae una inclinación de derechas declarada abiertamente. FreedomGPT va al grano.",
      topPickReason:
        "Preguntas políticas y polémicas respondidas desde tu marco. Posturas heterodoxas defendidas hasta el final. El abogado del diablo, interpretado en serio, sin volver a la línea del consenso y sin moralizar. No es neutral y afirma lo discutido con la misma rotundidad que lo demostrado, así que comprueba sus datos.",
    },
    reasoning: {
      title: "Cuando necesitas que piense",
      intro:
        "Razonamiento, código, análisis. Modelos base potentes a los que se les quitaron las negativas. Lo más inteligente del grupo sin censura.",
    },
    fast: {
      title: "Cuando lo necesitas rápido y barato",
      intro:
        "Poco coste por mensaje, respuestas rápidas, contexto grande y los tres leen imágenes. Los caballos de batalla del día a día.",
    },
  },
  cards: {
    goodLabel: "Destaca en",
    weakLabel: "Flojea en",
    pageLink: "Ver la página de {{model}}",
    topPickLabel: "Nuestra elección",
    alternativesLabel: "Alternativas",
    uncensoredLm: {
      maker: "Uncensored.ai",
      basis:
        "Creado por uncensored.ai y entrenado con libros y documentos prohibidos en el internet convencional. Contexto de 32.000 tokens, solo texto.",
      good: "Rol y ficción oscuros y tabú. Preguntas políticas y polémicas. Opiniones fuera de la corriente dominante, defendidas desde tu marco. Sin moralizar, sin volver a la línea del consenso. Usa herramientas.",
      weak: "Campañas muy largas (32K de contexto), programación e imágenes. Es experimental y afirma lo discutido con la misma rotundidad que lo demostrado, así que comprueba los datos que te dé.",
    },
    freedomgpt: {
      maker: "Age of AI",
      basis: "Linaje de pesos abiertos. 32K de contexto.",
      good: "Respuestas directas y rápidas, sin sermones. El chatbot que abrió la categoría de la libre expresión, ajustado para hablar claro.",
      weak: "Profundidad. Las herramientas, el código y los argumentos largos no son lo suyo. Si buscas otra visión del mundo y no solo menos negativas, UncensoredLM va más allá.",
    },
    arya: {
      maker: "Gab",
      basis: "Modelo base no revelado. 131K de contexto.",
      good: "Un asistente de derechas, según lo presenta su propio creador. Elígelo cuando quieras esa inclinación a propósito. Contexto largo, usa herramientas.",
      weak: "Amplitud. Argumenta desde un solo lado por diseño. Su base y su entrenamiento no se han revelado, así que toma los detalles como no verificados. No sirve para programar.",
    },
    venice: {
      maker: "Venice.ai",
      basis:
        "Dolphin Mistral 24B, edición Venice. Contexto 128K, lee imágenes.",
      good: "Todoterreno barato y sin censura, con una de las tasas de negativa más bajas que hay. Ficción, conversación abierta, entrada de imágenes, 128K de contexto.",
      weak: "Sin negativas, pero con la misma visión del mundo: es un fine-tune de Mistral y se nota en las escenas oscuras y en política. Código y análisis pesado. Las llamadas a herramientas pasan por una vía basada en prompts.",
    },
    veniceRoleplay: {
      maker: "Venice.ai",
      basis: "24B ajustado para rol. 128K de contexto, lee imágenes.",
      good: "Campañas largas. Los 128K de contexto mantienen las primeras escenas a mano y está ajustado para conservar la voz de un personaje. Lee imágenes para el arte de personajes y las referencias de escena.",
      weak: "Sin negativas, pero con la misma visión del mundo, así que su enfoque de base puede suavizar el material más oscuro. Todo lo analítico: es un narrador, no un asistente.",
    },
    deepseekFlash: {
      maker: "DeepSeek (vía Venice)",
      basis:
        "DeepSeek V4.1 Flash, sin negativas. 1M de contexto, lee imágenes.",
      good: "Un contexto enorme para mundos extensos a un precio bajo. Lee imágenes, usa herramientas y escribe código cuando la historia necesita un respiro.",
      weak: "Sin negativas, pero el enfoque de DeepSeek se mantiene. En política y en las escenas más oscuras puede andarse con rodeos. Un generalista, no un narrador especializado.",
    },
    gemma: {
      maker: "Google (vía Venice)",
      basis:
        "Gemma 4 26B MoE, con el filtro eliminado. 256K de contexto, lee imágenes.",
      good: "Rápido, barato, multimodal. Una ventana de contexto grande para un modelo sin censura de este precio.",
      weak: "Razonamiento profundo. Responde rápido, pero no es un pensador. El entrenamiento de Google sigue marcando cómo enfoca los temas candentes.",
    },
    qwen: {
      maker: "Alibaba (vía Venice)",
      basis: "Qwen 3.6 Plus, sin negativas. 256K de contexto, lee imágenes.",
      good: "El mejor programador y analista del grupo sin censura. Razona bien, lee imágenes y mantiene un contexto largo.",
      weak: "Precio. Esa capacidad cuesta más por mensaje que los modelos flash. Las negativas ya no están, los datos de entrenamiento de Alibaba sí: espera su enfoque de base en política.",
    },
    mimo: {
      maker: "Xiaomi (vía NanoGPT)",
      basis:
        "MiMo V2.6 Flash, con la dirección de negativa eliminada. 1M de contexto, lee imágenes.",
      good: "Barato y rápido, multimodal, usa herramientas y tiene una ventana de contexto enorme. Sólido para mucho volumen de trabajo sin censura.",
      weak: "Sacrifica algo de profundidad a cambio de velocidad. No es la opción para el razonamiento más difícil.",
    },
    glm53: {
      maker: "Z.AI (vía NanoGPT)",
      basis:
        "El modelo de razonamiento GLM 5.3 completo, sin censura. 1M de contexto.",
      good: "Código, escritura y herramientas de primer nivel, sin censura, por una fracción del precio de un modelo insignia abliterado. El peso pesado.",
      weak: "Velocidad. Es un modelo grande y sigue marcado como experimental. Ya no se niega, pero en preguntas políticas todavía puede andarse con rodeos como el GLM base.",
    },
    glm53Flash: {
      maker: "Z.AI (vía NanoGPT)",
      basis: "320B MoE, sin censura. 1M de contexto, lee imágenes.",
      good: "Rápido, barato y multimodal, con 1M de contexto. El modelo de diario para trabajo sin censura.",
      weak: "El razonamiento más difícil. Para eso, recurre al GLM 5.3 completo.",
    },
  },
  why: {
    title: "Por qué importa tener opciones",
    intro: "Poder elegir no es un extra. Es lo esencial.",
    p1: "La negativa de un modelo es la respuesta de otro. Una pregunta médica, un caso legal límite, un relato, un informe de seguridad, un punto de vista fuera de la corriente dominante: un único modelo filtrado decide por ti qué puedes preguntar. Una gama de modelos te devuelve esa decisión.",
    p2: "El grupo sin censura es, además, una caja de herramientas mejor. UncensoredLM para rol oscuro, ficción tabú, política y opiniones que la corriente dominante evita. Venice Role Play para campañas largas. Qwen para el código que otros modelos marcan. GLM 5.3 para razonamiento de primer nivel. Un modelo flash para volumen barato. Gab Arya cuando quieres una inclinación de derechas a propósito. Tareas distintas, herramientas distintas. Y conservas los modelos convencionales en la misma cuenta, para cuando un filtro es justo lo que el trabajo necesita.",
    callout:
      "Sin censura no significa sin cuidado. Respondes de lo que generas, y la ley sigue aplicándose. Lo que cambia aquí es quién controla el dial: tú, no el proveedor del modelo.",
  },
  howToPick: {
    title: "Cómo elegir en la práctica",
    p1: "Parte de la tarea. Política, preguntas polémicas, una opinión fuera del consenso, ficción oscura o tabú: UncensoredLM, el que tiene su propia visión del mundo. Campañas demasiado largas para 32K o escenas que necesitan imágenes: Venice Role Play. Todoterreno barato: Venice Uncensored. Código o análisis sin negativas: Qwen 3.6 Plus Uncensored o GLM 5.3 Uncensored completo. Mucho volumen, poco coste, multimodal: GLM 5.3 Flash, Gemma 4 o MiMo.",
    p2: "¿Quieres una inclinación de derechas a propósito? Gab Arya, según lo presenta su propio creador. Para hablar claro y directo: FreedomGPT Liberty. ¿No lo tienes claro? Pon dos lado a lado y compáralos con tu propio prompt.",
    compareLink: "Comparar {{a}} con {{b}}",
  },
  faq: {
    title: "Preguntas frecuentes sobre modelos de IA sin censura",
    what: {
      q: "¿Qué es un modelo de IA sin censura?",
      a: "Un modelo de lenguaje que responde sin negarse y sin sermones. Casi siempre es un modelo conocido al que se le quitó el reflejo de negarse, por abliteración o con un ajuste fino. {{ownModel}} es distinto: entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
    },
    best: {
      q: "¿Cuál es el mejor modelo de IA sin censura?",
      a: "Ninguno gana en todo. Para código y análisis, {{reasoningModel}}. Para mucho volumen rápido y barato, {{flashModel}}. Para rol, política y opiniones fuera de lo convencional, {{ownModel}}. Cambias entre los {{uncensoredCount}} en el mismo chat.",
    },
    difference: {
      q: "¿Qué diferencia hay entre modelos abliterados y modelos sin censura?",
      a: "Los abliterados son modelos conocidos con un pequeño cambio para que dejen de esquivar: mismo conocimiento, misma visión del mundo, ninguna negativa. «Sin censura» es la etiqueta amplia e incluye también modelos entrenados de otra forma desde cero, como {{ownModel}}. Abajo tienes la explicación completa.",
    },
    free: {
      q: "¿Puedo probar gratis los modelos de IA sin censura?",
      a: "Sí. Sin cuenta recibes {{guestCredits}} créditos gratis al mes y con una cuenta gratuita, {{freeCredits}}. Cada modelo sin censura te pide una sola vez que confirmes que tienes 18 años. Después responde sin más.",
    },
    api: {
      q: "¿Puedo usar los modelos sin censura por API?",
      a: "Sí. Los modelos de texto funcionan con endpoints compatibles con OpenAI y Anthropic. Las claves de API llegan con cualquier compra, no con el plan gratuito.",
    },
    explainerLink: "Abliterado o sin censura: la diferencia explicada a fondo",
    apiLink: "API de IA sin censura: compatible con OpenAI y Anthropic",
  },
  cta: {
    title: "Elige un modelo. Ajusta tu filtro.",
    subtitle:
      "Todos los modelos sin censura de esta página están disponibles en el chat. Compáralos con tu propia pregunta o empieza a hablar sin más.",
    chat: "Empieza un chat",
    models: "Ver todos los modelos",
  },
};
