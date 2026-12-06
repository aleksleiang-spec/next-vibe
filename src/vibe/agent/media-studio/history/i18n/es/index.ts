import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    studio: "Media Studio",
    history: "Historial",
  },
  get: {
    title: "Tus creaciones",
    titleShort: "Creaciones",
    description:
      "Imágenes, vídeos, música, efectos de sonido, voces y transcripciones creadas en el Studio, en el chat o con la API. Lo más reciente primero.",
    fields: {
      kind: {
        label: "Tipo",
        description:
          "image, video, music, sound, speech o transcribe. Déjalo vacío para verlo todo.",
      },
      cursor: {
        label: "Cursor de página",
        description:
          "Déjalo vacío para ver los resultados más recientes. Para seguir, pasa el nextCursor de la página anterior.",
      },
    },
    response: {
      deletable: "Se puede eliminar",
      items: "Creaciones",
      id: "ID",
      kind: "Tipo",
      title: "Prompt",
      createdAt: "Creado",
      status: "Estado",
      url: "Archivo",
      transcript: "Transcripción",
      credits: "Créditos",
      model: "Modelo",
      settings: "Ajustes",
      source: "Creado en",
      threadId: "Chat",
      rootFolderId: "Carpeta",
      nextCursor: "Cursor de la página siguiente",
    },
    success: {
      title: "Historial cargado",
      description: "Aquí están tus creaciones.",
    },
    errors: {
      validation: {
        title: "Filtro no válido",
        description: "Revisa el tipo y la página y vuelve a intentarlo.",
      },
      unauthorized: {
        title: "Sin sesión",
        description: "Inicia sesión para ver tus creaciones.",
      },
      forbidden: {
        title: "Sin acceso",
        description: "Solo puedes ver tus propias creaciones.",
      },
      notFound: {
        title: "Nada por aquí",
        description: "Ninguna creación coincide con este filtro.",
      },
      server: {
        title: "Historial no disponible",
        description:
          "No se pudo cargar tu historial. Inténtalo de nuevo en un momento.",
      },
      network: {
        title: "Conexión perdida",
        description: "Revisa tu conexión y vuelve a intentarlo.",
      },
      unknown: {
        title: "Algo salió mal",
        description: "No se pudo cargar tu historial. Inténtalo de nuevo.",
      },
      conflict: {
        title: "El historial cambió",
        description: "Recarga para ver los últimos resultados.",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Guarda o descarta tus cambios primero.",
      },
    },
  },
  delete: {
    title: "Eliminar contenido",
    action: "Eliminar",
    description:
      "Elimina definitivamente uno de tus elementos de Media Studio.",
    confirmTitle: "¿Eliminar este elemento?",
    confirmDescription:
      "El elemento se eliminará para siempre de tu biblioteca. Si guardamos su archivo, también se borrará.",
    cancel: "Cancelar",
    deleted: "Contenido eliminado",
    failed: "No se pudo eliminar el elemento. Inténtalo de nuevo.",
    notFound: "El elemento no existe o no tienes acceso a él.",
    inProgress:
      "Espera a que termine de generarse el elemento para eliminarlo.",
    invalid: "Usa el ID y el origen que figuran en media-history.",
    idHint: "ID del elemento en tu biblioteca.",
    sourceHint: "Dónde se creó el elemento.",
    unavailable: "Contenido eliminado o no disponible",
  },
  widget: {
    title: "Tus creaciones",
    titles: {
      image: "Tus imágenes",
      video: "Tus vídeos",
      music: "Tus pistas",
      sound: "Tus efectos de sonido",
      speech: "Tus locuciones",
      transcribe: "Tus transcripciones",
    },
    count: "{{count}} en total",
    error: "No se pudo cargar tu historial.",
    retry: "Actualizar",
    loadMore: "Cargar más",
    loadingMore: "Cargando",
    loadMoreFailed: "No se pudieron cargar más resultados.",
    endOfList: "Eso es todo.",
    moreHint:
      "Mostrando {{shown}} de {{count}}. Resultados anteriores: cursor {{cursor}}",
    emptyTitle: "Aún no has creado nada",
    emptyHint: "Cada resultado llega aquí, listo para descargar.",
    emptyKindHint: "Tu primer resultado aparece aquí en cuanto esté listo.",
    runAgain: "Repetir",
    editImage: "Editar esta imagen",
    upscaleImage: "Ampliar esta imagen",
    upscaled: "Ampliación {{title}}",
    download: "Descargar",
    copyPrompt: "Copiar prompt",
    copied: "Copiado",
    copyFailed: "Copia bloqueada",
    openInChat: "Abrir en el chat",
    continueInChat: "Seguir en el chat",
    chatPrompt: "Esto es lo que he creado: {{url}}\n\nPrompt: {{prompt}}",
    open: "Abrir a tamaño completo",
    credits: "{{amount}} créditos",
    source: {
      studio: "desde el Studio",
      chat: "desde el chat",
      api: "por API",
    },
    status: {
      queued: "En cola",
      running: "Generando",
      saving: "Guardando archivo",
      completed: "Listo",
      failed: "Falló",
    },
    pendingHint: "El vídeo y la música pueden tardar unos minutos.",
    kinds: {
      image: "Imagen",
      video: "Vídeo",
      music: "Música",
      sound: "Sonido",
      speech: "Voz",
      transcribe: "Transcripción",
    },
  },
};
