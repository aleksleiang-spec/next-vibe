import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  taskHome: {
    startView: "Áreas de trabajo",
    all: "Todas las tareas",
    accountant: "Contabilidad",
    ceo: "Resultados del negocio",
    support: "Ventas y atención al cliente",
    nextTasks: "Iniciar una tarea",
    moreTasks: "Más tareas",
    noTasks: "No hay tareas disponibles en esta vista.",
    selectCompany: "Elige una empresa para abrir esta tarea.",
    searchPlaceholder: "Buscar una tarea, p. ej., reembolso",
    today: "Actividad de caja de hoy (UTC)",
    orders: "Ventas completadas",
    refunds: "Reembolsos",
    sales: "Ventas por moneda",
    todayError: "No se pueden consultar los datos de caja de hoy.",
    platformToday: "Actividad de la plataforma hoy (UTC)",
    platformScope: "Toda la plataforma",
    collections: "Cobros brutos (USD)",
    signups: "Nuevos registros",
    firstChats: "Primeros chats",
    metricUnavailable: "No disponible",
    platformTodayError:
      "No se puede consultar el resumen de hoy de la plataforma.",
    recentHint: "Las tareas que abras aparecerán aquí.",
    jobs: {
      checkTrialBalance: {
        title: "Revisar el balance de comprobación",
        terms: "debe y haber, sumas y saldos, balance",
      },
      closeTill: {
        title: "Cerrar la caja y contar el efectivo",
        terms: "arqueo de caja, cierre de turno, descuadre",
      },
      exportJournal: {
        title: "Exportar el libro diario",
        terms: "exportar asientos, CSV, entregar a contabilidad",
      },
      findCustomer: {
        title: "Encontrar la cuenta de un cliente",
        terms: "buscar cliente, usuario, correo, soporte",
      },
      findInvoice: {
        title: "Encontrar la factura de un cliente",
        terms: "estado de factura, número de factura, facturas emitidas",
      },
      findJournal: {
        title: "Encontrar el asiento de un documento",
        terms: "libro diario, asiento contable, justificante",
      },
      findReceipt: {
        title: "Encontrar una venta o un recibo de caja",
        terms: "número de ticket, recibo, comprobante, TPV",
      },
      findSubscription: {
        title: "Encontrar la suscripción de un cliente",
        terms: "estado de suscripción, plan, renovación",
      },
      grantCredits: {
        title: "Añadir créditos a la cuenta de un cliente",
        terms: "asignar créditos, abonar saldo, recargar créditos",
      },
      importBank: {
        title: "Importar un extracto bancario",
        terms: "subir extracto, CSV, importar movimientos",
      },
      openTill: {
        title: "Abrir una caja para el turno",
        terms: "abrir caja, iniciar turno, cajón de efectivo",
      },
      prepareVat: {
        title: "Preparar la declaración de IVA",
        terms: "borrador IVA, impuestos, exportación fiscal",
      },
      reconcileBank: {
        title: "Conciliar movimientos bancarios",
        terms: "conciliación bancaria, extracto, asociar pago",
      },
      recordBill: {
        title: "Registrar una factura de proveedor",
        terms:
          "contabilizar factura, factura recibida, factura de compra, proveedores",
        description:
          "Abre la factura del proveedor o créala a partir del documento recibido.",
      },
      refundPayment: {
        title: "Buscar un pago o iniciar un reembolso",
        terms: "refund, pago rechazado, transacción, Stripe, reembolsar",
        description: "Selecciona el pago para ver si admite un reembolso.",
      },
      refundTill: {
        title: "Reembolsar una venta de caja",
        terms: "devolución de tienda, reembolso en efectivo, devolver producto",
        description: "Busca el recibo antes de tramitar la devolución.",
      },
      revenueRefunds: {
        title: "Revisar los reembolsos de este mes",
        terms: "reembolsos mensuales, comparar devoluciones",
      },
      reviewAcquisition: {
        title: "Ver de dónde llegaron los clientes",
        terms: "captación, altas, canales, conversiones",
      },
      reviewBooks: {
        title: "Consultar la tesorería y los saldos",
        terms: "efectivo, cuentas, saldo bancario, contabilidad de empresa",
      },
      reviewBusiness: {
        title: "Ver las ventas y la actividad de hoy",
        terms: "rendimiento, indicadores, panel de negocio, ventas hoy",
      },
      reviewPayables: {
        title: "Revisar las facturas de proveedores por pagar",
        terms: "cuentas por pagar, vencimientos, pagos pendientes",
      },
      reviewPeriod: {
        title: "Revisar o cerrar un período contable",
        terms: "cierre mensual, cierre de mes, ejercicio",
      },
      reviewProfit: {
        title: "Consultar las pérdidas y ganancias del mes",
        terms: "cuenta de resultados, beneficios, gastos, PyG",
      },
      reviewReceivables: {
        title: "Revisar las facturas vencidas de clientes",
        terms: "cuentas por cobrar, cobros pendientes, impagos",
      },
      reviewRevenue: {
        title: "Ver los cobros de este mes",
        terms: "ingresos, cobros mensuales, informe de pagos, MRR",
      },
      reviewSubscriptions: {
        title: "Contar las suscripciones de pago activas",
        terms: "renovaciones, suscripciones activas, cancelaciones",
      },
      takePayment: {
        title: "Iniciar una venta y cobrar",
        terms: "punto de venta, tarjeta, efectivo, TPV",
        description:
          "Abre la caja para iniciar una venta o consultar el turno.",
      },
      topCustomers: {
        title: "Ordenar clientes por el total pagado (USD)",
        terms: "mejores clientes, clientes principales, pagos acumulados",
        description:
          "Clientes de la plataforma ordenados por sus cobros acumulados en USD.",
      },
    },
  },
  category: "Ayudar a la documentación",
  tag: "Ayuda",
  uncategorized: "Otro",
  admin: {
    recordBackTo: "Volver a {{section}}",
    recordAccessDenied: "No tienes acceso a este registro",
    overviewLoadError: "No se pudo cargar el resumen",
    accountMenu: "Configuración de la cuenta",
    homeDescription:
      "Gestiona la plataforma y consulta qué requiere tu atención.",
    new: "Nuevo",
    destinations: "Listas e informes",
    noDestinations: "No hay listas ni informes disponibles en esta área.",
    automations: "Automatizaciones",
    developer: "Herramientas de desarrollo",
    openDeveloper: "Abrir el catálogo de desarrollo",
    title: "¿Qué quieres hacer?",
    workspaces: "Áreas de trabajo",
    pinned: "Herramientas fijadas",
    categoryTools: "Herramientas de esta área",
    results: "Resultados de búsqueda",
    resultsForOne: "1 resultado para “{{query}}”",
    resultsFor: "{{count}} resultados para “{{query}}”",
    jumpTo: "O abra un área de trabajo",
    tool: "Herramienta",
  },
  erp: {
    navigation: {
      sales: "Ventas",
      purchases: "Compras",
      invoices: "Facturas de venta",
      estimates: "Presupuestos",
      bills: "Facturas de proveedores",
    },
    overview: {
      noCompany:
        "Crea una empresa o únete a una existente para usar esta herramienta.",
      chooseCompany: "Seleccione la empresa cuyo informe desea consultar.",
      loading: "Cargando el resumen de la empresa",
      loadError: "No se pudo cargar el resumen de la empresa",
    },
    home: "Inicio",
    title: "Área de contabilidad",
    description:
      "Configura tu empresa, gestiona las facturas y prepara los libros para el cierre de mes.",
    companies: "Gestionar empresas",
    activeDescription: "Revisa tus libros y prepara la próxima factura.",
    newInvoice: "Nueva factura",
    createCompany: "Configura tu empresa",
    companySwitch: {
      label: "Empresa de contabilidad",
      select: "Seleccionar empresa",
      current: "Empresa actual: {{name}}",
    },
    workflows: "Tareas frecuentes",
    sales: {
      title: "Facturar a un cliente",
      description:
        "Prepara un borrador de factura o abre una factura existente para registrar un cobro.",
      primary: "Crear factura de venta",
      secondary: "Ver facturas de venta",
    },
    expenses: {
      title: "Registrar una factura de proveedor",
      description:
        "Registra las deudas con proveedores y controla los pagos desde cada factura.",
      primary: "Crear factura de compra",
      secondary: "Ver facturas de compra",
    },
    receivables: {
      title: "Consultar cobros pendientes",
      description:
        "Consulta cuánto te deben tus clientes y cuántos días han pasado desde el vencimiento.",
      primary: "Ver cuentas por cobrar",
    },
    payables: {
      title: "Consulta cuánto debes a proveedores",
      description:
        "Consulta los saldos pendientes y las facturas por aprobar o en disputa.",
      primary: "Ver cuentas por pagar",
    },
    bank: {
      title: "Importar movimientos bancarios",
      description:
        "Importa un extracto CSV y revisa los movimientos sin conciliar.",
      primary: "Importar extracto bancario",
      secondary: "Ver movimientos sin conciliar",
    },
    stock: {
      title: "Consultar existencias",
      description:
        "Revisa el stock e identifica qué artículos necesitas reponer.",
      primary: "Abrir inventario",
    },
    tax: {
      title: "Revisar el IVA",
      description:
        "Comprueba los importes del periodo antes de presentar la declaración.",
      primary: "Abrir informe de IVA",
    },
    exports: {
      title: "Revisar y exportar el diario",
      description:
        "Revisa las incidencias o descarga los asientos contabilizados en CSV.",
      primary: "Revisar asientos",
      secondary: "Abrir exportación del diario",
    },
    close: {
      title: "Cerrar un periodo contable",
      description:
        "Revisa el balance de comprobación antes de cerrar el periodo.",
      primary: "Ver periodos",
      secondary: "Abrir balance de comprobación",
    },
  },
  catalog: {
    homeTitle: "Administración",
    openDestination: "Abrir {{title}}",
    sectionLabel: "Gestionar {{title}}",
    navigation: "Navegación de herramientas",
    breadcrumbs: "Ruta de la herramienta",
    favorites: "Favoritas",
    viewFavorites: "Ver todas",
    noFavorites: "Aún no tienes herramientas favoritas",
    recent: "Abiertas recientemente",
    noRecent: "No has abierto herramientas recientemente",
    rolePreview:
      "Vista previa del catálogo para el rol {{role}}. Las herramientas usan los permisos de tu cuenta.",
    hidden: "Herramientas ocultas",
    restoreTool: "Volver a mostrar",
    toolOptions: "Opciones de la herramienta",
    unfavoriteTool: "Quitar de favoritas",
    favoriteTool: "Añadir a favoritas",
    hideTool: "Ocultar herramienta",
    disableAi: "Desactivar para la IA",
    enableAi: "Activar para la IA",
    aiRestricted: "Acceso limitado por el perfil de IA actual",
    preferenceError: "No se pudo guardar la preferencia. Inténtalo de nuevo.",
    moreMatches: "Más resultados ({{count}})",
    title: "Catálogo de herramientas",
    searchLabel: "Buscar en el catálogo de herramientas",
    searchAction: "Herramientas de búsqueda",
    clearSearch: "Búsqueda de herramientas claras",
    overview: "Resumen del negocio",
    allTools: "Todas las herramientas",
    selectRecord: "Seleccione un registro para ver sus detalles.",
    openRecord: "Abrir registro",
    findRecord: "Encontrar un registro",
    recordPlaceholder: "Nombre, correo electrónico o referencia",
    loadError: "El catálogo no podía cargar",
    retry: "Volver a intentar",
    noTools: "No hay herramientas disponibles en esta vista",
    noMatches:
      "Ninguna herramienta coincide con “ {{query}} ”. Prueba otro nombre de herramienta.",
    openPrimary: "Open {{title}}",
    allInCategory: "Todas las herramientas",
    general: "General",
    toolUnavailable: "Disponible en otra plataforma",
    previous: "Anterior",
    next: "Siguiente",
    page: "Página {{page}} de {{total}}",
    openSidebar: "Barra lateral de herramientas abierta",
    browse: "Herramientas de búsqueda",
    backHome: "Ir al inicio de la administración",
    toolUnavailableHint:
      "El enlace puede estar desactualizado o su rol puede carecer de acceso. Consulte las herramientas disponibles.",
    openError: "No se pudo abrir la herramienta",
    toolNotFound: "Esta herramienta no está disponible",
    localInstance: "Casos locales",
    allowTool: "Permitir que AI llame a esta herramienta",
    blockTool: "Block AI de llamar a esta herramienta",
    pinWeb: "Pin a barra lateral",
    unpinWeb: "Unpin de la barra lateral",
    webSidebar: "Barra lateral web",
    webSidebarHint: "Herramientas clavadas en la barra lateral.",
  },
  groups: {
    ai: "IA",
    analytics: "Crecimiento",
    business: "Gestión empresarial",
    system: "Operaciones",
    comms: "Comms",
    platform: "Plataforma",
    people: "Personas y CRM",
    billing: "Facturación",
    content: "Contenido",
  },
  get: {
    title: "Ayuda de herramienta - Descubra las herramientas disponibles",
    titleShort: "Ayuda a la herramienta",
    description:
      "Busca y descubre todas las herramientas disponibles para ti. Llame sin params para enumerar todas las herramientas y categorías. Utilice la consulta para buscar por nombre/descripción/alias. Utilice toolName para obtener el esquema del parámetro completo para una herramienta específica. Utilice la categoría para filtrar por categoría. Soporta paginación a través de página/ pageSize. Tamaño de página predeterminado para AI / MCP es 100.",
    tags: {
      tools: "herramientas",
    },
    fields: {
      interactive: {
        label: "Interactivo",
        description: "Abra el navegador de herramientas interactivas",
      },
      query: {
        label: "Búsqueda de búsqueda (opcional)",
        description:
          'Herramientas de filtro por palabra clave. Todas las palabras separadas por espacio son necesarias (por ejemplo, "resistente" coinciden con las herramientas con ambas palabras). Coincidencia insensible de caso en nombre, alias, descripción, etiquetas - nombre/alias coinciden en rango superior. Nombre/alias exactos coinciden con los detalles completos. Omitir para listar todas las herramientas.',
        placeholder: "por ejemplo, url de búsqueda, gen de imagen, memoria...",
      },
      category: {
        label: "Categoría Filtro",
        description:
          "Herramientas de filtro por categoría o nombre de subcategoría (case-insensible). Acepta una clave de categoría padre (por ejemplo, 'ai') o un nombre subcategoría (por ejemplo, 'Search'). Omitir ver todas las categorías.",
      },
      toolName: {
        label: "Nombre de la herramienta (Detalle)",
        description:
          "Obtenga el esquema del parámetro completo para una herramienta específica por su toolName exacto (por ejemplo, agent_search_brave_GET) o alias. Usa esto antes de llamar a una herramienta desconocida.",
      },
      page: {
        label: "Página",
        description:
          "Número de página para los resultados paginados (default: 1)",
        title: "Número de página actual",
      },
      pageSize: {
        label: "Tamaño de página",
        description:
          "Número de resultados por página. AI / MCP default: 100. Web/ CLI default: 800. 1000.",
        title: "Tamaño de página eficaz",
      },
      tools: {
        title: "Herramientas disponibles",
      },
      totalCount: {
        title: "Conteo total de herramientas",
      },
      matchedCount: {
        title: "Conteo de herramientas emparejado",
      },
      categories: {
        title: "Categorías de herramientas",
      },
      hint: {
        title: "Insinuación de uso",
      },
      pinnedCount: {
        title: "Conteo de herramientas Pinned",
      },
      allowedCount: {
        title: "Conteo de herramientas permitido",
      },
      webPinnedCount: {
        title: "Cuenta de herramientas de apoyo web",
      },
      currentPage: {
        title: "Página actual",
      },
      effectivePageSize: {
        title: "Tamaño de página eficaz",
      },
      totalPages: {
        title: "Páginas totales",
      },
      parameters: {
        title: "Parámetros",
      },
      aliases: {
        title: "Aliases",
      },
      openTool: {
        label: "Herramienta abierta",
      },
      platform: {
        label: "Plataforma",
        description:
          "Herramientas de filtro por plataforma (sólo memoria). Muestra herramientas disponibles en la plataforma seleccionada. Use 'all' para ver herramientas en todas las plataformas.",
      },
      includeProdOnly: {
        label: "Incluir herramientas de producción-únicamente",
        description:
          "Cuando es cierto, incluye herramientas marcadas como sólo producción (admin solamente). Use 'all' filtro de plataforma para ver herramientas en todas las plataformas.",
      },
      platforms: {
        title: "Plataformas disponibles",
      },
      viewAsRole: {
        label: "View as Role",
        description:
          "Vea qué herramientas son visibles para un papel específico del usuario (sólo admin)",
        options: {
          admin: "Administrador",
          customer: "Cliente",
          public: "Público",
        },
      },
      instanceId: {
        label: "Instance ID",
        description:
          "Opcional. Filtrar a herramientas desde una instancia remota específica solamente. Omitir buscar herramientas locales.",
      },
      pinnedToolIds: {
        label: "IDs de herramientas grabadas",
        description:
          "Lista opcional de ID de herramienta que el usuario ha marcado. Cuando se proporciona, el servidor filtra a estas herramientas sólo pero todavía devuelve el totalCount completo.",
      },
      statsFilter: {
        label: "Filtro de herramientas",
        description:
          "Mostrar todas las herramientas, sólo las herramientas fijas, o solo las herramientas permitidas",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'No hay instantánea de la capacidad por ejemplo " {{instanceId}}". Conecta el caso y espera un pulso de sincronización.',
      remoteFullSchema:
        'Esquema completo para herramienta {{count}}(s) de " {{instanceId}}". Llamar a través de: ejecutar-tool toolName =" {{instanceId}} __ <name> " input= {...}.',
      remoteList:
        '{{matched}} de las herramientas {{total}} desde instancia remota " {{instanceId}}". Búsqueda estrecha a ≤{{detailThreshold}} resultados para esquemas completos, o pasar toolName= para una herramienta específica.{{pagination}}',
      toolNotFound:
        'Herramienta " {{name}}" no encontrada. Utilice la consulta para buscar por palabra clave.',
      detailMode:
        'Llamar como: ejecutar-tool toolName =" {{name}} " {{aliases}}. CLI : vibe {{name}} [--field=value].',
      detailModeAliases: " (aliases: {{aliases}})",
      noToolsMatched:
        "No hay herramientas. Pruebe una consulta más amplia o llame sin params para ver todas las categorías.",
      compactFullSchema:
        'Esquema completo para herramienta {{count}}(s). Llamar a través de: ejecutar-tool toolName =" <name> " input= {...}.',
      compactCategoryOnly:
        'Herramientas {{matched}} en las categorías {{categories}}. Utilice la categoría=" <name> " para obtener resultados estrechos (acepta la categoría de padre o subcategoría). Bajo los resultados de {{listThreshold}} muestra nombres de herramientas; bajo {{detailThreshold}} muestra esquemas completos.',
      compactList:
        'Herramientas {{matched}}. Camiseta a ≤ {{detailThreshold}} para esquemas completos, o pase toolName =" <name> " para detalle. Llame a cualquier herramienta: ejecutar-tool toolName =" <name> ". {{pagination}}',
      cliFullDetail:
        "Mostrando el detalle completo para herramienta {{count}}(s). CLI : vibe <name> [--field=value].",
      cliList:
        "Página {{page}} / {{total}} - Las herramientas {{matched}} coinciden. Use vibe help <name> para obtener detalles completos.",
      cliListSingle:
        "Las herramientas {{matched}} coinciden. Use vibe help <name> para obtener detalles completos.",
      pagination:
        " Página {{page}} / {{total}} - pasar página= {{next}} para continuar.",
      paginationCli: " - ayuda vibe --page= {{next}}",
    },
    success: {
      title: "Herramientas con éxito",
      description: "Herramientas disponibles recuperadas",
    },
    errors: {
      validation: {
        title: "Error de validación",
        description: "Parámetros de solicitud no válidos",
      },
      network: {
        title: "Error de red",
        description: "No se pudo conectar con el servidor",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Inicia sesión para continuar",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "No tienes permiso para acceder a herramientas",
      },
      notFound: {
        title: "No encontrado",
        description: "Herramientas punto final no encontrado",
      },
      server: {
        title: "Error del servidor",
        description: "Failed to etch tools",
      },
      unknown: {
        title: "Error desconocido",
        description: "Ocurrió un error inesperado",
      },
      unsavedChanges: {
        title: "Cambios sin guardar",
        description: "Tienes cambios sin guardar",
      },
      conflict: {
        title: "Conflicto",
        description: "Se produjo un conflicto mientras se traían herramientas",
      },
    },
  },
  interactive: {
    post: {
      title: "Modo interactivo",
      description:
        "Iniciar el modo interactivo explorador de archivos para navegar y ejecutar rutas",
      category: "Ayuda al sistema",
      tags: {
        system: "sistema",
        help: "ayuda",
      },
      summary: "Inicio del modo interactivo",
    },
    ui: {
      title: "Interactive API Explorer",
      description: "Examine y ejecute todos",
      availableEndpoints: "puntos finales disponibles",
      endpointsLabel: "Puntos finales",
      aliasesLabel: "Aliases:",
      selectEndpoint: "Seleccione un punto final de la lista para empezar",
    },
    response: {
      started: "El modo interactivo comenzó con éxito",
    },
    errors: {
      cliOnly: {
        title: "CLI Only",
        description: "El modo interactivo solo está disponible desde CLI",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "Autenticación necesaria para modo interactivo",
      },
      server: {
        title: "Error del servidor",
        description: "Fallado para iniciar el modo interactivo",
      },
    },
    success: {
      title: "Operación completada",
      description: "El modo interactivo comenzó con éxito",
    },
    grouping: {
      category: "Categoría",
      tags: "Tags",
      path: "Camino",
    },
  },
  post: {
    title: "Mostrar información de ayuda",
    description: "Mostrar información sobre comandos CLI",
    form: {
      title: "Opciones de ayuda",
      description: "Obtener ayuda para comandos específicos o uso general",
    },
    errors: {
      validation: {
        title: "Error de validación",
        description: "Parámetros de comando de ayuda inválida",
      },
      network: {
        title: "Error de red",
        description: "Failed totch help information",
      },
      unauthorized: {
        title: "Se requiere autenticación",
        description: "No está autorizado para ver ayuda",
      },
      forbidden: {
        title: "Acceso denegado",
        description: "Usted no tiene permiso para ver la ayuda",
      },
      notFound: {
        title: "Comando no encontrado",
        description: "El comando especificado no fue encontrado",
      },
      server: {
        title: "Error del servidor",
        description: "Failed to generate help information",
      },
      unknown: {
        title: "Error desconocido",
        description: "Se produjo un error inesperado mientras se genera ayuda",
      },
      conflict: {
        title: "Conflicto",
        description: "Conflicto de generación de ayuda detectado",
      },
    },
    success: {
      title: "Ayuda generada",
      description: "Generada exitosamente información de ayuda",
    },
  },
  fields: {
    command: {
      label: "Comando",
      description:
        "Comando específico para obtener ayuda para (salir vacío para la ayuda general)",
      placeholder: "por ejemplo, cheque, lista, db:ping",
    },
    header: {
      title: "Header",
      description: "Header Descripción",
    },
    title: {
      label: "Título",
    },
    description: {
      label: "Descripción",
    },
    usage: {
      title: "Usage",
      patterns: {
        item: "Patrón",
      },
    },
    commonCommands: {
      title: "Comandos comunes",
      items: "Comandos",
      command: "Comando",
      description: "Descripción",
    },
    options: {
      title: "Opciones",
      items: "Opciones",
      flag: "Bandera",
      description: "Descripción",
    },
    examples: {
      title: "Ejemplos",
      items: "Ejemplos",
      command: "Comando",
      description: "Descripción",
    },
    details: {
      title: "Detalles",
      category: {
        content: "Categoría",
      },
      path: {
        content: "Camino",
      },
      method: {
        content: "Método",
      },
      aliases: {
        content: "Aliases",
      },
    },
  },
  aiTools: {
    modal: {
      webPinnedLabel: "pins web",
      webPinnedTooltip:
        "Herramientas fijadas en la barra lateral para un acceso rápido",
      pinnedLabel: "Pintada",
      pinnedTooltip:
        "Las herramientas pintadas siempre están en contexto - el AI las ve cada vuelta",
      enabledLabel: "AI permitido",
      enabledTooltip:
        "AI - las herramientas adaptadas se pueden llamar a la demanda cuando la ayuda está habilitada",
      totalLabel: "total",
      totalTooltip:
        "Mostrar todas las herramientas - haga clic en para limpiar el filtro",
      searchPlaceholder: "Herramientas de búsqueda...",
      chipWeb: "Web",
      chipAiPins: "Pistas AI",
      chipAiAllowed: "AI permitido",
      chipAll: "Todos",
      chipCli: "CLI",
      chipMcpPinned: "MCP vis",
      chipMcpAllowed: "MCP todos",
      searchNoResults: "No hay resultados",
      searchResultOne: "1 resultado",
      searchResultMany: "Resultados {{count}}",
      expandAll: "Ampliar todos",
      collapseAll: "Collapse All",
      deselectAll: "Deseleccionar todos",
      selectAll: "Seleccione todos",
      resetToDefault: "Reset to Default",
      loading: "Cargando...",
      noToolsFound: "No hay herramientas que coincidan con su búsqueda",
      noToolsAvailable: "No existen herramientas AI disponibles",
      legendActive: "Siempre en contexto (pintado)",
      legendConfirm: "Pregunta antes de correr",
      legendWebPin: "Pinned in sidebar",
      stats: "{{pinned}} de herramientas {{total}} enfiladas",
      activeOn: "Siempre en el contexto de AI. unpin to make on-demand only",
      activeOff: "No en contexto. pin para incluir en cada giro AI",
      confirmOn: "AI te pregunta antes de correr. haga clic para autoaprobar",
      confirmOff:
        "Ejecuta sin preguntar. haga clic para requerir su aprobación",
      closeSidebar: "Cerrar herramientas de barra lateral",
      selectTool: "Seleccione una herramienta",
      selectToolHint: "Elija una herramienta de la barra lateral para empezar",
      allPlatforms: "Todas las plataformas",
      prodOnly: "Prod solamente",
      adminFilters: "Filtros de Admin",
      resetPins: "Reiniciar los pines a predeterminados",
      aiPinsTitle: "AI Tool Pins",
      aiPinsDescription:
        "Estas herramientas están activas en cada conversación AI. El AI puede llamarlos automáticamente, sin necesidad de incitar.",
      resetToDefaults: "Reset to defaults",
      noPinnedTools: "Aún no hay herramientas pintadas.",
      noPinnedToolsHint:
        "Examine todas las herramientas y pin los que desea que el AI utilice",
      webPinsDescription:
        "Atajos laterales. Herramientas de lanzamiento rápido clavadas en tu panel de administración.",
      aiAllowedDescription:
        "Herramientas el AI puede llamar a la demanda. Cualquier cosa aquí puede ser invocada cuando el AI decide que es necesario.",
      noAllowedTools: "Sin herramientas permitidas",
    },

    platformFilter: {
      all: "Todas las plataformas",
      cli: "CLI",
      cliPackage: "CLI Pkg",
      mcp: "MCP",
      ai: "IA",
      web: "Web",
      cron: "Cron",
      electron: "Escritorio",
      frame: "Frame",
      skill: "Habilidad",
      nextPage: "Página siguiente",
      nextApi: "Siguiente API",
    },
    envFilter: {
      development: "Desarrollo",
      production: "Producción",
    },
  },
  list: {
    post: {
      title: "Lista Comandos disponibles",
      description:
        "Mostrar todos los comandos CLI disponibles con sus descripciones y alias",
      form: {
        title: "Opciones de lista de comandos",
        description: "Configurar cómo se muestran los comandos",
      },
      errors: {
        validation: {
          title: "Error de validación",
          description: "Parámetros de comando de lista inválida",
        },
        network: {
          title: "Error de red",
          description: "Failed para buscar la lista de comandos",
        },
        unauthorized: {
          title: "Se requiere autenticación",
          description: "Usted no está autorizado a enumerar comandos",
        },
        forbidden: {
          title: "Acceso denegado",
          description: "Usted no tiene permiso para enumerar comandos",
        },
        notFound: {
          title: "No encontrado",
          description: "Lista de comandos no encontrada",
        },
        server: {
          title: "Error del servidor",
          description: "Failed to generate command list",
          errorLoading: "Comandos de carga de errores: {{error}}",
        },
        unknown: {
          title: "Error desconocido",
          description:
            "Se produjo un error inesperado mientras se enumeran los comandos",
        },
        conflict: {
          title: "Conflicto",
          description: "Conflicto de la lista de comandos detectado",
        },
      },
      success: {
        title: "Comandos enumerados",
        description: "Lista de comandos recuperada con éxito",
      },
    },
    tag: "Ayuda",
    fields: {
      category: {
        label: "Filtro por categoría",
        description: "Mostrar sólo comandos en esta categoría",
        placeholder: "por ejemplo, sistema, base de datos, usuario",
      },
      format: {
        label: "Formato de salida",
        description: "Cómo mostrar la lista de comandos",
        options: {
          tree: "Vista del árbol (coordinación fija)",
          flat: "Lista plana (lista simple)",
          json: "Formato JSON (para el perseo)",
        },
      },
      showAliases: {
        label: "Mostrar Aliases",
        description: "Mostrar todos los alias de comando disponibles",
      },
      showDescriptions: {
        label: "Mostrar descripciones",
        description: "Incluye descripciones de comandos en la salida",
      },
      success: {
        label: "Operación completada",
      },
      totalCommands: {
        label: "Total Commands",
        description: "Número de comandos disponibles",
      },
      commandsText: {
        label: "Comandos disponibles",
        description: "Lista formada de todos los comandos disponibles",
      },
      commands: {
        alias: "Comando Alias",
        message: "Mensaje del Comando",
        description: "Comando Descripción",
        category: "Categoría de comandos",
        aliases: "Mando Aliases",
        rule: "Regla de mando",
      },
    },
    response: {
      commands: {
        title: "Comandos disponibles",
        emptyState: {
          description: "No hay órdenes encontradas",
        },
        alias: "Comando",
        path: "Sendero API",
        method: "Método HTTP",
        category: "Categoría",
        description: "Descripción",
        aliases: "Aliases",
      },
    },
  },
};
