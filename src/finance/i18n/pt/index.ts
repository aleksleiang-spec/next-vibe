import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  profit: {
    periodInvalid: "Escolha uma data final igual ou posterior à inicial.",
    periodFrom: "De",
    periodTo: "Até",
    run: "Exibir relatório",
    back: "Voltar",
    openFullPl: "Ver DRE completa",
    loading: "Carregando o resultado mensal…",
    selectCompany: "Escolha uma empresa para ver o resultado mensal.",
    unallocatedRevenue:
      "Receita contabilizada sem atribuição a modelos: {{amount}}",
    estimatedCosts: "Custos estimados por modelo: {{amount}}",
    usageValue:
      "Uso pago calculado com os preços de compra conhecidos: {{amount}}",
    estimatedMargin: "Margem estimada do uso: {{amount}}",
    marginUnknown:
      "Margem indisponível. Faltam dados de recargas ou do valor do uso pago.",
    missingPrice:
      "Não há preço de compra confirmado para {{credits}} créditos consumidos.",
    title: "Resultado mensal",
    description:
      "Consulte receitas, despesas e resultados líquidos contabilizados por mês.",
    revenue: "Receita líquida",
    expenses: "Despesas",
    net: "Lucro ou prejuízo líquido",
    empty: "Nenhuma receita ou despesa foi lançada neste mês.",
    areas: "Origens das despesas",
    signedExpenseAreas:
      "Estornos e outros créditos reduzem as despesas. Se o total for negativo, os créditos superaram as cobranças do mês.",
    openLedger: "Ver lançamentos",
    noAccounts: "Nenhuma movimentação.",
    estimatesHint:
      "Estimativas em USD com base no uso de até {{limit}} modelos dos provedores conectados. Planos de preço fixo e custos sem registro de uso ficam fora desta visão.",
    estimatesEmpty: "Não há estimativas de uso de modelos para esta seleção.",
    unknownModel: "Modelo não identificado",
    paid: "Créditos pagos: {{amount}}",
    free: "Plano gratuito: {{amount}}",
    gifted: "Créditos concedidos: {{amount}}",
    unknownFunding: "Origem dos créditos desconhecida: {{amount}}",
    missing: "{{credits}} créditos usados sem dados exatos de custo.",
  },
  suppliers: {
    bankTransaction: "Transação bancária",
    bankLoading: "Carregando a transação bancária…",
    bankUnavailable: "Os dados bancários verificados estão indisponíveis.",
    previewBankLink: "Prévia do vínculo com o documento",
    linkToBankBill: "Vincular documento",
    bankDraftBill: "Conta a pagar gerada pelo banco (opcional)",
    sponsorshipSource: "Patrocínio de criadores",
    confirmSeparateBankBill:
      "Confirme que esta cobrança é diferente das que já estão em rascunhos bancários",
    possibleBankDuplicate:
      "Já existe uma conta a pagar com dados semelhantes, gerada pelo banco. Selecione essa conta para vincular o documento ou confirme que esta cobrança é outra.",
    monthlyReview: "Prévia dos dados do mês",
    monthlyReviewHint:
      "Confira as leituras salvas e os comprovantes de recarga confirmados neste mês. Períodos incompletos podem deixar lacunas.",
    counterTotal: "Uso pelo contador (USD): {{amount}}",
    estimatedTotal: "Uso estimado (USD): {{amount}}",
    unclassifiedTotal: "Base de cálculo do uso desconhecida (USD): {{amount}}",
    readingCoverage:
      "{{readings}} leituras, {{missing}} sem custos para o período.",
    receiptTotal:
      "Recargas confirmadas: {{amount}} em {{count}} registros, dos quais {{posted}} foram contabilizados.",
    noReceipts: "Nenhum comprovante de recarga confirmado neste mês.",
    ledgerPrepaid: "Saldo pré-pago registrado",
    estimates: "Custos estimados por modelo",
    estimatesHint:
      "As {{limit}} maiores estimativas com base no uso dos provedores conectados. Assinaturas de preço fixo e custos sem registro de uso ficam fora desta visão.",
    month: "Mês (YYYY-MM)",
    monthly: "Despesas contabilizadas no mês",
    noMonthly: "Nenhum custo foi lançado neste mês.",
    area: {
      referral: "Comissões por indicação",
      provider: "Provedor",
      processor: "Processamento de pagamentos",
      sponsorship: "Patrocínio",
      supplier: "Outros comprovantes de fornecedores",
      unallocated: "Sem atribuição",
    },
    spendBasis: {
      counter: "Contador de uso do provedor",
      "balance-delta": "Estimativa pela variação do saldo",
      "usage-estimate": "Estimativa pelo uso registrado internamente",
    },
    title: "Comprovantes de fornecedores",
    description:
      "Confira os saldos dos provedores e os documentos dos fornecedores.",
    record: "Registrar comprovantes de fornecedores",
    recordDescription:
      "Confira os comprovantes anteriores antes de registrar uma conta a pagar ou fazer um lançamento contábil.",
    company: "Empresa",
    vendor: "Fornecedor",
    chooseSupplier: "Escolha um fornecedor",
    operation: "Ação",
    provider: "Provedor",
    reference: "Referência do documento de origem",
    invoiceReference: "Número da fatura do fornecedor",
    servicePeriodStart: "Início do período do serviço (YYYY-MM-DD)",
    servicePeriodEnd: "Fim do período do serviço (YYYY-MM-DD)",
    date: "Data do lançamento (YYYY-MM-DD)",
    gross: "Valor bruto",
    tax: "Valor confirmado do tributo",
    currency: "Moeda (EUR, USD ou PLN)",
    memo: "Descrição",
    preview: "Somente prévia",
    debit: "Conta de débito ou de despesa",
    credit: "Conta de crédito",
    result: "Resultado",
    balances: "Saldos dos provedores",
    observed: "Saldo apurado",
    interval: "Custo do último período, com base de cálculo não verificada",
    unavailable: "Indisponível",
    recent: "Comprovantes recentes",
    noBindings: "Nenhum provedor vinculado a esta empresa.",
    noEvidence: "Nenhum comprovante de fornecedor registrado.",
    loading: "Carregando comprovantes de fornecedores…",
    selectCompany:
      "Escolha uma empresa para ver os comprovantes de fornecedores.",
    run: "Exibir comprovantes de fornecedores",
    previewEvidence: "Conferir comprovante",
    invalid:
      "Confira a referência de origem, os valores verificados, a moeda da empresa, as contas e o período em aberto.",
    conflict:
      "Esta referência de origem já está vinculada a outro comprovante.",
    taxHint: "Digite 0 se o documento de origem confirmar que não há tributo.",
    referralHint:
      "Selecione o fornecedor com o e-mail verificado do destinatário. Informe o valor bruto, a moeda e o tributo que constam no documento da comissão. A solicitação de repasse registra créditos e não fornece esses valores.",
    evidenceHint:
      "Use o comprovante ou extrato original. O saldo do provedor, por si só, não basta.",
    openBill: "Abrir conta a pagar",
    openJournal: "Abrir diário contábil",
    banked:
      "Os saldos e custos apurados servem para conferência. Custos de períodos anteriores podem ser estimativas.",
    kind: {
      processorFee: "Usar a tarifa verificada do processador",
      fundBill: "Conta a pagar pré-paga do fornecedor",
      bind: "Vincular provedor",
      bill: "Conta a pagar do fornecedor",
      fund: "Recarregar saldo pré-pago",
      consume: "Usar saldo pré-pago",
      paid: "Registrar despesa paga",
      sponsorship: "Usar registro de patrocínio",
      referral: "Preparar conta a pagar de indicação",
    },
    outcome: {
      linked: "Documento do fornecedor vinculado",
      preview: "Prévia validada",
      bound: "Provedor vinculado",
      bill: "Rascunho da conta a pagar criado",
      posted: "Lançamento registrado no diário",
      replayed: "Já registrado",
      review:
        "Precisa de revisão. Só o documento de origem não comprova a liquidação em moeda nacional nem o tributo.",
    },
  },
  openUncensoredReconciliation: {
    window: "OpenUncensored em {{day}} (UTC). {{outcome}}",
    balanceGap: "Falta uma leitura do saldo à meia-noite UTC.",
    invalidBalance:
      "Não foi possível validar uma leitura do saldo à meia-noite UTC.",
    credentialChanged: "A chave da API mudou entre as duas leituras do saldo.",
    fundingUnresolved:
      "As recargas e os ajustes do saldo ainda não foram confirmados para esse período.",
    missingAttempts:
      "Os dados sobre o custo das tentativas estão ausentes ou incompletos.",
    partialComparison:
      "Foram debitados {{actual}} do saldo. As tentativas registradas custaram {{recorded}} ({{drift}}). Faltam custos para verificar o limite de 5%.",
    withinLimit:
      "Foram debitados {{actual}} do saldo. As tentativas registradas custaram {{recorded}}. O desvio de {{drift}} está dentro da margem de 5%.",
    drift:
      "Foram debitados {{actual}} do saldo. As tentativas registradas custaram {{recorded}}. O desvio de {{drift}} ultrapassa 5% em valor absoluto.",
    zeroSpend:
      "O saldo não teve débitos. O custo registrado das tentativas foi de {{recorded}}.",
    readFailed: "Não foi possível consultar os dados para a conciliação.",
  },
  spendAlert: {
    explained: "O razão contábil explica o pico de uso de {{provider}}.",
    unexplained: "Possível comprometimento da chave de {{provider}}.",
    underRecorded:
      "Os custos de {{provider}} superam o registrado no razão contábil.",
    estimateGap:
      "O provedor informou {{gap}} a mais em custos do que consta no razão contábil. O razão inclui {{estimated}} em custos estimados.",
    cap: "Gasto de {{spend}} em {{hours}} h ({{rate}}/h, limite de {{cap}}/h).",
    drain:
      "O gasto de {{rate}}/h equivale a {{ratio}}x a média de {{baseline}}/h das últimas {{coveredHours}} h com dados (limite de {{limit}}x).",
    dailyCap:
      "Os débitos da carteira em {{day}} UTC somaram {{spend}} (limite diário de {{cap}}).",
    dailyDrain:
      "Os débitos da carteira em {{day}} UTC somaram {{spend}}, {{ratio}}x a média diária de {{baseline}} em {{days}} dias com dados (limite de {{limit}}x).",
    ledgerCost:
      "O razão contábil registra {{cost}} em custos do provedor neste período.",
    absorbedCost:
      "Destes, {{cost}} são tentativas cobradas pelo fornecedor e não debitadas a nenhum utilizador (custo assumido).",
    topWallets: "Carteiras que mais consumiram créditos: {{wallets}}.",
  },
  category: "Finanças",
  documents: {
    status: "Status",
    activeFilters: "{{label}} em uso",
    loadFailed: "Não foi possível carregar os documentos",
    loadFailedHint: "Tente carregar esta lista novamente.",
    scopeDenied: "Você não tem acesso aos documentos selecionados.",
    retry: "Tentar novamente",
    openAction: "Abrir",
    pickAction: "Selecionar",
    pageSingle: "Página {{page}} de {{pages}} · {{total}} resultado",
    clearCompany: "Limpar filtro de empresa",
    clearCustomer: "Limpar filtro de cliente",
    pageTotals: "Totais · {{currency}}",
    pageDocumentCount: "Documentos nesta página: {{count}}",
    search: "Buscar documentos",
    matches: "Documentos encontrados ({{count}})",
    emptyTitle: "Nenhum documento corresponde a estes filtros",
    emptyHint: "Altere a busca ou os filtros e tente de novo.",
    allCompanies: "Todas as empresas às quais você tem acesso",
    chooseCompany: "Selecionar empresa",
    allCustomers: "Todos os clientes",
    chooseCustomer: "Selecionar cliente",
    apply: "Aplicar filtros",
    clear: "Limpar filtros",
    page: "Página {{page}} de {{pages}} · {{total}} resultados",
    previous: "Página anterior",
    next: "Próxima página",
    select: "Selecionar {{reference}}",
    open: "Abrir {{reference}}",
    noReference: "Sem referência",
    invoices: "Faturas de clientes",
    bills: "Contas a pagar a fornecedores",
    estimates: "Orçamentos de venda",
    heading: "Documentos comerciais",
  },
  tags: {
    finance: "finance",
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
      all: "Todos os provedores",
    },
    eventKind: {
      charge: "Cobrança",
      refund: "Reembolso",
      dispute: "Contestação",
      cancellation: "Cancelamento",
      payout: "Repasse",
      fee: "Tarifa do processador",
    },
    runStatus: {
      ok: "OK",
      skipped: "Ignorado",
      failed: "Falhou",
    },
    alertType: {
      lowBalance: "Saldo pré-pago baixo",
      negativeMargin: "Margem negativa",
      thinMargin: "Margem baixa",
      balanceDrain: "Queda brusca no saldo",
      spendSpike: "Pico de gastos",
      refundSpike: "Pico de reembolsos",
      disputeSpike: "Pico de contestações",
      cancellationSpike: "Pico de cancelamentos",
      billingGap: "Divergência de cobrança",
      checkoutStall: "Pagamentos não concluídos",
    },
    severity: {
      warning: "Alerta",
      critical: "Crítico",
    },
    threshold: {
      openrouterAutoTopUpFloorUsd:
        "Limite de alerta para recarga automática da OpenRouter (USD)",
      openrouterAutoTopUpGraceHours:
        "Prazo de tolerância para recarga automática da OpenRouter (horas)",
      gabLowBalanceCredits: "Saldo mínimo da Gab AI (créditos)",
      uncensoredAiLowBalanceUsd:
        "Saldo mínimo da chave de API da uncensored.ai (USD)",
      freedomGptLowBalanceCredits: "Saldo mínimo da FreedomGPT (créditos)",
      nanoGptAutoTopUpFloorUsd:
        "Limite de alerta para recarga automática da NanoGPT (USD)",
      nanoGptAutoTopUpGraceHours:
        "Prazo de tolerância para recarga automática da NanoGPT (horas)",
      veniceAutoTopUpFloorUsd:
        "Limite de alerta para recarga automática da Venice (USD)",
      modelsLabAutoTopUpFloorUsd:
        "Limite de alerta para recarga automática da ModelsLab (USD)",
      modelsLabAutoTopUpGraceHours:
        "Prazo de tolerância para recarga automática da ModelsLab (horas)",
      edenAiLowBalanceUsd: "Saldo mínimo da Eden AI (USD)",
      mojeekLowBalanceUsd: "Saldo mínimo da Mojeek (USD)",
      yepLowBalanceUsd: "Saldo mínimo da Yep (USD)",
      braveLowBalanceUsd: "Saldo mínimo da Brave Search (USD)",
      kagiLowBalanceUsd: "Saldo mínimo da Kagi (USD)",
      openUncensoredLowBalanceUsd: "Saldo mínimo da OpenUncensored (USD)",
      veniceAutoTopUpGraceHours:
        "Prazo de tolerância para recarga automática da Venice (horas)",
      marginFloorPct: "Margem mínima (%)",
      drainMultiplier: "Limite para queda de saldo (múltiplo da média recente)",
      hourlySpendCapUsd: "Teto de gastos por hora e por provedor ($/h)",
      minSpikeUsd: "Gasto mínimo para avaliar picos ($)",
      refundRatePct: "Limite da taxa de reembolso (% das cobranças)",
      disputeCountDaily: "Contestações por dia",
      cancellationMultiplier:
        "Pico de cancelamentos (múltiplo da média recente)",
      cancellationMin: "Quantidade mínima de cancelamentos para avaliar picos",
      billingGapPct: "Limite da divergência de cobrança (% acima do faturado)",
      alertDedupHours: "Intervalo para repetir alertas (horas)",
      minRevenueUsd: "Receita diária mínima para avaliar a margem ($)",
      minCostUsd: "Custo diário mínimo para avaliar a margem ($)",
    },
    scope: {
      all: "Tudo",
      balances: "Apenas saldos dos provedores",
      revenue: "Apenas receitas",
    },
    costCoverage: {
      complete: "Completo",
      partial: "Custo parcial",
      none: "Custo desconhecido",
    },
    metric: {
      stripeRevenue: "Entrada de caixa: Stripe (bruta, $)",
      nowpaymentsRevenue: "Entrada de caixa: NOWPayments (bruta, $)",
      netRevenue: "Entrada líquida de caixa após reembolsos ($)",
      refunds: "Reembolsos em dinheiro ($)",
      upstreamCost: "Gastos com provedores pelas leituras de saldo ($)",
      internalBilled: "Créditos consumidos a preço de tabela ($)",
      grossMarginUsd: "Margem de cobertura, métrica antiga ($)",
      grossMarginPct: "Margem de cobertura, métrica antiga (%)",
      providerSpend: "Gastos com provedores ($)",
      providerBalance: "Saldo restante nos provedores ($)",
      providerBalanceNative:
        "Saldo restante nos provedores (créditos do provedor)",
      providerCost: "Custos com provedores pelos nossos registros de uso ($)",
      costTotal: "Custos com todos os provedores ($)",
      costPaid: "Custos dos provedores no uso pago ($)",
      costFree: "Custos dos provedores no uso gratuito ($)",
      consumedList: "Créditos consumidos a preço de tabela ($)",
      earned: "Receita: créditos pagos consumidos pelo preço de compra ($)",
      freeList: "Créditos gratuitos consumidos a preço de tabela ($)",
      aiMarginUsd: "Margem de IA: receita menos custos dos provedores ($)",
      aiMarginPct: "Margem de IA (% da receita)",
      paidMarginUsd: "Margem do uso pago ($)",
      paidMarginPct: "Margem do uso pago (%)",
      alerts: "Alertas emitidos",
    },
  },
  marginGuard: {
    title: "Guarda de margem por fornecedor",
    titleShort: "Guarda de margem",
    description:
      "Verificação diária do último dia UTC fechado: gasto da carteira de cada fornecedor contra o nosso registo mais as tentativas que assumimos, e custo registado de cada modelo contra os créditos cobrados. Avisa hi@ e thea@ quando algo fica abaixo de 30% de margem líquida.",
    taskName: "Guarda de margem por fornecedor",
    taskDescription:
      "Diariamente: aponta cada fornecedor e modelo abaixo de 30% de margem líquida no último dia UTC fechado.",
    fields: {
      dryRun: {
        label: "Simulação",
        description: "Calcular e mostrar, sem enviar e-mail",
      },
    },
    response: {
      windowFrom: "Início do período (UTC)",
      windowTo: "Fim do período (UTC)",
      providersChecked: "Fornecedores verificados",
      modelsChecked: "Modelos verificados",
      belowTarget: "Abaixo de 30% líquido",
      reconcile: "Conciliação da carteira e custo assumido",
      alertsSent: "Alertas enviados",
    },
    success: {
      title: "Verificação de margem concluída",
      description:
        "Fornecedores e modelos verificados contra a meta de 30% líquido",
    },
  },
  ingest: {
    title: "Coleta de dados financeiros",
    titleShort: "Coleta de dados",
    description:
      "Consulta as receitas reais (Stripe, Whop, NOWPayments) e os saldos reais dos provedores. Calcula a margem diária e emite alertas. Não movimenta dinheiro.",
    task: {
      balancesName: "Sincronização de saldos dos provedores",
      revenueName: "Sincronização de receitas",
      balances:
        "A cada hora, consulta o saldo de todos os provedores, mede os gastos e sinaliza quedas de saldo e picos.",
      revenue:
        "Todos os dias, consulta as receitas da Stripe, da Whop e da NOWPayments, consolida a margem e sinaliza reembolsos, contestações e margens baixas.",
    },
    fields: {
      scope: {
        label: "Escopo",
        description: "Dados a consultar",
      },
      dryRun: {
        label: "Simulação",
        description: "Consulta e calcula sem gravar nem enviar dados",
      },
      windowDays: {
        label: "Intervalo de receitas (dias)",
        description: "Quantos dias anteriores consultar novamente. Padrão: 3.",
      },
      backfillFrom: {
        label: "Reprocessar a partir de (YYYY-MM-DD)",
        description:
          "Recalcula a receita e os totais diários desde esta data em UTC até a data final. A simulação mostra uma prévia dos valores. Deixe em branco para fazer a coleta normal.",
      },
      backfillTo: {
        label: "Reprocessar até (YYYY-MM-DD)",
        description: "Último dia a recalcular, em UTC. Padrão: hoje.",
      },
    },
    response: {
      dryRun: "Simulação",
      ranAt: "Executado em",
      sources: "Fontes",
      days: "Caixa e gastos diários com provedores",
      alertsRaised: "Alertas emitidos",
      alertsSuppressed: "Alertas omitidos por duplicidade",
      alerts: "Alertas",
    },
    widget: {
      hint: "Consulta apenas nossas próprias contas. Se uma fonte não tiver endpoint, a coleta ignora a fonte e registra o motivo.",
      submit: "Iniciar coleta",
      submitting: "Em execução…",
      result: "Resultado da coleta",
      resultDry: "Simulação, sem gravação nem envio de dados",
      events: "{{count}} linhas",
      margin:
        "Entradas de caixa e gastos diários com provedores, sem cálculo de margem",
      dayLine: "entradas {{cash}} · gastos com provedores {{cost}}",
      costUnknown: "custo desconhecido",
      alerts: "Alertas: {{raised}} emitidos, {{suppressed}} omitidos",
    },
  },
  status: {
    title: "Finanças",
    titleShort: "Custos e margem",
    description:
      "Receitas e custos dos provedores, com saldos, margem, alertas e limites.",
    response: {
      lastIngestAt: "Última tentativa de sincronização",
      lastSuccessfulIngestAt: "Última sincronização de fontes bem-sucedida",
      asOf: "Status consultado em",
      sources: "Fontes",
      week: "Últimos 7 dias",
      days: "Margem diária de IA e caixa",
      alerts: "Alertas recentes",
      thresholds: "Limites",
    },
    widget: {
      back: "Voltar",
      title: "Finanças",
      refresh: "Atualizar",
      runIngest: "Iniciar coleta",
      loading: "Carregando dados financeiros…",
      lastIngest: "Última tentativa de sincronização em {{when}}",
      lastSuccessful: "Última sincronização bem-sucedida em {{when}}",
      snapshot: "Última leitura do provedor em {{when}}",
      stale: "Leitura desatualizada",
      noBalance: "Nenhum saldo informado",
      noSources: "Nenhuma fonte financeira enviou dados.",
      never: "nunca",
      neverRun: "Ainda não executado",
      margin: {
        title: "Margem de IA (últimos 7 dias)",
        earned: "Receita de créditos pagos",
        cost: "Custo dos provedores",
        margin: "Margem de IA",
        pct: "Margem de IA (%)",
        paidPct: "Margem do uso pago (%)",
        basis:
          "A receita considera os créditos pagos consumidos pelo preço de compra. O custo é o valor cobrado pelos provedores por todo o uso, incluindo {{free}} em créditos gratuitos a preço de tabela.",
        cash: "Entrada líquida de caixa: {{net}}. Tarifas do processador: {{fees}}. Esse fluxo de caixa não é abatido dos custos dos provedores.",
        cashDay: "entradas {{net}}",
        empty: "Nenhum uso nos últimos 7 dias.",
        missingPct: "Sem receita",
      },
      providers: {
        title: "Saldos dos provedores",
        lastSpend: "Gasto desde a última leitura: {{amount}}",
        lastSpendEstimate: "Gasto estimado desde a última leitura: {{amount}}",
        previousDaySpend: "Cobranças de API em {{day}} (UTC): {{amount}}",
        lastNativeSpend:
          "Cobranças de API até a última hora completa: {{amount}}",
        noSpend: "Ainda não há gastos medidos",
      },
      revenue: {
        title: "Fontes de receita",
        fallback: "Fonte alternativa: registros próprios",
      },
      alerts: {
        title: "Alertas recentes",
        empty: "Nenhum alerta registrado",
      },
      thresholds: {
        title: "Limites",
        hint: "O sistema usa os limites padrão até você definir um valor. Cada alerta se repete no máximo uma vez por intervalo.",
        custom: "Personalizado",
        default: "Padrão",
        edit: "Editar",
      },
    },
  },
  thresholds: {
    title: "Definir limite financeiro",
    titleShort: "Definir limite",
    description:
      "Personalize um limite de alerta. Ao desativar o limite personalizado, o sistema volta a usar o padrão.",
    fields: {
      key: { label: "Limite", description: "Qual limite alterar" },
      value: { label: "Valor", description: "Novo limite" },
      enabled: {
        label: "Usar este valor",
        description: "Desativado: usa o valor padrão",
      },
      note: {
        label: "Observação",
        description: "Motivo do limite",
        placeholder: "Ex.: semana de lançamento, previsão de reembolsos",
      },
    },
    response: { key: "Limite salvo" },
    widget: {
      back: "Voltar",
      hint: "As alterações entram em vigor na próxima coleta.",
    },
  },
  series: {
    title: "Séries financeiras",
    titleShort: "Finanças",
    description:
      "Séries temporais do monitor financeiro: receita por processador, receita líquida, custos dos provedores, margem, gastos e saldos por provedor e alertas.",
    fields: {
      resolution: {
        label: "Resolução",
        description: "Tamanho dos intervalos de agrupamento",
      },
      range: { label: "Período", description: "Período a consultar" },
      lookback: {
        label: "Histórico adicional",
        description: "Barras anteriores usadas para iniciar os cálculos",
      },
      metric: { label: "Métrica", description: "Série a exibir no gráfico" },
      provider: {
        label: "Provedor",
        description: "Filtre os gastos e saldos por provedor",
      },
      costProvider: {
        label: "Provedor do custo",
        description:
          "ID do provedor da API para o custo, como openrouter, nano-gpt ou unattributed",
      },
      result: { label: "Série", description: "Séries temporais financeiras" },
      meta: { label: "Metadados", description: "Metadados da execução" },
    },
  },
  errors: {
    validation: {
      title: "Dados inválidos",
      description: "Confira os campos destacados",
    },
    unauthorized: {
      title: "Você precisa entrar",
      description: "Entre como administrador",
    },
    forbidden: {
      title: "Apenas administradores",
      description:
        "As ferramentas financeiras exigem a função de administrador",
    },
    notFound: {
      title: "Não encontrado",
      description: "Esse registro não existe",
    },
    conflict: {
      title: "Conflito",
      description: "O registro mudou. Recarregue a página e tente novamente.",
    },
    server: {
      title: "Erro no servidor",
      description: "Não foi possível concluir a solicitação",
    },
    network: {
      title: "Erro de rede",
      description: "A solicitação não chegou ao servidor",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu uma falha inesperada",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações primeiro",
    },
    invalidThreshold: "O limite deve ser um número igual ou maior que zero",
    ingestFailed: "Falha na coleta de dados financeiros: {{error}}",
    backfill: {
      invalidRange:
        "A data inicial do reprocessamento deve ser válida e igual ou anterior à final (YYYY-MM-DD)",
      tooWide: "O período é longo demais. Reprocesse até {{max}} dias por vez.",
    },
  },
  success: {
    title: "Concluído",
    description: "Salvo",
  },
};
