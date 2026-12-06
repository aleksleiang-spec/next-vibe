import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Acceso a la API",
  enums: {
    unlockSource: {
      noCardPayment: "Sin pago con tarjeta",
      waitingPeriod: "Periodo de espera cumplido",
      verified: "Identidad verificada",
      admin: "Cuenta de administrador",
      locked: "Limitado",
    },
    verificationStatus: {
      pending: "Pendiente de revisión",
      approved: "Aprobada",
      rejected: "Rechazada",
    },
    verificationKind: {
      idCheck: "Verificación de identidad",
      appeal: "Solicitud de revisión",
    },
    unlockHold: {
      rejectedCheck: "Verificación rechazada",
      awaitingCardPayment:
        "Tras un reembolso: a la espera de un nuevo pago con tarjeta",
    },
    documentType: {
      passport: "Pasaporte",
      idCard: "Documento de identidad",
      drivingLicence: "Permiso de conducir",
    },
    rejectReason: {
      nameMismatch: "el nombre no coincide con el del pago con tarjeta",
      unreadable: "la foto está demasiado borrosa o cortada para leerla",
      notAnId:
        "el archivo no es un pasaporte, un documento de identidad ni un permiso de conducir",
      expired: "el documento está caducado",
      other: "no pudimos confirmarlo con esta foto",
    },
    decision: {
      approve: "Aprobar",
      reject: "Rechazar",
    },
  },
  errors: {
    validation: {
      title: "Revisa los datos",
      description: "Faltan campos o alguno no es válido.",
    },
    unauthorized: {
      title: "Inicia sesión primero",
      description: "Inicia sesión para ver o desbloquear tu acceso a la API.",
    },
    server: {
      title: "Algo falló por nuestra parte",
      description: "No pudimos terminar. Inténtalo de nuevo en un minuto.",
    },
    unknown: {
      title: "Error inesperado",
      description: "Algo salió mal. Inténtalo de nuevo.",
    },
    network: {
      title: "Sin conexión",
      description: "Revisa tu conexión e inténtalo de nuevo.",
    },
    forbidden: {
      title: "No permitido",
      description: "Tu cuenta no puede hacer esto.",
    },
    notFound: {
      title: "No encontrado",
      description: "No encontramos esta cuenta ni esta verificación.",
    },
    conflict: {
      title: "Ahora no es posible",
      description:
        "Choca con el estado actual. Recarga la página e inténtalo de nuevo.",
    },
    unsaved: {
      title: "Cambios sin guardar",
      description: "Primero envía o descarta tus cambios.",
    },
  },
  status: {
    title: "Desbloqueo de la API",
    titleShort: "Desbloqueo de la API",
    description:
      "Por qué tu uso de la API está limitado, cuándo se desbloquea y cómo desbloquearlo ya con una verificación de identidad.",
    response: {
      status: "Estado del desbloqueo",
    },
    success: {
      title: "Estado cargado",
      description: "Tu estado de desbloqueo de la API está al día.",
    },
    widget: {
      lockedTitle: "Por ahora tu uso de la API está limitado",
      why: "Con tarjetas robadas se vacían créditos de IA a través de la API, y cada contracargo nos cuesta además una comisión. Por eso los créditos pagados con tarjeta desbloquean la API completa {{days}} días después de tu primer pago con tarjeta, o al instante en cuanto verifiquemos tu identidad.",
      meanwhile:
        "En el chat tus créditos funcionan como siempre. La API puede cobrar hasta {{cap}} créditos al día, suficiente para probar tu integración.",
      usedToday: "Créditos de API usados hoy: {{spent}} de {{cap}}",
      resets: "El cupo diario se renueva a medianoche UTC.",
      trusted:
        "Además, {{credits}} créditos de pagos en cripto o regalos que la API puede usar sin límite.",
      unlocksAt: "Se desbloquea solo el {{date}} (quedan {{remaining}}).",
      remainingDays: "{{count}} días",
      remainingHours: "{{count}} h",
      whyNoId:
        "Con tarjetas robadas se vacían créditos de IA a través de la API, y cada contracargo nos cuesta además una comisión. Por eso los créditos pagados con tarjeta desbloquean la API completa {{days}} días después de tu primer pago con tarjeta.",
      afterRefund:
        "Un pago de esta cuenta se reembolsó o se disputó. La API completa se desbloquea {{days}} días después de tu próximo pago con tarjeta. Los pagos en cripto funcionan en la API al instante.",
      rejectedHold:
        "Como tu verificación fue rechazada, esta cuenta no se desbloquea sola. Puedes pedirnos que revisemos esa decisión.",
      appealPending:
        "Solicitud enviada el {{date}}. La lee una persona de nuestro equipo, normalmente en un día laborable. Te enviamos el resultado por email.",
      appealRejected: "Revisamos tu solicitud y no podemos desbloquear la API.",
      appealRejectedReason:
        "Revisamos tu solicitud y no podemos desbloquear la API: {{reason}}.",
      appealHint:
        "¿Crees que nos equivocamos? Cuéntanos por qué en pocas frases. Cada solicitud la lee una persona de nuestro equipo.",
      appealCta: "Pedir una revisión",
      appealLater: "Puedes pedir otra revisión a partir del {{date}}.",
      idCheckSoon: "La verificación de identidad llegará pronto.",
      code: "Tu código para el selfie:",
      codeHow:
        "Escribe este código a mano en un papel. Luego hazte un selfie sosteniendo tu documento y el papel, con tu cara, el documento y el código legibles. Ejemplo: un papel que dice {{example}} junto a tu pasaporte.",
      codeExpires: "Válido hasta el {{date}}. Después recibes un código nuevo.",
      pending:
        "Verificación enviada el {{date}}. La revisa nuestra asistente de IA Thea, normalmente en un día laborable. Te enviamos el resultado por correo.",
      rejected: "Tu verificación de identidad fue rechazada: {{reason}}.",
      verifyCta: "Desbloquear ya verificando tu identidad",
      unlockedTitle: "Acceso completo a la API",
      source: {
        noCardPayment:
          "Esta cuenta no tiene pagos con tarjeta, así que no hay nada que desbloquear.",
        waitingPeriod:
          "Desbloqueado: tu primer pago con tarjeta tiene más de {{days}} días.",
        verified:
          "Desbloqueado gracias a tu verificación de identidad aprobada.",
        appeal: "Desbloqueado tras revisar tu solicitud.",
        admin: "Cuenta de administrador: sin límites.",
      },
      loading: "Cargando tu estado de la API…",
    },
  },
  submit: {
    title: "Desbloquea la API verificando tu identidad",
    titleShort: "Verificación",
    description:
      "Envía una foto de tu pasaporte, documento de identidad o permiso de conducir. Comparamos el nombre con el de tu pago con tarjeta y desbloqueamos la API.",
    intro:
      "Envía una foto de tu pasaporte, documento de identidad o permiso de conducir. Comparamos el nombre con el de tu pago con tarjeta. Si coinciden, la API completa se desbloquea al momento.",
    privacy: {
      title: "Qué pasa con tu foto",
      aiReview:
        "La revisa nuestra asistente de IA Thea, no una persona. Compara el nombre con tu pago con tarjeta y tu cara con la foto del documento, revisa el código escrito a mano y decide automáticamente.",
      provider:
        "Para ello, las imágenes van a nuestro proveedor de IA Anthropic (EE. UU.). Sin servicios de verificación externos.",
      human:
        "¿Rechazada? Pide aquí una revisión y una persona examinará la decisión.",
      noStorage:
        "La foto nunca se guarda en nuestra app ni en nuestra base de datos. Solo está en nuestro buzón de revisión hasta que decidimos.",
      deletion:
        "Las borramos en cuanto Thea decide, se apruebe o no. Guardamos la decisión, su fecha, tu consentimiento y una huella (hash) del archivo.",
      redact:
        "Puedes tapar el número del documento. Solo necesitamos que se lean tu nombre y tu foto.",
      linkPrefix: "Todos los detalles:",
      link: "Política de privacidad, verificación de identidad para la API",
    },
    fields: {
      documentType: {
        label: "Documento",
        description: "Qué documento aparece en la foto.",
      },
      document: {
        label: "Foto del documento",
        description:
          "JPG, PNG, WebP, HEIC o PDF, hasta 8 MB. La cara con tu nombre y tu foto.",
        validation: {
          required: "Añade una foto de tu documento.",
          tooLarge: "El archivo pesa más de 8 MB.",
        },
      },
      selfie: {
        label: "Selfie con tu documento y el código",
        description:
          "Tú, sosteniendo el documento junto a un papel con tu código de un solo uso de la página de claves API, escrito a mano. JPG, PNG, WebP o HEIC, hasta 8 MB.",
        validation: {
          required: "Añade el selfie con tu documento y el código.",
        },
      },
      consent: {
        label:
          "Acepto que la asistente de IA Thea revise la foto de mi documento y los datos de mis pagos con tarjeta y decida automáticamente si desbloquea mi acceso a la API. Para ello, el proveedor de IA Anthropic (EE. UU.) trata las imágenes. Puedo pedir que una persona revise la decisión.",
        description:
          "Obligatorio (art. 6.1.a y art. 22.2.c RGPD). Se borra justo después de la decisión. Puedes retirar tu consentimiento en cualquier momento.",
        validation: {
          required:
            "Marca la casilla para que Thea pueda revisar tu documento.",
        },
      },
      biometricConsent: {
        label:
          "Acepto que Thea compare mi cara del selfie con la foto de mi documento. Esto puede considerarse un dato biométrico.",
        description:
          "Obligatorio, consentimiento aparte (art. 9.2.a RGPD). El selfie se borra justo después de la decisión.",
        validation: {
          required:
            "Marca la casilla para que Thea pueda comparar tu selfie con el documento.",
        },
      },
    },
    response: {
      verificationId: "Verificación",
      status: "Estado",
    },
    backButton: "Atrás",
    submitButton: {
      label: "Enviar a revisión",
      loading: "Enviando…",
    },
    success: {
      title: "Verificación enviada",
      description:
        "La revisa nuestra asistente de IA, normalmente en un día laborable. Te enviamos el resultado por correo.",
    },
    done: "Recibido. Nuestra asistente de IA lo revisa, normalmente en un día laborable, y te enviamos el resultado por correo. Tus fotos se borran en cuanto decide.",
    errors: {
      alreadyUnlocked:
        "Tu acceso a la API ya está desbloqueado. No hace falta verificar nada.",
      alreadyPending:
        "Ya enviaste una verificación. Espera el resultado antes de mandar otra.",
      badDocument:
        "No podemos leer este archivo. Envía un JPG, PNG, WebP, HEIC o PDF de hasta 8 MB.",
      badSelfie:
        "No podemos leer el selfie. Envía un JPG, PNG, WebP o HEIC de hasta 8 MB.",
      mailFailed:
        "No pudimos pasar tu verificación a revisión. No se guardó nada. Inténtalo de nuevo en unos minutos.",
      disabled:
        "La verificación de identidad llegará pronto. Hasta entonces, la API se desbloquea al terminar el periodo de espera.",
      useAppeal:
        "Tu verificación fue rechazada. En lugar de enviar otra, pide una revisión.",
      selfieRequired:
        "Añade el selfie con tu documento y el código escrito a mano. Necesitamos las dos fotos.",
      codeExpired:
        "Tu código caducó. Recarga la página para obtener uno nuevo y vuelve a hacerte el selfie.",
    },
  },
  appeal: {
    title: "Pide una revisión de tu verificación",
    titleShort: "Pedir revisión",
    description:
      "¿Verificación rechazada? Cuéntanos por qué debemos mirarlo otra vez. Lo lee una persona de nuestro equipo y te envía el resultado por email.",
    intro:
      "Cuéntanos por qué debemos mirarlo otra vez, por ejemplo si la tarjeta es de alguien de tu hogar. Lo lee una persona de nuestro equipo, normalmente en un día laborable.",
    privacy: {
      decision:
        "Tu solicitud la lee una persona, el responsable del servicio, y es quien decide. Thea puede preparar la comparación; para ello las imágenes van a nuestro proveedor de IA Anthropic (EE. UU.).",
      deletion:
        "Borramos las fotos en cuanto se decide. Guardamos la decisión, su fecha, tu consentimiento y una huella (hash) del archivo.",
    },
    fields: {
      message: {
        label: "Tu mensaje",
        description: "De 10 a 1000 caracteres. ¿Qué deberíamos saber?",
        placeholder: "La tarjeta es de mi pareja, compartimos esta cuenta.",
        validation: {
          tooShort: "Escribe al menos 10 caracteres.",
          tooLong: "No pases de 1000 caracteres.",
        },
      },
      documentType: {
        label: "Documento (opcional)",
        description: "Qué documento aparece en la nueva foto.",
      },
      document: {
        label: "Nueva foto de un documento (opcional)",
        description:
          "JPG, PNG, WebP, HEIC o PDF, hasta 8 MB. Solo si una foto nueva ayuda.",
      },
      consent: {
        label:
          "Acepto que unbottled.ai revise este documento y los datos de mis pagos con tarjeta para mi solicitud de revisión. La decisión la toma una persona; la asistente de IA Thea puede preparar la comparación, por lo que el proveedor de IA Anthropic (EE. UU.) también trata las imágenes.",
        description: "Solo es necesario si añades una foto.",
      },
    },
    response: {
      verificationId: "Solicitud de revisión",
      status: "Estado",
    },
    backButton: "Atrás",
    submitButton: {
      label: "Enviar solicitud",
      loading: "Enviando...",
    },
    success: {
      title: "Solicitud enviada",
      description:
        "La lee una persona de nuestro equipo, normalmente en un día laborable. Te enviamos el resultado por email.",
    },
    done: "Recibido. Una persona de nuestro equipo lee tu solicitud, normalmente en un día laborable, y te envía el resultado por email.",
    errors: {
      notRejected:
        "Solo puedes pedir una revisión después de una verificación rechazada.",
      alreadyPending:
        "Ya tienes una solicitud pendiente. Espera el resultado antes de enviar otra.",
      cooldown: "Puedes pedir otra revisión a partir del {{date}}.",
      documentDisabled:
        "Todavía no se pueden subir fotos. Envía tu mensaje sin foto.",
      documentTypeRequired: "Elige qué documento aparece en la foto.",
      mailFailed:
        "No pudimos pasar tu solicitud. No se guardó nada. Inténtalo de nuevo en unos minutos.",
    },
  },
  review: {
    list: {
      title: "Verificaciones por revisar",
      titleShort: "Verificaciones",
      description:
        "Verificaciones de quienes pagaron con tarjeta y quieren la API completa antes de que acabe el periodo de espera. Las imágenes están en el correo de revisión.",
      response: {
        pending: "Esperando decisión",
      },
      success: {
        title: "Lista cargada",
        description: "Estas verificaciones esperan una decisión.",
      },
      widget: {
        empty: "No hay verificaciones pendientes.",
        submitted: "Enviada: {{date}}",
        selfie: "selfie adjunto",
        sameDocument: "Mismo archivo desde otras cuentas: {{count}}",
        approve: "Aprobar",
        reject: "Rechazar",
        noDocument: "sin documento",
        message: "Mensaje: {{message}}",
        code: "código {{code}}",
      },
    },
    decide: {
      title: "Decidir una verificación",
      titleShort: "Decidir",
      description:
        "Aprueba o rechaza una verificación. Justo después se borra el correo de revisión con las imágenes.",
      fields: {
        verificationId: {
          label: "Verificación",
          description: "El id del asunto del correo de revisión.",
        },
        decision: {
          label: "Decisión",
          description: "Aprobar desbloquea la API al instante.",
        },
        rejectReason: {
          label: "Motivo (si se rechaza)",
          description:
            "Obligatorio en una verificación, opcional en una solicitud de revisión. El usuario lo ve en el email con el resultado.",
        },
      },
      response: {
        status: "Estado",
        decidedAt: "Decidida el",
        documentDeleted: "Correo de revisión borrado",
      },
      backButton: "Atrás",
      submitButton: {
        label: "Guardar decisión",
        loading: "Guardando…",
      },
      success: {
        title: "Decisión guardada",
        description: "El usuario recibe un email con el resultado.",
      },
      widget: {
        deleted: "El correo de revisión con las imágenes está borrado.",
        notDeleted:
          "No se pudo borrar el correo de revisión. Bórralo a mano del buzón ahora mismo.",
      },
      errors: {
        reasonRequired: "Elige un motivo para el rechazo.",
        notPending: "Esta verificación no existe o ya está decidida.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Tu acceso a la API está desbloqueado",
      greeting: "Hola, {{name}}:",
      body: "Hemos revisado tu documento. Tu acceso a la API está desbloqueado: sin límite diario, tus créditos funcionan en la API por completo.",
    },
    rejected: {
      subject: "Tu verificación no ha salido adelante",
      greeting: "Hola, {{name}}:",
      body: "No pudimos aprobar tu verificación de identidad: {{reason}}.",
      next: "En tu página de claves API puedes pedir que revisemos esta decisión. Tus créditos siguen funcionando en el chat y la API mantiene su cupo diario.",
    },
    appealApproved: {
      subject: "Tu acceso a la API está desbloqueado",
      greeting: "Hola, {{name}}:",
      body: "Revisamos tu solicitud. Tu acceso a la API está desbloqueado: sin límite diario, tus créditos funcionan en la API por completo.",
    },
    appealRejected: {
      subject: "Tu solicitud de revisión no salió adelante",
      greeting: "Hola, {{name}}:",
      body: "Revisamos tu solicitud y no podemos desbloquear tu acceso a la API.",
      reason: "Motivo: {{reason}}.",
      next: "Puedes enviar otra solicitud a partir del {{date}} en tu página de claves API. Tus créditos siguen funcionando en el chat y la API mantiene su cupo diario.",
    },
    deleted: "Tras esta decisión hemos borrado la foto de tu documento.",
    link: "Tus claves de API: {{url}}",
  },
};
