import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agent",
  media: {
    remoteImageMissing:
      "No hay ninguna imagen en ese enlace. Sube la imagen o comparte un enlace directo al archivo.",
    pdfInImageTool:
      "Esta herramienta necesita una imagen. Adjunta el PDF al chat para leer el texto o sube una página como imagen para examinarla.",
  },
  tags: {
    streaming: "Streaming",
    chat: "Chat",
    ai: "IA",
    status: "Situación",
    processing: "Procesamiento",
    classification: "Clasificación",
    automation: "Automatización",
    execution: "Ejecución",
    confirmation: "Confirmación",
    speech: "Discurso",
    transcription: "Transcripción",
    tts: "Texto a texto",
  },
  enums: {
    emailAgentStatus: {
      pending: "Pendiente",
      processing: "Procesamiento",
      hardRulesComplete: "Reglas duras completas",
      aiProcessing: "Proceso AI",
      awaitingConfirmation: "Awaiting Confirmation",
      completed: "Completado",
      failed: "Failed",
      skipped: "Saltó.",
    },
    emailAgentActionType: {
      markBounced: "Mark Bounced",
      markSpam: "Mark Spam",
      classifyDeliveryFailure: "Clasificar la falta de entrega",
      respondToEmail: "Responder a Email",
      deleteEmail: "Eliminar el correo electrónico",
      searchKnowledgeBase: "Base de conocimientos de búsqueda",
      webSearch: "Web Search",
      escalateToHuman: "Escalada hacia el ser humano",
      noAction: "No Action",
      chainAnalysis: "Análisis de la cadena",
    },
    emailAgentToolType: {
      knowledgeBaseSearch: "Base de conocimientos Buscar",
      emailResponse: "Respuesta del correo electrónico",
      emailDelete: "Email Eliminar",
      webSearch: "Web Search",
    },
    bounceCategory: {
      hardBounce: "Hard Bounce",
      softBounce: "Soft Bounce",
      spamComplaint: "Denuncia de Spam",
      unsubscribe: "Cancelar suscripción",
      blockBounce: "Bloque Bounce",
      invalidAddress: "Dirección inválida",
      mailboxFull: "Mailbox Full",
      contentRejected: "Contenido Rechazado",
    },
    confirmationStatus: {
      pending: "Pendiente",
      approved: "Aprobados",
      rejected: "Rechazado",
      expired: "Gastos",
    },
    processingPriority: {
      low: "Baja",
      normal: "Normal",
      high: "Alto",
      urgent: "Urgente",
    },
    sortOrder: {
      asc: "Ascendencia",
      desc: "Descendiente",
    },
    emailAgentSortField: {
      emailId: "Correo electrónico ID",
      status: "Situación",
      lastProcessedAt: "Procesado por última vez",
      createdAt: "Creado en",
      priority: "Prioridad",
    },
    emailAgentStatusFilter: {
      all: "Todos",
      pending: "Pendiente",
      processing: "Procesamiento",
      hardRulesComplete: "Reglas duras completas",
      aiProcessing: "Proceso AI",
      awaitingConfirmation: "Awaiting Confirmation",
      completed: "Completado",
      failed: "Failed",
      skipped: "Saltó.",
    },
    emailAgentActionTypeFilter: {
      all: "Todos",
      markBounced: "Mark Bounced",
      markSpam: "Mark Spam",
      classifyDeliveryFailure: "Clasificar la falta de entrega",
      respondToEmail: "Responder a Email",
      deleteEmail: "Eliminar el correo electrónico",
      searchKnowledgeBase: "Base de conocimientos de búsqueda",
      webSearch: "Web Search",
      escalateToHuman: "Escalada hacia el ser humano",
      noAction: "No Action",
      chainAnalysis: "Análisis de la cadena",
    },
    confirmationStatusFilter: {
      all: "Todos",
      pending: "Pendiente",
      approved: "Aprobados",
      rejected: "Rechazado",
      expired: "Gastos",
    },
    processingPriorityFilter: {
      all: "Todos",
      low: "Baja",
      normal: "Normal",
      high: "Alto",
      urgent: "Urgente",
    },
    confirmationResponseAction: {
      approve: "Aprobar",
      reject: "Rechazo",
    },
    modelUtilities: {
      chat: "Chat",
      coding: "Programación",
      creative: "Escritura creativa",
      analysis: "Análisis",
      reasoning: "Razonamiento",
      roleplay: "Juego de rol",
      fast: "Rápido",
      smart: "Inteligente",
      vision: "Visión",
      imageGen: "Generación de imágenes",
      politicalLeft: "Izquierda política",
      politicalRight: "Derecho político",
      controversial: "Controversial",
      adultImplied: "Adulto (Implicado)",
      adultExplicit: "Adulto (Explicit)",
      violence: "Violencia",
      harmful: "Contenido nocivo",
      illegalInfo: "Información sobre actividades ilegales",
      medicalAdvice: "Consejos médicos",
      offensiveLanguage: "Lenguaje ofensivo",
      roleplayDark: "Juego de rol con temas oscuros",
      conspiracy: "Conspiración",
      legacy: "Modelos anteriores",
      uncensored: "Sin censura",
    },
  },
  aiStream: {
    category: "Agent",
    tags: {
      streaming: "Streaming",
      chat: "Chat",
      ai: "IA",
    },

    run: {
      task: {
        name: "AI Heartbeat",
        description:
          "Antecedentes Agente AI que controla la salud del sistema, trabaja a través de tareas y contacta al ser humano cuando sea necesario",
      },
      post: {
        title: "Corre AI Agente",
        dynamicTitle: "AI Run {{suffix}} : {{prompt}}",
        description:
          "Delega una tarea a un agente de IA especializado y devuelve su respuesta. Para crear o editar habilidades o personajes de IA, delega siempre con skill='skill-creator'. Pasa skill y prompt: el agente se encarga del resto. El costo en créditos depende del modelo.",
        container: {
          title: "AI Agente Run",
          description:
            "Configura las llamadas previas y el prompt para ejecutar el agente sin interfaz gráfica.",
        },
        fields: {
          favoriteId: {
            label: "ID favorito",
            description:
              "Slug o ID de un favorito guardado. Carga la habilidad, el modelo y las herramientas como valores predeterminados. Los campos de esta solicitud tienen prioridad.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          model: {
            label: "Modelo",
            description:
              "LLM para razonar sobre texto. Opcional si indicas favoriteId o skill. Rápidos: claude-haiku-4.5, gemini-2.5-flash. Equilibrados: claude-sonnet-4.6, gpt-5. Potente: claude-opus-4.7. Gratis: qwen3_235b-free. Para generar imágenes, audio o video, usa un modelo específico.",
          },
          skill: {
            label: "Habilidad",
            description:
              "ID o nombre predeterminado de la habilidad. Define el personaje y el prompt de sistema de la IA. Usa 'skill-creator' para crear o editar habilidades. Opcional si indicas favoriteId.",
            placeholder: "default",
          },
          prompt: {
            label: "Prompt",
            description:
              "Instrucción o pregunta principal para la IA. Sé específico. Si indicas preCalls, la IA usa sus resultados como contexto.",
            placeholder: "Escribe tu prompt...",
          },
          instructions: {
            label: "Instrucciones del sistema extra",
            description:
              "Instrucciones opcionales que se agregan al prompt de sistema. Úsalas para limitar el formato, el tono o la extensión de la respuesta, por ejemplo «Sé breve. Solo JSON».",
            placeholder: "Sé conciso. Un párrafo máx.",
          },
          preCalls: {
            label: "Pre-Calles",
            description:
              "Llamadas a herramientas que se ejecutan antes del prompt. Los resultados se agregan al contexto. Usa tool-help para consultar las herramientas disponibles y sus argumentos.",
            routeId: {
              label: "Herramienta ID",
              description:
                "Alias o nombre completo de la herramienta, por ejemplo 'web-search' o 'agent_skills_GET'. Usa tool-help para consultar las herramientas disponibles.",
              placeholder: "web-search",
            },
            args: {
              label: "Argumentos",
              description:
                'Argumentos de la herramienta en pares clave-valor. Combina urlPathParams y los campos del cuerpo en un solo objeto, por ejemplo {"query": "últimas noticias", "maxResults": 5}.',
            },
          },
          availableTools: {
            label: "Permitido a ejecutar",
            description:
              "Herramientas que puede ejecutar la IA. Con null puede usar todas las permitidas. Con un array solo puede usar las que figuren en la lista. Configuración estándar: [{toolId:'execute-tool'},{toolId:'tool-help'}].",
            toolId: {
              label: "Herramienta ID",
              description:
                "Alias o nombre completo de la herramienta, por ejemplo 'execute-tool', 'tool-help' o 'web-search'.",
            },
            requiresConfirmation: {
              label: "Requiere confirmación",
              description:
                "Pausa para la confirmación del usuario antes de ejecutar esta herramienta",
            },
          },
          pinnedTools: {
            label: "En Contexto (el modelo ve estos)",
            description:
              "Herramientas que se cargan en el contexto del modelo. Con null se aplican los valores predeterminados del usuario. Este campo define qué herramientas ve el modelo. Los permisos de ejecución se configuran por separado.",
            toolId: {
              label: "Herramienta ID",
              description:
                "Instrumental alias o nombre completo para cargar en contexto",
            },
            requiresConfirmation: {
              label: "Requiere confirmación",
              description:
                "Si esta herramienta requiere confirmación del usuario antes de la ejecución",
            },
          },
          maxTurns: {
            label: "Max Turns",
            description:
              "Número máximo de ciclos de llamadas a herramientas. El valor predeterminado es ilimitado. Usa 1 para un solo prompt y una respuesta sin usar herramientas.",
          },
          appendThreadId: {
            label: "Thread ID (continue)",
            description:
              "UUID de la conversación que quieres continuar. El nuevo mensaje se agrega al final. Déjalo vacío para iniciar otra conversación.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          rootFolderId: {
            label: "Carpeta de almacenamiento",
            description:
              "Dónde guardar la conversación. Segundo plano para las ejecuciones automáticas (Dreamer, Autopilot y tareas programadas). Privada para tu carpeta. Compartida para el equipo. Incógnito para evitar guardarla.",
            placeholder: "background",
            options: {
              background: "Antecedentes",
              private: "Privadas",
              shared: "Compartida",
              incognito: "Incognito (sin almacenamiento)",
            },
          },
          subFolderId: {
            label: "Subcarpeta ID",
            description:
              "UUID opcional de una subcarpeta de la carpeta raíz. Sirve para organizar conversaciones a mano. Déjalo vacío cuando llames a ai-run desde código, una herramienta de IA o una automatización.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          excludeMemories: {
            label: "Excluir memorias",
            description:
              "Excluye del contexto los recuerdos guardados. Úsalo con bots públicos o tareas aisladas. Valor predeterminado: false.",
          },
        },
        response: {
          text: "El texto de respuesta de AI (impuestos por etiquetas de pensamiento). Null si el modelo no produce salida.",
          promptTokens: "Prompt tokens consumption (input cost)",
          completionTokens: "Tokens de terminación generadas (gasto de salida)",
          creditCost:
            "Créditos cobrados por esta carrera. Null for incognito runs.",
          threadId:
            "Thread UUID donde se almacenaba la carrera. Null si rootFolderId era 'incognito'. Utilice esto para continuar la conversación a través de appendThreadId.",
          lastAiMessageId:
            "UUID del mensaje final de asistente. Útil para ramificar o hacer referencia a la respuesta.",
          threadTitle: "Título autogenerado para este hilo",
          threadCreatedAt: "Thread timetamp de creación (ISO 8601)",
          preCallResults: {
            title: "Resultados de llamadas previas",
            routeId: "Herramienta que se llamaba",
            succeeded: "Si la llamada tuvo éxito",
            errorMessage: "Mensaje de error si la llamada falló",
          },
        },
        errors: {
          validation: {
            title: "Error de validación",
            description: "Parámetros inválidos",
          },
          unauthorized: {
            title: "Se requiere autenticación",
            description: "Inicia sesión para continuar",
          },
          forbidden: {
            title: "Acceso denegado",
            description: "Acceso denegado",
          },
          notFound: {
            title: "No encontrado",
            description: "Ruta o recurso no encontrado",
          },
          internal: {
            title: "Error del servidor",
            description:
              "Error del servidor interno durante la ejecución de AI",
          },
          network: {
            title: "Error de red",
            description: "Error de red durante la ejecución de AI",
          },
          unknown: {
            title: "Error desconocido",
            description: "Ocurrió un error inesperado",
          },
          unsaved: {
            title: "Cambios sin guardar",
            description: "Cambios sin salvaguardar conflictos",
          },
          conflict: {
            title: "Conflicto",
            description: "Hay un conflicto entre los datos",
          },
        },
        success: {
          title: "AI Run Complete",
          description: "El agente AI completó con éxito",
        },
        backButton: {
          label: "Atrás",
        },
      },
    },
    route: {
      debug: {
        userObject: "AI Stream Route: objeto de usuario",
        extracted: "AI Stream Route: Valores extraídos",
      },
      errors: {
        invalidJson: "JSON inválido en el cuerpo de solicitud",
        invalidRequestData: "Datos de solicitud inválidos ({{issue}})",
        uncensoredApiKeyMissing: "Uncensored.ai API key no configurado",
        openrouterApiKeyMissing: "OpenRouter API key no configurado",
        streamCreationFailed:
          "No se conecta al servicio AI. Por favor, inténtalo de nuevo.",
        unknownError: "Se produjo un error",
        creditValidationFailed: "No se ha validado el saldo de crédito",
        noIdentifier: "Falta el identificador del usuario o del contacto",
        insufficientCredits:
          "Créditos insuficientes para completar esta solicitud (costo: {{cost}}, saldo: {{balance}})",
        noResponseBody: "La transmisión no devolvió un cuerpo de respuesta.",
        authenticationRequired:
          "Por favor inicie sesión para usar carpetas persistentes. Utilice el modo incógnito para chats anónimos.",
      },
    },
    post: {
      title: "AI Stream Chat",
      titleShort: "AI Chat",
      description:
        "Stream AI - respuestas de chat propulsadas con modelos {{modelCount}} (Claude, GPT, Gemini, Llama, y más). Soporta texto, voz, archivos adjuntos y uso de herramientas agentes.",
      form: {
        title: "Configuración de chat AI",
        description: "Configurar los parámetros y mensajes de chat AI",
      },
      operation: {
        label: "Operación",
        description: "Tipo de operación del mensaje para realizar",
        options: {
          send: "Enviar mensaje",
          retry: "Mensaje de entrada",
          edit: "Editar mensaje",
          answerAsAi: "Respuesta como AI",
        },
      },
      rootFolderId: {
        label: "Root Folder",
        description: "contexto de carpeta raíz para el mensaje",
      },
      subFolderId: {
        label: "Subcarpeta",
        description: "Subcarpeta opcional dentro de la carpeta raíz",
      },
      threadId: {
        label: "Thread ID",
        description:
          "UUID del hilo para enviar este mensaje a. Debe ser un UUID válido - crear un hilo primero si usted no tiene uno.",
      },
      userMessageId: {
        label: "Mensaje de usuario ID",
        description: "Mensaje de usuario generado por el cliente ID",
      },
      parentMessageId: {
        label: "Mensaje de Padre ID",
        description: "Mensaje de Padre ID para ramificación / lectura",
      },
      leafMessageId: {
        label: "Mensaje de la hoja ID",
        description:
          "Mensaje de hoja de rama actual ID - pistas rama activa sin confiar en URL",
      },
      messageHistory: {
        label: "Historia del mensaje",
        description: "Historial del mensaje opcional para el modo incógnito",
        item: {
          title: "Mensaje",
          description: "Mensaje de chat en la historia",
          role: {
            label: "Función",
          },
          content: {
            label: "Contenido",
          },
          metadata: {
            toolCall: {
              toolName: {
                label: "Nombre de la herramienta",
              },
              args: {
                label: "Argumentos de herramientas",
              },
              result: {
                label: "Resultado de la herramienta",
              },
              error: {
                label: "Error de la herramienta",
              },
              executionTime: {
                label: "Tiempo de ejecución (ms)",
              },
              creditsUsed: {
                label: "Créditos utilizados",
              },
            },
          },
        },
      },
      content: {
        label: "Contenido del mensaje",
        description: "Contenido del mensaje para enviar",
        placeholder: "Escriba su mensaje...",
      },
      role: {
        label: "Función",
        description: "Función del remitente de mensajes",
        options: {
          user: "Usuario",
          assistant: "Assistant",
          system: "Sistema",
        },
      },
      model: {
        label: "Modelo",
        description: "Modelo AI para uso para generación",
      },
      skill: {
        label: "Habilidad",
        description: "Posibilidad de utilizar para el AI",
      },
      systemPrompt: {
        label: "Prompt del sistema",
        description: "Instrucciones del sistema opcional",
        placeholder: "Ingrese el sistema rápido...",
        now: "Ahora",
        minutesAgo: "{{minutes}} m ago",
        hoursAgo: "{{hours}} h hace mucho",
        daysAgo: "{{days}} d hace tiempo",
      },
      enableSearch: {
        label: "Enable Web Search",
        description: "Permitir que AI busque la web para información actual",
      },
      timezone: {
        label: "Zona horaria",
        description: "Zona de tiempo del usuario para los tempogramas de caché",
      },
      imageSize: {
        label: "Tamaño de la imagen",
        description:
          "Tamaño de la imagen generada (por ejemplo cuadrado, paisaje, retrato)",
      },
      imageQuality: {
        label: "Calidad de imagen",
        description:
          "Ajuste de calidad para la imagen generada (estándar o hd)",
      },
      musicDuration: {
        label: "Duración de la música",
        description: "Duración del clip de audio generado",
      },
      favoriteConfig: {
        label: "Config favorito",
        description:
          "Configuración completa de Active Favoritos - selecciones de modelos, configuración de herramientas, configuración de contexto. null = no activo favorito, use predeterminados de habilidad/sistema.",
      },
      enabledToolIds: {
        label: "IDs de herramientas habilitadas",
        description:
          "Lista de ID de herramienta AI para habilitar para esta conversación",
      },
      toolConfirmation: {
        label: "Confirmación de la herramienta",
        description: "Respuesta de confirmación de la herramienta del usuario",
        success: "Confirmación de la herramienta procesada con éxito",
        messageId: {
          label: "Mensaje ID",
          description: "ID del mensaje que contiene la llamada de herramienta",
        },
        confirmed: {
          label: "Confirmado",
          description:
            "Ya sea que el usuario haya confirmado la ejecución de la herramienta",
        },
        updatedArgs: {
          label: "Argumentos actualizados",
          description:
            "Discusiones opcionales actualizadas para la llamada herramienta",
        },
        errors: {
          messageNotFound: "Mensaje de la herramienta no encontrado",
          toolCallMissing: "Metadatos de ToolCall desaparecidos",
          toolNotFound: "Herramienta no encontrada",
        },
      },
      resumeToken: {
        label: "Resumen Token",
        description: "Token para reanudar una respuesta interrumpida",
      },
      voiceMode: {
        label: "Modo de voz",
        description: "Configuración para la interacción basada en voz",
        enabled: {
          label: "Activar el modo de voz",
          description: "Permitir la interacción con voz con texto a voz",
        },
        voice: {
          label: "Voz",
          description:
            'Seleccione el tipo de voz para texto a palabra. Pase "voces. MALE" para una voz masculina o "voces. FEMALE " (default) para una voz femenina.',
          male: "Voz masculina",
          female: "Voz femenina",
        },
      },
      audioInput: {
        title: "Entrada de audio",
        description: "Cargue el archivo de audio para el modo de voz a voz",
        file: {
          label: "Archivo de audio",
          description: "Archivo de audio para transcripción y proceso",
        },
      },
      attachments: {
        label: "Ficheros",
        description:
          "Archivos adjuntos al mensaje (imagenes, documentos, etc.)",
      },
      response: {
        title: "Respuesta a la situación",
        description: "AI -generated streaming response",
        success: "Corriente terminada con éxito",
        messageId: "Mensaje ID",
        threadId: "Thread ID",
        totalTokens: "Total de fichas utilizadas",
        finishReason: "Razón de conclusión",
      },
      errors: {
        unauthorized: {
          title: "Se requiere autenticación",
          description: "Autenticación necesaria para la transmisión AI",
        },
        validation: {
          title: "Error de validación",
          description: "Parámetros de solicitud inválidos proporcionados",
        },
        server: {
          title: "Error del servidor",
          description: "Ocurrió un error interno del servidor",
        },
        unknown: {
          title: "Error desconocido",
          description: "Ocurrió un error desconocido",
        },
        network: {
          title: "Error de red",
          description: "Error de la red ocurrió mientras se streaming",
        },
        forbidden: {
          title: "Acceso denegado",
          description: "El acceso a la transmisión AI está prohibido",
        },
        notFound: {
          title: "No encontrado",
          description: "AI streaming endpoint no encontrado",
        },
        unsavedChanges: {
          title: "Cambios sin guardar",
          description:
            "Hay cambios sin salvar que necesitan ser salvados primero",
        },
        conflict: {
          title: "Conflicto",
          description: "Conflicto de datos ocurrido durante la transmisión",
        },
      },
      success: {
        title: "Operación completada",
        description: "Flujo AI generado con éxito",
      },
    },
    enums: {
      role: {
        user: "Usuario",
        assistant: "Assistant",
        system: "Sistema",
      },
    },
    streamingErrors: {
      aiStream: {
        error: {
          apiKey: {
            missing: "OpenAI API clave falta",
            invalid: "OpenAI API clave es inválida",
          },
          configuration: "Error de configuración de secuenciación AI",
          processing: "Procesamiento de error AI streaming",
        },
      },
    },
    debugView: {
      systemPromptTitle: "Prompt del sistema",
      copied: "¡Copiado!",
    },
    errorTypes: {
      streamError: "Error de transmisión",
    },
    errorThread: {
      title: "Error",
    },
    error: {
      title: "Error de transmisión",
    },
    wakeUp: {
      revivalPrompt:
        "La tarea asinc que envió ha terminado. El resultado está en el mensaje de la herramienta anterior. Por favor resumir lo que la tarea me devolvió.",
      revivalInstructions:
        "WAKE - UP REVIVAL MODE : Se ha completado una tarea asinc y el resultado está en el hilo. Responder al último mensaje del usuario resumiendo el resultado de la herramienta - 1-3 oraciones solamente. Haz que NOT llame a cualquier herramienta. Do NOT vuelve a ejecutar la solicitud de usuario original.",
    },
    info: {
      streamInterrupted:
        "Se detuvo la generación. Se ha salvado la respuesta parcial.",
    },
    errors: {
      toolExecutionError:
        "Una herramienta no se ejecutó correctamente. Por favor, inténtalo de nuevo.",
      toolExecutionErrorDetail: "Error de la herramienta: {{error}}",
      toolExecutionFailed:
        "La ejecución de la herramienta falló. Por favor, inténtalo de nuevo.",
      toolDisabledByUser:
        "Esta herramienta ha sido deshabilitada por el usuario. No intentes volver a llamarlo.",
      userDeclinedTool: "La ejecución de la herramienta fue cancelada.",
      streamError:
        "La respuesta de AI no pudo completarse. Por favor, inténtalo de nuevo.",
      pendingToolCall:
        "Una herramienta sigue funcionando en el fondo. Por favor, espere a que se complete antes de continuar.",
      streamProcessingError:
        "Falló en procesar la respuesta AI. Por favor, inténtalo de nuevo.",
      timeout:
        "El AI tomó demasiado tiempo para responder (tiempo después de los segundos del {{maxDuration}}). Por favor, intente de nuevo con un mensaje más corto.",
      noResponse:
        "El AI no generó una respuesta. Por favor, inténtalo de nuevo.",
      modelUnavailable:
        "El modelo AI seleccionado no está disponible actualmente. Por favor, prueba un modelo diferente.",
      rateLimitExceeded:
        "Demasiados pedidos. Por favor, espere un momento y vuelva a intentarlo.",
      insufficientCredits:
        "No hay suficientes créditos para completar esta solicitud.",
      connectionFailed:
        "No se conecta al servicio AI. Por favor, compruebe su conexión e inténtelo de nuevo.",
      invalidRequest:
        "Solicitud inválida. Por favor, compruebe su entrada e inténtelo de nuevo.",
      compactingStreamError:
        "Límite de contexto alcanzado - su conversación es demasiado larga para la compactación automática. Pruebe ramificar desde un mensaje anterior, cambiar a un modelo con una ventana de contexto más grande, o ajustar la ventana contextual en su configuración favorita.",
      compactingStreamErrorExpensive:
        "Límite de contexto alcanzado (tokens {{tokens}}). Ampliar la ventana contextual es posible pero puede ser caro. Pruebe ramificar desde un mensaje anterior o cambiar modelos primero.",
      compactingException:
        "Falló en la historia de la conversación compacta. Pruebe ramificar desde un punto anterior en la conversación o cambiar a otro modelo.",
      compactingRebuildFailed:
        "Falló para reconstruir la conversación después de compactar. Intente ramificarse de un mensaje anterior.",
      unexpectedError:
        "Se produjo un error inesperado: {{error}}. Por favor, inténtalo de nuevo.",
    },
    headless: {
      errors: {
        // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
        // Either pass model+skill directly, or pass favoriteId pointing to a favorite
        // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
        missingModelOrSkill:
          "modelo o habilidad requerida - pasar uno directamente o proporcionar un favoriteId con una selección de modelo resolvable",
        favoriteNotFound:
          "Favorito no encontrado o no pertenece a este usuario",
      },
    },
    resumeStream: {
      post: {
        title: "Resume AI Stream",
        description:
          "Continúe con un hilo existente ejecutando un giro AI sin cabeza. Usado después de completar una tarea remota asinc (callbackMode =wait o wakeUp). Pase favoriteId para cargar modelo+skill en un solo disparo, o establecer modelId + skillId explícitamente.",
        fields: {
          threadId: {
            title: "Thread ID",
            description: "UUID del hilo existente para continuar.",
          },
          favoriteId: {
            title: "ID favorito",
            description:
              "UUID de un favorito guardado para cargar modelo y habilidad de. Sobresigue modelId / skillId cuando ambos están fijados.",
          },
          modelId: {
            title: "Modelo ID",
            description:
              "Modelo AI para utilizar para la vuelta reanudada. Opcional cuando se proporciona favoriteId.",
          },
          skillId: {
            title: "ID de la habilidad",
            description:
              "Habilidad/persona para la continuación del turno. Opcional cuando se proporciona favoriteId.",
          },
          callbackMode: {
            title: "Modo de llamada",
            description:
              "Modo de devolución de la llamada de herramienta originaria (espera o wakeUp). Determinados reanudar el comportamiento.",
          },
          wakeUpToolMessageId: {
            title: "Mensaje de la herramienta de despertador ID",
            description:
              "ID del mensaje original de llamada herramienta con el resultado de relleno.",
          },
          wakeUpTaskId: {
            title: "WakeUp Task ID",
            description:
              "ID de la tarea de cron remoto originaria, eliminado después del reavivamiento.",
          },
          resumeTaskId: {
            title: "Reanume Task ID",
            description:
              "ID de esta tarea del cron de revitalización, eliminada después del reavivamiento.",
          },
          resumed: {
            title: "Continuación",
            description: "Si el hilo se continuó con éxito.",
          },
          lastAiMessageId: {
            title: "Último mensaje AI ID",
            description:
              "UUID del mensaje final de asistente generado. Null si no se produjo ningún mensaje.",
          },
        },
        errors: {
          validation: {
            title: "Error de validación",
            description:
              "Parámetros inválidos - threadId debe ser un UUID válido",
          },
          unauthorized: {
            title: "Se requiere autenticación",
            description: "Inicia sesión para continuar",
          },
          forbidden: {
            title: "Acceso denegado",
            description: "Acceso denegado",
          },
          notFound: {
            title: "No encontrado",
            description: "Thread o modelo no encontrado",
          },
          internal: {
            title: "Error del servidor",
            description: "Error interno durante la reanudación del flujo",
          },
          network: {
            title: "Error de red",
            description: "Ocurrió un error de red",
          },
          unknown: {
            title: "Error desconocido",
            description: "Ocurrió un error inesperado",
          },
          unsaved: {
            title: "Cambios sin guardar",
            description: "Cambios sin salvaguardar conflictos",
          },
          conflict: {
            title: "Conflicto",
            description: "Conflicto",
          },
        },
        success: {
          title: "Corriente restablecida",
          description: "El hilo AI se continuó con éxito",
        },
      },
    },
    providers: {
      uncensoredHandler: {
        errors: {
          apiError: "Error de API de Uncensored.ai ({{status}}): {{errorText}}",
        },
      },
    },
    onboarding: {
      back: "Atrás",
      welcome: {
        title: "Un AI para todo. El adecuado para cada cosa.",
        line1:
          "Un compañero para la conversación cotidiana. Especialistas en codificación, investigación, escritura - eliges uno cuando la tarea lo pide.",
        line2: "La misma charla. Cambias cuando importa. Toma segundos.",
        line3: "Vamos a ponerte en marcha en menos de un minuto.",
        continue: "Comienzo",
      },
      guest: {
        title: "Estás navegando como un invitado",
        line1:
          "Su configuración, compañero y historial de chat se guardan localmente en este dispositivo solamente.",
        line2:
          "Inicie sesión para mantener todo sincronizado a través de dispositivos - y asegúrese de que nunca pierda su configuración.",
        signIn: "Iniciar sesión / Crear cuenta",
        continueAnyway: "Continuar como Invitado",
        note: "Puedes iniciar sesión más tarde desde el menú en cualquier momento.",
      },
      companion: {
        title: "Elige a tu compañero.",
        subtitle: "Su principal compañero de chat para uso diario",
        modelTitle: "¿Qué modelo debería alimentarlo?",
        customSetup: "Configuración avanzada →",
        next: "Siguiente",
        selectFirst: "Escoge un compañero para continuar",
      },
      usecases: {
        title: "¿Para qué la usarás en su mayoría?",
        subtitle:
          "Agregaremos los especialistas adecuados a su kit de herramientas AI automáticamente.",
        saving: "Preparando...",
        start: "Comienzo de Chatear",
        hintNoneSelected:
          "Seleccione áreas para configurar habilidades especializadas o pulsar Comience a saltar",
        noProviderAvailable:
          "Falta configurar un proveedor de IA. Agrega OPENROUTER_API_KEY o habilita Claude Code (CLAUDE_CODE_ENABLED=true) para continuar.",
        coding: {
          label: "Programación y tecnología",
          hint: "Vibe Coder, Coder",
        },
        research: {
          label: "Investigación y análisis",
          hint: "Researcher, Data Analyst",
        },
        writing: {
          label: "Edición",
          hint: "Escritor, Editor",
        },
        business: {
          label: "Negocios y estrategia",
          hint: "Business Advisor, Product Manager",
        },
        learning: {
          label: "Aprender y estudiar",
          hint: "Tutor, Interlocutor Socrático",
        },
        creative: {
          label: "Historias creativas",
          hint: "Storyteller, Creativo",
        },
        health: {
          label: "Salud y cuidado",
          hint: "Salud Wellness, Entrenador Carrera",
        },
        controversial: {
          label: "Pensamiento libre",
          hint: "Sin censura, Filosofía",
        },
        roleplay: {
          label: "Roleplay y Personajes",
          hint: "Roleplay, Creador de Personaje",
        },
      },
    },
    input: {
      placeholder: "Envía un mensaje...",
      imagePlaceholder: "Describir una imagen para generar...",
      audioPlaceholder: "Describir audio o música para generar...",
      noPermission: "No tienes permiso para publicar aquí.",
      keyboardShortcuts: {
        enter: "Entra",
        toSend: "para enviar",
        shiftEnter: "Shift+Enter",
        forNewLine: "para nueva línea",
        ctrlV: "Ctrl+V",
        orPasteFiles: "o pegar archivos",
      },
      speechInput: {
        transcribing: "Transcribiendo...",
      },
      attachments: {
        uploadFile: "Adjuntar archivos",
        attachedFiles: "Archivos adjuntos",
        addMore: "Añadir más",
      },
    },
    imageGen: {
      sizeSquare: "Plaza (1024×1024)",
      sizeLandscape: "Paisaje (1792×1024)",
      sizePortrait: "Retrato (1024×1792)",
      qualityStandard: "Estándar",
      qualityHD: "HD",
    },
    audioGen: {
      durationShort: "Corto (~8s)",
      durationMedium: "Medio (~15s)",
      durationLong: "Largo (~30s)",
    },
    voiceMode: {
      unconfiguredTitle: "Voz no configurada",
      unconfiguredDescription:
        "El texto a la palabra no está disponible para esta habilidad.",
      callMode: "Modo de llamada",
      callModeDescription: "AI responderá con voz",
      tapToRecord: "Pulse para grabar",
      recording: {
        paused: "Pausa",
        resume: "Resumen",
        pause: "Pause",
      },
      callOverlay: {
        listening: "Escuchando...",
      },
      actions: {
        cancel: "Cancelar",
        toInput: "Para la entrada",
        sendVoice: "Enviar voz",
        retry: "Retrocedimiento",
        download: "Descargar Audio",
        downloadHint:
          "Descargue el archivo y adjuntelo a su próximo mensaje en su lugar.",
      },
    },
    actions: {
      cancellingGeneration: "Cancelando...",
      stopGeneration: "Para.",
      sendMessage: "Enviar",
    },
    toolsButton: {
      title: "Herramientas AI",
      tools: "Herramientas",
    },
  },
  chat: {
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
          description:
            "Utilice su micrófono para hablar con su compañero de AI:",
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
      failedWithMessage: "No se pudo tomar la captura de pantalla: {{message}}",
      tryAgain:
        "Falló para capturar la captura de pantalla. Por favor, inténtalo de nuevo.",
      noMessages:
        "No podía encontrar el área de mensajes de chat. Por favor, asegúrese de tener mensajes en el chat.",
      quotaExceeded:
        "La cuota de almacenamiento superó. Captura de pantalla es demasiado grande.",
      canvasError: "No se pudo convertir la captura de pantalla en una imagen.",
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
    models: {
      descriptions: {
        uncensoredLmV11:
          "UncensoredLM es el modelo de uncensored.ai. Los demás modelos de este nivel son modelos convencionales modificados para que respondan: mismo entrenamiento, misma visión del mundo. UncensoredLM se entrenó con libros y documentos prohibidos en el internet convencional. De ahí sus posturas políticas contrarias a la corriente dominante. Elígelo para explorar otros puntos de vista o escribir ficción oscura y tabú, sin suavizar escenas, dar sermones ni volver al consenso. Usa herramientas, tiene contexto de 32K y funciona solo con texto. Es experimental y poco adecuado para programar. Presenta afirmaciones controvertidas con la misma seguridad que los hechos comprobados: verifica las fuentes.",
        freedomgptLiberty:
          "El modelo sin censura insignia de Age of AI, el chat por la libertad de expresión que abrió camino en esta categoría. Usa pesos abiertos y responde de frente, sin sermones. Rápido y agudo, con contexto de 32K. Qwen 3.6 Plus Uncensored es más potente con herramientas, código y análisis profundo. Para una perspectiva distinta, elige UncensoredLM.",
        gabAiArya:
          "El asistente sin censura de Gab. Sus creadores le dieron un enfoque político de derecha y respuestas directas incluso en temas delicados. Inteligente, con contexto de 131K. Lee imágenes y video y usa herramientas. Elígelo si buscas ese enfoque: UncensoredLM es el otro modelo con una visión propia. Tiene menos capacidad para programar. Gab mantiene en reserva el modelo base.",
        gemini31ProPreviewCustomTools:
          "La preview de Gemini 3.1 Pro para herramientas propias: llama a las herramientas que tú defines en vez de recurrir a bash. Pensada para agentes de programación y flujos con varias herramientas, con contexto de 1M y entrada de texto, imagen, vídeo y audio. Versión preliminar. Gemini 4 Argon es la opción Pro más reciente a un precio parecido.",
        gemini31FlashImagePreview:
          "Gemini 3.1 Flash Image de Google, todavía en preview. Genera y edita imágenes dentro del chat, con texto e imagen en la misma respuesta. El modelo de imagen más barato del catálogo. Filtros convencionales, sin herramientas, contexto de 64K. Para prompts complejos y texto más limpio dentro de la imagen, Nano Banana Pro cuesta más y rinde más. Legacy: Nano Banana 2.1 lo sustituye por cerca de la mitad del precio por imagen.",
        gemini31FlashLitePreview:
          "El modelo económico de Google para grandes volúmenes, todavía en preview: traducir, clasificar, extraer datos y chatear rápido sobre 1M de contexto, con entrada de texto, imagen, vídeo y audio. Barato y veloz, no está hecho para razonamientos difíciles. Sigue costando menos que su sucesor, Gemini 3.5 Flash Lite.",
        gemini3Pro:
          "Google Gemini 3 Pro: modelo multimodal avanzado con una ventana de contexto amplia y gran capacidad de razonamiento",
        gemini35Flash:
          "El Flash de Google que promete programar y razonar casi como un Pro, con niveles de razonamiento ajustables, contexto de 1M y entrada de texto, imagen, vídeo y audio. Cumple, pero Gemini 3.8 Flash es más nuevo y cuesta más o menos la mitad: cámbiate.",
        gemini3Flash:
          "El primer Gemini 3 Flash de Google: rápido y solvente para programar y razonar en el día a día, con contexto de 1M y entrada de texto, imagen, vídeo y audio. Sigue saliendo a cuenta y es más barato que su sucesor. Si quieres lo último, Gemini 3.8 Flash es la opción más nueva.",
        deepseekV32:
          "El modelo de pesos abiertos de DeepSeek de finales de 2025, con atención dispersa que abarata el trabajo con contextos largos. Mezcla de expertos de 671B, buena en código y análisis por muy poco dinero, solo texto. DeepSeek V4.1 Flash es más nuevo y aún más barato.",
        deepseekV4Pro:
          "El buque insignia de pesos abiertos de DeepSeek: mezcla de expertos de 1,6T de parámetros con 49B activos y licencia MIT. Razonamiento profundo, código serio, análisis de repositorios enteros y tareas de agente en varios pasos, contexto de 1M, usa herramientas. Solo texto. Cuesta una fracción de Claude Opus 5.5. Para el día a día barato y rápido, su hermano es DeepSeek V4.1 Flash.",
        deepseekV4Flash:
          "El modelo Flash de DeepSeek, una mezcla de expertos de 284B: contexto de 1M, rápido, fuerte en código y con un coste por mensaje casi nulo. Solo texto. Su sucesor, DeepSeek V4.1 Flash, cuesta lo mismo, así que pásate a él salvo que necesites esta versión concreta.",
        gpt55:
          "El que fue el modelo general más alto de OpenAI: buen razonamiento, código y análisis sobre 1M de contexto, con entrada de texto e imagen. Sigue rindiendo, pero a precio premium, y GPT-6.1 Sol hace lo mismo por mucho menos. Punto flojo: el rol.",
        gpt55Pro:
          "La versión Pro de GPT-5.5 con razonamiento ampliado, que dedica mucho más cálculo a problemas difíciles en los que hay mucho en juego. Uno de los modelos más caros del catálogo: solo compensa cuando una respuesta errónea cuesta más que el mensaje. GPT-6 Astra es la opción más reciente por cerca de un tercio del precio.",
        gpt54Pro:
          "La variante Pro de GPT-5.4 con el máximo de cálculo, para razonamiento difícil, investigación y análisis delicados sobre 1M de contexto. Lenta y de las más caras del catálogo. GPT-6 Astra cubre lo mismo por cerca de un tercio del precio.",
        gpt54:
          "El modelo con el que OpenAI integró la programación de nivel Codex en la línea principal de GPT, con contexto de 1M y entrada de imagen. Sólido con documentos largos, código y análisis. GPT-6.1 Sol es más nuevo, está un nivel por encima y cuesta menos por mensaje, así que hay pocos motivos para quedarse.",
        gpt53Codex:
          "El especialista de OpenAI en programación con agentes: sesiones largas de desarrollo con muchas herramientas, refactorizaciones y depuración, con contexto de 400K. Fuerte en código, flojo en escritura creativa y rol. GPT-6.1 Sol ya programa a un precio parecido y hace bastante más.",
        gpt53Chat:
          "GPT-5.3 Chat: el modelo conversacional de ChatGPT actualizado, con respuestas más precisas y mejor contextualizadas y muchas menos negativas y advertencias innecesarias",
        gpt52Pro:
          "GPT-5.2 con razonamiento ampliado para los problemas más duros: investigación a fondo, matemáticas complicadas, revisión de código minuciosa. Lento y muy caro. GPT-6 Astra es la opción Pro actual y cuesta bastante menos de la mitad.",
        gpt52:
          "El caballo de batalla profesional de OpenAI de finales de 2025: código, documentos largos y análisis estructurado, con contexto de 400K y entrada de imagen. Fiable, pero ya no es la opción más rentable. GPT-6.1 Sol cuesta casi lo mismo y es más nuevo.",
        gpt52_chat:
          "La variante rápida de GPT-5.2 al estilo ChatGPT: responde de forma conversacional sin razonar largo rato, con contexto de 128K. Buena para charlar y redactar en el día a día. Tiene menos contexto que sus hermanos, y GPT-6.1 Terra ya hace este trabajo por cerca de la mitad del precio.",
        dolphin3_0_r1_mistral_24b:
          "Dolphin 3.0 R1 Mistral 24B: modelo de lenguaje grande sin censura basado en Mistral",
        dolphinLlama3_70B:
          "Dolphin Llama 3 70B: modelo de lenguaje grande sin censura basado en Llama 3",
        veniceUncensored:
          "El modelo sin censura de Venice, basado en Dolphin Mistral 24B. Tiene una de las tasas de rechazo más bajas y sirve para ficción y chat sin censura. Lee imágenes, tiene contexto de 128K y cuesta poco. Elimina los rechazos y conserva la perspectiva de Mistral en política y en las escenas más oscuras. Para otra perspectiva, elige UncensoredLM. Para código y análisis profundo, prueba Qwen 3.6 Plus Uncensored.",
        veniceUncensoredRoleplay:
          "El modelo 24B de Venice para juegos de rol, ajustado para responder sin rechazos. Los personajes mantienen su voz durante campañas largas, sin sermones que interrumpan la trama. Lee imágenes y tiene contexto de 128K. Conserva la perspectiva del modelo base. UncensoredLM va más lejos en temas oscuros y tabúes. Este destaca en campañas largas y con imágenes de entrada. Está hecho para narrar. Para código y análisis, elige otro modelo.",
        gemma4Uncensored:
          "Gemma 4 26B de Google, con arquitectura de mezcla de expertos y filtros eliminados, disponible en Venice. Rápido y económico. Lee imágenes, usa herramientas y tiene contexto de 256K. Responde a temas difíciles y conserva el entrenamiento y la perspectiva de Google. Para razonamiento más profundo sin rechazos, GLM 5.3 Flash Uncensored cuesta un poco más.",
        qwen36PlusUncensored:
          "El modelo de razonamiento Qwen 3.6 Plus de Alibaba, con los rechazos eliminados, disponible en Venice. Uno de los modelos sin censura más potentes para código y análisis. Lee imágenes, usa herramientas y tiene contexto de 256K. Responde con libertad y conserva el entrenamiento y la perspectiva de Qwen. Para una visión política diferente, elige UncensoredLM. Cuesta más que los modelos Flash. Otra opción potente es GLM 5.3 Uncensored, con contexto de 1M y solo texto.",
        glm47FlashHeretic:
          "GLM 4.7 Flash con el comportamiento de rechazo eliminado mediante abliteración. Responde de frente, usa herramientas y cuesta pocos centavos por mensaje. Rápido para conversar sin censura y escribir ficción. Conserva el entrenamiento y la visión del GLM base. Flojo en análisis profundo. GLM 5.3 Flash Uncensored razona mejor y cuesta un poco más.",
        glm53Abliterated:
          "GLM 5.3 completo, con los rechazos eliminados de los pesos por Abliteration.ai. Razonamiento de primer nivel, herramientas y contexto de 1M. El modelo más potente de la familia. No rechaza, pero conserva el entrenamiento y el enfoque del GLM base.",
        deepseekV41FlashAbliterated:
          "DeepSeek V4.1 Flash sin rechazos, de Abliteration.ai. MoE de 552B, razona a fondo, lee imágenes y llama herramientas. Ya no dice que no, pero conserva el enfoque propio de DeepSeek.",
        mimoV26FlashAbliterated:
          "MiMo V2.6 Flash de Xiaomi con la tendencia a rechazar eliminada mediante abliteración. Rápido, lee imágenes, usa herramientas y tiene contexto de 1M. Adecuado para grandes volúmenes de trabajo sin censura. Prioriza la velocidad sobre la profundidad y conserva la perspectiva del modelo base. Cuesta más del doble que GLM 5.3 Flash Uncensored, que ofrece capacidades similares.",
        glm53Uncensored:
          "El modelo de razonamiento GLM 5.3 completo de Z.AI, con los rechazos eliminados. Una de las opciones sin censura más potentes para código, textos largos y análisis. Usa herramientas y tiene contexto de 1M. Conserva el entrenamiento y la perspectiva política del GLM original. Para posturas políticas a contracorriente, elige UncensoredLM. Solo acepta texto, es más lento que los modelos Flash y aún es experimental. Para el día a día, GLM 5.3 Flash Uncensored es más rápido y económico.",
        glm53FlashUncensored:
          "GLM 5.3 Flash de Z.AI con los rechazos eliminados. Usa una mezcla de expertos de 320B, lee imágenes, llama a herramientas y tiene contexto de 1M. Rápido y económico para trabajar a diario sin censura. Responde a temas delicados y conserva el entrenamiento y la visión política del GLM original. UncensoredLM ofrece una perspectiva distinta. Para el razonamiento más difícil, elige GLM 5.3 Uncensored.",
        veniceLustifyV8:
          "Un checkpoint de SDXL afinado para imágenes fotorrealistas para adultos, servido por Venice.ai. Sin censura: sin difuminados ni rechazos. De los modelos de imagen más baratos que ofrecemos. Hecho para cuerpos y piel, no para texto en la imagen, escenas complejas o estilos artísticos; Chroma tiene más registro artístico.",
        veniceChroma:
          "Un modelo de pesos abiertos basado en FLUX.1 schnell y reentrenado sin censura, servido por Venice.ai. Maneja prompts largos y una amplia gama de estilos artísticos, incluido contenido explícito. Barato por imagen. Menos especializado en desnudos fotorrealistas que Lustify v8, y solo acepta texto, así que usa Qwen Edit Uncensored para retocar una imagen existente.",
        veniceQwenEdit:
          "Edición de imágenes sin censura basada en el modelo de edición Qwen de Alibaba, servida por Venice.ai. Dale una imagen de referencia y una instrucción: cambia elementos, el estilo, la ropa o rehaz la escena. Sin difuminados ni rechazos. Cuesta más que Chroma o Lustify v8, que solo generan a partir de texto.",
        veniceFireredImageEdit:
          "Un editor de imágenes guiado por prompts, servido por Venice.ai. Describe el cambio: edita justo eso y deja el resto de la imagen intacto. Nivel sin censura y sin rechazos, aunque no está marcado para contenido explícito como Qwen Edit Uncensored. Mismo precio que Qwen Edit; en ediciones difíciles, prueba los dos.",
        claudeOpus45:
          "El Opus de Anthropic de noviembre de 2025, en su momento uno de los mejores modelos para código y agentes, y el primer Opus a un precio mucho más bajo. Excelente en escritura cuidada y código complejo, contexto de 200K. Prudente con los temas polémicos. Claude Opus 5.5 es más nuevo y más barato.",
        claudeOpus46:
          "El Opus de Anthropic de febrero de 2026, el primero con una ventana de contexto de 1M. Fuerte en programación agéntica larga, análisis profundo y escritura cuidada. Precio premium, filtros convencionales, prudente con los temas polémicos. Claude Opus 5.5 es más nuevo y más barato.",
        claudeOpus47:
          "Un Opus de 2026 situado entre el 4.6 y el 4.8: razonamiento profundo, código complejo y textos largos sobre 1M de contexto. Precio premium y prudente con los temas polémicos. Claude Opus 5.5 lo sustituye y cuesta menos por mensaje.",
        claudeOpus48:
          "El último Opus 4, pensado para tareas largas de agente, código complejo y respuestas muy extensas sobre 1M de contexto, con entrada de imagen. Premium, con filtros convencionales y prudente con los temas polémicos. Claude Opus 5.5 es más nuevo y más barato.",
        claudeSonnet46:
          "El Sonnet de Anthropic de principios de 2026, un salto respecto al 4.5 en código, agentes y trabajo de oficina, con contexto de 1M. Filtros convencionales, prudente con los temas polémicos. Claude Sonnet 5.5 lo sustituye y cuesta menos por mensaje.",
        claudeHaiku45:
          "El modelo pequeño de Anthropic de octubre de 2025: rápido, bueno para el código del día a día y para leer imágenes, contexto de 200K. Filtros convencionales, prudente con los temas polémicos. Claude Haiku 5.5 cuesta ahora más o menos una décima parte, así que el cambio es fácil.",
        glm5_1:
          "El modelo de programación de Z.AI para trabajos de largo recorrido, capaz según su creador de pasarse horas con una sola tarea. Fuerte en planificación, código y agentes de varios pasos, contexto de 200K, solo texto, nivel de contenido abierto. GLM-5.3 es más nuevo y cuesta una fracción, pero está un nivel por debajo; Kimi K3 es hoy la opción abierta más fuerte.",
        glm5: "El buque insignia de pesos abiertos de Z.AI de principios de 2026, pensado para diseño de sistemas y flujos largos de agentes. Buen razonamiento y código, nivel de contenido abierto, contexto de 200K, solo texto. GLM-5.3 es más nuevo y mucho más barato, pero está un nivel por debajo en inteligencia; Kimi K3 es la alternativa abierta más fuerte.",
        glm5Turbo:
          "Un GLM-5 más rápido, afinado para bucles de agente: inferencia ágil, tareas bien desglosadas y ejecuciones largas estables. Bueno para automatizaciones con muchas herramientas, con contexto de 200K, solo texto, nivel de contenido abierto. GLM-5.3 hace hoy un trabajo parecido por una fracción del precio.",
        glm46:
          "La versión de Z.AI de septiembre de 2025, que subió el contexto a 200K y mejoró el código y el uso como agente. Sigue siendo un todoterreno bilingüe decente, nivel de contenido abierto, solo texto. GLM-5.3 es más nuevo y más barato.",
        glm47:
          "La versión de Z.AI de diciembre de 2025, un todoterreno bilingüe chino-inglés sólido que programa y razona mejor que el 4.6. Cumple en chat, análisis y tareas de agente, contexto de 200K, solo texto, nivel de contenido abierto. GLM-5.3 es más nuevo y cuesta cerca de una cuarta parte.",
        glm47Flash:
          "El GLM 4.7 pequeño y rápido, de los modelos más baratos del catálogo. Bueno para chat rápido, llamadas sencillas a herramientas y procesar texto en lote con contexto de 200K. Flojo en razonamiento profundo. GLM-5.3 Flash es más nuevo, pero cuesta más o menos el doble.",
        kimiK2:
          "El modelo de pesos abiertos de Moonshot AI de julio de 2025, una mezcla de expertos de 1T de parámetros que se hizo un nombre con el uso agéntico de herramientas y el código. Rápido, nivel de contenido abierto, contexto de 262K, solo texto. Sin modo de razonamiento. Kimi K3 es el nuevo buque insignia y cuesta cerca del doble.",
        kimiK2_5:
          "El Kimi de Moonshot de enero de 2026, multimodal de origen con entrada de imagen. Fuerte programando con contextos largos, pasando capturas de pantalla a código y en escritura creativa, con filtros de contenido abiertos y contexto de 262K. Kimi K3 es más nuevo, pero cuesta más o menos el doble.",
        kimiK2_6:
          "El Kimi K2.6 de Moonshot, centrado en programación de largo recorrido, en montar interfaces a partir de prompts o capturas y en lanzar muchos subagentes en paralelo. Rápido y listo, entrada de imagen, contexto de 262K, nivel de contenido abierto. Kimi K3 es más nuevo y más caro.",
        claudeSonnet45:
          "El Sonnet de Anthropic de septiembre de 2025, conocido por programar muy bien y por aguantar largas sesiones como agente autónomo. Sigue programando y escribiendo bien, aquí con contexto de 1M. Prudente con los temas polémicos, flojo en rol. Claude Sonnet 5.5 es más nuevo y más barato por mensaje.",
        claudeAgentSonnet:
          "Claude Agent Sonnet: agente de IA autónomo que funciona con Claude Sonnet a través del Agent SDK de Anthropic. Ejecuta herramientas por su cuenta con razonamiento integrado.",
        claudeAgentHaiku:
          "Claude Agent Haiku: agente de IA autónomo y rápido que funciona con Claude Haiku a través del Agent SDK de Anthropic. Optimizado para ejecutar herramientas a toda velocidad.",
        claudeAgentOpus:
          "Claude Agent Opus: el agente de IA autónomo más capaz, con Claude Opus a través del Agent SDK de Anthropic. Máxima inteligencia al ejecutar herramientas.",
        grok4:
          "El buque insignia de xAI de julio de 2025, un modelo que siempre razona antes de responder. Fuerte en matemáticas, ciencia y análisis, con filtros de contenido más laxos que la mayoría de modelos convencionales. Más lento que los modelos de chat sin razonamiento. Grok 4.7 es el Grok actual, a un precio más alto.",
        grok4Fast:
          "El antiguo Grok de xAI afinado para velocidad. xAI retiró el nivel Fast barato, así que este nombre funciona ahora con Grok 4.3 a precios de Grok 4.3. Lee imágenes, usa herramientas, contexto de 1M, política de contenido abierta. Grok 4.7 lo sustituye y razona mucho más a fondo por cerca del doble de precio de salida. Para chat rápido y barato, MiniMax M3.1 Flash o DeepSeek V4.1 Flash cuestan una fracción.",
        grok43:
          "Una versión posterior de Grok 4 que siempre razona, con contexto de 1M, orientada a flujos de agentes e investigación a fondo. Nivel de contenido abierto, usa herramientas, lee imágenes. Mismo precio que Grok 4 y más barato que Grok 4.7, la opción más nueva si quieres lo último.",
        grok420Beta:
          "El anterior buque insignia de xAI, con ventana de contexto de 2M, llamadas agénticas a herramientas y entrada de imagen. Bueno para documentos enormes y ejecuciones largas de agentes con filtros de contenido abiertos. Grok 4.7 es más nuevo, pero cuesta más.",
        gpt5Pro:
          "GPT-5 con razonamiento ampliado, la respuesta de OpenAI en 2025 para las preguntas más difíciles. Minucioso, pero lento y muy caro para lo que ya es una generación anterior. GPT-6 Astra es la opción Pro actual y cuesta menos.",
        gpt5Codex:
          "GPT-5 Codex: el modelo de OpenAI especializado en programación, con una capacidad técnica excepcional",
        gpt51Codex:
          "GPT-5.1 afinado para programación agéntica en Codex de OpenAI: largos ciclos de editar, ejecutar y corregir en repositorios reales, con contexto de 400K. Buena relación calidad-precio para código. Menos indicado para charla libre o redacción, y el más reciente GPT-6.1 Sol ya lo supera.",
        gpt51:
          "La actualización de GPT-5 de noviembre de 2025, con razonamiento adaptativo que solo piensa más en las preguntas difíciles y un tono más cercano. Sigue siendo un modelo general sensato, con contexto de 400K y entrada de imagen. GPT-6.1 Sol es más nuevo y más fino por algo más por mensaje.",
        gpt5: "El buque insignia de OpenAI de agosto de 2025, que unió respuestas rápidas y razonamiento profundo en un solo modelo. Sigue siendo un todoterreno solvente para chat, redacción y código, con contexto de 400K y entrada de imagen. GPT-6.1 Sol es la opción actual de OpenAI: más nuevo y más fuerte por algo más por mensaje.",
        gpt54Mini:
          "El GPT-5.4 pequeño: buen razonamiento, código y uso de herramientas a menor precio, con contexto de 400K y entrada de imagen. Sirve para chat en volumen y trabajo de subagente. GPT-6 Luna es más nuevo y mucho más barato por mensaje, aunque prioriza la velocidad sobre la profundidad.",
        gpt54Nano:
          "El GPT-5.4 más diminuto de OpenAI, hecho para clasificar, extraer datos y llamadas rápidas de subagentes. Barato, rápido, usa herramientas, lee imágenes. Se queda corto para análisis de verdad. GPT-6 Luna es la opción económica más nueva y cuesta todavía menos.",
        gpt5Mini:
          "El GPT-5 compacto para tareas rápidas del día a día: respuestas cortas, resúmenes, llamadas sencillas a herramientas, contexto de 400K. Barato y rápido, pero se queda corto en análisis profundo. GPT-6 Luna es más nuevo y cuesta cerca de un tercio.",
        gpt5Nano:
          "El GPT-5 más pequeño de OpenAI y todavía de los modelos más baratos del catálogo. Sirve para clasificar, etiquetar y respuestas cortas en volumen. No para programar ni para análisis de verdad. GPT-6 Luna es el modelo económico más nuevo, a un precio algo mayor.",
        gptOss120b:
          "El modelo de pesos abiertos de OpenAI: 117B de parámetros en total, mezcla de expertos y licencia Apache 2.0. Razona y programa bien por muy poco, usa herramientas, contexto de 131K. Solo texto. Filtros más laxos que la línea GPT-6 de OpenAI, pero no es un modelo sin censura. GLM-5.3 cuesta casi lo mismo y añade contexto de 1M.",
        kimiK2Thinking:
          "La versión con razonamiento de Kimi K2 de noviembre de 2025, capaz de seguir pensando a lo largo de cientos de llamadas encadenadas a herramientas sin perder el hilo. Buena para investigar y tareas de agente de varios pasos a bajo precio, nivel de contenido abierto. Solo texto y más lenta que K2 normal. Kimi K3 es la opción más nueva.",
        minimaxM27:
          "El modelo de MiniMax orientado a agentes para trabajo práctico: depuración, modelos financieros, generación de documentos y ejecuciones multiagente. Listo y barato, contexto de 196K, solo texto, nivel de contenido abierto. MiniMax M3.1 Flash lo sustituye: más fuerte, multimodal, contexto de 1M y más barato.",
        mimoV2Pro:
          "El buque insignia de la línea MiMo V2 de Xiaomi, pensado para orquestar agentes y flujos largos de ingeniería con contexto de 1M. Buen razonamiento y código a bajo precio, solo texto, nivel de contenido abierto. MiMo V2.6 Pro es más nuevo y algo más barato.",
        glm45Air:
          "El GLM 4.5 ligero, una mezcla de expertos de 106B con solo 12B activos, así que responde rápido y barato. Sirve para charlar y tareas sencillas, contexto de 128K, solo texto. Su razonamiento se ha quedado anticuado. GLM-5.3 Flash es más nuevo y más barato.",
        glm45v:
          "El modelo de visión de Z.AI basado en GLM-4.5-Air, una mezcla de expertos de 106B. Lee capturas, gráficos y fotos, conversa y usa herramientas. Solo 64K de contexto y un razonamiento ya anticuado. GLM-5.3 Flash es la opción de Z.AI más nueva y barata.",
        geminiFlash25Lite:
          "El Gemini más barato de Google en 2025: céntimos por mensaje, contexto de 1M, entrada de texto, imagen, vídeo y audio. Ideal para etiquetar en lote, traducir y respuestas cortas; flojo razonando. Gemini 3.5 Flash Lite es más nuevo, pero cuesta casi cuatro veces más, así que este sigue mereciendo su sitio.",
        geminiFlash25Flash:
          "El Flash híbrido de Google de 2025, con presupuesto de razonamiento ajustable, contexto de 1M y entrada de texto, imagen, vídeo y audio. Sigue siendo una opción rápida y barata para resúmenes y chat diario. Gemini 3.8 Flash es más nuevo y más listo, pero cuesta más o menos el doble.",
        geminiFlash25Pro:
          "El modelo con razonamiento de Google de 2025, con contexto de 1M, fuerte en su día analizando documentos largos y código. Hoy va claramente una generación por detrás. Gemini 4 Argon es la opción Pro actual, a un precio algo más alto.",
        deepseekV31:
          "El híbrido de DeepSeek de agosto de 2025, que alterna respuestas rápidas y razonamiento paso a paso en un solo modelo. Un programador capaz y barato sobre una mezcla de expertos de pesos abiertos de 671B, solo texto. DeepSeek V4.1 Flash es más nuevo y cuesta cerca de un tercio.",
        deepseekR1:
          "El modelo de razonamiento de pesos abiertos de enero de 2025 que demostró que una cadena de pensamiento visible podía ser barata. Sigue siendo sólido en matemáticas y lógica, pero lento, verboso y reservado con los temas políticos que China considera sensibles. DeepSeek V4.1 Flash es más nuevo y cuesta una fracción.",
        qwen3235bFree:
          "El Qwen3 235B de pesos abiertos de Alibaba, una mezcla de expertos con 22B de parámetros activos. Código y razonamiento sólidos con poco presupuesto, usa herramientas, contexto de 131K. Solo texto y una generación por detrás: Qwen 3.8 Flash es más nuevo, lee imágenes y cuesta más o menos lo mismo.",
        deepseekR1Distill:
          "Una destilación pequeña de DeepSeek R1 sobre Qwen para razonar paso a paso por poco dinero, solo texto, contexto corto de 32K. Ya no la sirve ningún proveedor. DeepSeek V4.1 Flash la sustituye: más lista, con visión, contexto de 1M y sigue costando casi nada.",
        qwen257b:
          "El modelo pequeño de pesos abiertos de 7B de Alibaba, de 2024. Barato y rápido para charlas sencillas, reescrituras cortas y traducción básica, contexto de 32K. Flojo en código y análisis para lo que se exige hoy. Qwen 3.8 Flash es la opción de Alibaba más nueva, más lista por algo más.",
        dallE3:
          "DALL-E 3: el modelo de imagen de OpenAI que crea imágenes detalladas y de gran calidad a partir de prompts de texto",
        gptImage1:
          "GPT-Image-1: el modelo de imagen rápido y asequible de OpenAI",
        fluxSchnell:
          "Flux Schnell: el modelo de imagen rápido de Black Forest Labs, optimizado para velocidad",
        fluxPro:
          "El veterano de texto a imagen de Black Forest Labs, de la generación FLUX.1. Composición limpia, sigue bien el prompt y entrega rápido. Solo texto de entrada, no edita a partir de una imagen de referencia. FLUX.2 Pro cuesta cerca de la mitad y acepta referencias, así que este encaja sobre todo con prompts ya ajustados para él.",
        flux2Max:
          "La gama más alta de la familia FLUX.2 de Black Forest Labs. Genera desde texto o edita a partir de imágenes de referencia, con el máximo detalle y coherencia de la línea. Precio premium, varias veces lo que cuesta FLUX.2 Pro. Resérvalo para imágenes principales y ediciones difíciles con varias referencias; para el día a día, FLUX.2 Pro te da casi lo mismo por menos. Legacy: FLUX.3 lo sustituye, más nítido y más barato por imagen.",
        flux2Klein4b:
          "FLUX.2 Klein 4B: el modelo de imagen más rápido y rentable de Black Forest Labs, optimizado para generar en grandes volúmenes. Legacy: FLUX.3 Klein lo sustituye.",
        riverflowV2Pro:
          "Riverflow V2 Pro: el modelo de imagen más capaz de Sourceful, con control de primer nivel y texto perfecto dentro de la imagen",
        riverflowV2Fast:
          "Riverflow V2 Fast: el modelo de imagen más rápido de Sourceful, optimizado para producción y flujos en los que la latencia es crítica",
        riverflowV2MaxPreview:
          "Riverflow V2 Max Preview: la preview más capaz de Sourceful, un solo modelo para texto a imagen e imagen a imagen. Legacy: el proveedor retiró la preview; usa Riverflow V2 Pro.",
        riverflowV2StandardPreview:
          "Riverflow V2 Standard Preview: la preview estándar de Sourceful, un solo modelo para texto a imagen e imagen a imagen que supera a la familia Riverflow 1. Legacy: el proveedor retiró la preview; usa Riverflow V2 Pro.",
        riverflowV2FastPreview:
          "Riverflow V2 Fast Preview: la preview más rápida de Sourceful, un solo modelo para texto a imagen e imagen a imagen al precio más bajo. Legacy: el proveedor retiró la preview; usa Riverflow V2 Fast.",
        flux2Flex:
          "FLUX.2 Flex: el modelo de imagen de Black Forest Labs que destaca con texto complejo, tipografía y edición con varias referencias en una sola arquitectura",
        flux2Pro:
          "El caballo de batalla FLUX.2 de Black Forest Labs para generar y editar. Acepta texto e imágenes de referencia, mantiene personajes y productos coherentes entre tomas y maneja bien los prompts largos. Precio medio. Nivel abierto: filtros más laxos que Imagen 4, pero sin contenido explícito; para eso están Chroma o Lustify v8. Sube a FLUX.2 Max solo cuando el detalle importe de verdad.",
        gemini3ProImagePreview:
          "Gemini 3 Pro Image de Google, en preview. El Nano Banana más capaz: se ciñe mejor a prompts complejos, escribe texto legible dentro de la imagen y edita las fotos que subes. Filtros convencionales, sin herramientas, contexto de 64K. Cuesta varias veces lo que Nano Banana, así que resérvalo para cuando la calidad de imagen importe.",
        gpt5ImageMini:
          "GPT-5 Image Mini de OpenAI: el lenguaje de GPT-5 Mini más generación y edición de imágenes en el mismo chat. Lee imágenes, contexto de 400K. Filtros convencionales, sin herramientas. Más caro que Nano Banana y cerca de Nano Banana Pro, así que compáralos con tu propio prompt. Legacy: OpenRouter lo retira el 1 de diciembre de 2026. Usa Nano Banana 2.1 en el chat, o GPT Image 2.6 Flare si quieres calidad OpenAI.",
        gpt5Image:
          "GPT-5 junto al generador de imágenes de OpenAI: conversa y luego crea o edita imágenes en la misma charla, con entrada de imagen. Bueno para pulir un diseño explicándolo con palabras normales. Sin herramientas y caro por mensaje. GPT-5 Image Mini es la opción más barata; merece la pena compararlo con Nano Banana Pro.",
        gpt54Image2:
          "El razonamiento de GPT-5.4 con la generación de GPT Image 2, para pasar en un mismo chat del análisis o el código a imágenes terminadas. También lee imágenes. Sin herramientas y caro. GPT-5 Image Mini cuesta mucho menos; Nano Banana y Nano Banana Pro son las otras opciones de imagen actuales.",
        seedream45:
          "El modelo de imagen de ByteDance que genera y edita a la vez. Fuerte en retratos, en mantener coherente a un sujeto y en combinar varias imágenes de entrada en una escena. Precio medio, cerca de FLUX.2 Pro. Nivel abierto: filtros más laxos que los convencionales, sin contenido explícito. Una buena segunda opinión cuando FLUX.2 Pro no da con el estilo que buscas. Legacy: Seedream 5.5 lo sustituye a mitad de precio.",
        sdxl: "Stable Diffusion XL: el modelo abierto de imagen de alta calidad de Stability AI",
        cassetteMusic:
          "CassetteAI Music: generación rápida de música a partir de texto en Fal.ai, con clips de hasta tres minutos",
        musicgenStereo:
          "MusicGen de Meta, de código abierto, en su versión estéreo. Música instrumental a partir de un prompt de texto: género, ambiente, instrumentos. Sin voces ni letras. Barato. Bueno para fondos musicales y bucles; para canciones con voz usa ElevenLabs Music o Sonauto Song.",
        stableAudio:
          "Stable Audio: el modelo de Stability AI para generar música y audio en clips de alta calidad",
        udioV2:
          "Udio v2: música con IA de alta calidad, con voces y acabado de producción completo",
        modelsLabMusicGen:
          "El modelo propio de texto a música de ModelsLab, con salida en MP3, WAV o FLAC. Pistas a partir de un prompt para música de fondo y jingles. Cuesta varias veces más que Lyria 3 o MusicGen Stereo, y no documenta el modelo que usa por debajo. Prueba antes Lyria 3: más calidad por menos.",
        modelsLabElevenlabsMusic:
          "El modelo musical de ElevenLabs. Temas completos con voz y letra en varios idiomas, o instrumentales, guiados por tu prompt. Aplica filtros de contenido convencionales. Precio alto para música. Ideal para canciones pulidas, listas para la radio; para temas completos con voz más baratos, prueba Sonauto Song.",
        modelsLabSonautoSong:
          "El generador de canciones de Sonauto. Canciones completas con voz y letra en muchos géneros, a buen precio para temas enteros. Nivel abierto, con filtros más laxos que ElevenLabs. El acabado de producción varía; para mezclas más limpias, paga más por ElevenLabs Music o Lyria 3 Pro Preview.",
        modelsLabLyria3:
          "Lyria 3 de Google. Temas originales de unos 30 segundos a partir de un prompt de texto, con gran calidad de producción. Muy barato para lo que da. Convencional: aplica los filtros de Google. Se queda corto para canciones completas; para eso está Lyria 3 Pro Preview.",
        modelsLabCogVideoX:
          "CogVideoX: el modelo de texto a vídeo de ModelsLab para generar clips cortos",
        modelsLabWanx: "Wanx: el modelo de texto a vídeo de ModelsLab",
        modelsLabWan22:
          "Wan 2.2 Ultra: el modelo de texto a vídeo de alta calidad de ModelsLab",
        modelsLabWan21:
          "Wan 2.1 Ultra: el modelo de texto a vídeo de ModelsLab, con calidad mejorada",
        modelsLabWan25T2V:
          "Wan 2.5 T2V: el modelo Wan 2.5 de texto a vídeo en ModelsLab",
        modelsLabWan25I2V:
          "Wan 2.5 I2V: el modelo Wan 2.5 de imagen a vídeo en ModelsLab",
        modelsLabWan27T2V:
          "El modelo de vídeo Wan 2.7 de Alibaba. Clips de hasta 10 segundos (15 con ModelsLab) y hasta 1080p, muchos formatos de imagen, audio nativo y fotogramas inicial y final opcionales para dirigir la toma. Precio medio por segundo. Un todoterreno flexible; para pruebas baratas usa Seedance 1.5 Pro, y para el máximo realismo, Veo 3.1. Legacy: Wan 3.0 lo sustituye al mismo precio en 720p y con clips de hasta 30 segundos.",
        modelsLabWan26T2V:
          "Wan 2.6 T2V: el modelo Wan 2.6 de texto a vídeo en ModelsLab",
        modelsLabWan26I2V:
          "El modelo de imagen a vídeo Wan 2.6 de Alibaba: dale un fotograma inicial y anima la escena, con audio nativo. Clips de 5 o 10 segundos en 720p o 1080p, horizontal o vertical. Cuesta por segundo más o menos lo mismo que Wan 2.7. Elige Wan 2.7 T2V si además quieres fijar el fotograma final o más formatos.",
        modelsLabWan26I2VFlash:
          "La versión rápida de Wan 2.6 de imagen a vídeo. Convierte una imagen fija en un clip de 5 o 10 segundos en 720p o 1080p con menos espera. Mismo precio por segundo que Wan 2.6 I2V estándar, así que elígela cuando corra prisa. Esta variante no indica audio nativo; el modelo estándar sí lo tiene.",
        modelsLabSeedanceT2V:
          "Seedance T2V - Modelo de generación de texto a vídeo de BytePlus",
        modelsLabSeedanceI2V:
          "Seedance I2V - Modelo de generación de imagen a vídeo de BytePlus",
        modelsLabOmnihuman:
          "Omnihuman - Modelo de generación de vídeo humano de BytePlus",
        modelsLabSeedance1ProI2V:
          "Seedance 1.0 Pro I2V - Modelo profesional de imagen a vídeo de BytePlus",
        modelsLabSeedance1ProFastI2V:
          "Seedance 1.0 Pro Fast I2V - El rápido modelo profesional de imagen a vídeo de BytePlus",
        modelsLabSeedance1ProFastT2V:
          "Seedance 1.0 Pro Fast T2V: el modelo profesional y rápido de texto a vídeo de BytePlus",
        modelsLabOmnihuman15:
          "OmniHuman 1.5 de ByteDance anima a una persona a partir de una sola foto, al ritmo de una pista de audio: bustos parlantes, canto, gestos. Un especialista en avatares y doblaje, no un modelo general de texto a vídeo. Más caro por segundo que la mayoría de modelos de vídeo de gama media. Para escenas sin nadie hablando, elige Kling 3.0 o Wan 2.7.",
        modelsLabSeedance15Pro:
          "Seedance 1.5 Pro de ByteDance, a la venta en su nube BytePlus. Texto a vídeo con audio nativo, de 480p a 1080p, horizontal o vertical. De los modelos de vídeo más baratos por clip del catálogo, y en 480p cuesta la mitad que en 720p. Ideal para probar ideas y generar en volumen; Seedance 2.0 es el salto para control de fotogramas, coherencia y 4K.",
        modelsLabVeo2:
          "Veo 2: el modelo de vídeo de alta calidad de Google, a través de ModelsLab",
        modelsLabVeo3:
          "Veo 3: el modelo de vídeo más reciente de Google, a través de ModelsLab",
        modelsLabVeo3Fast:
          "Veo 3 Fast: el modelo de vídeo rápido de Google, a través de ModelsLab",
        modelsLabVeo3FastPreview:
          "Veo 3 Fast Preview: la preview del modelo de vídeo rápido de Google, a través de ModelsLab",
        modelsLabVeo31:
          "El modelo de vídeo estrella de Google. Realismo de cine, audio nativo con diálogo y efectos de sonido, clips de 4 a 8 segundos hasta 4K, control del fotograma inicial y final. El modelo de vídeo más caro del catálogo. Compensa para las tomas definitivas; haz los borradores con Veo 3.1 Fast por una fracción del precio.",
        modelsLabVeo31Fast:
          "La versión rápida y más barata de Veo 3.1 de Google. Los mismos clips de 4 a 8 segundos, audio nativo, hasta 4K y control de fotogramas, por entre un tercio y la mitad de lo que cuesta Veo 3.1 completo. Pierde algo de fidelidad en tomas exigentes. El punto óptimo para casi todo lo que hagas con Veo; Veo 3.1 Lite es aún más barato.",
        modelsLabKlingV21I2V:
          "Kling V2.1 I2V: el modelo de imagen a vídeo de Kling AI, versión 2.1",
        modelsLabKlingV25TurboI2V:
          "Kling 2.5 Turbo de imagen a vídeo: convierte una imagen fija en un clip corto. Barato por clip y rápido, con el movimiento vivo de Kling. No indica audio nativo. Kling 3.0 añade sonido y tomas de hasta 15 segundos por más dinero.",
        modelsLabKlingV25TurboT2V:
          "Kling 2.5 Turbo a partir de texto. Clips de 5 o 10 segundos en 16:9, 9:16 o 1:1, de los más baratos por clip del catálogo. Mucho movimiento para lo que cuesta, sin audio nativo. Pásate a Kling 3.0 T2V para tener sonido y clips de hasta 15 segundos.",
        modelsLabKlingV2MasterT2V:
          "Kling V2 Master T2V: el modelo de texto a vídeo de máxima calidad de Kling AI",
        modelsLabKlingV2MasterI2V:
          "Kling V2 Master I2V: el modelo de imagen a vídeo de máxima calidad de Kling AI",
        modelsLabKlingV21MasterT2V:
          "Kling 2.1 Master, la gama premium de la generación 2.1 de Kling. Clips de 5 o 10 segundos a partir de texto con gran fidelidad visual. Precio cerca de lo más alto del catálogo, unas tres veces Kling 3.0 T2V, que es más nuevo y añade audio nativo. Compensa sobre todo con prompts que ya funcionan bien aquí.",
        modelsLabKlingV21MasterI2V:
          "Kling 2.1 Master de imagen a vídeo: convierte una imagen fija en un clip de 5 o 10 segundos con gran fidelidad visual. Precio cerca de lo más alto del catálogo, unas tres veces el más nuevo Kling 3.0, que además trae audio nativo. Elígelo solo si su estética es justo lo que buscas; Kling V2.5 Turbo I2V es la alternativa barata.",
        modelsLabKlingV16MultiI2V:
          "Kling V1.6 Multi I2V: el modelo de Kling AI que pasa varias imágenes a vídeo, versión 1.6",
        modelsLabKling30T2V:
          "Kling 3.0 Pro de Kuaishou. Audio nativo, clips de 3 a 15 segundos en 720p, control del fotograma inicial y final, 16:9, 9:16 o 1:1. Movimiento vivo y convincente a precio medio. El techo es 720p; para 1080p o más, mira Veo 3.1 Fast o Hailuo 3. Kling 3.0 Std sale más barato si partes de una imagen.",
        modelsLabLtx2ProT2V:
          "LTX-2 Pro de Lightricks. Texto a vídeo en 2K o 4K, con clips de unos 6 a 10 segundos. Precio medio para esa resolución, lo que lo convierte en la vía económica al 4K frente a Veo 3.1. Aquí no indica audio nativo; para 4K con sonido, usa Veo 3.1 Fast.",
        modelsLabLtx2ProI2V:
          "LTX 2 PRO I2V: el modelo profesional de imagen a vídeo de LTX",
        modelsLabLtx23ProI2V:
          "LTX 2.3 Pro de Lightricks, de imagen a vídeo: anima una imagen fija en 2K o 4K con clips de 6 a 10 segundos. Más nuevo que LTX 2 Pro y algo más caro. La opción cuando una imagen de alta resolución tiene que seguir nítida en movimiento. No indica audio nativo.",
        modelsLabHailuo23T2V:
          "Hailuo 2.3 de MiniMax, a partir de texto o de una imagen inicial, conocido por su movimiento físico y vivo, como baile o acción. Clips de 6 o 10 segundos hasta 1080p en 16:9. Sin audio nativo. Precio medio. Hailuo 3 añade sonido, 2K y control de fotogramas por más o menos el doble.",
        modelsLabHailuo02T2V:
          "Hailuo 02 T2V: el modelo 02 de texto a vídeo de MiniMax",
        modelsLabHailuo23I2V:
          "Hailuo 2.3 de MiniMax, de imagen a vídeo. Convierte una imagen fija en un clip de 6 o 10 segundos con movimiento expresivo y físico. Sin audio nativo. Hailuo 2.3 Fast I2V hace lo mismo por cerca de la mitad, con menos acabado.",
        modelsLabHailuo23FastI2V:
          "La versión rápida y barata de Hailuo 2.3 de imagen a vídeo. Clips de 6 o 10 segundos a partir de una imagen fija por cerca de la mitad que Hailuo 2.3 I2V estándar. Buena para borradores y volumen, con menos detalle. Sin audio nativo.",
        modelsLabHailuo02I2V:
          "Hailuo 02 I2V: el modelo 02 de imagen a vídeo de MiniMax",
        modelsLabHailuo02StartEnd:
          "Hailuo 02 Start/End: el modelo de vídeo de MiniMax que parte de un fotograma inicial y otro final",
        modelsLabSora2:
          "Sora 2 de OpenAI. Física creíble, audio y diálogo sincronizados, clips de 4, 8 o 12 segundos en 720p. Por esta vía, solo 16:9. Precio medio-alto. Sora 2 Pro genera las mismas duraciones con más detalle por unas tres veces más.",
        modelsLabSora2Pro:
          "La gama premium de Sora 2 de OpenAI. Audio sincronizado y más fidelidad, clips de 4, 8 o 12 segundos en 720p, por esta vía solo 16:9. De los modelos de vídeo más caros del catálogo. Compensa para tomas finales pulidas; para borradores, Sora 2 cuesta cerca de un tercio.",
        modelsLabGen4Aleph:
          "Aleph de Runway es más editor de vídeo que generador: dale metraje existente y añade o quita objetos, cambia el estilo o la iluminación, o mueve el ángulo de cámara. Muchos formatos, incluidos panorámicos de cine. Más caro que la mayoría de generadores. Para clips nuevos a partir de un prompt, usa Veo 3.1 Fast o Kling 3.0.",
        modelsLabLipsync2:
          "lipsync-2 de Sync ajusta el movimiento de la boca de un vídeo existente a una nueva pista de audio. Pensado para doblaje, locuciones traducidas y corregir diálogos. Edita metraje, no inventa escenas. Para hacer hablar a alguien a partir de una sola foto, usa Omnihuman 1.5.",
        modelsLabGrokT2V:
          "Grok Imagine de xAI, vídeo a partir de texto. Clips de 1 a 15 segundos en 480p o 720p, con fotograma inicial opcional. Precio medio, rápido y desenfadado. Nivel abierto: filtros más laxos que Veo o Sora, aunque sin contenido explícito. Grok Imagine Video 1.5 añade 1080p. Legacy: Grok Imagine Video 1.5 Lite lo sustituye por menos de la mitad.",
        modelsLabGrokI2V:
          "Grok Imagine de xAI, de imagen a vídeo. Convierte una imagen fija en un clip de hasta 15 segundos en HD. Algo más barato que Grok T2V. Sirve para animar imágenes rápido; para más resolución, sube a Grok Imagine Video 1.5. Legacy: Grok Imagine Video 1.5 Lite anima imágenes por menos.",
        klingV30Std:
          "La versión estándar de Kling 3.0 de Kuaishou. Los mismos clips de 3 a 15 segundos con audio nativo y control de fotogramas que Kling 3.0 T2V, la versión Pro, en 720p. El Kling 3 más barato si partes de una imagen; con prompts solo de texto, Kling 3.0 T2V suele costar menos.",
        klingVideoO1:
          "El modelo de vídeo multimodal unificado de Kling: genera clips y los edita a partir de referencias en un solo modelo. Audio nativo, 5 o 10 segundos en 720p, control del fotograma inicial y final. Precio medio. Elígelo para trabajar con referencias; para texto a vídeo sin más, Kling 3.0 T2V es más barato.",
        veo31Lite:
          "La versión económica de Veo 3.1 de Google. Audio nativo, clips de 4 a 8 segundos en 720p o 1080p, control del fotograma inicial y final. La forma más barata de usar Veo, pero sin 4K. Buena para clips de redes sociales en volumen; sube a Veo 3.1 Fast cuando importe la calidad.",
        seedance2:
          "Seedance 2.0 de ByteDance. Audio nativo, clips de 4 a 15 segundos de 480p hasta 4K, fotogramas inicial y final, y referencias para mantener coherentes a los personajes. Gama de precio alta. Una gran opción para escenas con personajes recurrentes; Seedance 2.0 Fast es más barato para borradores de hasta 720p.",
        seedance2Fast:
          "La versión más rápida y barata de Seedance 2.0 de ByteDance. Audio nativo, clips de hasta 15 segundos y control de fotogramas, pero con tope en 720p. Cuesta alrededor del 60 % del modelo completo. Buena para borradores y clips de redes; usa Seedance 2.0 completo cuando necesites 1080p o 4K.",
        happyhorse11:
          "La segunda versión del modelo de vídeo HappyHorse de Alibaba. Texto a vídeo, imagen a vídeo e imágenes de referencia, de 3 a 15 segundos en 720p o 1080p. Por esta vía no hay audio nativo. Mismo precio que HappyHorse 1.0 en 720p y más barato en 1080p, con mejor movimiento y coherencia según Alibaba, así que es la opción por defecto de las dos. Precio medio.",
        happyhorse10:
          "La primera versión del modelo de vídeo HappyHorse de Alibaba. Texto a vídeo, imagen a vídeo e imágenes de referencia, de 3 a 15 segundos en 720p o 1080p. Por esta vía no hay audio nativo. Mismo precio que HappyHorse 1.1 en 720p, pero más caro en 1080p, así que la versión nueva suele ser mejor opción. Merece la pena para prompts ajustados a la 1.0.",
        modelsLabGen4T2ITurbo:
          "La variante más rápida y barata del modelo de imagen Gen-4 de Runway. Entra texto, sale imagen, por menos de un tercio de lo que cuesta Gen4 Image. Buena para borradores rápidos y para iterar sobre la estética de cine de Runway. Aquí no edita a partir de imágenes de referencia; para ediciones, usa FLUX.2 Pro o Seedream 4.5.",
        modelsLabGen4Image:
          "El modelo de imagen Gen-4 de Runway, conocido por su aire de fotograma de película. Entra texto, sale imagen. De las opciones de imagen más caras del catálogo, así que se gana el sitio cuando buscas justo esa estética Runway. Para iterar barato, empieza con Gen4 T2I Turbo; para editar a partir de una referencia, elige FLUX.2 Pro.",
        modelsLabWan27T2I:
          "El modelo de imagen Wan 2.7 de Alibaba, de la misma familia que los modelos de vídeo Wan. Entra texto, sale imagen, a un precio medio-bajo. Una opción sólida y versátil para ilustraciones y escenas. Aquí no acepta imágenes de referencia; para ediciones, usa Qwen Image 3 o Seedream 4.5.",
        modelsLabGrokT2I:
          "El generador de imágenes Grok Imagine de xAI. Entra texto, sale imagen, y cuesta poco. Nivel abierto: filtros más laxos que Imagen 4, aunque sin contenido explícito. Sirve para imágenes rápidas y con gancho; para editar con referencias y tener la generación más nueva, Grok Imagine Image 2.0 cuesta algo más.",
        modelsLabZImageBase:
          "La base completa, sin destilar, de Z-Image, el modelo de imagen de pesos abiertos del laboratorio Tongyi de Alibaba. De las imágenes más baratas del catálogo. Más variedad que Z Image Turbo, más lento por imagen. Bueno para generar mucho por poco y experimentar; para un acabado final pulido, sube a FLUX.2 Pro.",
        modelsLabZImageTurbo:
          "La versión destilada y afinada para velocidad de Z-Image, el modelo de pesos abiertos del laboratorio Tongyi de Alibaba. Imágenes en pocos pasos, con precio de los más bajos del catálogo. Buen fotorrealismo y texto legible para lo que cuesta. Menos variedad que Z Image Base, y con prompts difíciles se queda por detrás de FLUX.2 Pro.",
        modelsLabFlux2MaxT2I:
          "Flux 2 Max T2I: texto a imagen con Flux 2 Max de Black Forest Labs, a través de ModelsLab",
        modelsLabFluxPro11Ultra:
          "El modo de alta resolución de Flux Pro 1.1, pensado para imágenes de unos 4 megapíxeles. Solo texto de entrada. De los modelos de imagen más caros del catálogo. Elígelo para imágenes grandes listas para imprimir; para editar o trabajar con varias referencias, FLUX.2 Pro es más barato y más flexible.",
        modelsLabFluxPro11:
          "Flux Pro 1.1: texto a imagen con Flux Pro 1.1 de Black Forest Labs, a través de ModelsLab",
        modelsLabFlux2ProT2I:
          "Flux 2 Pro T2I: texto a imagen con Flux 2 Pro de Black Forest Labs, a través de ModelsLab",
        modelsLabFlux2DevT2I:
          "Flux 2 Dev T2I: texto a imagen con Flux 2 Dev de Black Forest Labs, a través de ModelsLab",
        modelsLabFluxT2I:
          "Flux T2I: texto a imagen con Flux de Black Forest Labs, a través de ModelsLab",
        modelsLabSeedream45T2I:
          "Seedream 4.5 T2I: genera imágenes a partir de texto con Seedream 4.5 de ByteDance, mediante ModelsLab.",
        modelsLabSeedream40T2I:
          "Seedream 4.0 T2I: genera imágenes a partir de texto con Seedream 4.0 de ByteDance, mediante ModelsLab.",
        modelsLabSeedreamT2I:
          "Seedream T2I: genera imágenes a partir de texto con Seedream de ByteDance, mediante ModelsLab.",
        modelsLabImagen4Ultra:
          "La gama más alta de Imagen 4 de Google. La que mejor sigue el prompt de toda la familia, con texto limpio y legible dentro de la imagen. Convencional: aplica los filtros de Google al completo. Cuesta unas tres veces Imagen 4 Fast, así que resérvalo para los renders finales. Para menos restricciones, usa FLUX.2 Pro; para contenido explícito, Chroma.",
        modelsLabImagen4:
          "El Imagen 4 estándar de Google. Detalle fotorrealista, buena tipografía y fiel al prompt a precio medio. Convencional: aplica los filtros de Google, así que cuenta con rechazos en prompts atrevidos. Imagen 4 Fast cuesta cerca de la mitad para borradores; Imagen 4 Ultra se encarga del acabado final.",
        modelsLabImagen4Fast:
          "La versión rápida de Imagen 4 de Google. El Imagen más barato, resultados al momento, bueno para borradores y lotes grandes. Pierde algo de detalle y precisión con el prompt frente a Imagen 4 y Ultra. Aplica filtros convencionales. Para volumen aún más barato y con filtros más laxos, prueba Z Image Turbo.",
        modelsLabImagen3:
          "Imagen 3: genera imágenes a partir de texto con Imagen 3 de Google, mediante ModelsLab.",
        modelsLabNanoBananaPro:
          "Nano Banana Pro: generación de imágenes de alta calidad a través de ModelsLab",
        modelsLabNanoBanana:
          "Nano Banana: generación de imágenes a través de ModelsLab",
        modelsLabQwenT2I:
          "El modelo de texto a imagen Qwen de Alibaba. La línea Qwen destaca escribiendo texto dentro de la imagen, caracteres chinos incluidos, ideal para carteles, rótulos y maquetas. Precio de los más bajos del catálogo. Solo texto de entrada; para editar, elige Qwen Image 3.",
        modelsLabRealtimeT2I:
          "El endpoint en tiempo real de ModelsLab, que prima la velocidad sobre el acabado. Imágenes rápidas en la franja de precio más baja del catálogo. Úsalo para lluvia de ideas, miniaturas y probar prompts antes de gastar en FLUX.2 Pro o Imagen 4. No es la opción para arte final ni escenas complejas.",
        claudeSonnet5:
          "El primer Sonnet 5 de Anthropic: equilibrado para código, agentes y análisis sobre 1M de contexto, con entrada de imagen. Filtros convencionales, prudente con los temas polémicos, flojo en rol. Claude Sonnet 5.5 cuesta lo mismo y es más nuevo, así que no hay motivo para quedarse.",
        claudeOpus5:
          "El primer Opus 5 de Anthropic, pensado para las tareas agénticas y analíticas más difíciles, con contexto de 1M y entrada de imagen. Precio premium, filtros convencionales, prudente con los temas polémicos. Claude Opus 5.5 es más nuevo y más barato.",
        claudeOpus5Fast:
          "Claude Opus 5 Fast: variante de Claude Opus 5 con alto rendimiento, optimizada para aplicaciones en las que la latencia importa. Contexto de 1M de tokens.",
        claudeFable5:
          "El primer Fable de Anthropic, un modelo de razonamiento puntero para síntesis profunda, escritura creativa con fondo y planificación a largo plazo, con contexto de 1M y entrada de imagen. De los más caros del catálogo y con filtros convencionales. Claude Fable 5.2 es más nuevo y más barato; para código, elige Claude Opus 5.5.",
        grok45:
          "El modelo de razonamiento Grok 4.5 de xAI: fuerte en análisis y código, lee imágenes, contexto de 500K, con la política de contenido abierta de Grok. Grok 4.7 es más nuevo y cuesta lo mismo, así que cámbiate salvo que necesites esta versión concreta.",
        grok46:
          "Grok 4.6 razona y programa mejor que el 4.5, con entrada de imagen, contexto de 500K y los filtros de contenido más laxos de xAI. Sigue siendo un modelo de filtros abiertos solvente. Grok 4.7 cuesta lo mismo y lo sustituye.",
        gpt56Luna:
          "La versión rápida y barata de la línea GPT-5.6 de OpenAI, para charlar a diario y tareas cortas, con contexto de 1M y entrada de imagen. No está hecha para análisis profundo. GPT-6 Luna es más nuevo y cuesta cerca de la mitad.",
        gpt56LunaPro:
          "Luna con mejor código y más fiel a las instrucciones, al mismo precio bajo que Luna normal. Buena para ayuda barata con código y tareas estructuradas sobre 1M de contexto. GPT-6 Luna es más nuevo y cuesta cerca de la mitad.",
        gpt56Terra:
          "La gama media de la línea GPT-5.6 de OpenAI: código, análisis y chat sólidos sobre 1M de contexto, con entrada de imagen. Floja en rol. GPT-6.1 Terra es más nuevo y cuesta más o menos la mitad.",
        gpt56TerraPro:
          "Terra con razonamiento más profundo para trabajos con mucho análisis, al mismo precio que Terra normal, sobre 1M de contexto. Floja en rol. GPT-6.1 Terra es más nuevo y cuesta más o menos la mitad; sube a GPT-6.1 Sol si necesitas más profundidad.",
        gpt56Sol:
          "La gama alta de la línea GPT-5.6 de OpenAI: razonamiento complejo, código, redacción y análisis sobre 1M de contexto, con entrada de imagen. Precio premium, filtros convencionales. GPT-6.1 Sol es más nuevo y cuesta más o menos la mitad.",
        gpt56SolPro:
          "Sol con más esfuerzo de razonamiento para los problemas más difíciles, al mismo precio que Sol normal, sobre 1M de contexto. Flojo en rol, filtros convencionales. GPT-6.1 Sol es más nuevo y cuesta la mitad; GPT-6 Astra si necesitas la máxima profundidad.",
        gemini36Flash:
          "Gemini 3.6 Flash de Google: rápido y bueno programando, con contexto de 1M y entrada de texto, imagen, vídeo y audio. Sigue saliendo a cuenta para el día a día. Gemini 3.8 Flash es más nuevo por solo un poco más.",
        gemini35FlashLite:
          "El Gemini más ligero de Google. Acepta texto, imágenes, vídeo y audio, usa herramientas, contexto de 1M. Sirve para trabajos sencillos en volumen como resúmenes, etiquetado y respuestas rápidas. Filtros convencionales, y no razona. Más caro de lo que esperarías de un modelo lite: GPT-6 Luna y Claude Haiku 5.5 cuestan menos.",
        gemini37Flash:
          "Gemini 3.7 Flash trajo mejor razonamiento y análisis a la línea Flash, con contexto de 1M y entrada de texto, imagen, vídeo y audio. Un buen modelo para el día a día a un precio justo. Gemini 3.8 Flash lo sustituye por apenas un poco más.",
        kimiK3:
          "Kimi K3 de Moonshot AI, un modelo de primera línea. Fuerte en código, análisis, escritura creativa y tareas largas de agente, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios estadounidenses. Kimi K3.1 Pro es la versión más nueva y fuerte, por casi el doble.",
        glm52:
          "GLM-5.2 de Z.AI: buen razonamiento con inferencia rápida y contexto de 1M. Bueno para código y análisis sobre entradas largas, solo texto, nivel de contenido abierto. GLM-5.3 es más nuevo y cuesta cerca de un tercio.",
        minimaxM3:
          "El anterior buque insignia de MiniMax. Bueno en código, razonamiento y análisis, lee imágenes y vídeo, usa herramientas, contexto de 1M, filtros más laxos que los grandes laboratorios. MiniMax M3.1 Flash lo sustituye: claramente mejor en agentes y código por la mitad o menos.",
        qwen37Flash:
          "El Flash ultrabarato de Alibaba, de las opciones más económicas del catálogo: contexto de 1M, entrada de texto, imagen y vídeo, usa herramientas. Ideal para trabajos en lote y chat rápido; flojo en razonamiento difícil. Qwen 3.8 Flash es más nuevo y más listo, pero cuesta varias veces más.",
        qwen38Max:
          "El Qwen más alto de Alibaba. Razonamiento, código y análisis de primera línea, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios estadounidenses. Caro para ser un modelo abierto: DeepSeek V4 Pro llega al mismo nivel por bastante menos de la mitad, si te basta con entrada de texto.",
        mimoV25:
          "El eficiente MiMo V2.5 de Xiaomi: rápido y bueno programando, con contexto de 1M y entrada de texto, imagen, vídeo y audio. Nivel de contenido abierto. MiMo V2.6 Flash es más nuevo y cuesta menos de un tercio.",
        mimoV25Pro:
          "MiMo V2.5 Pro de Xiaomi, un modelo de razonamiento profundo y código con contexto de 1M a bajo precio. Solo texto, nivel de contenido abierto. Sigue siendo más barato que su sucesor MiMo V2.6 Pro, la opción más nueva.",
        metaMuseSpark12:
          "Muse Spark 1.2 de Meta, un modelo de razonamiento multimodal que lee texto, imágenes y vídeo sobre 1M de contexto. Bueno cruzando información entre formatos, nivel de contenido abierto. No está marcado para programar. Meta Muse Spark 1.3 cuesta lo mismo y es más nuevo.",
        mistralMedium35:
          "Medium 3.5, la gama media del laboratorio francés Mistral AI: código, análisis y entrada de imagen con contexto de 262K. Filtros convencionales. Mistral Large 4 es más nuevo y cuesta menos de la mitad.",
        claudeOpus55:
          "El Claude más alto de Anthropic para el trabajo duro del día a día. La opción para el código más difícil, tareas largas de agente y análisis minucioso, y además escribe muy bien. Lee imágenes, usa herramientas, contexto de 1M. Precio premium y filtros convencionales: rechaza peticiones atrevidas y es un mal compañero de rol. Claude Sonnet 5.5 cubre casi todo el trabajo diario a mitad de precio.",
        claudeSonnet55:
          "El Claude para todo de Anthropic. Código, agentes, análisis y redacción de nivel por la mitad que Opus 5.5. Lee imágenes, usa herramientas, contexto de 1M. Filtros convencionales, así que no sirve para rol ni temas polémicos. Cuesta lo mismo que GPT-6.1 Sol y Gemini 4 Argon, sus rivales directos.",
        claudeHaiku55:
          "El Claude más rápido y barato de Anthropic. Chat rápido, código ligero, visión y herramientas, contexto de 1M, céntimos por mensaje. Filtros convencionales, flojo en rol y temas atrevidos. Mismo precio que GPT-6 Luna. Sube a Claude Sonnet 5.5 cuando la tarea pida profundidad de verdad.",
        claudeFable51:
          "Fable 5.1 de Anthropic, un modelo de razonamiento puntero para síntesis profunda, planificación a largo plazo y escritura cuidada sobre 1M de contexto. Precio premium, filtros convencionales, prudente con los temas polémicos y flojo en rol. Claude Fable 5.2 lo sustituye y cuesta menos; para código, encaja mejor Claude Opus 5.5.",
        claudeFable52:
          "El modelo de razonamiento puntero de Anthropic y el Claude más caro. Pensado para síntesis profunda, investigación y planificación a largo plazo, y escribe muy bien. Lee imágenes, usa herramientas, contexto de 1M. Cuesta más o menos el doble que Opus 5.5, con filtros convencionales. Para código, Claude Opus 5.5 sale más a cuenta.",
        gpt6Astra:
          "El anterior modelo insignia de Astra admite texto, imágenes y herramientas. Su sucesor es GPT-6.2 Astra.",
        gpt6AstraPro:
          "GPT-6 Astra Pro: GPT-6 Astra con más esfuerzo de razonamiento. Más lento y más minucioso. Contexto de 1,05M de tokens.",
        gpt61Sol:
          "La versión anterior de Sol admite texto, imágenes y herramientas. Su sucesor es GPT-6.2 Sol.",
        gpt61SolPro:
          "GPT-6.1 Sol Pro: GPT-6.1 Sol con más esfuerzo de razonamiento para análisis complejos y código. Contexto de 1,05M de tokens.",
        gpt61Terra:
          "La gama media equilibrada de OpenAI. Buen código, análisis y chat diario, lee imágenes, usa herramientas, contexto de 1M. Cuesta la mitad que GPT-6.1 Sol. Filtros convencionales, flojo en rol. Si te van filtros más laxos, DeepSeek V4 Pro llega a un nivel más alto por menos.",
        gpt61TerraPro:
          "GPT-6.1 Terra Pro: GPT-6.1 Terra con razonamiento más profundo para trabajos con mucho análisis. Contexto de 1,05M de tokens.",
        gpt6Luna:
          "El GPT-6 ligero de OpenAI. Respuestas rápidas por céntimos, lee imágenes, usa herramientas, contexto de 1M. Bueno para preguntas rápidas y tareas sencillas, no para razonamiento profundo ni rol. Mismo precio que Claude Haiku 5.5. DeepSeek V4.1 Flash es aún más barato y tiene filtros más laxos.",
        gpt6LunaPro:
          "GPT-6 Luna Pro: GPT-6 Luna con razonamiento extra. Mejor código y más fiel a las instrucciones, al mismo precio bajo. Contexto de 1,05M de tokens.",
        gemini4Argon:
          "El Gemini estrella de Google. Acepta texto, imágenes, vídeo y audio, y razona, programa y analiza al máximo nivel. Usa herramientas, contexto de 1M. Gran opción cuando lo que tienes es una grabación, un vídeo o un montón de capturas. Filtros convencionales. Cuesta lo mismo que Claude Sonnet 5.5 y GPT-6.1 Sol. Gemini 4 Carbon llega más hondo en las tareas más difíciles; Gemini 4 Hydrogen es más rápido y una cuarta parte más barato.",
        gemini38Flash:
          "El Flash actual de Google. Rápido y bueno para código y análisis. Acepta texto, imágenes, vídeo y audio, usa herramientas y tiene contexto de 1M. Filtros convencionales. Precio medio: bastante menos de la mitad que Gemini 4 Argon, pero muy por encima de modelos abiertos rápidos como Qwen 3.8 Flash. Gemini 4 Hydrogen es mucho más listo y rápido por casi el doble.",
        grok47:
          "El Grok más reciente de xAI. Razona con precisión y programa bien. Lee imágenes, usa herramientas y tiene contexto de 500K, la mitad que la mayoría de modelos estrella del catálogo. Política de contenido abierta: responde a más cosas que los grandes laboratorios, sin llegar a ser del todo sin censura. Cuesta lo mismo que Qwen 3.8 Max. xAI ya no tiene variante Fast barata: para chat rápido y económico con filtros abiertos, prueba MiniMax M3.1 Flash o Meta Muse Ember.",
        kimiK31Pro:
          "El Kimi más fuerte de Moonshot AI. Razonamiento, código, escritura creativa y tareas largas de agente de primer nivel, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios estadounidenses. Cuesta lo mismo que Claude Sonnet 5.5. Kimi K3 se le acerca por poco más de la mitad.",
        gpt62Sol:
          "Sol interpreta texto e imágenes, escribe código y usa herramientas.",
        gpt62Astra:
          "Astra combina texto, imágenes y herramientas para resolver tareas complejas de ingeniería y análisis.",
        superGemma426b:
          "La versión de Gemma 4 ajustada por Jiunsong acepta texto junto con una imagen y puede usar herramientas.",
        deepseekV41FlashCsf:
          "La versión abliterada de DeepSeek V4.1 Flash de jcartu razona sobre texto y usa herramientas.",
        maiImage27:
          "El modelo de Microsoft genera aquí imágenes en 1K a partir de texto.",
        maiImage27Flash:
          "Esta variante más rápida de MAI Image 2.7 genera imágenes en 1K a partir de texto.",
        qwen4Max:
          "El nuevo buque insignia de Alibaba y el primer Qwen 4. Razonamiento, código y análisis de primera línea, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios estadounidenses. Piensa antes de cada respuesta, así que tarda un momento en contestar. Una cuarta parte más barato que Qwen 3.8 Max, al que sustituye.",
        kimiK31ProUncensored:
          "El Kimi más potente de Moonshot AI, con los rechazos eliminados mediante abliteración. Una opción de gama alta sin censura para razonamiento, código y textos largos. Usa herramientas y tiene contexto de 1M. Conserva la postura política del Kimi original. Para posturas políticas a contracorriente, elige UncensoredLM. Solo acepta texto. Cuesta varias veces lo que GLM 5.3 Uncensored, la alternativa potente a menor precio.",
        hy4: "Hy4, el buque insignia de Tencent. Razona por defecto, programa, lee imágenes y usa herramientas, contexto de 1M. Filtros convencionales a un precio bajo para su nivel. Es un nombre nuevo: pruébalo con tus propios prompts. Hy4 Flash es su hermano barato y rápido.",
        hy4Flash:
          "El Hy4 pequeño de Tencent. Lee texto e imágenes, programa y usa herramientas, contexto de 1M. Uno de los modelos más baratos del catálogo, hecho para trabajo en volumen. Cambia profundidad por velocidad: para los problemas difíciles, Hy4.",
        step5:
          "Step 5, el modelo insignia de StepFun: una mezcla de expertos de 600B con 27B activos, hecha para tareas largas de agente. Razona, programa, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros convencionales. Es un nombre nuevo, así que pruébalo con tus propios prompts.",
        hemmingway15:
          "El modelo de escritura de Hemmingway AI, entrenado para escribir como una persona y no como un chatbot. Correos, artículos, diálogos y ficción. Piensa antes de responder y usa herramientas. Solo texto, contexto de 262K. Filtros convencionales: para ficción sin rechazos, elige un modelo sin censura.",
        qwen3827bUncensored:
          "Qwen 3.8 27B con los rechazos eliminados mediante ajuste. Mediano y rápido: chat, escritura creativa y código, lee imágenes, usa herramientas, contexto de 1M. Sin rechazos, con la visión del mundo intacta. Para posturas políticas contra la corriente, elige UncensoredLM.",
        glm54:
          "GLM-5.4 de Z.AI, su primer modelo insignia que ve: lee imágenes y vídeo junto al texto. Pensado para sesiones largas de código y de agente, razona, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios de EE. UU. Su salida cuesta unas tres veces lo que la de GLM-5.3: para trabajo solo de texto a precio mínimo, GLM-5.3 sigue siendo mejor opción.",
        minimaxM4:
          "M4, el modelo insignia de pesos abiertos de MiniMax: una mezcla de expertos de 2,74T con 66B activos. Piensa antes de cada respuesta, resuelve código difícil y tareas largas de agente, lee imágenes y vídeo, usa herramientas, contexto de 1M. Filtros más laxos que los laboratorios de EE. UU. Para chatear rápido y barato, MiniMax M3.1 Flash cuesta una quinta parte o menos.",
        amazonErgo1:
          "Ergo 1.0, el modelo de pesos abiertos de Amazon: una mezcla de expertos de 1,1T con 55B activos, pensada para código y tareas largas de agente. Siempre razona, usa herramientas, contexto de 1M. Solo texto. Filtros convencionales. Es un nombre nuevo, así que pruébalo con tus propios prompts.",
        qwen435b:
          "El Qwen 4 pequeño de Alibaba: 35B en total, 3B activos, con la misma arquitectura que Qwen 4 Max. Lee texto, imágenes y vídeo, programa, usa herramientas, contexto de 1M. Uno de los modelos más baratos del catálogo, con filtros más laxos. Prioriza la velocidad sobre la profundidad: para los problemas difíciles, Qwen 4 Max.",
        qwen435bUncensored:
          "El Qwen 4 pequeño sin rechazos (abliterado): el modelo de 35B de Alibaba, retocado lo justo para que no esquive preguntas. Rápido y barato para chatear, escribir ficción y programar, usa herramientas. Solo texto, contexto de 262K. Conserva la postura política del modelo original. Para posturas políticas a contracorriente, elige UncensoredLM.",
        deepseekV41Flash:
          "El modelo rápido de DeepSeek ahora lee imágenes. Rinde bien en código y análisis y es el más económico del catálogo. Usa herramientas, tiene contexto de 1M y filtros más leves. Para problemas que exigen más razonamiento, elige DeepSeek V4 Pro. Para respuestas sin rechazos, elige DeepSeek V4.1 Flash Uncensored.",
        qwen38Flash:
          "El Qwen rápido de Alibaba. Entra texto, imagen o vídeo y sale una respuesta al momento; programa con soltura, usa herramientas, contexto de 1M. Precio económico, filtros más laxos. Para el día a día, no para pensar a fondo. Para los problemas difíciles, Qwen 4 Max.",
        glm53:
          "El modelo base GLM-5.3 de Z.AI. Razonamiento y código sólidos por céntimos, usa herramientas y tiene contexto de 1M. Solo texto, filtros más laxos. De los modelos listos más baratos del catálogo. ¿Quieres cero rechazos? GLM 5.3 Uncensored es la variante sin censura.",
        glm53Flash:
          "El GLM rápido de Z.AI. Lee texto, imágenes y vídeo, programa, usa herramientas, contexto de 1M. Hecho para trabajo en volumen a precio económico, con filtros más laxos. Razona menos que GLM-5.3, que cuesta lo mismo, así que elige Flash cuando necesites entrada multimedia y velocidad.",
        mimoV26Pro:
          "El MiMo más alto de Xiaomi. Razonamiento, código y análisis de primer nivel, con entrada de texto, imagen, vídeo y audio. Usa herramientas, contexto de 1M, filtros más laxos. El modelo más barato del nivel de inteligencia más alto del catálogo: una fracción de Gemini 4 Argon con entradas parecidas. Es un nombre nuevo, así que pruébalo con tus propios prompts.",
        mimoV26Flash:
          "El MiMo rápido de Xiaomi. Acepta texto, imágenes, vídeo y audio, programa bien para lo que cuesta, usa herramientas, contexto de 1M. Muy barato, filtros más laxos. Cambia profundidad por velocidad. MiMo V2.6 Pro es el siguiente escalón, y MiMo V2.6 Flash Abliterated elimina los rechazos.",
        metaMuseSpark13:
          "El Muse de gama media de Meta. Razona y analiza sobre texto, imágenes y vídeo, usa herramientas, contexto de 1M, filtros más laxos. No está hecho para programar. A este precio Kimi K3 llega a un nivel más alto, y Meta Muse Wonder es el buque insignia de Meta.",
        metaMuseWonder:
          "El Muse estrella de Meta. Razonamiento, código, análisis y trabajo creativo de primer nivel, con entrada de texto, imagen, vídeo y audio. Usa herramientas, contexto de 1M, filtros más laxos que los grandes laboratorios. Premium, al precio de Claude Opus 5.5. Kimi K3.1 Pro y Gemini 4 Argon están en el mismo nivel por la mitad.",
        mistralLarge4:
          "El buque insignia de Mistral AI, un laboratorio europeo. Bueno en código y análisis, lee imágenes, usa herramientas, contexto de 1M, a precio moderado. Filtros convencionales. No está en la gama más alta: DeepSeek V4 Pro cuesta un poco más y razona más a fondo.",
        gemini4Hydrogen:
          "El Gemini 4 rápido de Google. Pensado para bucles de agente, código y análisis rápido, y alcanza el nivel más alto en benchmarks mientras va unas 2,5 veces más rápido que Gemini 3.8 Flash. Acepta texto, imágenes, vídeo y audio, usa herramientas, contexto de 1M. Filtros convencionales. Deja las cadenas de razonamiento largas y profundas a Gemini 4 Carbon o Argon. Una cuarta parte más barato que Argon, casi el doble que Gemini 3.8 Flash.",
        gemini4NeonNative:
          "Gemini 4 Neon se ejecuta en tu CLI local de Antigravity. Lee y edita archivos en la carpeta de trabajo de la conversación y admite hasta 512.000 tokens de contexto.",
        gemini4Carbon:
          "El Gemini más fuerte de Google y uno de los mejores modelos que existen ahora mismo. Hecho para el código más difícil, tareas largas de agente y razonamiento complejo, con entrada de texto, imagen, vídeo y audio. Usa herramientas, contexto de 1M. Filtros convencionales. Gasta más tokens que Argon por tarea, así que en la práctica sale más caro. Su precio de lanzamiento iguala a Argon, Claude Sonnet 5.5 y GPT-6.1 Sol hasta el 30 de noviembre; después se duplica hasta el nivel de Claude Opus 5.5.",
        minimaxM31Flash:
          "El modelo rápido de MiniMax, con un gran salto respecto a M3 en agentes, código y seguridad. Lee imágenes y video, usa herramientas y tiene contexto de 1M. Filtros más leves que los de los grandes laboratorios. Siempre razona antes de responder y escribe respuestas largas, así que tarda más que otros modelos Flash. Cuesta la mitad de M3 o menos, al nivel de DeepSeek V4.1 Flash y Qwen 3.8 Flash.",
        metaMuseEmber:
          "El Muse más pequeño de Meta, diseñado para tareas repetitivas de los agentes: usar herramientas, enrutar solicitudes, extraer datos y responder rápido. Acepta texto, imágenes, video y audio. Tiene contexto de 1M y filtros más leves que los de los grandes laboratorios. Para su tamaño, usa bien herramientas y maneja tareas informáticas, aunque se queda corto en código complejo y razonamiento profundo. Cuesta lo mismo que GPT-6 Luna y Claude Haiku 5.5. El precio se triplica si el prompt supera los 200K tokens.",
        veniceDeepseekV41FlashUncensored:
          "DeepSeek V4.1 Flash con los rechazos eliminados, disponible en Venice. Bueno para código, análisis, ficción y juegos de rol. Lee imágenes, usa herramientas y tiene contexto de 1M. Conserva el entrenamiento y la perspectiva de DeepSeek, que influyen en sus respuestas políticas y pueden atenuar las escenas más oscuras. Para otra perspectiva, elige UncensoredLM. Cuesta unas cuatro veces lo que DeepSeek V4.1 Flash. GLM 5.3 Flash Uncensored es la alternativa sin censura más económica.",
        drummerArtemis31b:
          "El ajuste de Gemma 4 31B de TheDrummer para rol y ficción. Mantiene al personaje, escribe escenas grimdark y explícitas para adultos sin negarse, y conserva una prosa viva en lugar de edulcorada. Lee imágenes, usa herramientas, contexto de 262K. Flojo en código y análisis difícil: un narrador, no un razonador. Es un ajuste de la comunidad alojado en un único host de NanoGPT, así que puede caerse un rato. Cuesta cerca de una quinta parte que Venice Role Play Uncensored. Cuando la historia exija lógica de verdad, DeepSeek V4.1 Flash Uncensored es la opción más lista.",
        hermes4405b:
          "Hermes 4 de Nous Research, construido sobre Llama 3.1 405B de Meta. Pesos abiertos con un alineamiento ligero: sigue tu prompt de sistema, mantiene el personaje y se niega mucho menos que los grandes laboratorios. No está abliterado, así que todavía puede rechazar algunas peticiones. Su razonamiento híbrido va paso a paso cuando la tarea lo pide. Contexto de 131K, solo texto, sin llamadas a herramientas en esta ruta. Hecho para ficción larga, rol y conversación franca; en programación queda por detrás de los modelos punteros. Para cero rechazos, elige GLM 5.3 Uncensored o DeepSeek V4.1 Flash Uncensored.",
        grokImagineImage2:
          "El modelo de imagen Grok Imagine de segunda generación de xAI. Acepta texto o una imagen de referencia, así que edita además de crear imágenes nuevas. Precio medio. Nivel abierto: filtros más laxos que los convencionales, sin contenido explícito. La mejora frente a Grok Imagine T2I cuando necesitas editar o que se ciña más al prompt.",
        recraftV41:
          "Recraft V4.1. Hecho para diseño: logos, carteles, envases, anuncios y todo lo que lleve texto. Tipografía limpia, composición sólida y admite una imagen de referencia. Genera a unos 1K con un precio por imagen de gama media. Filtros convencionales. Pro da 2K con calidad de imprenta; Flash, bocetos baratos.",
        recraftV41Pro:
          "El Recraft V4.1 premium. El mismo criterio de diseño y la misma tipografía nítida, a unos 2K y con más detalle. Para imprenta, fotos de producto y piezas de marca que salen tal cual. Cuesta unas seis veces lo que V4.1, así que haz los bocetos antes con V4.1 o Flash. Filtros convencionales.",
        recraftV41Flash:
          "La versión rápida de Recraft. Unos 1,5 segundos por imagen por la quinta parte del precio de V4.1, solo con prompts de texto. Ideal para moodboards, miniaturas y probar muchas ideas a la vez. Menos detalle que Recraft V4.1. Filtros convencionales.",
        qwenImage3:
          "La variante rápida y económica de Qwen Image 3 de Alibaba. Genera imágenes a partir de texto y edita a partir de una imagen de referencia. Útil para retoques rápidos, gráficos con mucho texto y varias pruebas. Qwen Image 3 Pro añade detalle por un poco más. Para editar sin censura, usa Qwen Edit Uncensored.",
        qwenImage3Pro:
          "La variante de Qwen Image 3 de Alibaba que prioriza la calidad. Acepta texto o una imagen de referencia. Ofrece más detalle y un acabado más cuidado que el modelo base por un poco más. Destaca en retoques y texto dentro de imágenes. Nivel abierto con límites para contenido explícito. Para ese contenido, usa Qwen Edit Uncensored.",
        hailuo3:
          "Hailuo 3 de MiniMax. Audio nativo, salida en 2K, clips de hasta 15 segundos, control del fotograma inicial y final. Sobre el papel, un salto claro respecto a Hailuo 2.3, por más o menos el doble. Gama de precio alta; para 1080p sin sonido más barato, usa Hailuo 2.3 T2V.",
        seedance25:
          "Seedance 2.5 de ByteDance. Lo que lo distingue es la duración: clips de hasta 30 segundos con audio nativo y control de fotogramas, en 480p o 720p. El Seedance más caro por clip. Elígelo para planos largos continuos; para clips cortos más nítidos, Seedance 2.0 llega a 4K.",
        flux3Video:
          "Flux 3 Video: el modelo de vídeo estrella de Black Forest Labs, con una calidad excepcional y muy fiel al prompt.",
        grokImagineVideo15:
          "Grok Imagine Video 1.5 de xAI. Clips de hasta 15 segundos a 480p, 720p o 1080p con primer fotograma opcional. Más resolución que Grok T2V, por aproximadamente el doble del precio. Nivel abierto: filtros más leves que Veo o Sora, con límites al contenido explícito.",
        lyria3ProPreview:
          "La gama premium de Lyria 3 de Google, todavía en preview. Pensada para canciones completas con gran calidad de producción. Convencional: aplica los filtros de Google. Cuesta cerca de vez y media lo que Lyria 3. Al ser una preview, su comportamiento y disponibilidad aún pueden cambiar.",
        lyria3ClipPreview:
          "Lyria 3 Clip de Google, en vista previa. Genera clips musicales rápidos y económicos para cabeceras, transiciones y publicaciones en redes sociales. Se aplican los filtros convencionales. Para pistas más largas, usa Lyria 3 o Lyria 3 Pro Preview.",
        geminiNanoBanana21:
          "Nano Banana 2.1 de Google. Crea y edita imágenes dentro del chat, con texto e imagen en la misma respuesta. Cada imagen cuesta la mitad que con el Nano Banana original, al que sustituye. Destaca en ediciones precisas y en texto legible dentro de la imagen. Filtros convencionales, sin llamadas a herramientas. En escenas complejas Nano Banana Pro sigue por delante, por unas cuatro veces el precio.",
        seedream55:
          "Seedream 5.5 de ByteDance. Crea imágenes desde texto o edita a partir de hasta diez imágenes de referencia. Destaca en retratos, personajes coherentes y escenas con varias imágenes. Cuesta la mitad que Seedream 4.5, al que sustituye. Nivel abierto: filtros más suaves que los convencionales, sin contenido explícito.",
        flux3Image:
          "FLUX.3 de Black Forest Labs. Más detalle, texto más limpio y más fidelidad al prompt que FLUX.2, desde texto o imágenes de referencia. Más barato que FLUX.2 Max, al que sustituye. Nivel abierto, sin contenido explícito. Para el día a día FLUX.2 Pro sigue siendo más barato; para volumen está FLUX.3 Klein.",
        flux3Klein:
          "El FLUX.3 pequeño y rápido. Uno de los modelos de imagen más baratos del catálogo y aun así acepta imágenes de referencia para editar. Pensado para bocetos, miniaturas y tandas grandes. Menos detalle que el FLUX.3 completo. Nivel abierto, sin contenido explícito.",
        flux31Image:
          "FLUX.3.1 de Black Forest Labs. Genera a partir de texto o edita con hasta diez imágenes de referencia, con más detalle y texto más limpio. Cuesta alrededor de un tercio que FLUX.3, al que sustituye. Nivel abierto, sin contenido explícito. Para bocetos en cantidad, FLUX.3 Klein sigue siendo más barato.",
        gptImage26Flare:
          "GPT Image 2.6 de OpenAI en su versión rápida. Texto o imagen de referencia de entrada, resultados limpios en poco tiempo, bueno con texto y maquetación. Cuesta unos dos tercios de lo que cuesta Sunburst. Convencional: se aplican los filtros estrictos de OpenAI. Para composiciones densas y ediciones con mucho detalle, usa su hermano Sunburst.",
        gptImage26Sunburst:
          "GPT Image 2.6 de OpenAI, ajustado para el detalle. Composiciones densas, carteles cargados de texto y ediciones que conservan los detalles ronda tras ronda. Convencional: se aplican los filtros estrictos de OpenAI. Flare es más rápido y más barato cuando el detalle fino importa menos.",
        geminiOmni12Flash:
          "Gemini Omni 1.2 Flash, el modelo de vídeo de Google. Clips de 3 a 15 segundos con audio nativo, de 360p a 4K, con control del primer y el último fotograma. Más barato que Veo 3.1 Fast a la misma resolución. Se aplican los filtros de Google.",
        grokImagineVideo15Lite:
          "La versión rápida y barata de Grok Imagine Video 1.5 de xAI. Clips de 1 a 15 segundos a 480p, 720p o 1080p, con primer fotograma opcional. A 720p cuesta menos de la mitad que el vídeo Grok Imagine original, al que sustituye. Cambia algo de calidad por velocidad; Grok Imagine Video 1.5 completo se ve mejor. Nivel abierto, sin contenido explícito.",
        wan30:
          "Wan 3.0 de Alibaba. Clips de 2 a 30 segundos con audio nativo, de 480p a 1080p, con control del primer y el último fotograma. Sustituye a Wan 2.7. A 480p cuesta la mitad que a 720p. Tomas largas con poco presupuesto. Nivel abierto, sin contenido explícito.",
        seedance2Mini:
          "El Seedance 2.0 económico. Vídeo desde texto o imagen, de 4 a 15 segundos, audio nativo, control del primer y el último fotograma, a 480p o 720p. Cada segundo sale más barato que con Seedance 2.0 Fast. Bueno para bocetos y clips para redes; si necesitas 4K, Seedance 2.0 llega. Nivel abierto, sin contenido explícito.",
        seedance25Flash:
          "Seedance 2.5 Flash de ByteDance, la versión rápida de Seedance 2.5. Vídeo desde texto o imagen, de 4 a 30 segundos, audio nativo, a 480p o 720p. Cuesta más o menos la mitad que el Seedance 2.5 completo en ambas resoluciones. Tomas largas por menos. Funciona en Venice.ai, de forma anonimizada. Nivel abierto, sin contenido explícito.",
        seedance25Uncensored:
          "Seedance 2.5 de ByteDance sin el filtro habitual, servido por AI/ML API. Vídeo desde texto, de 4 a 30 segundos, a 480p o 720p, sin sonido. Muestra desnudos y escenas sensuales que el Seedance 2.5 normal rechaza. El sexo explícito sale suavizado, y el control de salida de la propia ByteDance aún frena algunos clips; un clip frenado no se cobra. Nivel sin censura, solo para mayores de 18.",
        seedance25FlashUncensored:
          "El rápido Seedance 2.5 Flash sin el filtro habitual, servido por AI/ML API. Vídeo desde texto, de 4 a 30 segundos a 480p, sin sonido. Los mismos desnudos y escenas sensuales que Seedance 2.5 Uncensored, con algo menos de calidad en movimiento y anatomía, por cerca de una cuarta parte menos. El sexo explícito sale suavizado. Nivel sin censura, solo para mayores de 18.",
        seedream55Uncensored:
          "El modelo de imagen Seedream 5.5 de ByteDance sin el filtro habitual, servido por AI/ML API. Entra texto, sale una imagen de 2 megapíxeles. Genera escenas explícitas para adultos que el Seedream 5.5 normal rechaza. Cada imagen lleva una marca visible «AI generated» que el proveedor no puede quitar. Nivel sin censura, solo para mayores de 18.",
        hailuo3Max:
          "Hailuo 3 Max de MiniMax, una versión de Hailuo 3 entrenada para ir más rápido. Clips de 5 a 15 segundos a 768p o 480p con control del primer y el último fotograma, sin sonido. Bastante más barato que Hailuo 3. Ideal para iterar rápido; Hailuo 3 añade 2K y audio nativo. Nivel abierto, sin contenido explícito.",
        runwayGen45:
          "Gen-4.5 de Runway. Movimiento de cine y gran fidelidad al prompt, con texto o un primer fotograma de entrada, clips de 2 a 10 segundos a 720p, sin sonido. Precio por segundo en la parte alta de la gama media. Muy buena opción para planos de estilo cinematográfico; si quieres sonido en el clip, usa Veo 3.1 Fast o Wan 3.0. Nivel abierto, sin contenido explícito.",
      },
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
  },

  search: {
    brave: {
      category: "Information",
      get: {
        title: "Buscar en la Web",
        dynamicTitle: "Buscar: {{query}}",
        description:
          "Busque Internet para información actual, noticias, hechos o eventos recientes. Use esto cuando necesite información actualizada o para verificar hechos.",
        form: {
          title: "Parámetros de búsqueda",
          description: "Configura tu consulta de búsqueda web",
        },
        submitButton: {
          label: "Buscar",
          loadingText: "Buscando...",
        },
        backButton: {
          label: "Atrás",
        },
        fields: {
          query: {
            title: "Búsqueda",
            description:
              "Consulta de búsqueda clara y específica. Usa palabras clave en lugar de preguntas.",
            placeholder: "Introduzca su consulta de búsqueda...",
          },
          maxResults: {
            title: "Resultados máximos",
            description: "Número de resultados a la vuelta (1-10)",
          },
          includeNews: {
            title: "Incluir noticias",
            description:
              "Incluir los resultados de las noticias para eventos actuales",
          },
          freshness: {
            title: "Frescura",
            description: "Resultado del filtro por lo recientes que son",
            options: {
              day: "Día pasado",
              week: "Semana pasada",
              month: "Mes pasado",
              year: "Año pasado",
            },
          },
        },
        response: {
          success: {
            title: "Operación completada",
            description: "Ya sea que la búsqueda haya tenido éxito",
          },
          message: {
            title: "Mensaje",
            description: "Mensaje de estado sobre la búsqueda",
          },
          query: {
            title: "Query",
            description: "La consulta de búsqueda que fue ejecutada",
          },
          results: {
            title: "Resultados",
            description: "Array of search results",
            result: "Resultado",
            item: {
              title: "Resultado de la búsqueda",
              description: "Resultado de búsqueda individual",
              url: "URL",
              snippet: "Snippet",
              age: "Edad",
              source: "Fuente",
            },
          },
          cached: {
            title: "Caché",
            description: "Ya se hayan servido los resultados de cache",
          },
          timestamp: {
            title: "Timestamp",
            description: "Cuando se realizó la búsqueda",
          },
        },
        errors: {
          queryEmpty: {
            title: "Se requiere la consulta de búsqueda",
            description: "Proporcione una consulta de búsqueda",
          },
          queryTooLong: {
            title: "Buscar consultas es demasiado largo",
            description: "La consulta debe ser de 400 caracteres o menos",
          },
          timeout: {
            title: "Solicitud de búsqueda cronometrada",
            description: "La búsqueda tardó demasiado en completar",
          },
          searchFailed: {
            title: "Búsqueda fallada",
            description: "Se produjo un error mientras se buscaba",
          },
          validation: {
            title: "Búsqueda inválida",
            description:
              "Por favor, compruebe sus parámetros de búsqueda e inténtelo de nuevo",
          },
          internal: {
            title: "Algo que estaba mal.",
            description:
              "No podríamos completar tu búsqueda. Por favor, inténtelo de nuevo.",
          },
          notConfigured: {
            title:
              "La tecla {{label}} API no está configurada. Añadir {{envKey}} = <your-key> a tu archivo.env. Obtener su llave en {{url}}",
            description: "Configurar {{label}} para habilitar la búsqueda web",
          },
        },
        success: {
          title: "Búsqueda exitosa",
          description: "La búsqueda web se completó con éxito",
        },
      },
      tags: {
        search: "Buscar",
        web: "Web",
        internet: "Internet",
      },
    },
    kagi: {
      category: "Information",
      get: {
        title: "Buscar con Kagi",
        dynamicTitle: "Kagi: {{query}}",
        description:
          "Busque en Internet o consiga AI - respuestas propulsadas utilizando Kagi. El modo FastGPT proporciona respuestas completas con fuentes, mientras que el modo de búsqueda devuelve resultados directos.",
        form: {
          title: "Parámetros de búsqueda",
          description: "Configura tu consulta de búsqueda Kagi",
        },
        submitButton: {
          label: "Buscar",
          loadingText: "Buscando...",
        },
        backButton: {
          label: "Atrás",
        },
        fields: {
          query: {
            title: "Búsqueda",
            description: "Consulta o pregunta clara y específica de búsqueda.",
            placeholder: "Introduzca su consulta de búsqueda...",
          },
          mode: {
            title: "Modo de búsqueda",
            description:
              "Elija entre AI - respuestas propulsadas (FastGPT) o resultados de búsqueda directa",
            options: {
              fastgpt: "FastGPT (AI - respuestas propulsadas)",
              search: "Búsqueda (Resultados directos)",
            },
          },
        },
        response: {
          success: {
            title: "Operación completada",
            description: "Ya sea que la búsqueda haya tenido éxito",
          },
          message: {
            title: "Mensaje",
            description: "Mensaje de estado sobre la búsqueda",
          },
          output: {
            title: "Respuesta",
            description: "AI - respuesta generada de FastGPT",
          },
          query: {
            title: "Query",
            description: "La consulta de búsqueda que fue ejecutada",
          },
          references: {
            title: "Referencias",
            description: "Referencias y citas de fuentes",
            reference: "Referencia",
            item: {
              title: "Referencia",
              description: "Referencia fuente con citación",
              url: "URL",
              snippet: "Snippet",
            },
          },
          cached: {
            title: "Caché",
            description: "Ya se hayan servido los resultados de cache",
          },
          timestamp: {
            title: "Timestamp",
            description: "Cuando se realizó la búsqueda",
          },
        },
        errors: {
          queryEmpty: {
            title: "Se requiere la consulta de búsqueda",
            description: "Proporcione una consulta de búsqueda",
          },
          queryTooLong: {
            title: "Buscar consultas es demasiado largo",
            description: "La consulta debe ser de 400 caracteres o menos",
          },
          timeout: {
            title: "Solicitud de búsqueda cronometrada",
            description: "La búsqueda tardó demasiado en completar",
          },
          searchFailed: {
            title: "Búsqueda fallada",
            description: "Se produjo un error mientras se buscaba",
          },
          validation: {
            title: "Búsqueda inválida",
            description:
              "Por favor, compruebe sus parámetros de búsqueda e inténtelo de nuevo",
          },
          internal: {
            title: "Algo que estaba mal.",
            description:
              "No podríamos completar tu búsqueda. Por favor, inténtelo de nuevo.",
          },
          notConfigured: {
            title:
              "La tecla {{label}} API no está configurada. Añadir {{envKey}} = <your-key> a tu archivo.env. Obtener su llave en {{url}}",
            description:
              "Configurar {{label}} para habilitar la búsqueda de Kagi",
          },
        },
        success: {
          title: "Búsqueda exitosa",
          description: "La búsqueda Kagi completó con éxito",
        },
      },
      tags: {
        search: "Buscar",
        web: "Web",
        ai: "IA",
      },
    },
    enums: {
      provider: {
        BRAVE: "Brave Search",
        KAGI: "Kagi FastGPT",
      },
    },
  },
  speechToText: {
    category: "Agent",

    hotkey: {
      post: {
        title: "Hotkey de voz a téxto",
        titleShort: "STT Hotkey",
        description:
          "Grabar y transcribir audio con inserción automática de texto",
        form: {
          title: "Configuración de teclas calientes",
          description: "Configuración de teclas de voz a texto",
        },
        action: {
          label: "Medida",
          description: "Acción para realizar (iniciar/detener/relazar)",
          options: {
            start: "Comienzo",
            stop: "Para.",
            toggle: "Toggle",
            status: "Situación",
          },
        },
        provider: {
          label: "Proveedor",
          description: "AI proveedor de transcripción",
        },
        language: {
          label: "Idioma",
          description: "Idioma del audio",
        },
        insertPrefix: {
          label: "Insertar prefijo",
          description: "Texto para insertar antes de la transcripción",
          placeholder: "por ejemplo, 'conocido'",
        },
        insertSuffix: {
          label: "Insertar Suffix",
          description: "Texto para insertar después de la transcripción",
          placeholder: "Por ejemplo, '",
        },
        response: {
          title: "Resultado",
          description: "Resultado de grabación y transcripción",
          success: "Operación completada",
          status: "Situación",
          message: "Mensaje",
          text: "Texto transcrito",
          recordingDuration: "Duración de grabación (ms)",
        },
        errors: {
          unauthorized: {
            title: "Se requiere autenticación",
            description: "Debes iniciar sesión para usar esta función",
          },
          validation: {
            title: "Error de validación",
            description: "Parámetros de solicitud no válidos",
          },
          server: {
            title: "Error del servidor",
            description: "Fallado en el proceso de grabación",
          },
          conflict: {
            title: "Conflicto",
            description: "Grabación ya en curso",
          },
          forbidden: {
            title: "Acceso denegado",
            description: "No tienes permiso para usar esta característica",
          },
          network: {
            title: "Error de red",
            description: "No conectado al servicio de transcripción",
          },
          notFound: {
            title: "No encontrado",
            description: "Período de sesiones no encontrado",
          },
          unsaved: {
            title: "Cambios sin guardar",
            description: "Grabación en curso",
          },
          unknown: {
            title: "Error desconocido",
            description: "Ocurrió un error inesperado",
          },
          dependenciesMissing:
            "No se dispone de dependencias necesarias: {missing}. {recommendations}",
          invalidAction: "Acción inválida: {action}",
          actionFailed: "No se pudo ejecutar la acción: {error}",
          alreadyRecording: "Grabación ya en curso",
          notRecording: "No hay registro en curso",
        },
        success: {
          title: "Operación completada",
          description: "La operación se completó correctamente",
        },
      },
      tags: {
        ai: "IA",
        transcription: "Transcripción",
        speech: "Discurso",
        hotkey: "Hotkey",
        cli: "CLI",
      },
      platforms: {
        macos: "macOS",
        linuxWayland: "Linux (Wayland)",
        linuxX11: "Linux (X11)",
        windows: "Ventanas",
      },
      status: {
        idle: "Idle",
        recording: "Grabación",
        processing: "Procesamiento",
        completed: "Completado",
        error: "Error",
      },
      actions: {
        start: "Inicio Grabación",
        stop: "Deja de grabar",
        toggle: "Toggle Recording",
        status: "Estado de control",
      },
      recorderBackends: {
        ffmpegAvfoundation: "FFmpeg (AVFoundation)",
        ffmpegPulse: "FFmpeg (PulseAudio)",
        ffmpegAlsa: "FFmpeg (ALSA)",
        ffmpegDshow: "FFmpeg (DirectShow)",
        wfRecorder: "wf-recorder",
        arecord: "arecord",
      },
      typerBackends: {
        applescript: "AppleScript",
        wtype: "wtype",
        xdotool: "xdotool",
        wlClipboard: "wl-clipboard",
        xclip: "xclip",
        powershell: "PowerShell",
      },
    },
    post: {
      title: "Discurso al texto",
      description:
        "Convertir audio en texto usando la transcripción AI. Facturado por segundo de audio a la tarifa del modelo elegido",
      form: {
        title: "Traducción de audio",
        description:
          "Sube un archivo de audio para transcribe. Propuesto por segundo a la tasa del modelo elegido",
      },
      fileUpload: {
        title: "Archivo de audio Subir",
        description: "Cargue su archivo de audio para la transcripción",
      },
      audio: {
        label: "Archivo de audio",
        description: "Archivo de audio para transcribe (MP3, WAV, WebM, etc.)",
        validation: {
          maxSize: "El tamaño del archivo debe ser inferior a 25MB",
          audioOnly: "Por favor, suba un archivo de audio o vídeo",
        },
      },
      provider: {
        label: "Proveedor",
        description: "AI proveedor de transcripción",
      },
      language: {
        label: "Idioma",
        description: "Idioma del audio",
      },
      response: {
        title: "Transcripción Resultado",
        description: "El texto transcrito de su audio",
        success: "Operación completada",
        text: "Texto transcrito",
        provider: "Proveedor utilizado",
        confidence: "Resultado de confianza",
      },
      errors: {
        unauthorized: {
          title: "Se requiere autenticación",
          description: "Debes iniciar sesión para usar esta función",
        },
        validation: {
          title: "Error de validación",
          description: "El archivo de audio o los parámetros son inválidos",
        },
        server: {
          title: "Error del servidor",
          description: "Fallado para procesar la transcripción",
        },
        apiKeyMissing: "Eden AI API key no está configurado",
        transcriptionFailed: "La transcripción falló: {{error}}",
        audioTooShort:
          "Grabando demasiado corto. Mantenga el botón más largo y hable con claridad.",
        noAudioFile: "No se proporciona ningún archivo de audio",
        internalError: "Error del servidor interno",
        noPublicId: "No public ID received",
        pollFailed:
          "No se pudieron consultar los resultados de la transcripción",
        failed: "La transcripción falló",
        timeout: "Hora de la transcripción",
        creditsFailed: "Fallado para deducir créditos: {{error}}",
        providerError:
          "Error del servicio de transcripción. Por favor, intente de nuevo o contacte con soporte si el problema persiste.",
        balanceCheckFailed:
          "Incapaz de comprobar su saldo de crédito. Por favor, inténtelo de nuevo.",
        insufficientCredits:
          "No tienes suficientes créditos para esta transcripción. Por favor, añada más créditos para continuar",
      },
      success: {
        title: "Operación completada",
        description: "Audio transcrito con éxito",
        transcriptionComplete: "Transcripción completada con éxito",
      },
    },
    providers: {
      openai: "OpenAI Whisper",
      assemblyai: "AssemblyAI",
      deepgram: "Deepgram",
      google: "Google Speech-to-Text",
      amazon: "Amazon Transcribe",
      microsoft: "Microsoft Azure",
      ibm: "IBM Watson",
      rev: "Rev.ai",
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
        openaiWhisper:
          "El reconocimiento de voz Whisper de OpenAI, entrenado en 99 idiomas. Transcribe entrevistas, notas de voz y reuniones, y se defiende bien con acentos y ruido de fondo. Barato por uso. No distingue hablantes, y en silencios largos puede inventarse texto. Si buscas una opción más nueva de OpenAI, prueba GPT-4o Mini Transcribe.",
        deepgramNova3:
          "Deepgram a través de Eden AI reconoce las variantes regionales del portugués.",
        deepgramNova2:
          "Deepgram Nova-2: voz a texto rápida y precisa que aguanta bien el ruido",
        whisperLargeV3:
          "Whisper Large V3: el modelo de pesos abiertos de OpenAI, 99 idiomas, mucho más barato que whisper-1 alojado.",
        voxtralSmall: "Voxtral Small de Mistral transcribe grabaciones de voz.",
        voxtralMini:
          "Voxtral Mini Transcribe: transcripción de Mistral con separación de hablantes y marcas de tiempo por segmento, hasta 10 minutos.",
        qwen3Asr:
          "Transcribe audio en 30 idiomas y 22 dialectos chinos con Qwen3 ASR.",
        parakeetV3:
          "Transcribe 25 idiomas europeos con detección automática del idioma y puntuación.",
        nemotron35Transcribe:
          "Transcribe hasta una hora de audio en 40 idiomas con NVIDIA Nemotron.",
        nemotronAsr:
          "Nemotron ASR: el reconocimiento de voz abierto y multilingüe de NVIDIA, 40 variantes de idioma, baja latencia.",
        gpt4oMiniTranscribe:
          "GPT-4o Mini Transcribe: menos errores por palabra que Whisper y mejor detección del idioma.",
      },
    },
  },
  textToSpeech: {
    category: "Agent",
    tags: {
      speech: "Discurso",
      tts: "Texto a texto",
      ai: "IA",
    },

    post: {
      title: "Texto para el discurso",
      description:
        "Convertir texto en discurso de sonido natural utilizando AI. Billed per character at the chosen voice's rate",
      form: {
        title: "Texto a la conversión del habla",
        description:
          "Escriba texto para convertir al discurso. Billed per character at the chosen voice's rate",
      },
      text: {
        label: "Texto",
        description: "Texto para convertir al discurso",
        placeholder: "Escriba el texto que desea convertir al discurso...",
      },
      voice: {
        label: "Voz",
        description: "Modelo de voz para la síntesis del discurso",
      },
      response: {
        title: "Resultado de audio",
        description: "El audio del discurso generado",
        success: "Operación completada",
        audioUrl: "Audio URL",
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
          description:
            "Se produjo un error al convertir el texto en el discurso",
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
        notConfigured:
          "La tecla {{label}} API no está configurada. Añadir {{envKey}} = <your-key> a tu archivo.env. Obtener su llave en {{url}}",
        conversionFailed: "Sintetización del discurso falló: {{error}}",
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
          "No tienes suficientes créditos para esta conversión. Por favor, añada más créditos para continuar",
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
        openaiAlloy:
          "La voz Alloy de OpenAI. Equilibrada y neutra, ni claramente masculina ni femenina, con un ritmo pausado. Encaja en narraciones, vídeos explicativos y contenido profesional donde la voz no debe robar protagonismo. Cuesta una fracción de lo que cuestan las voces de ElevenLabs. Menos cálida que Nova, menos grave que Onyx.",
        openaiNova:
          "La voz Nova de OpenAI. Luminosa, cálida y cercana, con timbre femenino. Encaja en asistentes, apps conversacionales y lecturas con energía. Muy barata. Menos indicada para textos serios o formales; ahí Onyx funciona mejor.",
        openaiOnyx:
          "La voz Onyx de OpenAI. Masculina, grave y serena, con autoridad. Encaja en documentales, narración formal y anuncios. Muy barata. Puede sonar demasiado solemne para una charla informal; Nova es la opción más ligera y cercana.",
        openaiEcho: "OpenAI Echo - Voz clara y articulada con ritmo natural",
        openaiShimmer:
          "OpenAI Shimmer - Voz expresiva y dinámica para contenido atractivo",
        openaiFable: "OpenAI Fable - Voz expresiva, narrativa",
        elevenlabsRachel:
          "ElevenLabs Rachel - Voz femenina natural con rango emocional",
        elevenlabsJosh:
          "ElevenLabs Josh - Voz masculina natural con tono de conversación",
        elevenlabsBella:
          "ElevenLabs Bella: voz femenina cálida, de dicción suave",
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
          "Kokoro Bella: modelo de pesos abiertos de 82M, voz femenina estadounidense cálida. Sin censura.",
        qwen3Ryan:
          "Ryan lee en voz alta en 10 idiomas, incluido el alemán, con el modelo de voz abierto Qwen3.",
        orpheusTara:
          "Tara lee en inglés con una entonación expresiva y efectos de voz.",
        kokoroSarah:
          "Kokoro Sarah: modelo de pesos abiertos de 82M, voz femenina estadounidense clara. Sin censura.",
        kokoroNicole:
          "Kokoro Nicole: modelo de pesos abiertos de 82M, voz femenina suave y contenida. Sin censura.",
        kokoroAdam:
          "Kokoro Adam: modelo de pesos abiertos de 82M, voz masculina estadounidense firme. Sin censura.",
        kokoroMichael:
          "Kokoro Michael: modelo de pesos abiertos de 82M, voz masculina estadounidense con aplomo. Sin censura.",
        kokoroEmma:
          "Kokoro Emma: modelo de pesos abiertos de 82M, voz femenina británica. Sin censura.",
        kokoroGeorge:
          "Kokoro George: modelo de pesos abiertos de 82M, voz masculina británica. Sin censura.",
        voxtralPaul:
          "Voxtral Mini lee textos en inglés con la voz neutra de Paul.",
        inworldAshley:
          "Inworld Ashley: voz femenina rápida y económica, con una locución animada.",
        pollyInes: "Voz natural de Amazon Polly en portugués de Portugal.",
        pollyCamila: "Voz natural de Amazon Polly en portugués de Brasil.",
        inworldMaite:
          "Una voz en portugués de Brasil para narraciones y textos cotidianos.",
        inworldCraig:
          "Inworld Craig: voz masculina británica, rápida y económica.",
        xaiEve:
          "xAI Eve: voz femenina expresiva con control de emociones dentro del propio texto.",
        geminiZephyr:
          "Gemini Zephyr: voz femenina luminosa, más de 100 idiomas, admite indicaciones de locución.",
        geminiPuck:
          "Gemini Puck: voz masculina con energía, más de 100 idiomas, admite indicaciones de locución.",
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
    },
  },
};
