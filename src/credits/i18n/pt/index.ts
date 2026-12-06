/**
 * English translations for credits endpoints
 */

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Créditos",
  tags: {
    credits: "créditos",
    balance: "saldo",
  },
  repository: {
    bonusCreditsAdded: "{{amount}} créditos de bônus adicionados",
    tts: "Leitura em voz alta",
    stt: "Transcrição de voz",
    search: "Busca",
    sttHotkey: "Transcrição de voz (atalho)",
  },
  enums: {
    freeStatus: {
      active: "Créditos grátis ativos",
      verifyEmail: "Confirme seu e-mail para liberar os créditos da conta",
      subnetLimit: "Créditos grátis compartilhados",
    },
    creditType: {
      userSubscription: "Créditos da assinatura",
      leadFree: "Créditos grátis de visitantes",
    },
    creditFeature: {
      textToSpeech: "Leitura em voz alta",
      speechToText: "Transcrição de voz",
      memoryWrite: "Gravação na memória",
      memoryEdit: "Edição da memória",
      memorySearch: "Busca na memória",
      memoryEmbedding: "Embedding da memória",
    },
    transactionType: {
      purchase: "Compra",
      subscription: "Assinatura",
      usage: "Uso",
      expiry: "Vencimento",
      freeTier: "Plano grátis",
      monthlyReset: "Renovação mensal",
      freeGrant: "Concessão de créditos grátis",
      freeReset: "Renovação de créditos grátis",
      refund: "Reembolso",
      transfer: "Transferência",
      otherDevices: "Usados em outro dispositivo",
      referralEarning: "Ganho por indicação",
      referralPayout: "Pagamento por indicação",
    },
    grantReason: {
      giftCreator: "Presente ou parceria com criador",
      tester: "Créditos de teste",
      compensation: "Compensação ou reembolso",
      goodwill: "Cortesia",
      feedback: "Recompensa por feedback",
    },
    grantSurface: {
      web: "App web",
      cli: "CLI",
      mcp: "MCP",
      remote: "Instância remota",
      aiTool: "Ferramenta de IA",
      cron: "Tarefa agendada",
      other: "Outro",
    },
    fundingType: {
      freeAllowance: "Cota grátis mensal",
      freeBonus: "Bônus de cadastro ou newsletter",
      referral: "Créditos por indicação",
      purchased: "Pacote comprado",
      subscription: "Créditos da assinatura",
      adminGrant: "Créditos concedidos pela administração",
      freeUnknown: "Grátis, plano sem registro",
      packUnknown: "Pacote, origem sem registro",
    },
    packType: {
      subscription: "Assinatura",
      permanent: "Permanentes",
      bonus: "Bônus",
      earned: "Ganhos",
    },
  },
  historyLabels: {
    signupCarryover: "Usados como visitante antes do cadastro",
    sharedLimit: "Dispositivos vinculados dividem um único limite mensal",
    monthly: "Créditos grátis mensais",
    monthlyGuest: "Créditos grátis mensais (sem conta)",
    monthlyAccount: "Créditos grátis mensais (conta grátis)",
    monthlyAccountNewsletter: "Créditos grátis mensais (conta + newsletter)",
    freeGuest: "Créditos grátis (sem conta)",
    accountUpgrade: "Bônus da conta grátis",
    newsletterBonus: "Bônus da newsletter",
    otherDevices: "Usados em outro dispositivo",
    linkedAccount: "Usados pela conta vinculada",
  },
  expire: {
    post: {
      title: "Vencer créditos",
      titleShort: "Vencer créditos",
      description:
        "Remove créditos de assinatura que já venceram. Roda todo dia. Se você rodar manualmente, só os créditos já vencidos serão removidos.",
      tag: "vencer",
      container: {
        title: "Vencer créditos",
        description:
          "Só vencem os pacotes de assinatura que passaram do prazo. Compras e bônus continuam disponíveis.",
      },
      response: {
        expiredCount: "Pacotes vencidos",
      },
      success: {
        title: "Créditos vencidos",
        description: "Créditos de assinaturas vencidas removidos",
      },
      errors: {
        unauthorized: {
          title: "Acesso não autorizado",
          description: "Autenticação obrigatória",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Acesso negado",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível remover os créditos vencidos",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros da solicitação inválidos",
        },
      },
    },
    task: {
      description: "Remove diariamente os créditos de assinatura já vencidos",
      error: "Não foi possível remover os créditos vencidos",
    },
  },
  cleanup: {
    task: {
      description: "Remove toda semana as carteiras de leads sem vínculo",
      error: "Não foi possível remover as carteiras sem vínculo",
    },
  },
  errors: {
    purchasedModel:
      "Este modelo exige créditos comprados. Adicione créditos em {{path}} ou escolha um modelo grátis.",
    clusterLimit:
      "A cota grátis compartilhada acabou. Use créditos comprados ou tente de novo no próximo período.",
    getBalanceFailed: "Não foi possível consultar o saldo de créditos",
    getLeadBalanceFailed:
      "Não foi possível consultar o saldo de créditos do lead",
    getOrCreateLeadFailed: "Não foi possível consultar ou criar o lead",
    addCreditsFailed: "Não foi possível adicionar créditos",
    deductCreditsFailed: "Não foi possível descontar créditos",
    insufficientCredits:
      "Créditos insuficientes. Você precisa de {{cost}} créditos para usar este recurso.",
    deductionFailed:
      "Não foi possível descontar {{cost}} créditos. Tente de novo.",
    getTransactionsFailed:
      "Não foi possível consultar as transações de créditos",
    invalidIdentifier: "Identificador de usuário ou lead inválido",
    userNotFound: "Usuário não encontrado",
    noLeadFound: "Nenhum lead vinculado ao usuário",
    getCreditIdentifierFailed:
      "Não foi possível consultar o identificador dos créditos",
    noCreditSource: "Nenhuma fonte de créditos disponível",
    stripeCustomerFailed: "Não foi possível criar o cliente no Stripe",
    checkoutFailed: "Não foi possível criar a sessão de pagamento",
    mergeFailed: "Não foi possível unificar os créditos dos leads",
    mergeLeadWalletsFailed:
      "Não foi possível unificar as carteiras dos leads na conta do usuário",
    cleanupOrphanedFailed:
      "Não foi possível remover as carteiras de leads sem vínculo",
    monthlyResetFailed: "Não foi possível renovar os créditos mensais",
    noLeadsToMerge: "Nenhum lead informado para a unificação",
    oldestLeadNotFound:
      "Não foi possível localizar o lead mais antigo do grupo",
    transactionFailed: "Não foi possível registrar a transação",
    not_implemented_on_native:
      "{{method}} ainda não está disponível no app nativo. Use a versão web para esta operação.",
    expireCreditsFailed: "Não foi possível remover os créditos vencidos",
    invalidAmount: "A quantidade de créditos precisa ser positiva",
    walletNotFound: "Carteira não encontrada",
    walletCreationFailed: "Não foi possível criar a carteira",
    addEarnedCreditsFailed: "Não foi possível adicionar os créditos ganhos",
    getEarnedBalanceFailed:
      "Não foi possível consultar o saldo de créditos ganhos",
    insufficientEarnedCredits: "Faltam créditos ganhos para esta operação",
    deductEarnedCreditsFailed: "Não foi possível descontar os créditos ganhos",
    getReferralTransactionsFailed:
      "Não foi possível consultar as transações de indicação",
  },
  get: {
    title: "Consultar saldo de créditos",
    titleShort: "Saldo",
    description:
      "Consulte o saldo de créditos do usuário atual por tipo de crédito",
    response: {
      title: "Saldo de créditos",
      description: "Seu saldo atual por tipo de crédito",
    },
    balance: {
      subscribe: "Ver planos",
      freePlanHint:
        "Você tem {{count}} créditos grátis por mês, ou {{max}} com a newsletter. Os planos começam em {{planPrice}} por {{subCredits}} créditos mensais.",
      lowBalance: {
        title: "Restam {{count}} créditos",
        emptyTitle: "Seus créditos acabaram",
        hint: "Recarregue abaixo: {{packCredits}} créditos por {{packPrice}}, sem vencimento.",
        hintPlans:
          "Escolha um plano abaixo. Os créditos caem na hora do pagamento.",
        offersHint:
          "Recarregue e volte a usar em segundos. Créditos de pacote não vencem.",
        offersHintPlans: "Escolha um plano e volte a usar em segundos.",
      },
      packNudge: {
        title: "Saldo baixo: restam {{count}} créditos",
        description:
          "Adicione um pacote avulso de {{packCredits}} créditos permanentes por {{packPrice}}. Sem vencimento e sem compra automática.",
        buyTabDescription:
          "Adicione um pacote avulso abaixo: {{packCredits}} créditos permanentes por {{packPrice}}. Sem vencimento e sem compra automática.",
      },
      freePlan: "Você está no plano grátis",
      guestPlan: "Saldo de visitante",
      signUp: "Criar conta grátis",
      loadFailed: "Não deu para carregar o saldo.",
      retry: "Tentar de novo",
      title: "Seus créditos",
      adminTitle: "Limite de gastos",
      description: "Um saldo para os {{modelCount}} modelos.",
      adminDescription:
        "Os créditos limitam os gastos. Controle quanto de IA todos os usuários podem usar.",
      credit: "{{count}} crédito",
      credits: "{{count}} créditos",
      expiring: {
        title: "Créditos com validade",
        description: "Créditos do plano, renovados a cada ciclo de cobrança",
        adminDescription: "Créditos válidos até o fim do ciclo da assinatura",
      },
      permanent: {
        title: "Créditos permanentes",
        description: "São seus e não vencem",
        adminDescription: "Créditos permanentes, sem vencimento",
      },
      free: {
        title: "Créditos grátis",
        description: "{{count}} grátis todo mês, ou {{max}} com a newsletter",
        descriptionGuest:
          "{{guest}} grátis todo mês. Crie uma conta para ganhar {{signedIn}} ou assine a newsletter para chegar a {{max}}.",
        adminDescription:
          "Limite grátis por saldo compartilhado entre dispositivos, por mês: {{guest}} sem conta, {{signedIn}} com conta e {{max}} com conta e newsletter",
      },
      earned: {
        title: "Créditos ganhos",
        description: "Ganhos por indicação. Clique para convidar amigos.",
      },
      spending: {
        title: "Seus créditos ganhos",
        adminDescription: "Seus ganhos por indicação nesta conta",
      },
    },
    total: {
      content: "Total de créditos",
    },
    expiring: {
      content: "Créditos com validade (assinatura)",
    },
    permanent: {
      content: "Créditos permanentes (pacotes)",
    },
    free: {
      content: "Créditos do plano grátis",
    },
    earned: {
      content: "Créditos ganhos (indicações)",
    },
    expiresAt: {
      content: "Vencimento",
    },
    capacity: {
      content: "Capacidade total",
    },
    freeStatus: {
      content: "Situação dos créditos grátis",
      subnetLimit:
        "Contas ou visitas relacionadas dividem essa cota. Os créditos pagos ficam na sua conta.",
    },
    success: {
      title: "Saldo consultado",
      description: "Saldo de créditos consultado",
    },
    errors: {
      validation: {
        title: "Erro de validação",
        description: "Parâmetros da solicitação inválidos",
      },
      network: {
        title: "Erro de rede",
        description: "Falha na conexão de rede",
      },
      unauthorized: {
        title: "Acesso não autorizado",
        description: "Entre na sua conta para ver seu saldo de créditos",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para acessar este recurso",
      },
      notFound: {
        title: "Não encontrado",
        description: "Recurso não encontrado",
      },
      server: {
        title: "Erro no servidor",
        description: "Não foi possível consultar o saldo de créditos",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      noActiveSubscription: {
        title: "Assinatura ativa necessária",
        description:
          "Você precisa de uma assinatura ativa para comprar pacotes de créditos",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações não salvas",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito com o recurso",
      },
      no_active_subscription: {
        title: "Assinatura ativa necessária",
        description:
          "Você precisa de uma assinatura ativa para comprar pacotes de créditos",
      },
    },
  },
  history: {
    get: {
      packId: "Pacote de créditos",
      showFilters: "Mostrar filtros",
      hideFilters: "Ocultar filtros",
      guestGrantsHidden: "Créditos grátis de visitantes ocultos",
      recent: "Atividade recente",
      payment: "Pagamento",
      recentTitle: "Lançamentos recentes",
      guestDevice: "Dispositivo de visitante",
      kindAccount: "Conta",
      kindLead: "Lead sem conta",
      openPayment: "Abrir pagamento",
      grantedBy: "Concedido por {{actor}} via {{surface}}",
      grantedByRemote:
        "Concedido por {{actor}} via {{surface}} da instância {{instance}}",
      grantedByUnknown: "conta desconhecida",
      currentBalance: "Saldo atual",
      currentBalanceHint: "{{paid}} em pacotes · {{free}} grátis",
      showingRange: "{{from}} a {{to}} de {{total}}",
      from: "De",
      to: "Até",
      totals: "Totais",
      allTypes: "Todos os tipos",
      filteredBy: "Filtros aplicados",
      clearFilters: "Limpar tudo",
      removeFilter: "Remover filtro",
      spent: "Saída de créditos",
      granted: "Entrada de créditos",
      entries: "Lançamentos",
      periodHint: "No período selecionado",
      emptyFiltered: "Nenhum lançamento corresponde a esses filtros.",
      typeFilter: {
        label: "Tipo",
      },
      target: {
        label: "Cliente",
        description: "E-mail da conta, ID de usuário ou ID de lead",
        placeholder: "customer@example.com ou um ID",
      },
      resolvedTarget: "Extrato de",
      detail: "Modelo ou recurso",
      targetNotFound: "Nenhuma conta ou lead corresponde a {{target}}.",
      lookupTitle: "Extrato do cliente",
      lookupHint:
        "Busque uma conta ou um lead por e-mail, ID de usuário ou ID de lead para ver todas as entradas e saídas de créditos.",
      openLedger: "Abrir extrato",
      changeTarget: "Buscar outro",
      colDate: "Data",
      colType: "Tipo",
      colDetail: "Modelo ou recurso",
      colAmount: "Valor",
      colBalance: "Saldo após lançamento",
      showing: "Extrato de {{who}}",
      bonusGrant: "Concessão de créditos de bônus",
      relatedRecords: "Registros relacionados",
      account: "Cliente",
      lead: "Lead",
      openAccount: "Abrir cliente",
      openLead: "Abrir lead",
      openPayouts: "Ver pagamentos a parceiros",
      loading: "Carregando histórico de créditos…",
      delta: "{{amount}} créditos",
      entryBalance: "Saldo após o lançamento: {{count}} créditos",
      emptyHint: "Veja todas as entradas e saídas de créditos aqui.",
      title: "Consultar histórico de créditos",
      titleShort: "Histórico de créditos",
      description: "Consulte as transações de créditos por página",
      container: {
        title: "Histórico de créditos",
        description: "Veja seu histórico de transações de créditos",
      },
      emptyState: "Ainda não há transações",
      balance: "Saldo após o lançamento: {{count}}",
      limit: {
        label: "Limite",
        description: "Número máximo de transações por consulta (1-100)",
      },
      offset: {
        label: "Deslocamento",
        description: "Número de transações a pular na paginação",
      },
      targetUserId: {
        label: "ID do usuário de destino",
      },
      targetLeadId: {
        label: "ID do lead de destino",
      },
      id: "ID da transação",
      amount: "Valor",
      type: "Tipo",
      modelId: "Modelo",
      messageId: "ID da mensagem",
      createdAt: "Data",
      transactions: {
        title: "Transações",
        description: "Lista de transações de créditos",
      },
      paginationInfo: {
        total: "Total de transações",
        totalPages: "Total de páginas",
      },
      totalCount: {
        content: "Contagem total",
      },
      transaction: {
        id: {
          content: "ID da transação",
        },
        amount: {
          content: "Valor",
        },
        balanceAfter: {
          content: "Saldo após lançamento",
        },
        type: {
          content: "Tipo",
        },
        modelId: {
          content: "Modelo",
        },
        messageId: {
          content: "ID da mensagem",
        },
        createdAt: {
          content: "Data",
        },
      },
      success: {
        title: "Histórico consultado",
        description: "Histórico de créditos consultado",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Parâmetros da solicitação inválidos",
        },
        network: {
          title: "Erro de rede",
          description: "Falha na conexão de rede",
        },
        unauthorized: {
          title: "Acesso não autorizado",
          description: "Entre na sua conta para ver seu histórico de créditos",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para acessar este recurso",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso não encontrado",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível consultar o histórico de créditos",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
        conflict: {
          title: "Conflito",
          description: "Ocorreu um conflito com o recurso",
        },
      },
    },
  },
  purchase: {
    post: {
      title: "Comprar créditos",
      description:
        "Crie uma sessão de pagamento no Stripe para comprar pacotes de créditos",
      container: {
        title: "Comprar créditos",
        description: "Compre pacotes de créditos para usar recursos de IA",
      },
      quantity: {
        label: "Quantidade",
        description: "Número de pacotes de créditos para comprar (1-10)",
        placeholder: "Informe a quantidade (1-10)",
      },
      provider: {
        label: "Provedor de pagamento",
        description: "Escolha como você quer pagar",
        placeholder: "Selecione o provedor de pagamento",
      },
      checkoutUrl: {
        content: "URL de pagamento",
      },
      sessionId: {
        content: "ID da sessão",
      },
      totalAmount: {
        content: "Valor total (em centavos)",
      },
      totalCredits: {
        content: "Total de créditos",
      },
      success: {
        title: "Sessão de pagamento criada",
        description: "Sessão de pagamento criada no Stripe",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Quantidade inválida para compra",
        },
        network: {
          title: "Erro de rede",
          description: "Falha na conexão de rede",
        },
        unauthorized: {
          title: "Acesso não autorizado",
          description: "Entre na sua conta para comprar créditos",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para comprar créditos",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso não encontrado",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível criar a sessão de pagamento",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
        conflict: {
          title: "Conflito",
          description: "Ocorreu um conflito com o recurso",
        },
        noActiveSubscription: {
          title: "Assinatura ativa necessária",
          description:
            "Você precisa de uma assinatura ativa para comprar pacotes de créditos",
        },
      },
    },
  },
  adminAdd: {
    recipient: {
      details: "Dados de quem vai receber",
      lookup: "E-mail ou ID da conta",
      lookupDescription: "Informe o e-mail exato da conta ou o ID de usuário.",
      renewsOn: "Renova em {{date}}",
      endsOn: "Termina em {{date}}",
      packBalance: "Créditos em pacotes",
      freeBalance: "Créditos grátis",
      balanceSplit:
        "{{total}} no total · {{paid}} em pacotes · {{free}} grátis",
      stepHint:
        "Primeiro, confirme quem vai receber os créditos. Depois, escolha a quantidade.",
      verified: "Destinatário confirmado",
      kind: "Tipo de destinatário",
      kindAccount: "Conta · dispositivos vinculados: {{count}}",
      subscription: "Assinatura",
      noSubscription: "Sem assinatura",
      linkedDevices: "Dispositivos vinculados",
      recentGrants: "Bônus concedidos recentemente",
      noGrants: "Nenhum bônus concedido ainda",
      grantLine: "{{count}} créditos em {{date}}",
      nextStep: "Próximo passo: conceder créditos a esta conta",
      grant: "Conceder créditos",
      openLedger: "Abrir extrato",
      name: "Nome",
      balance: "Saldo atual",
      joinedAt: "Data de cadastro",
      noName: "Nome não informado",
      credits: "{{count}} créditos",
      balanceLine: "Saldo de {{count}} créditos",
      joinedLine: "Cadastro em {{date}}",
      title: "Confirmar quem vai receber os créditos",
      description: "Localize a conta que pode receber os créditos de bônus.",
      accountId: "ID da conta",
      email: "E-mail de quem vai receber",
      noLinkedDevice: "Esta conta não tem dispositivos vinculados.",
      loadFailed: "Não foi possível confirmar o destinatário.",
      loading: "Confirmando destinatário…",
      retry: "Tente de novo",
      openAccount: "Abrir cliente",
      change: "Escolher outro destinatário",
      verify: "Confirmar",
    },
    post: {
      stepTwo: "Etapa 2 de 2: quantidade",
      testerPreset: "Usar {{amount}} créditos",
      preview: "Saldo {{before}} → {{after}} (+{{amount}})",
      title: "Adicionar créditos",
      titleShort: "Adicionar créditos",
      description:
        "Adicione pacotes de créditos a uma conta de usuário (só para administradores)",
      tag: "admin",
      container: {
        title: "Conceder créditos de bônus",
        description:
          "Escolha quem vai receber e informe quantos créditos adicionar à carteira dessa pessoa.",
        selfTitle: "Adicionar créditos à sua conta",
        selfDescription: "Adicione créditos de bônus à sua conta",
      },
      targetUserId: {
        label: "Destinatário",
        description: "Escolha um cliente na lista de contas.",
      },
      amount: {
        label: "Quantidade de créditos",
        description:
          "Informe pelo menos 1 crédito. Use apenas números inteiros.",
        placeholder: "Ex.: 25",
      },
      reason: {
        label: "Motivo",
        description:
          "Informe por que concedeu os créditos. O motivo identifica reembolsos, compensações e presentes nos relatórios.",
      },
      packType: {
        label: "Tipo de pacote",
        description: "Tipo de pacote de créditos a adicionar",
      },
      response: {
        message: {
          content: "Resultado",
        },
      },
      backButton: {
        label: "Voltar",
      },
      submitButton: {
        label: "Conceder créditos de bônus",
        loadingText: "Concedendo créditos…",
      },
      success: {
        title: "Créditos adicionados",
        description: "Os créditos já estão na conta do usuário",
      },
      errors: {
        validation: {
          title: "Confira o formulário",
          description: "Parâmetros da solicitação inválidos",
        },
        network: {
          title: "Erro de rede",
          description: "Falha na conexão de rede",
        },
        unauthorized: {
          title: "Acesso não autorizado",
          description: "Autenticação obrigatória",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Acesso de administrador necessário",
        },
        notFound: {
          title: "Não encontrado",
          description: "Usuário não encontrado",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível adicionar créditos",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
        conflict: {
          title: "Conflito",
          description: "Ocorreu um conflito com o recurso",
        },
      },
    },
  },
  email: {
    creditPack: {
      user: {
        subject: "Seu pacote de créditos do {{appName}} está pronto",
        title: "Créditos adicionados à sua conta",
        previewText: "Sua conta recebeu {{credits}} créditos",
        greeting: "Oi, {{privateName}}!",
        body: "A compra deu certo! Os {{credits}} créditos permanentes já estão na sua conta e você pode usá-los agora.",
        cta: "Usar meus créditos",
        signoff: "Valeu pela compra!\n\nEquipe {{appName}}",
      },
      admin: {
        labelUser: "Usuário",
        labelCredits: "Créditos",
        offer: "{{credits}} créditos",
      },
    },
  },
};
