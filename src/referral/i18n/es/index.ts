import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  // Main referral domain
  category: "Referidos",

  // Tags
  tags: {
    referral: "remisión de referencia",
    codes: "codes",
    earnings: "Ganancias",
    get: "¡Vamos!",
    create: "crear",
    list: "lista",
  },

  // GET endpoint (get referral code)
  get: {
    title: "Consultar código de referido",
    titleShort: "Consultar código",
    description: "Consulta los detalles del código de referido",
    form: {
      title: "Detalles del Código de Remisión",
      description: "Ver información sobre el código de referencia",
      limit: {
        label: "Limitación",
        description: "Número máximo de resultados a la vuelta",
      },
      offset: {
        label: "Offset",
        description: "Número de resultados para saltar",
      },
    },
    response: {
      earnings: {
        id: "ID",
        earnerUserId: "Earner Usuario ID",
        sourceUserId: "Fuente Usuario ID",
        transactionId: "ID del movimiento",
        level: "Nivel",
        amountCents: "Cantidad (Cents)",
        currency: "Moneda",
        status: "Situación",
        createdAt: "Creado en",
      },
      totalCount: "Total Conde",
    },
  },

  // POST endpoint (create referral code)
  post: {
    title: "Crear código de referido",
    titleShort: "Crear código",
    description: "Crea un código de referido",
    form: {
      title: "Nuevo código de referido",
      description:
        "Usa un código por público. Discord, tu blog, tus amigos. Cada código tiene sus propias estadísticas.",
    },
    submit: {
      label: "Crear código",
      loading: "Creando…",
    },
  },

  // PUT endpoint (update referral code)
  put: {
    title: "Editar código de referido",
    description: "Configuración de referencia de actualización del código",
    form: {
      title: "Editar código de referido",
      description: "Modificar las propiedades del código de referencia",
    },
  },

  // DELETE endpoint (deactivate referral code)
  delete: {
    title: "Desactivar código de referido",
    description: "Desactivar un código de referencia",
    form: {
      title: "Desactivar código de referido",
      description: "Desactivar este código de referencia",
    },
  },

  // Link to Lead endpoint
  linkToLead: {
    post: {
      title: "Vínculo de referencia al contacto",
      titleShort: "Enlace",
      description:
        "Vincular un código de remisión a un contacto antes de registrarse",
      form: {
        title: "Link Referral Code",
        description: "Código de referencia asociado con su sesión",
      },
    },
    success: {
      title: "Referral Linked",
      description: "Código de referencia conectado con éxito a su sesión",
    },
  },

  // Codes List endpoint
  codes: {
    list: {
      get: {
        title: "Lista de códigos de referido",
        titleShort: "Mis códigos",
        description:
          "Consigue todos tus códigos de referencia con estadísticas",
        form: {
          title: "Tus códigos de referido",
          description: "Consulta y administra tus códigos de referido",
        },
        response: {
          codes: {
            id: "ID",
            code: "Código",
            label: "Label",
            currentVisitors: "Visitantes actuales",
            isActive: "Activa",
            createdAt: "Creado en",
            totalSignups: "Total de registros",
            totalRevenueCents: "Ingresos totales (Cents)",
            totalEarningsCents: "Total Earnings (Centes)",
          },
        },
      },
      success: {
        title: "Codes Retrieved",
        description: "Recuperó exitosamente sus códigos de referencia",
      },
      widget: {
        loading: "Cargando tus códigos…",
        empty: "Aún no tienes códigos de referido",
        emptyHint:
          "Crea tu primer código aquí abajo. Tu enlace estará listo al instante.",
        copied: "Copiado",
        copy: "Copiar enlace",
        visitors: "Visitantes",
        signups: "Registros",
        revenue: "Ingresos generados",
        earnings: "Ganancias",
        inactive: "Este código de referido está inactivo",
        conversionHint:
          "Por cada suscripción de {{examplePrice}} al mes, ganas {{exampleEarning}} cada mes.",
        linkGen: "Enlace personalizado",
        linkGenPlaceholder: "Pega la URL de una página…",
        linkGenHint:
          "Pega la URL de una página de unbottled para crear un enlace de referido con seguimiento",
        linkGenCopy: "Copiar",
        linkGenCopied: "Copiado",
      },
    },
  },

  // Stats endpoint
  stats: {
    get: {
      title: "Estadísticas de referidos",
      titleShort: "Stats",
      description: "Obtenga sus estadísticas del programa de remisión",
      form: {
        title: "Tus estadísticas de referidos",
        description: "Vea sus métricas de rendimiento de referencia",
      },
    },
    success: {
      title: "Stats Retrieved",
      description: "Recuperado exitosamente sus estadísticas de referencia",
    },
    widget: {
      emptyAdminMessage:
        "Consulta el resumen para ver la actividad de todo el programa.",
      loading: "Cargando estadísticas de referidos",
      loadError: "No se pudieron cargar las estadísticas de referidos",
      retry: "Reintentar",
      emptyTitle: "Aún no hay actividad de referidos",
      openCodes: "Abrir códigos de referidos",
      revenueCoverage:
        "Importe original registrado en {{measured}} de {{total}} compras.",
      revenueUnavailable: "No disponible",
      walletUnits: "{{amount}} créditos",
      adminNotice:
        "Estas cifras corresponden a tus referidos. Consulta el resumen para ver todo el programa.",
      openOverview: "Abrir resumen de referidos",
      emptyMessage:
        "Comparte un código para empezar a registrar altas y comisiones.",
    },
    fields: {
      totalSignups: "Total de registros",
      totalSignupsDescription:
        "Número de personas que se registraron con tu código de referido",
      totalRevenue: "Valor de compras registrado",
      totalRevenueDescription:
        "Importes originales en USD vinculados a tus comisiones.",
      totalEarned: "Ganancias totales",
      totalEarnedDescription:
        "Créditos ganados, incluidos los que siguen en periodo de reembolso.",
      availableBalance: "Saldo disponible",
      availableBalanceDescription:
        "Créditos disponibles tras descontar los retiros reservados.",
      availableBalanceDescriptionLow:
        "Créditos disponibles tras descontar los retiros reservados. Retiro mínimo: {{minPayout}} créditos.",
      totalRevenueCredits: "Ingresos generados (créditos)",
      totalEarnedCredits: "Ganancias totales (créditos)",
      totalPaidOutCredits: "Total retirado (créditos)",
      availableCredits: "Créditos disponibles",
    },
  },

  // Earnings List endpoint
  earnings: {
    confirm: {
      post: {
        title: "Confirmación de comisiones por referidos",
        titleShort: "Confirme los Ganancias",
        description:
          "Desbloquear los ingresos de referencia cuya ventana de reembolso ha pasado. Corre diariamente.",
        container: {
          title: "Confirmación de las ganancias",
          description:
            "Ganancias pendientes después de la ventana de reembolso",
        },
        response: {
          confirmedCount: "Confirmado",
          failedCount: "Failed",
        },
        success: {
          title: "Earnings Confirmado",
          description: "Los ingresos por remisión matizada ahora son gastables",
        },
      },
      task: {
        description:
          "Convierte las comisiones por referidos en créditos cuando vence el plazo de reembolso.",
      },
    },
    list: {
      get: {
        title: "Comisiones por referidos",
        titleShort: "Comisiones por referidos",
        description:
          "Consulta las comisiones por referidos. Los administradores de la plataforma pueden ver a todos los socios.",
        form: {
          title: "Tus ganancias por referidos",
          description: "Consulta tus ganancias por referidos",
          targetUserId: "Cuenta del partner",
          personal: "Solo mis comisiones",
          limit: {
            label: "Filas por página",
            description: "Cuántas ganancias mostrar por página",
          },
          offset: {
            label: "Empezar en",
            description: "Número de ganancias a omitir",
          },
        },
        widget: {
          subtitle:
            "Comisión por los pagos de los usuarios que referiste. Cada una queda retenida hasta que vence el plazo de reembolso.",
          platformSubtitle:
            "Comisiones por referidos de todos los socios. Las comisiones pendientes se liberan cuando termina el plazo de reembolso.",
          platformEmptyHint:
            "Las comisiones aparecen aquí cuando pagan los clientes referidos.",
          direct: "Referido directo",
          level: "Referido de nivel {{level}}",
          empty: "Aún no hay ganancias",
          emptyHint:
            "Cuando alguien que referiste pague, tu comisión aparecerá aquí.",
          loading: "Cargando ganancias…",
          loadFailed: "No se pudieron cargar las ganancias",
          retry: "Reintentar",
          showing: "{{from}}-{{to}} de {{total}}",
          previous: "Anterior",
          next: "Siguiente",
          pageTotal: "Total de esta página ({{currency}})",
          col: {
            partner: "Socio",
            date: "Fecha",
            source: "Origen",
            status: "Estado",
            amount: "Comisión",
          },
        },
      },
      success: {
        title: "Ganancias cargadas",
        description: "Cargamos tus ganancias por referidos",
      },
    },
  },

  // Form fields
  form: {
    fields: {
      code: {
        label: "Código",
        description:
          "Lo que la gente escribe o ve en su enlace. 3-50 caracteres.",
        placeholder: "Por ejemplo. ALEX10",
      },
      label: {
        label: "Label (sólo lo ves)",
        description: "Donde lo compartirás.",
        placeholder: "Por ejemplo. YouTube bio",
      },
      description: {
        label: "Descripción",
        description: "Opcional descripción",
        placeholder: "Escriba descripción",
      },
      maxUses: {
        label: "Usos máximos",
        description: "Número máximo de veces este código se puede utilizar",
        placeholder: "Vacío para ilimitadas",
      },
      expiresAt: {
        label: "Fecha de expedición",
        description: "Cuando este código expira",
        placeholder: "Selecciona una fecha",
      },
      isActive: {
        label: "Activa",
        description: "Ya sea que este código esté activo",
      },
    },
  },

  // Response fields
  response: {
    id: "ID",
    code: "Código",
    label: "Label",
    description: "Descripción",
    ownerUserId: "Propietario Usuario ID",
    maxUses: "Usos máximos",
    currentUses: "Usos actuales",
    expiresAt: "Vence el",
    isActive: "Activa",
    createdAt: "Creado en",
    updatedAt: "Actualizado en",
    referralCode: "Código de referido",
    success:
      "🎉 ¡Tu código de referido está listo! Copia el enlace y gana una comisión del {{directPct}} por cada suscripción, más bonos por los referidos de quienes se registren contigo.",
    message: "Mensaje",
  },

  // Admin payout management
  admin: {
    payouts: {
      manual: {
        title: "Registrar un pago manual de comisiones",
        submit: "Registrar pago",
        description:
          "Anote un pago que ya haya hecho. El importe se descontará de las comisiones disponibles de la persona que hizo la recomendación.",
        userId: "ID de la cuenta que hizo la recomendación",
        amountCents: "Importe en centavos de USD",
        currency: "Método de pago",
        reference: "Referencia externa",
        referenceHelp:
          "Indique el ID de la transacción. Si vuelve a usar la misma dirección de monedero, añada un identificador único del pago.",
        paidOn: "Fecha del pago",
        paidOnHelp:
          "Use AAAA-MM-DD. Si deja el campo vacío, se registrará con la fecha de hoy.",
        note: "Nota interna",
        allowBelowMinimum: "Permitir un pago por debajo del mínimo",
        sendEmail: "Avisar por correo",
        payoutId: "ID del pago",
        recorded: "Pago registrado.",
        alreadyRecorded: "Este pago ya está registrado.",
        minimum:
          "Active la excepción para registrar un pago inferior a {{minimum}}.",
        futureDate: "La fecha del pago no puede ser posterior a hoy.",
        referenceConflict:
          "Ya hay un pago con esa referencia y otro importe o fecha.",
        userNotFound: "No hay ninguna cuenta con ese ID.",
        emailTitle: "Ya recibió su pago de comisiones",
        emailBody:
          "Hemos registrado su pago de {{amount}} a través de {{method}}. Puede consultarlo en su historial de pagos.",
      },
      get: {
        title: "Solicitudes de pago",
        titleShort: "Solicitudes de pago",
        description: "Administrar las solicitudes de pago de remisión",
      },
      post: {
        title: "Pagado del proceso",
        titleShort: "Pagado del proceso",
        description: "Aprobar, rechazar o completar una solicitud de pago",
      },
      fields: {
        search: {
          label: "Email de socio",
          description: "Buscar por correo electrónico completo o parcial.",
        },
        userId: {
          label: "Cuenta de socios",
        },
        page: {
          label: "Página",
        },
        limit: {
          label: "Resultados por página",
        },
        status: {
          all: "Todos los estados",
          label: "Filtro de estado",
          description: "Filtro por estado de pago",
        },
        currency: {
          label: "Método de pago",
          description: "Filtrar por método de pago",
          all: "Todos los métodos",
        },
        requestId: {
          label: "Solicitud ID",
          description: "Nombre de solicitud de pago",
        },
        action: {
          label: "Medida",
          description: "Medidas para realizar en la solicitud de pago",
        },
        adminNotes: {
          label: "Admin Notes",
          description: "Notas opcionales para esta acción",
        },
        rejectionReason: {
          label: "Rechazo de rechazo",
          description: "Motivo para rechazar la solicitud de pago",
        },
      },
      widget: {
        empty: "No hay solicitudes de pago con estos filtros",
        emptyHint: "Prueba otro email, estado o método.",
        results: "{{count}} resultados",
        clear: "Borrar filtros",
        refresh: "Actualizar",
        loading: "Cargando solicitudes de pago...",
        amount: "{{credits}} obtuvo créditos · {{value}} USD valor",
        openPartner: "Socio abierto",
        actionFor: "{{action}} pago para {{email}}",
        previous: "Página anterior",
        next: "Página siguiente",
        page: "Página {{page}} de {{total}}",
        confirmAction: "Confirmación de la acción",
        lookupFailed: "Incapaz de cargar la solicitud de pago.",
        state: "Situación",
        valueLabel: "Valor solicitado",
        destinationLabel: "Destino",
        actionSaved: "Acción de pago salvada.",
        approveDetail:
          "La aprobación mantiene los créditos ganados reservados para este pago.",
        rejectDetail:
          "Rechazo libera los créditos ganados reservados para este pago.",
        completeDetail:
          "Marcar el pago completo después de enviar la transferencia. Esto deduce los créditos correspondientes obtenidos.",
        approve: "Aprobar",
        reject: "Rechazo",
        complete: "Completado",
        overBalanceSingle:
          "Esta solicitud es de {{amount}}, pero solo {{available}} está confirmado y sin pagar. No la apruebes.",
        partnerNoCodes: "Sin código propio · usuarios referidos: {{referred}}",
        overBalance:
          "{{count}} solicitudes abiertas por {{open}}, pero solo {{available}} está confirmado y sin pagar. No las apruebes todas.",
        possibleDuplicate:
          "Posible duplicado: {{count}} solicitud(es) abierta(s) más con el mismo importe y monedero.",
        overBalanceShort:
          "Por encima del saldo confirmado (ver la primera solicitud de este socio).",
        approveOverBalance: "Aprobar igualmente",
        subtitle:
          "Pagos a partners. Aprueba, envía la transferencia y márcala como completada.",
        tabAll: "Todas",
        searchPlaceholder: "Buscar email del partner",
        flagOver: "Supera el saldo confirmado",
        flagDuplicate: "Posible duplicado ({{count}})",
        moreFor: "Más acciones para {{email}}",
        rejectEllipsis: "Rechazar…",
        freeLabel: "Libre tras solicitudes abiertas",
        earnedLabel: "Ganado",
        earnedValue: "{{confirmed}} confirmado · {{pending}} retenido",
        paidLabel: "Pagado hasta ahora",
        codesLabel: "Códigos",
        codesValue: "{{codes}} · {{referred}} usuarios referidos",
        updatedLabel: "Última actualización",
        copy: "Copiar",
        copied: "Copiado",
        reference: "Referencia de la solicitud",
        compactMeta: "{{method}} · {{date}}",
        showDetails: "Detalles",
        hideDetails: "Ocultar detalles",
        partnerScope: "Solicitudes de {{email}}",
        showAllPartners: "Ver todos los partners",
        loadFailed: "No se pudieron cargar las solicitudes de pago",
        retry: "Reintentar",
        emptyAll: "Aún no hay solicitudes de pago",
        emptyAllHint:
          "Los partners piden sus pagos desde su página de ganancias. Las nuevas solicitudes llegan aquí para revisarlas.",
        showing: "{{from}}-{{to}} de {{total}}",
        cancel: "Cancelar",
        confirmApprove: "Aprobar pago",
        confirmReject: "Rechazar pago",
        confirmComplete: "Marcar pago como completado",
        col: {
          partner: "Partner",
          requested: "Solicitado",
          method: "Método",
          status: "Estado",
          amount: "Importe",
          actions: "Acciones",
        },
        nextStep: {
          failed:
            "La transferencia falló y no se descontaron créditos. El socio puede enviar una nueva solicitud.",
          processing:
            "Transferencia en curso. Se completa o falla sola, no hace falta hacer nada.",
          credits:
            "Los pagos en créditos se convierten al solicitarlos, así que uno pendiente está atascado. Recházalo para liberar las ganancias; el partner puede volver a solicitarlo.",
        },
        prepareBill: "Preparar factura de proveedor",
        codeReport: "Informe del código",
      },
    },
  },

  // Payout endpoint + errors
  payout: {
    get: {
      title: "Tus ganancias",
      titleShort: "Mis ganancias",
      description: "Consulta tu historial de ganancias por referidos y retiros",
    },
    post: {
      title: "Solicitar retiro",
      titleShort: "Solicitar retiro",
      description: "Retira tus ganancias por referidos",
    },
    fields: {
      amountCents: {
        label: "Importe (créditos)",
        description: "Importe que quieres retirar en créditos",
        placeholder: "por ejemplo 5000",
      },
      currency: {
        label: "Método de retiro",
        description: "Elige cómo recibir tus ganancias",
      },
      walletAddress: {
        label: "Dirección de la billetera",
        description: "Obligatoria para retiros en BTC o USDC",
        placeholder: "La dirección de tu billetera",
      },
    },
    widget: {
      totalEarned: "Ganancias totales",
      available: "Disponible",
      locked: "Bloqueados",
      credits:
        "Los pagos en créditos se convierten al solicitarlos, así que uno pendiente está atascado. Recházalo para liberar las ganancias; el socio puede volver a solicitar.",
      readyForPayout: "disponibles para retirar",
      moreToUnlock: "para habilitar el retiro",
      pendingConfirmation: "pendientes de confirmación",
      requestPayout: "Solicitar retiro",
      payoutHistory: "Historial de retiros",
      noPayout: "Aún no hay solicitudes de retiro",
      howItWorksTitle: "Cómo funciona",
      step1Title: "Crea códigos de referido",
      step1Body:
        "Crea un código distinto para cada público. Por ejemplo, amistades, redes sociales o campañas.",
      step2Title: "Comparte tu enlace o el de una habilidad",
      step2Body:
        "Enlace de referido: ganas el {{directPct}} de cada pago de la persona que invitaste, para siempre. Si alguien comparte una habilidad tuya, ganas el {{skillBonusPct}} de cada pago de quienes lleguen por esos enlaces.",
      step3Title: "Cobra tus ganancias",
      step3Body:
        "Tus ganancias se desbloquean {{holdDays}} días después de cada pago, al terminar el plazo de reembolso. Después puedes usarlas como créditos de chat o retirarlas en criptomonedas.",
      withdrawTitle: "Retira tus ganancias",
      withdrawDescription: "Elige cómo usar tus ganancias por referidos",
      useAsCredits: "Usar como créditos de chat",
      useAsCreditsDesc:
        "Convierte tus ganancias al instante en créditos para chatear con IA.",
      cryptoPayout: "Retirar en criptomonedas",
      cryptoPayoutDesc: "Solicita un retiro en BTC o USDC a tu billetera.",
      minimumNote:
        "Retiro mínimo: {{minPayout}}. Procesamos los retiros en criptomonedas en un máximo de {{cryptoPayoutHours}} horas después de aprobarlos.",
      progressLabel: "Progreso para habilitar el retiro",
      unlockedOf: "disponibles de",
      viewHistory: "Ver historial",
      historyEmpty: "Aquí aparecerán tus retiros",
      pendingTitle: "{{amount}} pendientes",
      pendingNote:
        "Las ganancias se desbloquean {{holdDays}} días después de cada pago, al terminar el plazo de reembolso. Si se reembolsa un pago, se cancelan las ganancias de ese pago.",
    },
    email: {
      user: {
        subjectCrypto: "Recibimos tu solicitud de retiro",
        subjectCredits: "Créditos convertidos",
        titleCrypto: "Tu solicitud de retiro",
        titleCredits: "Créditos convertidos",
        previewCrypto: "Estamos procesando tu solicitud de retiro",
        previewCredits: "Convertimos tus créditos",
        bodyCrypto:
          "Recibimos tu solicitud de retiro. Procesamos los retiros en criptomonedas en un máximo de {{cryptoPayoutHours}} horas desde que los aprueba un administrador.",
        bodyCredits:
          "Convertimos al instante tus ganancias por referidos en créditos de chat y los agregamos a tu cuenta.",
        followUpCrypto:
          "Te enviaremos otro correo cuando hayamos procesado tu retiro.",
        labelAmount: "Monto",
        labelMethod: "Método",
        labelWallet: "Wallet",
        credits: "Créditos",
      },
      admin: {
        subject: "Nueva solicitud de retiro",
        title: "Nueva solicitud de retiro",
        preview: "Solicitud de retiro enviada",
        body: "Un usuario envió una solicitud de retiro.",
        footer: "Revisa y procesa la solicitud en el panel de administración.",
        labelUser: "Usuario",
        labelAmount: "Monto",
        labelCurrency: "Moneda",
        labelWallet: "Wallet",
        credits: "Créditos",
      },
    },
    errors: {
      minimumAmount: "El retiro mínimo es de {{minPayout}}",
      walletRequired:
        "Para retirar en criptomonedas necesitas una dirección de billetera",
      insufficientBalance: "Saldo insuficiente para el retiro",
      conversionFailed:
        "No pudimos convertir tus ganancias. Siguen disponibles. Vuelve a intentarlo en un minuto.",
      notFound: "No se encontró la solicitud de retiro",
      invalidStatus: "Estado de solicitud de pago inválido para esta operación",
    },
    success: {
      creditsConverted: "Créditos convertidos",
      payoutRequested:
        "Enviamos tu solicitud de retiro. La procesaremos en un máximo de {{hours}} horas.",
    },
  },

  // Error types
  errors: {
    validation: {
      title: "Error de validación",
      description: "Parámetros de código de referencia inválidos",
    },
    network: {
      title: "Error de red",
      description: "Error de conexión de red",
    },
    unauthorized: {
      title: "Se requiere autenticación",
      description: "Inicia sesión para continuar",
    },
    forbidden: {
      title: "Acceso denegado",
      description: "No tienes acceso",
    },
    notFound: {
      title: "No encontrado",
      description: "Código de referencia no encontrado",
    },
    not_found: "Código de referencia no encontrado",
    server: {
      title: "Error del servidor",
      description: "Ocurrió un error interno del servidor",
    },
    serverError: {
      title: "Error del servidor",
      description: "Ocurrió un error interno del servidor",
      detail: "Algo estalló en nuestro extremo: {{error}}",
    },
    unknown: {
      title: "Error desconocido",
      description: "Ocurrió un error desconocido",
    },
    unsavedChanges: {
      title: "Cambios sin guardar",
      description: "Tienes cambios sin guardar",
    },
    conflict: {
      title: "Conflicto",
      description: "Código de referencia ya existe",
    },
    code_exists: "Este código de referencia ya existe",
    code_expired: "Este código de remisión ha expirado",
    code_inactive: "Este código de referencia no está activo",
    max_uses_reached: "Este código de referencia ha alcanzado su máximo uso",
    invalid_code: "Código de referencia inválido",
  },

  // Success types
  success: {
    title: "Operación completada",
    description: "La operación se completó correctamente",
    code_created: "Código de referencia creado con éxito",
    code_updated: "Código de referencia actualizado con éxito",
    code_deactivated: "Código de referencia desactivado con éxito",
  },

  // Enum translations
  enums: {
    sourceType: {
      subscription: "Suscripción",
      creditPack: "Paquete de créditos",
    },
    earningStatus: {
      pending: "Pendiente",
      confirmed: "Confirmado",
      canceled: "Cancelado",
    },
    payoutCurrency: {
      paypal: "PayPal",
      usdc: "USDC",
      btc: "Bitcoin",
      credits: "Créditos",
    },
    payoutStatus: {
      pending: "Pendiente",
      processing: "Procesamiento",
      completed: "Completado",
      failed: "Failed",
      rejected: "Rechazado",
      approved: "Aprobados",
    },
  },
};
