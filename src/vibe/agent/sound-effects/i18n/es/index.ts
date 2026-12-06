import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Efectos de sonido",
    audio: "Audio",
    generation: "Generación",
    ai: "IA",
  },
  post: {
    title: "Generar efecto de sonido",
    titleShort: "Efecto de sonido",
    dynamicTitle: "Sonido: {{prompt}}",
    description:
      "Genera un efecto de sonido corto a partir de una descripción: pasos, lluvia, un portazo, un clic de interfaz, una explosión, ambiente. No sirve para música ni voz (usa generate_music o texto a voz). Pasa durationSeconds (1-30, por defecto 5) y, si quieres, model y loop. Devuelve audioUrl, durationSeconds y creditCost.",
    form: {
      title: "Efecto de sonido",
      description: "Describe el sonido y elige la duración",
    },
    prompt: {
      label: "Descripción del sonido",
      description:
        "¿Cómo debe sonar? Indica la fuente, el espacio y el ambiente, por ejemplo lluvia fuerte sobre un tejado de chapa, truenos a lo lejos.",
      placeholder:
        "Lluvia fuerte sobre un tejado de chapa, truenos a lo lejos...",
    },
    model: {
      label: "Modelo",
      description:
        "ID del modelo de efectos de sonido. Déjalo vacío para usar ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Duración en segundos",
      description:
        "Duración del clip en segundos (1-30). Cada modelo tiene su propio máximo; si pides más, se recorta a ese límite.",
    },
    loop: {
      label: "Bucle sin cortes",
      description:
        "El clip termina igual que empieza, así se puede repetir sin huecos. Solo ElevenLabs.",
    },
    backButton: {
      label: "Atrás",
    },
    submitButton: {
      label: "Generar sonido",
      loadingText: "Generando...",
    },
    response: {
      audioUrl: "Archivo de sonido",
      creditCost: "Créditos usados",
      generatedSeconds: "Duración en segundos",
    },
    errors: {
      validation_failed: {
        title: "Revisa los datos",
        description:
          "Describe el sonido y elige una duración de 1 a 30 segundos.",
      },
      network_error: {
        title: "Error de red",
        description:
          "No se pudo conectar con el servicio de efectos de sonido.",
      },
      unauthorized: {
        title: "Inicia sesión",
        description: "Inicia sesión para generar efectos de sonido.",
      },
      forbidden: {
        title: "No permitido",
        description: "No tienes permiso para usar esta herramienta.",
      },
      not_found: {
        title: "Modelo no encontrado",
        description: "Este modelo de efectos de sonido no existe.",
      },
      server_error: {
        title: "Error del servidor",
        description: "Algo falló al generar el sonido.",
      },
      unknown_error: {
        title: "Error desconocido",
        description: "No se pudo generar el sonido.",
      },
      unsaved_changes: {
        title: "Cambios sin guardar",
        description: "Guarda primero tus cambios.",
      },
      conflict: {
        title: "Conflicto",
        description: "Otra solicitud cambió esto al mismo tiempo.",
      },
      providerUnavailable:
        "{{model}} no está disponible en este servidor ahora mismo. Elige otro modelo.",
      promptTooLong:
        "{{model}} admite como máximo {{limit}} caracteres. Acorta la descripción.",
      generationFailed: "No se pudo generar el sonido: {{error}}",
      contentRejected:
        "El proveedor rechazó esta descripción. Reformúlala y vuelve a intentarlo.",
      noAudio: "El proveedor no devolvió audio. No se te ha cobrado nada.",
    },
    success: {
      title: "Sonido listo",
      description: "Tu efecto de sonido ya se puede reproducir y descargar.",
    },
  },
  widget: {
    perSecond: "{{amount}} créditos / s",
    seconds: "{{count}} s",
    range: "De {{min}} a {{max}} s",
    download: "Descargar",
    creating: "Generando tu sonido...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
