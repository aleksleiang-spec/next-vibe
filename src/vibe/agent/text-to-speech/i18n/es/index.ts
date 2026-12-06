// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/es";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  tags: {
    speech: "Discurso",
    tts: "Texto a texto",
    ai: "IA",
  },

  post: {
    title: "Texto para el discurso",
    titleShort: "Texto para el discurso",
    dynamicTitle: "Discurso: {{text}}",
    description:
      "Convierte texto en voz. Si omites voiceId, se usa la voz configurada. Consulta las voces disponibles y su precio por carácter en la herramienta models (modelType=audio). El enlace al audio se devuelve en audioUrl.",
    form: {
      title: "Texto a la conversión del habla",
      description: "Escriba texto para convertir al discurso",
    },
    text: {
      label: "Texto",
      description: "Texto para convertir al discurso (máximo 5000 caracteres)",
      placeholder: "Escriba el texto que desea convertir al discurso...",
    },
    language: {
      label: "Idioma de la voz",
      description:
        "Elige el idioma y el acento de la voz. Escribe el texto en ese idioma.",
      defaultOption: "Usar el idioma de la interfaz",
    },
    voice: {
      label: "Voz",
      description:
        "Modelo de voz. Utilice la herramienta de modelos (modelType =audio) para navegar por las voces disponibles y sus ids.",
    },
    customVoice: {
      label: "Tu voz",
      description:
        "ID de una de tus voces clonadas (herramienta voices). Si lo indicas, sustituye a voiceId y el texto suena con esa voz.",
      group: "Tus voces",
      cloned: "Voz clonada",
    },
    download: "Descargar",
    response: {
      title: "Resultado de audio",
      description: "El audio del discurso generado",
      success: "Operación completada",
      audioUrl: "Audio URL",
      creditCost: "Créditos utilizados",
      clonedVoiceId: "Voz clonada usada",
    },
    submitButton: {
      label: "Habla.",
      loadingText: "Sintetizando...",
    },
    errors: {
      validation_failed: {
        title: "Error de validación",
        description: "El texto o los parámetros proporcionados son inválidos",
      },
      network_error: {
        title: "Error de red",
        description: "No se pudo conectar con el servidor",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Debes iniciar sesión para usar texto a palabra",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "Usted no tiene permiso para usar texto a palabra",
      },
      not_found: {
        title: "No encontrado",
        description: "No se encontró el recurso solicitado",
      },
      server_error: {
        title: "Error del servidor",
        description: "Se produjo un error al convertir el texto en el discurso",
      },
      unknown_error: {
        title: "Error desconocido",
        description: "Ocurrió un error inesperado",
      },
      unsaved_changes: {
        title: "Cambios sin guardar",
        description: "Tienes cambios sin guardar",
      },
      conflict: {
        title: "Conflicto",
        description: "Se produjo un conflicto",
      },
      noTtsProviderConfigured:
        "No se configura ningún proveedor de texto a palabra. Agregue OPENAI_API_KEY, EDEN_AI_API_KEY, o ELEVENLABS_API_KEY, o conecte un proveedor de inferencia del sistema.",
      notConfigured:
        "La tecla {{label}} API no está configurada. Añadir {{envKey}} = <your-key> a tu archivo.env. Obtener su llave en {{url}}",
      conversionFailed: "Sintetización del discurso falló: {{error}}",
      unsupportedLanguage: "Ninguna voz disponible admite este idioma.",
      providerUnavailable:
        "El proveedor de voz no está disponible temporalmente. No se descontaron créditos. Inténtalo de nuevo en un momento o elige otra voz.",
      noText: "No se proporcionó texto",
      noAudioUrl: "No se recibió ningún URL de audio del proveedor",
      audioFetchFailed:
        "Incapaz de crear el archivo de audio. Por favor, inténtelo de nuevo.",
      providerError: "Error del proveedor: {{error}}",
      internalError: "Error del servidor interno",
      unsupportedProvider: "Proveedor TTS sin soporte para voz: {{voiceId}}",
      creditsFailed: "Fallado para deducir créditos: {{error}}",
      balanceCheckFailed:
        "Incapaz de comprobar su saldo de crédito. Por favor, inténtelo de nuevo.",
      insufficientCredits:
        "Créditos insuficientes para convertir el texto a voz. Saldo: {{balance}}, mínimo requerido: {{minimum}}. Recarga para continuar.",
    },
    success: {
      title: "Operación completada",
      description: "Texto convertido al discurso con éxito",
      conversionComplete: "Sintetización de discursos terminada con éxito",
    },
  },
  languages: {
    en: "Inglés",
    de: "Alemán",
    pl: "Polaco",
    es: "Español",
    sk: "Eslovaco",
    hi: "Hindi",
    pt: "Portugués",
    id: "Indonesio",
    fr: "Francés",
    it: "Italiano",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan lee en voz alta en 10 idiomas, incluido el alemán, con el modelo de voz abierto Qwen3.",
      orpheusTara:
        "Tara lee en inglés con una entonación expresiva y efectos de voz.",
      openaiAlloy:
        "Aleación OpenAI - Voz equilibrada y neutral para el contenido profesional",
      openaiNova:
        "OpenAI Nova - Caliente, voz amigable ideal para aplicaciones conversales",
      openaiOnyx:
        "OpenAI Onyx - Voz profunda y autorizada para el contenido formal",
      openaiEcho: "OpenAI Echo - Voz clara y articulada con ritmo natural",
      openaiShimmer:
        "OpenAI Shimmer - Voz expresiva y dinámica para contenido atractivo",
      openaiFable: "OpenAI Fable - Voz expresiva, narrativa",
      elevenlabsRachel:
        "ElevenLabs Rachel - Voz femenina natural con rango emocional",
      elevenlabsJosh:
        "ElevenLabs Josh - Voz masculina natural con tono de conversación",
      elevenlabsBella:
        "ElevenLabs Bella - Caliente voz femenina con entrega suave",
      elevenlabsAdam:
        "ElevenLabs Adam - Voz masculina profesional para la creación de contenido",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo - La misma voz en v4 Turbo. La mitad del precio, respuestas casi instantáneas.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo - La misma voz en v4 Turbo. La mitad del precio, respuestas casi instantáneas.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo - La misma voz en v4 Turbo. La mitad del precio, respuestas casi instantáneas.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo - La misma voz en v4 Turbo. La mitad del precio, respuestas casi instantáneas.",
      kokoroBella:
        "Kokoro Bella - Modelo de 82M de peso abierto, cálida voz femenina americana. Sin censura.",
      kokoroSarah:
        "Kokoro Sarah - Modelo de 82M de peso abierto, clara voz femenina americana. Sin censura.",
      kokoroNicole:
        "Kokoro Nicole - Modelo de 82M de peso abierto, suave voz femenina de bajo llave. Sin censura.",
      kokoroAdam:
        "Kokoro Adam - Modelo 82M de peso abierto, voz masculina americana estable. Sin censura.",
      kokoroMichael:
        "Kokoro Michael - Modelo de 82M de peso abierto, voz masculina americana segura. Sin censura.",
      kokoroEmma:
        "Kokoro Emma - Modelo de 82M de peso abierto, voz femenina británica. Sin censura.",
      kokoroGeorge:
        "Kokoro George - Modelo 82M de peso abierto, voz masculina británica. Sin censura.",
      voxtralPaul:
        "Voxtral Mini lee textos en inglés con la voz neutra de Paul.",
      pollyInes: "Voz natural de Amazon Polly en portugués de Portugal.",
      pollyCamila: "Voz natural de Amazon Polly en portugués de Brasil.",
      inworldMaite:
        "Una voz en portugués de Brasil para narraciones y textos cotidianos.",
      inworldAshley:
        "Inworld Ashley - Voz femenina rápida y de bajo costo con entrega animada.",
      inworldCraig:
        "Inworld Craig - Voz masculina británica rápida y de bajo costo.",
      xaiEve:
        "xAI Eve - Voz femenina expresiva con controles de emoción inline.",
      geminiZephyr:
        "Gemini Zephyr - Voz femenina brillante, 100+ idiomas, instrucciones de entrega.",
      geminiPuck:
        "Gemini Puck - Voz masculina alta, 100+ idiomas, instrucciones de entrega.",
      elevenlabsV4Voice:
        "Voz de ElevenLabs v4. Calidad de estudio con respiración natural y emoción en más de 70 idiomas.",
      elevenlabsV4TurboVoice:
        "Voz de ElevenLabs v4 Turbo. Suena tan natural como v4, responde más rápido y cuesta la mitad.",
      elevenlabsV3Voice:
        "Voz de ElevenLabs v3 para contar historias. Etiquetas de audio como [whispers], [sighs] o [laughs] marcan la emoción en más de 70 idiomas.",
      minimaxSpeechVoice:
        "Voz de personaje de MiniMax Speech 2.8 HD. Interpretación expresiva para narración, audiolibros y rol.",
      maiVoice:
        "Voz nativa de Microsoft MAI-Voice 2.1. Calidad de estudio, estable en textos largos, lee en su propio idioma.",
      geminiVoice:
        "Voz de Gemini. Lee en más de 100 idiomas y sigue indicaciones de interpretación.",
      openaiMiniVoice:
        "Voz de OpenAI GPT-4o mini TTS. Tono natural, multilingüe y barata por carácter.",
      kokoroVoice:
        "Voz de Kokoro. Modelo abierto de 82M con el precio por carácter más bajo. Sin censura.",
      xaiVoice:
        "Voz de xAI. Habla expresiva en más de 20 idiomas, con las emociones marcadas en el propio texto.",
      orpheusVoice:
        "Voz de Orpheus. Modelo abierto de 3B con ritmo natural en inglés y efectos como risas y suspiros.",
      qwen3Voice:
        "Voz de Qwen3 TTS. Modelo abierto que lee 10 idiomas, incluido el español.",
      deepgramAuraVoice:
        "Voz Deepgram Aura-2. Habla clara y respuesta rápida, pensada para el tiempo real. Lee en su propio idioma.",
      inworldMaxVoice:
        "Voz Inworld TTS 1.5 Max. El mejor modelo de Inworld: entonación natural y expresiva en el idioma propio de la voz.",
      voxtralVoice:
        "Voz Mistral Voxtral con un estado de ánimo fijo, indicado en el nombre. La neutra para textos largos, las demás para escenas y diálogos.",
    },
    names: modelTranslations.names,
  },
};
