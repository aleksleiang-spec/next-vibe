import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 sin censura: base o modificada | {{appName}}",
    description:
      "Google no publica Gemma 4 sin censura. En qué se diferencian las versiones abliteradas, heretic y fine-tune de los pesos base, cuáles van aquí y una tarea.",
    category: "Guía de modelos",
    imageAlt:
      "Pesos base de Gemma 4 junto a versiones sin censura modificadas por terceros",
    keywords:
      "Gemma 4 sin censura, Gemma sin censura, Gemma 4 uncensored, Gemma 4 abliterada, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma sin censura online, Gemma 4 sin negativas, {{appName}}",
  },
  hero: {
    backToBlog: "Volver al blog",
    category: "Guía de modelos",
    readTime: "7 min de lectura",
    title: "Gemma 4 sin censura: lo que da Google y lo que cambian otros",
    subtitle:
      "Toda Gemma sin censura es la versión de un tercero sobre los pesos abiertos de Google. Cómo distinguirlas, las {{count}} que funcionan aquí y una tarea para cada una.",
  },
  intro: {
    lead: "Google no publica una Gemma 4 sin censura. Cada «Gemma 4 uncensored» que encuentres es una modificación de terceros sobre los pesos abiertos de Google, y esas versiones se parecen menos de lo que sugieren sus nombres.",
    p2: "Esta guía separa el modelo base de las versiones modificadas, explica cómo comprobar qué es de verdad una descarga y enumera las versiones de Gemma sin censura que puedes usar en {{appName}} sin GPU, cada una con una tarea de ejemplo.",
  },
  base: {
    title: "Lo que publica Google",
    intro: "Cinco tamaños, según la ficha del modelo Gemma 4 de Google.",
    colSize: "Tamaño",
    colParams: "Parámetros",
    colContext: "Contexto",
    colInputs: "Entradas",
    params: {
      effective: "{{count}} mil M efectivos",
      dense: "{{count}} mil M",
      moe: "{{count}} mil M en total, {{active}} mil M activos",
    },
    inputs: {
      audio: "Texto, imagen, audio",
      image: "Texto, imagen",
    },
    license:
      "Licencia: Apache 2.0. La página de condiciones de uso de Gemma remite Gemma 4 a la licencia Apache 2.0, que permite compartir pesos modificados.",
    checkpoints:
      "Checkpoints: cada tamaño sale preentrenado y ajustado para instrucciones. Las apps de chat usan el ajustado.",
    safety:
      "Seguridad: según la ficha, Gemma 4 se hizo con los equipos de seguridad de Google y mantiene bajas las negativas injustificadas. Lo que Google considera justificado, el modelo original lo sigue rechazando.",
    cutoff:
      "Conocimiento: los datos de entrenamiento llegan hasta enero de 2025.",
  },
  modified: {
    title: "Pesos base frente a pesos modificados",
    intro:
      "Tres formas habituales en que desarrolladores independientes modifican Gemma 4. Todas parten de los pesos de Google.",
    abliteratedTitle: "Abliterada",
    abliterated:
      "Se elimina de los pesos la dirección de las activaciones que dispara las negativas. El conocimiento y el estilo quedan cerca del original. Ejemplo en Hugging Face: las versiones abliteradas de huihui-ai para Gemma 4 26B A4B y 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Las versiones con «heretic» en el nombre son otra forma de quitar negativas. La E2EE Gemma 4 26B A4B Uncensored de Venice enlaza los pesos abiertos coder3101/gemma-4-26B-A4B-it-heretic. Venice no indica el método.",
    finetuneTitle: "Fine-tune",
    finetune:
      "Se sigue entrenando con datos nuevos, lo que cambia el tono y el enfoque, no solo las negativas. Ejemplo: Artemis v1.1 de TheDrummer, un fine-tune de Gemma 4 31B para escritura creativa y rol.",
    checkTitle: "Cómo saber qué es una descarga",
    checkPublisher:
      "Editor: los repositorios propios de Google son el modelo base. Todo lo que venga de otra cuenta es una modificación.",
    checkBase:
      "Campo de modelo base: la ficha en Hugging Face de un derivado suele indicar de qué checkpoint de Gemma 4 parte. Sin modelo base, sin confianza.",
    checkMethod:
      "Método en el nombre o la ficha: «abliterated», «heretic» o el nombre de un fine-tune. «Uncensored» por sí solo no dice cómo.",
    checkHost:
      "Modelos alojados: la página del modelo del proveedor debería enlazar los pesos abiertos. Si no enlaza nada, no puedes comprobar la versión.",
    explainerLink: "Modelos abliterados frente a modelos sin censura",
  },
  choices: {
    title: "{{count}} versiones de Gemma sin censura en {{appName}}",
    intro:
      "En vivo desde nuestro catálogo, más el modelo al que pasar cuando Gemma no basta.",
    colModel: "Modelo",
    colId: "ID del modelo",
    colContext: "Contexto",
    colStrengths: "Destaca en",
    colTools: "Herramientas",
    colPrice: "Por mensaje",
    colChat: "Probar",
    chatLink: "Chatear con {{model}}",
    yes: "Sí",
    no: "No",
    footnote:
      "Precio de un mensaje de referencia con nuestro margen del {{markup}} % incluido. La etiqueta bajo cada nombre indica cómo se quitó la censura, cuando lo sabemos.",
    gemma:
      "Gemma 4 26B A4B sin negativas, servida por Venice. Lee imágenes, llama herramientas, contexto largo. Barata y rápida para el día a día: {{gemmaPrice}} por mensaje de referencia.",
    gemmaStatus:
      "Estado: Venice ya no incluye este ID en su lista pública de modelos, pero sigue respondiendo por nuestra ruta. Cuando deje de hacerlo, lo retiraremos y enviaremos sus chats a {{stepUpName}}. Venice lista ahora una E2EE Gemma 4 26B A4B Uncensored con 64K de contexto, que no ofrecemos.",
    artemis:
      "El fine-tune de Gemma 4 31B de TheDrummer para ficción y rol. No se sale del personaje y escribe escenas oscuras y para adultos. Por nuestra ruta, solo texto. {{artemisPrice}} por mensaje de referencia.",
  },
  task: {
    title: "Ejemplo práctico: una tarea por versión",
    intro:
      "Entradas de ejemplo. Muestran qué versión encaja con cada tarea, no lo que responderá.",
    imageTitle: "Leer una foto: {{gemmaName}}",
    imageSteps:
      "Abre un chat con el modelo, adjunta la foto de una receta escrita a mano y envía:",
    imagePrompt:
      "Transcribe esta tarjeta palabra por palabra. Después convierte cada cantidad a gramos o mililitros y presenta el resultado en una tabla.",
    imageWhy:
      "La tarea necesita entrada de imagen, y de las dos versiones solo {{gemmaName}} lee imágenes por nuestra ruta.",
    chatLink: "Chatear con {{model}}",
    storyTitle: "Escribir una escena oscura: {{artemisName}}",
    storyPrompt:
      "Escribe la escena inicial de una historia de fantasía grimdark: un desertor vuelve a la aldea que una vez quemó. 400 palabras, en presente, sin final feliz.",
    storyWhy:
      "La ficción de tono oscuro es justo para lo que se entrenó este fine-tune. El enlace abre un chat con el prompt ya escrito.",
    storyLink: "Abrir {{model}} con este prompt",
    leave:
      "Deja Gemma cuando la tarea pida razonamiento en varios pasos o código. Nuestro catálogo marca el razonamiento como su punto débil. {{stepUpName}} también es sin censura y está pensado para eso.",
  },
  local: {
    title: "Gemma sin censura en tu propio equipo",
    intro:
      "Gemma 4 es lo bastante pequeña para el hardware de casa. Solo los pesos a 4 bits, sin la memoria que pide el contexto:",
    small:
      "E2B y E4B: unos {{q4Small}} GB o menos. Cabe en muchos portátiles. huihui-ai publica una E2B abliterada.",
    mid: "12B: unos {{q4Mid}} GB. Una tarjeta gráfica de gama media. huihui-ai publica una versión abliterada.",
    large:
      "26B A4B: unos {{q4Moe}} GB, 31B: unos {{q4Dense}} GB. Una tarjeta gráfica de 16 a 24 GB.",
    callout:
      "Hugging Face tiene cientos de repositorios de Gemma 4 abliterada. Revisa editor, modelo base y método antes de descargar.",
    noGpuLink: "Usa un LLM sin censura online, sin GPU",
  },
  compare: {
    title: "Cara a cara",
    intro: "Las dos versiones de Gemma, y Gemma frente al modelo superior.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Lo que una Gemma sin censura no cambia",
    intro: "Las negativas son una capa. Esto se queda.",
    cutoff:
      "Conocimiento antiguo. Los datos de entrenamiento terminan en enero de 2025. Modificar los pesos no añade nada más reciente.",
    reasoning:
      "Razonamiento justo. Los modelos pequeños y rápidos cambian profundidad por velocidad. Para lógica difícil, usa un modelo de razonamiento.",
    worldview:
      "El enfoque de Google se queda. Sin negativas, las inclinaciones de los datos de entrenamiento siguen ahí. Si buscas otra mirada: {{ownModel}} está entrenado con libros y documentos prohibidos en el internet convencional, lo que da como resultado un modelo con opiniones políticas contrarias.",
    community:
      "Las versiones de la comunidad vienen y van. Un proveedor puede retirar una sin aviso; revisa la página del modelo antes de depender de ella.",
    callout:
      "Los modelos sin censura se desbloquean con una confirmación única de mayoría de edad. Qué haces con las respuestas es cosa tuya.",
  },
  faq: {
    title: "Preguntas frecuentes",
    exists: {
      q: "¿Existe una Gemma 4 sin censura oficial?",
      a: "No. Google publica Gemma 4 preentrenada y ajustada para instrucciones, ambas con su trabajo de seguridad. Toda Gemma 4 sin censura es una modificación de otra persona.",
    },
    difference: {
      q: "¿Qué diferencia hay entre Gemma 4 base y una versión sin censura?",
      a: "El modelo base rechaza lo que Google considera dañino. En una versión abliterada o heretic se ha eliminado de los pesos el comportamiento de negativa; un fine-tune se reentrena con datos nuevos y también cambia el tono.",
    },
    which: {
      q: "¿Qué Gemma sin censura debo usar?",
      a: "{{gemmaName}} para el día a día e imágenes, {{artemisName}} para ficción y rol. Para razonamiento o código, pasa a {{stepUpName}}.",
    },
    legal: {
      q: "¿Se puede modificar Gemma 4?",
      a: "Gemma 4 se publica con licencia Apache 2.0, que permite modificarla y redistribuirla según sus condiciones. Las condiciones de uso de Gemma de Google, aparte, cubren otros modelos Gemma, no Gemma 4.",
    },
    local: {
      q: "¿Puedo ejecutar Gemma 4 sin censura en local?",
      a: "Sí. E4B necesita unos {{q4Small}} GB de pesos a 4 bits y 12B unos {{q4Mid}} GB. Descarga versiones de la comunidad solo tras comprobar editor y modelo base.",
    },
    free: {
      q: "¿Puedo probarlo gratis?",
      a: "Sí. {{guestCredits}} créditos gratis al mes sin cuenta, {{freeCredits}} con una cuenta gratuita y {{maxCredits}} con la newsletter.",
    },
    directoryLink: "Todos los modelos abliterados, con contexto y precio",
    roleplayLink: "Rol sin censura: modelos y configuración",
    bestLink: "El mejor LLM sin censura, elegido por tarea",
  },
  sources: {
    title: "Fuentes",
    intro:
      "Fuentes primarias, revisadas el {{checked}}. Precios e ID en {{appName}} salen de nuestro catálogo en vivo.",
    card: "Google: ficha del modelo Gemma 4 (tamaños, contexto, licencia, seguridad)",
    terms: "Google: condiciones de uso de Gemma (Gemma 4 remite a Apache 2.0)",
    veniceList: "Venice.ai: lista de modelos de texto",
    veniceE2ee: "Venice.ai: página del modelo Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: ficha de TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: versiones abliteradas de Gemma 4 de la comunidad",
  },
  cta: {
    title: "Gemma 4. Sin negativas.",
    subtitle:
      "{{guestCredits}} créditos gratis al mes, sin cuenta. Empieza con {{gemmaName}}.",
    start: "Chatear con Gemma sin censura",
    models: "Comparar todos los modelos",
  },
};
