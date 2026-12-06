import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Conversaciones",
    folders: "Carpetas",
    files: "Archivos",
    messages: "Mensajes",
    characters: "Skills",
    memories: "Memorias",
    favorites: "Favoritos",
    credits: "Créditos",
    balance: "Saldo",
    permissions: "Permisos",
    hotkey: "Hotkey",
    cli: "CLI",
    speech: "Discurso",
    sharing: "Compartir",
    settings: "Configuración",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Privadas",
      shared: "Compartida",
      public: "Público",
      incognito: "Incognito",
      background: "Antecedentes",
      remote: "Remoto",
    },
    foldersShort: {
      private: "Privadas",
      shared: "Compartida",
      public: "Público",
      incognito: "Incognito",
      background: "Antecedentes",
      remote: "Remoto",
    },
  },
  enums: {
    role: {
      user: "Usuario",
      assistant: "Assistant",
      system: "Sistema",
      tool: "Herencia",
      error: "Error",
    },
    threadModerationStatus: {
      visible: "Visible",
      underReview: "En examen",
      removed: "Retirado",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Contenido ilegal",
      abuse: "Abuso o acoso",
      csamFlag: "Protección de los niños",
      other: "Otro",
    },
    threadModerationAction: {
      dismiss: "Informes de desestimación (restoreo)",
      remove: "Eliminar el contenido",
      banAuthor: "Eliminar y prohibir el autor",
    },
    threadStatus: {
      active: "Activa",
      archived: "Archivado",
      deleted: "Suprimidos",
    },
    viewMode: {
      linear: "Linear",
      threaded: "Traido",
      flat: "Piso",
      debug: "Depuración",
    },
  },
  components: {
    sidebar: {
      login: "Iniciar sesión",
      logout: "Cerrar sesión",
      footer: {
        account: "Cuenta",
        profile: "Perfil",
        balance: "Saldo",
        buy: "Comprar",
        freeCreditsLeft: "Créditos gratis",
      },
    },
    credits: {
      credit: "{{count}} crédito",
      credits: "{{count}} créditos",
    },
    navigation: {
      subscription: "Suscripción y créditos",
      referral: "Programa de referidos",
      help: "Ayuda",
      about: "Acerca de",
    },
    confirmations: {
      deleteMessage: "¿Quieres eliminar este mensaje?",
    },
    welcomeTour: {
      authDialog: {
        title: "Desbloquear carpetas privadas y compartidas",
        description:
          "Regístrese o inicie sesión para acceder a carpetas privadas y compartidas. Tus chats se sincronizarán entre dispositivos.",
        continueTour: "Viaje continuo",
        signUp: "Regístrate / Acceder",
      },
      buttons: {
        back: "Atrás",
        close: "Cerrar",
        last: "Acabado",
        next: "Siguiente",
        skip: "Skip",
      },
      welcome: {
        title: "¡Bienvenido a {{appName}}!",
        description:
          "Su primera plataforma AI con modelos {{modelCount}}, filtración de contenido controlada por el usuario y principios de habla libre.",
        subtitle: "Hagamos un recorrido rápido para empezar.",
      },
      aiCompanion: {
        title: "Elija su compañero AI",
        description:
          "Seleccione de los modelos {{modelCount}} AI incluyendo opciones estándar, de código abierto y sin censura.",
        tip: "Haga clic para abrir el selector de modelo y elegir a su compañero.",
      },
      rootFolders: {
        title: "Tus carpetas de chat",
        description:
          "Organiza tus chats en diferentes carpetas, cada una con configuraciones de privacidad únicas:",
        private: {
          name: "Privadas",
          suffix: "- sólo se puede ver",
        },
        incognito: {
          name: "Incognito",
          suffix: "- ninguna historia salvada",
        },
        shared: {
          name: "Compartida",
          suffix: "- colaborar con otros",
        },
        public: {
          name: "Público",
          suffix: "- visible para todos",
        },
      },
      privateFolder: {
        name: "Privadas",
        suffix: "Folder",
        description:
          "Tus charlas privadas son sólo visibles para ti. Perfecto para temas sensibles.",
      },
      incognitoFolder: {
        name: "Incognito",
        suffix: "Folder",
        description:
          "Chat sin guardar historia al servidor. Los mensajes se almacenan localmente en su navegador y persisten hasta que los despeje.",
        note: "No se almacenan datos en nuestros servidores durante las sesiones de incognito (los medios generados se almacenan temporalmente por razones técnicas).",
      },
      sharedFolder: {
        name: "Compartida",
        suffix: "Folder",
        description:
          "Colabora con personas específicas compartiendo el acceso a esta carpeta.",
      },
      publicFolder: {
        name: "Público",
        suffix: "Folder",
        description:
          "Comparte tus conversaciones AI con el mundo. Otros pueden ver y tenedor sus hilos.",
        note: "Todo en público es visible para todos los usuarios y motores de búsqueda.",
      },
      newChatButton: {
        title: "Iniciar un nuevo chat",
        description:
          "Haga clic aquí para iniciar una conversación fresca en cualquier carpeta.",
      },
      sidebarLogin: {
        title: "Inicie sesión para desbloquear más",
        description:
          "Crear una cuenta gratuita para acceder a carpetas privadas y compartidas, sincronizar su historia de conversación a través de dispositivos, y dejar que el AI recuerde cosas sobre usted.",
        tip: "¡Es libre de registrarse!",
      },
      subscriptionButton: {
        title: "Créditos y suscripción",
        description:
          "Obtenga créditos {{credits}}/mes con una suscripción para tan solo {{price}}/mes. Cuentas gratuitas obtienen créditos {{freeCredits}}/mes, {{freeCreditsMax}} con el boletín informativo.",
      },
      chatInput: {
        title: "Escriba su mensaje",
        description:
          "Escribe tu mensaje aquí y pulsa Entrar o haz clic en Enviar para chatear con tu compañero de AI.",
        tip: "Use Shift+Enter para una nueva línea. También puede adjuntar archivos e imágenes.",
      },
      voiceInput: {
        title: "Entrada de voz",
        description: "Utilice su micrófono para hablar con su compañero de AI:",
        options: {
          transcribe: "Transcribe el discurso al texto",
          sendAudio: "Enviar audio directamente al AI",
          pauseResume: "Pausa y reanudación de la grabación",
        },
      },
      callMode: {
        title: "Modo de llamada",
        description:
          "Activar el modo de llamada para una experiencia de conversación libre de manos, impulsada por voz con respuestas AI en tiempo real.",
        tip: "Perfecto para cuando estés en la marcha o prefieres hablar sobre escribir.",
      },
      complete: {
        title: "¡Todo listo!",
        description:
          "¡Has completado la gira! Empieza a charlar con tu compañero de AI ahora.",
        help: "¿Necesitas ayuda? Haga clic en el icono de marca de preguntas en la barra lateral en cualquier momento.",
      },
      authUnlocked: {
        unlocked: "¡Desbloqueado!",
        privateDescription:
          "Su carpeta privada está disponible ahora. Todas las conversaciones aquí son sólo visibles para ti.",
        privateNote:
          "Los chats privados sincronizan todos sus dispositivos automáticamente.",
        sharedDescription:
          "Su carpeta compartida está disponible ahora. Invitar a otros a colaborar en conversaciones AI.",
        sharedNote:
          "Usted controla quién tiene acceso a sus carpetas e hilos compartidos.",
      },
    },
  },
  selector: {
    loading: "Cargando...",
    best: "Mejor partido",
    free: "FREE",
    creditsSingle: "1 crédito",
    creditsExact: "{{cost}} créditos",
    modelOnly: "Modelo",
    editModelSettings: "Modificar la configuración del modelo",
    editSettings: "Modificar la configuración",
    switchSkill: "Cambiar habilidad",
    editSkill: "Editar habilidad",
    delete: "Eliminar",
    autoSelectedModel: "FILTER-BASED",
    manualSelectedModel: "MANUALLY SELECTED",
    intelligence: "Inteligencia",
    contentFilter: "Contenido",
    maxPrice: "Precio máximo",
    modelSelection: "Selección de modelo",
    autoModeDescription:
      "El mejor modelo se selecciona en función de sus filtros",
    manualModeDescription: "Elija un modelo específico manualmente",
    autoMode: "Filtros de base",
    manualMode: "Manual",
    allModelsCount: "Todos los modelos {{count}}",
    filteredModelsCount: "Los filtros de partido de los modelos {{count}}",
    showFiltered: "Mostrar solo los resultados filtrados",
    showAllModels: "Mostrar todos los modelos",
    showLess: "Mostrar menos",
    showMore: "Mostrar {{remaining}} más",
    showLegacyModels_one: "Mostrar {{count}} Legacy Modelo",
    showLegacyModels_other: "Mostrar {{count}} modelos anteriores",
    noMatchingModels: "No hay modelos de coincidencia",
    noModelsWarning: "Ningún modelo coincide con tus filtros",
    useOnce: "Usar una vez",
    saveAsDefault: "Añadir a favoritos",
    deleteSetup: "Eliminar la configuración",
    content: "Buscar contenido...",
    characterSetup: "Configuración de la habilidad",
    noResults: "No hay resultados",
    add: "Añadir a favoritos",
    added: "Añadido",
    addNew: "Añadir nuevo",
    searchSkills: "Destrezas de búsqueda...",
    createCustom: "Crear personalizado",
    customizeSettings: "Personalizar los ajustes",
    requirements: {
      characterConflict: "Conflictos necesarios para la habilidad",
      tooLow: "demasiado bajo",
      tooHigh: "demasiado alto",
      min: "min",
      max: "max",
    },
  },
  common: {
    newChat: "Nuevo chat",
    privateChats: "Chats privados",
    search: "Buscar",
    delete: "Eliminar",
    cancel: "Cancelar",
    save: "Guardar",
    edit: "Editar",
    settings: "Configuración",
    close: "Cerrar",
    toggleSidebar: "Mostrar u ocultar la barra lateral",
    lightMode: "Modo de luz",
    darkMode: "Modo oscuro",
    searchPlaceholder: "Buscar...",
    searchThreadsPlaceholder: "Búsqueda de hilos...",
    searchResults: "Resultados de búsqueda",
    noChatsFound: "No se encontraron chats",
    noThreadsFound: "No hay hilos encontrados",
    enableTTSAutoplay: "Activar el juego automático TTS",
    disableTTSAutoplay: "Desactivar el juego automático TTS",
    selector: {
      country: "País",
      language: "Idioma",
    },
    copyButton: {
      copied: "¡Copiado!",
      copyToClipboard: "Copiado para el portapapeles",
      copyAsMarkdown: "Copiar como Marcador",
      copyAsText: "Copiar como texto",
    },
    assistantMessageActions: {
      cancelLoading: "Carga cancelada",
      stopAudio: "Para el audio",
      playAudio: "Reproducción audio",
      answerAsAI: "Responder como modelo de IA",
      deleteMessage: "Borrar el mensaje",
    },
    characterSelector: {
      placeholder: "Seleccione la habilidad",
      addNewLabel: "Crear habilidad personalizada",
      grouping: {
        bySource: "By Source",
        byCategory: "Por categoría",
        sourceLabels: {
          builtIn: "Incorporación",
          my: "Mis habilidades",
          community: "Comunidad",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Crear una habilidad personalizada",
        fields: {
          name: {
            label: "Nombre",
            placeholder: "Ingrese el nombre de habilidad",
          },
          icon: {
            label: "Icon (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Descripción",
            placeholder: "Breve descripción de la habilidad",
          },
          systemPrompt: {
            label: "Prompt del sistema",
            placeholder: "Defina cómo se comporta la habilidad...",
          },
          category: {
            label: "Categoría",
          },
        },
        createCategory: "Crear categoría",
        cancel: "Cancelar",
        create: "Crear habilidad",
      },
      addCategoryDialog: {
        title: "Crear categoría",
        fields: {
          name: {
            label: "Categoría Nombre",
            placeholder: "Escriba nombre de la categoría",
          },
          icon: {
            label: "Icon (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Cancelar",
        create: "Crear categoría",
      },
    },
  },
  actions: {
    newChatInFolder: "Nuevo chat en carpeta",
    newFolder: "Nueva carpeta",
    deleteFolder: "Suprimir carpeta",
    deleteMessage: "Borrar el mensaje",
    deleteThisMessage: "Suprímase este mensaje",
    searchEnabled: "Búsqueda habilitada",
    searchDisabled: "Búsqueda de personas discapacitadas",
    answerAsAI: "Responder como modelo de IA",
    retry: "Reintentar con otro modelo o habilidad",
    branch: "Conversación de rama de aquí",
    editMessage: "Editar mensaje",
    stopAudio: "Para la reproducción de audio",
    playAudio: "Reproducción audio",
    copyContent: "Copiado para el portapapeles",
  },
  dialogs: {
    searchAndCreate: "Buscar y Crear",
    deleteChat: 'Eliminar el chat " {{title}} "?',
    deleteFolderConfirm:
      'Eliminar la carpeta " {{name}}" y mover {{count}} chat(s) a General?',
  },
  views: {
    linearView: "Vista lineal (estilo ChatGPT)",
    threadedView: "Vista empuje (estilo Reddit/ Discord)",
    flatView: "Vista plana (4chan estilo)",
    debugView: "Vista de la depuración (con los impulsos del sistema)",
  },

  screenshot: {
    capturing: "Capturing...",
    capture: "Capture Captura de Pantalla",
    failed: "Failed to capture screenshot",
    failedWithMessage: "Failed to capture screenshot: {{message}}",
    tryAgain:
      "Falló para capturar la captura de pantalla. Por favor, inténtalo de nuevo.",
    noMessages:
      "No podía encontrar el área de mensajes de chat. Por favor, asegúrese de tener mensajes en el chat.",
    quotaExceeded:
      "La cuota de almacenamiento superó. Captura de pantalla es demasiado grande.",
    canvasError: "Failed to convert screenshot to image format.",
  },
  errors: {
    noResponse:
      "No se ha recibido respuesta de AI. La solicitud completó pero devolvió contenido vacío. Por favor, inténtalo de nuevo.",
    noStream: "Failed to stream response: No hay lector disponible",
    saveFailed: "Failed to save edit",
    branchFailed: "Failed to branch",
    retryFailed: "Failed to retry",
    answerFailed: "No contestado",
    deleteFailed: "Fallado para eliminar",
  },
  errorTypes: {
    streamError: "Error de secuencia",
  },
  hooks: {
    stt: {
      "endpoint-not-available":
        "No se dispone de un punto final de voz a texto",
      "failed-to-start": "Falló para empezar a grabar",
      "permission-denied":
        "Acceso al micrófono bloqueado. Permitir el micrófono en la configuración de su navegador y volver a cargar la página.",
      "permission-denied-ios":
        "El micrófono está bloqueado. Ir a Ajustes → Safari → El micrófono y permitir el acceso para este sitio.",
      "permission-denied-android":
        "El micrófono está bloqueado. Pulse el icono de bloqueo en la barra de direcciones → Ajustes del sitio → Micrófono → Permitir.",
      "permission-denied-mac":
        "El micrófono está bloqueado. Configuración de sistema abierto → Privacidad y Seguridad → Micrófono y habilitar su navegador.",
      "permission-dismissed":
        "El micrófono está cerrado. Toque el micrófono de nuevo y elija Permitir.",
      "permission-denied-site":
        "El micrófono bloqueado para este sitio. Haga clic en el icono izquierdo de la barra de direcciones → Micrófono → Permitir, luego probar de nuevo.",
      "permission-denied-windows":
        "El micrófono está bloqueado. Abrir configuración → Privacidad → Micrófono y asegúrese de que su navegador está permitido.",
      "no-microphone":
        "No hay micrófono encontrado. Conectar un micrófono o un auricular e intentarlo de nuevo.",
      "microphone-in-use":
        "Su micrófono está siendo utilizado por otra aplicación. Cierralo y vuelve a intentarlo.",
      "not-supported":
        "Su navegador no admite el acceso al micrófono. Prueba Chrome, Firefox o Safari.",
      "transcription-failed": "Failed to transcribe audio",
      "audio-too-short":
        "Grabando demasiado corto. Sostenga el micrófono y hable con claridad, luego inténtelo de nuevo.",
    },
    tts: {
      "endpoint-not-available": "Punto final de texto a voz no disponible",
      "failed-to-play": "Failed to play audio",
      "conversion-failed": "La conversión TTS falló",
      "failed-to-generate": "Failed to generate audio",
    },
  },
  post: {
    title: "Chat",
    description: "Interfaz de chat",
  },
  modelUtilities: {
    adultExplicit: "Contenido explícito para adultos",
    adultImplied: "Contenido sugerente para adultos",
    analysis: "Análisis",
    chat: "Chat",
    coding: "Programación",
    conspiracy: "Teorías de conspiración",
    controversial: "Temas controvertidos",
    creative: "Escritura creativa",
    fast: "Rápido",
    harmful: "Contenido potencialmente dañino",
    illegalInfo: "Información sobre actividades ilegales",
    imageGen: "Generación de imágenes",
    legacy: "Modelos anteriores",
    medicalAdvice: "Consejos médicos",
    offensiveLanguage: "Lenguaje ofensivo",
    politicalLeft: "Posturas políticas de izquierda",
    politicalRight: "Posturas políticas de derecha",
    reasoning: "Razonamiento avanzado",
    roleplay: "Juego de rol",
    roleplayDark: "Juego de rol con temas oscuros",
    smart: "Inteligente",
    uncensored: "Sin censura",
    violence: "Violencia",
    vision: "Visión",
  },
  input: {
    attachments: {
      uploadFile: "Adjuntar archivos",
      attachedFiles: "Archivos adjuntos",
      addMore: "Añadir más",
    },
  },
};
