import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  profit: {
    periodInvalid:
      "Elige una fecha de fin igual o posterior a la fecha de inicio.",
    periodFrom: "Desde",
    periodTo: "Hasta",
    run: "Mostrar el informe",
    back: "Volver",
    openFullPl: "Cuenta de resultados completa",
    loading: "Cargando resultados mensuales…",
    selectCompany: "Elige una empresa para ver los resultados mensuales.",
    unallocatedRevenue:
      "Ingresos contabilizados sin asignación a modelos: {{amount}}",
    estimatedCosts: "Costes estimados de modelos: {{amount}}",
    usageValue:
      "Uso de pago valorado a precios de compra conocidos: {{amount}}",
    estimatedMargin: "Margen de uso estimado: {{amount}}",
    marginUnknown:
      "Margen no disponible. Faltan datos de financiación o del valor del uso.",
    missingPrice:
      "Sin precio de compra confirmado para {{credits}} créditos consumidos.",
    title: "Resultados mensuales",
    description:
      "Consulta los ingresos y gastos contabilizados y el resultado neto por mes.",
    revenue: "Ingresos netos",
    expenses: "Gastos",
    net: "Beneficio o pérdida neta",
    empty: "No se contabilizaron ingresos ni gastos este mes.",
    areas: "Fuentes de gastos",
    signedExpenseAreas:
      "Las anulaciones y otros abonos reducen los gastos. Un total negativo indica que los abonos superaron los cargos este mes.",
    openLedger: "Ver asientos",
    noAccounts: "Sin movimientos.",
    estimatesHint:
      "Estimaciones de uso en USD de hasta {{limit}} modelos de los prestadores asociados. Se excluyen las cuotas fijas y los costes sin datos de uso.",
    estimatesEmpty:
      "No hay estimaciones de costes de modelos para esta selección.",
    unknownModel: "Modelo sin identificar",
    paid: "Créditos comprados: {{amount}}",
    free: "Cuota gratuita: {{amount}}",
    gifted: "Créditos regalados: {{amount}}",
    unknownFunding: "Financiación desconocida: {{amount}}",
    missing:
      "Faltan datos de coste exacto para {{credits}} créditos consumidos.",
  },
  suppliers: {
    bankTransaction: "Operación bancaria",
    bankLoading: "Cargando la operación bancaria…",
    bankUnavailable: "La operación bancaria verificada no está disponible.",
    previewBankLink: "Previsualizar la vinculación",
    linkToBankBill: "Vincular justificante",
    bankDraftBill: "Factura de la operación bancaria (opcional)",
    sponsorshipSource: "Patrocinio de creador",
    confirmSeparateBankBill:
      "Confirmar que el cargo es distinto de los borradores bancarios",
    possibleBankDuplicate:
      "Una factura procedente del banco tiene datos similares. Selecciónala para vincular el justificante o confirma que es un cargo distinto.",
    monthlyReview: "Vista previa mensual de las fuentes",
    monthlyReviewHint:
      "Revisa los datos guardados y los prepagos confirmados del mes. Los intervalos incompletos pueden dejar huecos.",
    counterTotal: "Uso según contador (USD): {{amount}}",
    estimatedTotal: "Uso estimado (USD): {{amount}}",
    unclassifiedTotal: "Uso con base desconocida (USD): {{amount}}",
    readingCoverage:
      "{{readings}} lecturas, {{missing}} sin coste de intervalo.",
    receiptTotal:
      "Prepagos confirmados: {{amount}} en {{count}} documentos, {{posted}} contabilizados.",
    noReceipts: "No hay comprobantes de prepago confirmados este mes.",
    ledgerPrepaid: "Saldo prepagado contabilizado",
    estimates: "Costes estimados de los modelos",
    estimatesHint:
      "Las {{limit}} estimaciones de uso más altas de los prestadores asociados. Se excluyen las cuotas fijas y los costes sin datos de uso.",
    month: "Mes (AAAA-MM)",
    monthly: "Gastos mensuales contabilizados",
    noMonthly: "No hay gastos contabilizados este mes.",
    area: {
      referral: "Comisiones por referidos",
      provider: "Prestadores",
      processor: "Procesamiento de pagos",
      sponsorship: "Patrocinio",
      supplier: "Otros justificantes de proveedores",
      unallocated: "Sin asignar",
    },
    spendBasis: {
      counter: "Contador de consumo del prestador",
      "balance-delta": "Estimación por variación del saldo",
      "usage-estimate": "Estimación por uso interno",
    },
    title: "Justificantes de proveedores",
    description: "Consulta saldos y documentos de proveedores.",
    record: "Registrar un justificante",
    recordDescription:
      "Revisa el documento antes de crear una factura o un asiento.",
    company: "Empresa",
    vendor: "Proveedor",
    chooseSupplier: "Elegir proveedor",
    operation: "Acción",
    provider: "Prestador",
    reference: "Referencia del documento",
    invoiceReference: "Número de factura del proveedor",
    servicePeriodStart: "Inicio del período del servicio (AAAA-MM-DD)",
    servicePeriodEnd: "Fin del período del servicio (AAAA-MM-DD)",
    date: "Fecha contable (AAAA-MM-DD)",
    gross: "Importe bruto",
    tax: "Importe confirmado del impuesto",
    currency: "Divisa (EUR, USD o PLN)",
    memo: "Descripción",
    preview: "Solo vista previa",
    debit: "Cuenta de débito o de gasto",
    credit: "Cuenta de crédito",
    result: "Resultado",
    balances: "Saldos de prestadores",
    observed: "Saldo observado",
    interval: "Coste del último intervalo sin base verificada",
    unavailable: "No disponible",
    recent: "Justificantes recientes",
    noBindings: "Esta empresa no tiene prestadores asignados.",
    noEvidence: "No hay justificantes de proveedores registrados.",
    loading: "Cargando justificantes de proveedores…",
    selectCompany:
      "Elige una empresa para ver los justificantes de proveedores.",
    run: "Mostrar justificantes de proveedores",
    previewEvidence: "Previsualizar el justificante",
    invalid:
      "Revisa la referencia, los importes confirmados, la divisa de la empresa, las cuentas y el período abierto.",
    conflict: "Esta referencia ya está asignada a otro justificante.",
    taxHint: "Introduce 0 si el justificante confirma que no hay impuestos.",
    referralHint:
      "Selecciona el proveedor con el correo verificado del beneficiario. Copia el importe bruto, la moneda y el impuesto del justificante de comisión. La solicitud de pago solo indica los créditos.",
    evidenceHint:
      "Usa el recibo o extracto original. El saldo del prestador por sí solo no basta.",
    openBill: "Abrir factura",
    openJournal: "Abrir asiento",
    banked:
      "Los saldos y costes observados se muestran para revisión. Los costes históricos pueden ser estimaciones.",
    kind: {
      processorFee: "Usar una comisión de pago verificada",
      fundBill: "Factura de proveedor por prepago",
      bind: "Asignar un prestador",
      bill: "Factura de proveedor",
      fund: "Recargar el saldo prepagado",
      consume: "Usar el saldo prepagado",
      paid: "Registrar un gasto pagado",
      sponsorship: "Usar un registro de patrocinio",
      referral: "Preparar factura de comisión",
    },
    outcome: {
      linked: "Justificante del proveedor vinculado",
      preview: "Vista previa validada",
      bound: "Prestador asignado",
      bill: "Borrador de factura creado",
      posted: "Asiento contabilizado",
      replayed: "Ya registrado",
      review:
        "Requiere revisión. El registro de origen por sí solo no acredita la liquidación en la divisa de la empresa ni el impuesto.",
    },
  },
  openUncensoredReconciliation: {
    window: "OpenUncensored del {{day}} (UTC). {{outcome}}",
    balanceGap: "Falta una lectura del saldo a medianoche UTC.",
    invalidBalance:
      "No se pudo validar una lectura del saldo a medianoche UTC.",
    credentialChanged:
      "La clave de API cambió entre las dos lecturas del saldo.",
    fundingUnresolved:
      "Falta confirmar las recargas y los ajustes del saldo de este periodo.",
    missingAttempts:
      "Faltan datos sobre el coste de los intentos o están incompletos.",
    partialComparison:
      "El monedero registró un gasto de {{actual}} y los intentos documentados suman {{recorded}} ({{drift}}). Faltan costes para comprobar el umbral del 5 %.",
    withinLimit:
      "Se descontaron {{actual}} del saldo. Los intentos registrados costaron {{recorded}}. La desviación del {{drift}} está dentro del margen del 5 %.",
    drift:
      "Se descontaron {{actual}} del saldo. Los intentos registrados costaron {{recorded}}. La desviación del {{drift}} supera el 5 % en valor absoluto.",
    zeroSpend:
      "No se descontó nada del saldo. El coste registrado de los intentos fue de {{recorded}}.",
    readFailed: "No se pudieron leer los datos para conciliar los costes.",
  },
  spendAlert: {
    explained: "El registro de uso explica el pico en {{provider}}.",
    unexplained: "Posible compromiso de la clave de API de {{provider}}.",
    underRecorded: "El registro subestima el costo de {{provider}}.",
    estimateGap:
      "El proveedor informó costos {{gap}} mayores que los del registro, que incluye {{estimated}} en costos estimados.",
    cap: "Se gastaron {{spend}} en {{hours}} h ({{rate}}/h, tope de {{cap}}/h).",
    drain:
      "El gasto de {{rate}}/h equivale a {{ratio}} veces el promedio reciente de {{baseline}}/h en {{coveredHours}} h con datos (límite: {{limit}} veces).",
    dailyCap:
      "Los cargos en la cartera del {{day}} (UTC) sumaron {{spend}}. El límite diario es de {{cap}}.",
    dailyDrain:
      "El {{day}} (UTC) se cargaron {{spend}} en la cartera. Es {{ratio}} veces el promedio diario de {{baseline}}, calculado con {{days}} días de datos (límite de {{limit}} veces).",
    ledgerCost:
      "El registro indica un costo de {{cost}} del proveedor en este periodo.",
    absorbedCost:
      "De eso, {{cost}} corresponde a intentos que el proveedor cobró y no se cargaron a ningún usuario (coste asumido).",
    topWallets: "Carteras con mayor consumo de créditos: {{wallets}}.",
  },
  category: "Finanzas",
  documents: {
    status: "Estado",
    activeFilters: "{{label}} activos",
    loadFailed: "No se han podido cargar los documentos",
    loadFailedHint: "Vuelva a cargar la lista.",
    scopeDenied: "No tiene acceso a los documentos seleccionados.",
    retry: "Reintentar",
    openAction: "Abrir",
    pickAction: "Seleccionar",
    pageSingle: "Página {{page}} de {{pages}} · {{total}} resultado",
    clearCompany: "Quitar filtro de empresa",
    clearCustomer: "Quitar filtro de cliente",
    pageTotals: "Totales · {{currency}}",
    pageDocumentCount: "Documentos en esta página: {{count}}",
    search: "Documentos de búsqueda",
    matches: "Documentos coincidentes ({{count}})",
    emptyTitle: "Ningún documento coincide con estos filtros",
    emptyHint: "Cambia la búsqueda o los filtros y vuelve a intentarlo.",
    allCompanies: "Todas las empresas que usted puede acceder",
    chooseCompany: "Select company",
    allCustomers: "Todos los clientes",
    chooseCustomer: "Seleccione cliente",
    apply: "Aplicar filtros",
    clear: "Filtros claros",
    page: "Página {{page}} de {{pages}} · Resultados {{total}}",
    previous: "Página anterior",
    next: "Página siguiente",
    select: "Seleccione {{reference}}",
    open: "Open {{reference}}",
    noReference: "No hay referencia",
    invoices: "Facturas de clientes",
    bills: "Proveedores facturas",
    estimates: "Estimaciones de ventas",
    heading: "Documentos comerciales",
  },
  tags: {
    finance: "finanzas",
    vibeSense: "vibe-sense",
  },
  enums: {
    source: {
      stripe: "Stripe",
      nowpayments: "NOWPayments",
      whop: "Whop",
      openrouter: "OpenRouter",
      nanoGpt: "NanoGPT",
      venice: "Venice",
      uncensoredAi: "uncensored.ai",
      gab: "Gab AI",
      freedomGpt: "FreedomGPT",
      modelsLab: "ModelsLab",
      edenAi: "Eden AI",
      mojeek: "Mojeek",
      yep: "Yep",
      brave: "Brave Search",
      kagi: "Kagi",
      openUncensored: "OpenUncensored",
    },
    provider: {
      all: "Todos los proveedores",
    },
    eventKind: {
      charge: "Carga",
      refund: "Reembolso",
      dispute: "Controversias",
      cancellation: "Cancelación",
      payout: "Pagos",
      fee: "Tasa de procesamiento",
    },
    runStatus: {
      ok: "OK",
      skipped: "Saltó.",
      failed: "Failed",
    },
    alertType: {
      lowBalance: "Saldo prepago bajo",
      negativeMargin: "Margen negativo",
      thinMargin: "Marrón de lastre",
      balanceDrain: "Consumo del saldo",
      spendSpike: "Espejo de gas",
      refundSpike: "Gancho de reembolso",
      disputeSpike: "Diferencia",
      cancellationSpike: "Punto de cancelación",
      billingGap: "Desfase de facturación",
      checkoutStall: "Pagos que no se completan",
    },
    severity: {
      warning: "Advertencia",
      critical: "Crítica",
    },
    threshold: {
      openrouterAutoTopUpFloorUsd: "OpenRouter planta de alerta superior (USD)",
      openrouterAutoTopUpGraceHours:
        "OpenRouter autotop período de gracia (horas)",
      uncensoredAiLowBalanceUsd:
        "Saldo mínimo de las claves API de uncensored.ai (USD)",
      freedomGptLowBalanceCredits: "Umbral de saldo de FreedomGPT (créditos)",
      gabLowBalanceCredits: "Saldo mínimo de Gab AI (créditos)",
      nanoGptAutoTopUpFloorUsd: "NanoGPT auto planta de alerta superior (USD)",
      nanoGptAutoTopUpGraceHours: "NanoGPT autotop período de gracia (horas)",
      veniceAutoTopUpFloorUsd: "Venice planta de alerta superior (USD)",
      modelsLabAutoTopUpFloorUsd:
        "Umbral de alerta de recarga automática de ModelsLab (USD)",
      modelsLabAutoTopUpGraceHours:
        "Margen para la recarga automática de ModelsLab (horas)",
      edenAiLowBalanceUsd: "Umbral de saldo de Eden AI (USD)",
      mojeekLowBalanceUsd: "Umbral de saldo de Mojeek (USD)",
      yepLowBalanceUsd: "Umbral de saldo de Yep (USD)",
      braveLowBalanceUsd: "Umbral de saldo de Brave Search (USD)",
      kagiLowBalanceUsd: "Umbral de saldo de Kagi (USD)",
      openUncensoredLowBalanceUsd: "Umbral de saldo de OpenUncensored (USD)",
      veniceAutoTopUpGraceHours: "Venice autotop período de gracia (horas)",
      marginFloorPct: "Planta baja (porcentaje)",
      drainMultiplier:
        "Multiplicador de drenaje (promedio de seguimiento de x)",
      hourlySpendCapUsd: "Pasar por cada proveedor ($/h)",
      minSpikeUsd: "Gasto mínimo para juzgar un pico ($)",
      refundRatePct: "Límite de la tasa de reembolso (% de los cargos)",
      disputeCountDaily: "Controversias por día",
      cancellationMultiplier:
        "Espejo de cancelación (promedio de seguimiento de x)",
      cancellationMin: "Cancelaciones mínimas para juzgar un pico",
      billingGapPct:
        "Límite de la brecha de facturación (por encima de las facturas)",
      alertDedupHours: "Ventana de repeticion (horas)",
      minRevenueUsd: "Ingresos diarios mínimos para juzgar el margen ($)",
      minCostUsd: "Costo diario mínimo para juzgar el margen ($)",
    },
    scope: {
      all: "Todo",
      balances: "Saldos del proveedor sólo",
      revenue: "Ingresos únicamente",
    },
    costCoverage: {
      complete: "Completado",
      partial: "Costo parcial",
      none: "Costo desconocido",
    },
    metric: {
      stripeRevenue: "Ingresos de Stripe (en cifras brutas, $)",
      nowpaymentsRevenue: "Ingresos de NOWPayments (en cifras brutas, $)",
      netRevenue: "Ingresos netos ($)",
      refunds: "Reembolsos ($)",
      upstreamCost: "Gastos corrientes ($)",
      internalBilled: "Facturación a los usuarios ($)",
      grossMarginUsd: "Margen bruta ($)",
      grossMarginPct: "Margen bruto (%)",
      providerSpend: "Gasto del proveedor ($)",
      providerBalance: "Saldo del proveedor restante ($)",
      providerBalanceNative:
        "Saldo del proveedor restante (créditos del proveedor)",
      providerCost: "Coste del proveedor según nuestros registros ($)",
      costTotal: "Coste de proveedores total ($)",
      costPaid: "Coste de proveedores del uso pagado ($)",
      costFree: "Coste de proveedores del uso gratuito ($)",
      consumedList: "Créditos consumidos a precio de lista ($)",
      earned: "Ganado: créditos pagados al precio pagado ($)",
      freeList: "Créditos gratuitos consumidos a precio de lista ($)",
      aiMarginUsd: "Margen IA: ganado menos coste de proveedores ($)",
      aiMarginPct: "Margen IA (% de lo ganado)",
      paidMarginUsd: "Margen del uso pagado ($)",
      paidMarginPct: "Margen del uso pagado (%)",
      alerts: "Alertas elevadas",
    },
  },
  marginGuard: {
    title: "Control de margen por proveedor",
    titleShort: "Control de margen",
    description:
      "Revisión diaria del último día UTC cerrado: gasto de cada monedero de proveedor frente a nuestro registro más los intentos que asumimos, y coste registrado de cada modelo frente a los créditos cobrados. Avisa a hi@ y thea@ cuando algo baja del 30 % de margen neto.",
    taskName: "Control de margen por proveedor",
    taskDescription:
      "Cada día: señala cada proveedor y modelo por debajo del 30 % de margen neto en el último día UTC cerrado.",
    fields: {
      dryRun: {
        label: "Simulación",
        description: "Calcula y muestra, sin enviar correo",
      },
    },
    response: {
      windowFrom: "Inicio del periodo (UTC)",
      windowTo: "Fin del periodo (UTC)",
      providersChecked: "Proveedores revisados",
      modelsChecked: "Modelos revisados",
      belowTarget: "Por debajo del 30 % neto",
      reconcile: "Cuadre del monedero y coste asumido",
      alertsSent: "Avisos enviados",
    },
    success: {
      title: "Revisión de margen hecha",
      description:
        "Proveedores y modelos revisados frente al objetivo del 30 % neto",
    },
  },
  ingest: {
    title: "Ingesto financiero",
    titleShort: "Ingesto",
    description:
      "Sólo lectura de ingresos reales (Stripe, Whop, NOWPayments) y saldos de proveedores reales. Computa el margen diario y eleva alertas. No mueve dinero.",
    task: {
      balancesName: "Sincronización de saldos de proveedores",
      revenueName: "Sincronización de ingresos",
      balances:
        "Cada hora consulta los saldos de los proveedores, mide el gasto y señala caídas de saldo y picos de consumo.",
      revenue:
        "Cada día consulta los ingresos de Stripe, Whop y NOWPayments, calcula el margen y señala reembolsos, disputas y márgenes bajos.",
    },
    fields: {
      scope: {
        label: "Ámbito",
        description: "Qué hacer para tirar",
      },
      dryRun: {
        label: "Simulación",
        description: "Leer y computar, no almacenar nada, no enviar nada",
      },
      windowDays: {
        label: "Ventana de ingresos (días)",
        description: "Cuán lejos volver a re-pull los ingresos. Default 3.",
      },
      backfillFrom: {
        label: "Reversor de (YYYY - MM - DD)",
        description:
          "Recalcula los ingresos y los totales diarios desde esta fecha UTC hasta la fecha final. La simulación muestra una vista previa. Déjalo vacío para una importación normal.",
      },
      backfillTo: {
        label: "Regreso a (YYYY - MM - DD)",
        description:
          "El último día de UTC para volver a computar. Default: hoy.",
      },
    },
    response: {
      dryRun: "Simulación",
      ranAt: "Ran en",
      sources: "Fuentes",
      days: "Margen diario",
      alertsRaised: "Alertas elevadas",
      alertsSuppressed: "Alertas suprimidas (duplicadas)",
      alerts: "Alertas",
    },
    widget: {
      hint: "Lee nuestras propias cuentas solamente. Se salta una fuente sin un punto final y se registra la razón.",
      submit: "Ejecutar ingest",
      submitting: "Corriendo...",
      result: "Resultado ingerido",
      resultDry: "Correción seca (nada almacenada, nada enviado)",
      events: "Renglas {{count}}",
      margin: "Cobros y gasto en proveedores por día (no es un margen)",
      dayLine: "cobrado {{cash}} · gasto en proveedores {{cost}}",
      costUnknown: "costo desconocido",
      alerts: "Alertas: {{raised}} elevada, {{suppressed}} suprimida",
    },
  },
  status: {
    title: "Finanzas",
    titleShort: "Costes y margen",
    description:
      "Costo de ingresos vs: balances de proveedores, margen, alertas y umbrales.",
    response: {
      lastIngestAt: "Último intento de sincronización",
      lastSuccessfulIngestAt: "Última sincronización de fuente exitosa",
      asOf: "Estado comprobado",
      sources: "Fuentes",
      week: "Últimos 7 días",
      days: "Margen diario",
      alerts: "Alertas recientes",
      thresholds: "Umbral",
    },
    widget: {
      back: "Atrás",
      title: "Finanzas",
      refresh: "Actualizar",
      runIngest: "Ejecutar ingest",
      loading: "Cargando finanzas...",
      lastIngest: "Último intento de sincronización {{when}}",
      lastSuccessful: "Último sincronizado {{when}}",
      snapshot: "Último proveedor de lectura {{when}}",
      stale: "Lectura de la estatua",
      noBalance: "No hay saldo notificado",
      noSources: "No hay fuentes financieras que hayan comunicado datos.",
      never:
        "nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás nunca jamás jamás jamás jamás nunca jamás nunca jamás jamás jamás jamás jamás nunca jamás nunca jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás jamás",
      neverRun: "Aún no corren.",
      margin: {
        title: "Margen IA (últimos 7 días)",
        earned: "Ganado con créditos pagados",
        cost: "Coste de proveedores",
        margin: "Margen IA",
        pct: "Margen IA %",
        paidPct: "Margen del uso pagado %",
        basis:
          "Ganado = créditos pagados consumidos al precio pagado. Coste = coste de proveedores de todo el uso, incluidos {{free}} de créditos gratuitos a precio de lista.",
        cash: "Cobros netos: {{net}}, comisiones de pago {{fees}}. Flujo de caja, nunca restado del coste de proveedores.",
        cashDay: "cobrado {{net}}",
        empty: "Sin uso en los últimos 7 días.",
        missingPct: "Nada ganado",
      },
      providers: {
        title: "Saldos del proveedor",
        lastSpend: "Pasado desde la última lectura: {{amount}}",
        lastSpendEstimate: "Gasto estimado desde la última lectura: {{amount}}",
        previousDaySpend: "Cargos de la API del {{day}} (UTC): {{amount}}",
        lastNativeSpend: "API cobra por la última hora cerrada: {{amount}}",
        noSpend: "No se ha medido el gasto",
      },
      revenue: {
        title: "Fuentes de ingresos",
        fallback: "Fallback: registros propios",
      },
      alerts: {
        title: "Alertas recientes",
        empty: "No hay alertas grabadas",
      },
      thresholds: {
        title: "Umbral",
        hint: "Los defectos se aplican hasta que establece un valor. Las alertas se repiten a la vez por ventana.",
        custom: "Personalizado",
        default: "Predeterminado",
        edit: "Editar",
      },
    },
  },
  thresholds: {
    title: "Set Finance Threshold",
    titleShort: "Set Threshold",
    description:
      "Anula un umbral de alerta. Una anulación desactivada se remonta al predeterminado.",
    fields: {
      key: { label: "Umbral", description: "Que límite para cambiar" },
      value: { label: "Valor", description: "El nuevo límite" },
      enabled: {
        label: "Utilice este valor",
        description: "Desactivado: volver al predeterminado",
      },
      note: {
        label: "Nota",
        description: "Por qué este límite",
        placeholder: "por ejemplo la semana de lanzamiento, esperar reembolsos",
      },
    },
    response: { key: "Umbral guardado" },
    widget: {
      back: "Atrás",
      hint: "Los cambios se aplican en el siguiente ingerto.",
    },
  },
  series: {
    title: "Serie de Finanzas",
    titleShort: "Finanzas",
    description:
      "Serie de tiempo del monitor financiero: ingresos por procesador, ingresos netos, costo de corriente, margen, gasto de proveedores y balance, alertas.",
    fields: {
      resolution: { label: "Resolución", description: "Tamaño del cubo" },
      range: { label: "Rango", description: "Rango de tiempo para buscar" },
      lookback: {
        label: "Mira atrás.",
        description: "Barritas de calentamiento antes del rango",
      },
      metric: { label: "métrica", description: "¿Qué serie trazar?" },
      provider: {
        label: "Proveedor",
        description: "Gasto y balance del proveedor de filtros",
      },
      costProvider: {
        label: "Proveedor de coste",
        description:
          "ID del proveedor de API para el coste, p. ej. openrouter, nano-gpt o unattributed",
      },
      result: { label: "Serie", description: "Serie de tiempo financiero" },
      meta: { label: "Meta", description: "Metadatos de ejecución" },
    },
  },
  errors: {
    validation: {
      title: "Entrada inválida",
      description: "Revise los campos marcados",
    },
    unauthorized: {
      title: "No está firmado",
      description: "Inicie sesión como administrador",
    },
    forbidden: {
      title: "Admins only",
      description:
        "Las herramientas financieras necesitan el papel de administración",
    },
    notFound: {
      title: "Cuenta o sesión no encontradas",
      description: "Esa entrada no existe",
    },
    conflict: {
      title: "Conflicto",
      description: "La entrada cambió mientras tanto, recargar y reiniciar",
    },
    server: {
      title: "Error del servidor",
      description: "No se puede completar la solicitud",
    },
    network: {
      title: "Error de red",
      description: "La solicitud no llegó al servidor",
    },
    unknown: {
      title: "Error desconocido",
      description: "Algo inesperado falló",
    },
    unsavedChanges: {
      title: "Cambios sin guardar",
      description: "Guardar o descartar sus cambios primero",
    },
    invalidThreshold: "Un umbral necesita un número no negativo",
    ingestFailed: "Ingesto financiero falló: {{error}}",
    backfill: {
      invalidRange:
        "Backfill necesita una válida desde la fecha en o antes de la fecha (YYYY - MM - DD)",
      tooWide:
        "El rango de relleno es demasiado ancho: en la mayoría de los días {{max}} por carrera",
    },
  },
  success: {
    title: "Listo",
    description: "Guardado",
  },
};
