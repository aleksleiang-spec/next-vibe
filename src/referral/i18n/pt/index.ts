import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  // Main referral domain
  category: "Indicação",

  // Tags
  tags: {
    referral: "indicação",
    codes: "códigos",
    earnings: "ganhos",
    get: "consultar",
    create: "criar",
    list: "listar",
  },

  // GET endpoint (get referral code)
  get: {
    title: "Consultar código de indicação",
    titleShort: "Consultar código",
    description: "Consulte os dados do código de indicação",
    form: {
      title: "Detalhes do código de indicação",
      description: "Veja os dados do código de indicação",
      limit: {
        label: "Limite",
        description: "Número máximo de resultados por consulta",
      },
      offset: {
        label: "Deslocamento",
        description: "Número de resultados a pular",
      },
    },
    response: {
      earnings: {
        id: "ID",
        earnerUserId: "ID de quem recebe",
        sourceUserId: "ID do usuário de origem",
        transactionId: "ID da transação",
        level: "Nível",
        amountCents: "Valor (em centavos)",
        currency: "Moeda",
        status: "Status",
        createdAt: "Criado em",
      },
      totalCount: "Contagem total",
    },
  },

  // POST endpoint (create referral code)
  post: {
    title: "Criar código de indicação",
    titleShort: "Criar código",
    description: "Crie um novo código de indicação",
    form: {
      title: "Novo código de indicação",
      description:
        "Use um código para cada público: Discord, blog ou amigos. Acompanhe os resultados de cada um.",
    },
    submit: {
      label: "Criar código",
      loading: "Criando...",
    },
  },

  // PUT endpoint (update referral code)
  put: {
    title: "Atualizar código de indicação",
    description: "Atualize as configurações do código de indicação",
    form: {
      title: "Atualizar código de indicação",
      description: "Altere os dados do código de indicação",
    },
  },

  // DELETE endpoint (deactivate referral code)
  delete: {
    title: "Desativar código de indicação",
    description: "Desative um código de indicação",
    form: {
      title: "Desativar código de indicação",
      description: "Desative este código de indicação",
    },
  },

  // Link to Lead endpoint
  linkToLead: {
    post: {
      title: "Vincular indicação a um lead",
      titleShort: "Vincular indicação",
      description: "Vincule um código de indicação a um lead antes do cadastro",
      form: {
        title: "Vincular código de indicação",
        description: "Associe um código de indicação à sua sessão",
      },
    },
    success: {
      title: "Indicação vinculada",
      description: "Código de indicação vinculado à sua sessão",
    },
  },

  // Codes List endpoint
  codes: {
    list: {
      get: {
        title: "Ganhos por indicação",
        titleShort: "Ganhos por indicação",
        description:
          "Consulte as comissões por indicação. Administradores da plataforma podem ver todos os parceiros.",
        form: {
          title: "Seus códigos de indicação",
          description: "Veja e gerencie seus códigos de indicação",
        },
        response: {
          codes: {
            id: "ID",
            code: "Código",
            label: "Rótulo",
            currentVisitors: "Visitantes atuais",
            isActive: "Ativo",
            createdAt: "Criado em",
            totalSignups: "Total de cadastros",
            totalRevenueCents: "Receita total (em centavos)",
            totalEarningsCents: "Ganhos totais (em centavos)",
          },
        },
      },
      success: {
        title: "Códigos consultados",
        description: "Seus códigos de indicação foram carregados",
      },
      widget: {
        loading: "Carregando seus códigos...",
        empty: "Você ainda não tem códigos de indicação",
        emptyHint:
          "Crie seu primeiro código abaixo. O link fica pronto na hora.",
        copied: "Copiado!",
        copy: "Copiar link",
        visitors: "Visitantes",
        signups: "Cadastros",
        revenue: "Receita",
        earnings: "Ganhos",
        inactive: "Este código de indicação está inativo",
        conversionHint:
          "Você ganha {{exampleEarning}} por mês a cada assinatura de {{examplePrice}} por mês",
        linkGen: "Link personalizado",
        linkGenPlaceholder: "Cole a URL de uma página...",
        linkGenHint:
          "Cole a URL de qualquer página da unbottled para criar um link que rastreia as indicações",
        linkGenCopy: "Copiar",
        linkGenCopied: "Copiado!",
      },
    },
  },

  // Stats endpoint
  stats: {
    get: {
      title: "Estatísticas de indicação",
      titleShort: "Estatísticas",
      description: "Consulte as estatísticas do seu programa de indicações",
      form: {
        title: "Suas estatísticas de indicação",
        description: "Veja os resultados das suas indicações",
      },
    },
    success: {
      title: "Estatísticas consultadas",
      description: "Suas estatísticas de indicação foram carregadas",
    },
    widget: {
      emptyAdminMessage:
        "Abra a visão geral para ver a atividade de todo o programa.",
      loading: "Carregando estatísticas de indicação",
      loadError: "Não foi possível carregar as estatísticas de indicação",
      retry: "Tente de novo",
      emptyTitle: "Ainda não há atividade de indicação",
      openCodes: "Abrir códigos de indicação",
      revenueCoverage:
        "Há valores originais registrados para {{measured}} de {{total}} compras.",
      revenueUnavailable: "Indisponível",
      walletUnits: "{{amount}} créditos",
      adminNotice:
        "Estes números mostram suas indicações. Abra a visão geral para ver os totais do programa.",
      openOverview: "Abrir visão geral das indicações",
      emptyMessage:
        "Compartilhe um código de indicação para começar a acompanhar cadastros e comissões.",
    },
    fields: {
      totalSignups: "Total de cadastros",
      totalSignupsDescription:
        "Número de pessoas que criaram conta com seu código de indicação",
      totalRevenue: "Valor de compras registrado",
      totalRevenueDescription:
        "Valores originais em USD das compras vinculadas às suas comissões.",
      totalEarned: "Total ganho",
      totalEarnedDescription:
        "Créditos ganhos, incluindo os que ainda estão no prazo de reembolso.",
      availableBalance: "Saldo disponível",
      availableBalanceDescription:
        "Créditos disponíveis na carteira após a reserva dos saques.",
      availableBalanceDescriptionLow:
        "Créditos disponíveis na carteira após a reserva dos saques. Saque mínimo de {{minPayout}} créditos.",
      totalRevenueCredits: "Receita total (créditos)",
      totalEarnedCredits: "Total ganho (créditos)",
      totalPaidOutCredits: "Total pago (créditos)",
      availableCredits: "Créditos disponíveis",
    },
  },

  // Earnings List endpoint
  earnings: {
    confirm: {
      post: {
        title: "Confirmar ganhos por indicação",
        titleShort: "Confirmar ganhos",
        description:
          "Libera ganhos por indicação que já passaram do prazo de reembolso. Roda todo dia.",
        container: {
          title: "Confirmação de ganhos",
          description: "Ganhos pendentes com prazo de reembolso encerrado",
        },
        response: {
          confirmedCount: "Confirmados",
          failedCount: "Com falha",
        },
        success: {
          title: "Ganhos confirmados",
          description: "Você já pode usar os ganhos liberados por indicação",
        },
      },
      task: {
        description:
          "Converte ganhos por indicação em créditos após o fim do prazo de reembolso",
      },
    },
    list: {
      get: {
        title: "Ganhos por indicação",
        titleShort: "Ganhos por indicação",
        description:
          "Consulte as comissões por indicação. Administradores da plataforma podem ver todos os parceiros.",
        form: {
          title: "Seus ganhos por indicação",
          description: "Veja quanto você ganhou por indicação",
          targetUserId: "Conta do parceiro",
          personal: "Só meus ganhos",
          limit: {
            label: "Linhas por página",
            description: "Quantos lançamentos de ganhos exibir por página",
          },
          offset: {
            label: "Começar em",
            description: "Número de lançamentos de ganhos a pular",
          },
        },
        widget: {
          subtitle:
            "Você recebe comissão sobre os pagamentos de quem indicou. Cada comissão fica retida até o fim do prazo de reembolso.",
          platformSubtitle:
            "Comissões por indicação de todos os parceiros. As comissões pendentes só são liberadas após o prazo de reembolso.",
          platformEmptyHint:
            "As comissões aparecem aqui quando os clientes indicados fazem um pagamento.",
          direct: "Indicação direta",
          level: "Indicação de nível {{level}}",
          empty: "Ainda não há ganhos",
          emptyHint:
            "Quando alguém que você indicou pagar, sua comissão aparece aqui.",
          loading: "Carregando ganhos…",
          loadFailed: "Não foi possível carregar os ganhos",
          retry: "Tente de novo",
          showing: "{{from}} a {{to}} de {{total}}",
          previous: "Anterior",
          next: "Próxima",
          pageTotal: "Total nesta página ({{currency}})",
          col: {
            partner: "Parceiro",
            date: "Data",
            source: "Origem",
            status: "Status",
            amount: "Comissão",
          },
        },
      },
      success: {
        title: "Ganhos consultados",
        description: "Seus ganhos por indicação foram carregados",
      },
    },
  },

  // Form fields
  form: {
    fields: {
      code: {
        label: "Código",
        description:
          "É o que as pessoas digitam ou veem no seu link. Use de 3 a 50 caracteres.",
        placeholder: "Ex.: ALEX10",
      },
      label: {
        label: "Rótulo (só você vê)",
        description: "Onde você vai compartilhar o link.",
        placeholder: "Ex.: bio do YouTube",
      },
      description: {
        label: "Descrição",
        description: "Descrição opcional",
        placeholder: "Digite uma descrição",
      },
      maxUses: {
        label: "Limite de usos",
        description: "Número máximo de vezes que este código pode ser usado",
        placeholder: "Deixe em branco para permitir usos ilimitados",
      },
      expiresAt: {
        label: "Data de vencimento",
        description: "Quando este código vence",
        placeholder: "Selecionar data",
      },
      isActive: {
        label: "Ativo",
        description: "Indica se este código está ativo",
      },
    },
  },

  // Response fields
  response: {
    id: "ID",
    code: "Código",
    label: "Rótulo",
    description: "Descrição",
    ownerUserId: "ID do usuário titular",
    maxUses: "Limite de usos",
    currentUses: "Usos até agora",
    expiresAt: "Vencimento",
    isActive: "Ativo",
    createdAt: "Criado em",
    updatedAt: "Atualizado em",
    referralCode: "Código de indicação",
    success:
      "🎉 Seu código de indicação está pronto! Copie o link abaixo e ganhe {{directPct}} de comissão por assinatura, além de ganhos extras pelas indicações de quem se cadastrou pelo seu link.",
    message: "Mensagem",
  },

  // Admin payout management
  admin: {
    payouts: {
      manual: {
        title: "Registrar um repasse manual de comissão",
        submit: "Registrar repasse",
        description:
          "Registre um pagamento já feito. O valor será descontado do saldo de comissões disponível de quem indicou.",
        userId: "ID da conta que fez a indicação",
        amountCents: "Valor em centavos de dólar (USD)",
        currency: "Forma de pagamento",
        reference: "Referência externa",
        referenceHelp:
          "Informe o ID da transação. Se usar o mesmo endereço de carteira de novo, acrescente um identificador exclusivo do pagamento.",
        paidOn: "Data do pagamento",
        paidOnHelp: "Use AAAA-MM-DD. Se deixar em branco, vale a data de hoje.",
        note: "Nota interna",
        allowBelowMinimum: "Permitir repasse abaixo do mínimo",
        sendEmail: "Avisar por e-mail",
        payoutId: "ID do repasse",
        recorded: "Repasse registrado.",
        alreadyRecorded: "Esse repasse já foi registrado.",
        minimum:
          "Ative a exceção para registrar um repasse abaixo de {{minimum}}.",
        futureDate: "A data do pagamento deve ser hoje ou anterior.",
        referenceConflict:
          "Já existe um repasse com essa referência e outro valor ou data.",
        userNotFound: "Nenhuma conta corresponde a esse ID.",
        emailTitle: "Sua comissão por indicação foi paga",
        emailBody:
          "Registramos seu repasse de {{amount}} via {{method}}. Ele aparece no seu histórico de repasses.",
      },
      get: {
        title: "Solicitações de saque",
        titleShort: "Solicitações de saque",
        description:
          "Gerencie as solicitações de saque de ganhos por indicação",
      },
      post: {
        title: "Processar saque",
        titleShort: "Processar saque",
        description: "Aprove, rejeite ou conclua uma solicitação de saque",
      },
      fields: {
        search: {
          label: "E-mail do parceiro",
          description: "Busque pelo e-mail completo ou por parte dele.",
        },
        userId: {
          label: "Conta do parceiro",
        },
        page: {
          label: "Página",
        },
        limit: {
          label: "Resultados por página",
        },
        status: {
          all: "Todos os status",
          label: "Filtro de status",
          description: "Filtre pelo status do saque",
        },
        currency: {
          label: "Método de saque",
          description: "Filtre pelo método de saque",
          all: "Todos os métodos",
        },
        requestId: {
          label: "ID da solicitação",
          description: "Identificador da solicitação de saque",
        },
        action: {
          label: "Ação",
          description: "Ação a executar na solicitação de saque",
        },
        adminNotes: {
          label: "Notas da administração",
          description: "Notas opcionais sobre esta ação",
        },
        rejectionReason: {
          label: "Motivo da rejeição",
          description: "Motivo para rejeitar a solicitação de saque",
        },
      },
      widget: {
        empty: "Nenhuma solicitação de saque corresponde a esses filtros",
        emptyHint: "Tente outro e-mail, status ou método.",
        results: "{{count}} resultados",
        clear: "Limpar filtros",
        refresh: "Atualizar",
        loading: "Carregando solicitações de saque…",
        amount: "{{credits}} créditos ganhos · valor de {{value}} USD",
        openPartner: "Abrir parceiro",
        actionFor: "{{action}} saque de {{email}}",
        previous: "Página anterior",
        next: "Próxima página",
        page: "Página {{page}} de {{total}}",
        confirmAction: "Confirmar ação",
        lookupFailed: "Não foi possível carregar a solicitação de saque.",
        state: "Status",
        valueLabel: "Valor solicitado",
        destinationLabel: "Destino",
        actionSaved: "Ação sobre o saque salva.",
        approveDetail:
          "Ao aprovar, você mantém os créditos ganhos reservados para este saque.",
        rejectDetail:
          "Ao rejeitar, você libera os créditos ganhos reservados para este saque.",
        completeDetail:
          "Marque o saque como concluído depois de enviar a transferência. Isso desconta os créditos ganhos correspondentes.",
        approve: "Aprovar",
        reject: "Rejeitar",
        complete: "Concluir",
        overBalanceSingle:
          "O pedido é de {{amount}}, mas o saldo confirmado ainda a pagar é de apenas {{available}}. Não aprove este saque.",
        partnerNoCodes: "Sem código próprio · usuários indicados: {{referred}}",
        overBalance:
          "Há {{count}} solicitações abertas que somam {{open}}, mas o saldo confirmado ainda a pagar é de apenas {{available}}. Não aprove todas.",
        possibleDuplicate:
          "Possível duplicidade: há mais {{count}} solicitações abertas com o mesmo valor e a mesma carteira.",
        overBalanceShort:
          "Acima do saldo confirmado. Consulte a primeira solicitação deste parceiro.",
        approveOverBalance: "Aprovar mesmo assim",
        subtitle:
          "Saques de parceiros. Aprove o saque, envie a transferência e marque como concluído.",
        tabAll: "Todos",
        searchPlaceholder: "Buscar pelo e-mail do parceiro",
        flagOver: "Acima do saldo confirmado",
        flagDuplicate: "Possível duplicidade ({{count}})",
        moreFor: "Mais ações para {{email}}",
        rejectEllipsis: "Rejeitar…",
        freeLabel: "Disponível após as reservas de saques em aberto",
        earnedLabel: "Ganhos",
        earnedValue: "{{confirmed}} confirmados · {{pending}} retidos",
        paidLabel: "Total pago até agora",
        codesLabel: "Códigos",
        codesValue: "{{codes}} · {{referred}} usuários indicados",
        updatedLabel: "Última atualização",
        copy: "Copiar",
        copied: "Copiado",
        reference: "Referência da solicitação",
        compactMeta: "{{method}} · {{date}}",
        showDetails: "Detalhes",
        hideDetails: "Ocultar detalhes",
        partnerScope: "Solicitações de {{email}}",
        showAllPartners: "Mostrar todos os parceiros",
        loadFailed: "Não foi possível carregar as solicitações de saque",
        retry: "Tente de novo",
        emptyAll: "Ainda não há solicitações de saque",
        emptyAllHint:
          "Os parceiros pedem saques na página de ganhos. Os novos pedidos aparecem aqui para revisão.",
        showing: "{{from}} a {{to}} de {{total}}",
        cancel: "Cancelar",
        confirmApprove: "Aprovar saque",
        confirmReject: "Rejeitar saque",
        confirmComplete: "Marcar saque como concluído",
        col: {
          partner: "Parceiro",
          requested: "Solicitado em",
          method: "Método",
          status: "Status",
          amount: "Valor",
          actions: "Ações",
        },
        nextStep: {
          failed:
            "A transferência falhou e o saldo de créditos ficou intacto. O parceiro pode enviar um novo pedido.",
          processing:
            "Transferência em andamento. Ela termina ou falha automaticamente. Você não precisa fazer nada.",
          credits:
            "A conversão em créditos acontece no momento do pedido. Se o pedido ficou pendente, rejeite para liberar os ganhos. O parceiro pode solicitar de novo.",
        },
        prepareBill: "Preparar fatura do fornecedor",
        codeReport: "Relatório de códigos",
      },
    },
  },

  // Payout endpoint + errors
  payout: {
    get: {
      title: "Seus ganhos",
      titleShort: "Meus ganhos",
      description:
        "Consulte seus ganhos por indicação e seu histórico de saques",
    },
    post: {
      title: "Solicitar saque",
      titleShort: "Solicitar saque",
      description: "Saque seus ganhos por indicação",
    },
    fields: {
      amountCents: {
        label: "Valor (em créditos)",
        description: "Valor a sacar em créditos",
        placeholder: "Ex.: 5000",
      },
      currency: {
        label: "Método de saque",
        description: "Como você quer receber seus ganhos",
      },
      walletAddress: {
        label: "Endereço da carteira",
        description: "Obrigatório para saques em BTC ou USDC",
        placeholder: "Endereço da sua carteira",
      },
    },
    widget: {
      totalEarned: "Total ganho",
      available: "Disponível",
      locked: "Bloqueado",
      credits: "créditos",
      readyForPayout: "disponíveis para saque",
      moreToUnlock: "ainda faltam para liberar o saque",
      pendingConfirmation: "aguardando confirmação",
      requestPayout: "Solicitar saque",
      payoutHistory: "Histórico de saques",
      noPayout: "Ainda não há solicitações de saque",
      howItWorksTitle: "Como funciona",
      step1Title: "Crie códigos de indicação",
      step1Body:
        "Crie um código para cada público: amigos, redes sociais ou campanhas.",
      step2Title: "Compartilhe seu link ou o de uma habilidade",
      step2Body:
        "Link de indicação: você ganha {{directPct}} de cada pagamento dessa pessoa, para sempre. Se outras pessoas compartilharem sua habilidade, você ganha {{skillBonusPct}} de cada pagamento dos usuários que vierem por esses links.",
      step3Title: "Receba seus ganhos",
      step3Body:
        "Seus ganhos ficam disponíveis {{holdDays}} dias depois de cada pagamento, quando termina o prazo de reembolso. Depois, use no chat ou saque em cripto.",
      withdrawTitle: "Saque seus ganhos",
      withdrawDescription: "Escolha como usar seus ganhos por indicação",
      useAsCredits: "Usar como créditos no chat",
      useAsCreditsDesc:
        "Converta seus ganhos na hora em créditos para conversar com a IA.",
      cryptoPayout: "Sacar em cripto",
      cryptoPayoutDesc: "Solicite um saque em BTC ou USDC para sua carteira.",
      minimumNote:
        "Saque mínimo de {{minPayout}}. O processamento de saques em cripto leva até {{cryptoPayoutHours}} horas após a aprovação.",
      progressLabel: "Quanto falta para sacar",
      unlockedOf: "disponíveis de",
      viewHistory: "Ver histórico",
      historyEmpty: "Seus saques vão aparecer aqui",
      pendingTitle: "{{amount}} pendentes",
      pendingNote:
        "Os ganhos são liberados {{holdDays}} dias após cada pagamento, no fim do prazo de reembolso. Se houver reembolso, você perde a comissão daquela compra.",
    },
    email: {
      user: {
        subjectCrypto: "Solicitação de saque recebida",
        subjectCredits: "Créditos convertidos",
        titleCrypto: "Sua solicitação de saque",
        titleCredits: "Créditos convertidos",
        previewCrypto: "Estamos processando sua solicitação de saque",
        previewCredits: "Seus ganhos viraram créditos",
        bodyCrypto:
          "Recebemos seu pedido. O processamento de saques em cripto leva até {{cryptoPayoutHours}} horas após a aprovação da administração.",
        bodyCredits:
          "Seus ganhos por indicação viraram créditos de chat na hora e já estão na sua conta.",
        followUpCrypto:
          "Você vai receber outro e-mail assim que o saque for processado.",
        labelAmount: "Valor",
        labelMethod: "Método",
        labelWallet: "Carteira",
        credits: "créditos",
      },
      admin: {
        subject: "Nova solicitação de saque",
        title: "Nova solicitação de saque",
        preview: "Solicitação de saque enviada",
        body: "Um usuário solicitou um saque.",
        footer: "Revise e processe este pedido no painel de administração.",
        labelUser: "Usuário",
        labelAmount: "Valor",
        labelCurrency: "Moeda",
        labelWallet: "Carteira",
        credits: "créditos",
      },
    },
    errors: {
      minimumAmount: "O valor mínimo de saque é {{minPayout}}",
      walletRequired: "Informe o endereço da carteira para sacar em cripto",
      insufficientBalance: "Saldo insuficiente para sacar",
      conversionFailed:
        "A conversão falhou. Seus ganhos continuam lá. Tente de novo em um minuto.",
      notFound: "Solicitação de saque não encontrada",
      invalidStatus:
        "O status atual da solicitação de saque não permite esta operação",
    },
    success: {
      creditsConverted: "Créditos convertidos",
      payoutRequested:
        "Solicitação de saque enviada. O processamento leva até {{hours}} horas.",
    },
  },

  // Error types
  errors: {
    validation: {
      title: "Erro de validação",
      description: "Parâmetros do código de indicação inválidos",
    },
    network: {
      title: "Erro de rede",
      description: "Erro na conexão de rede",
    },
    unauthorized: {
      title: "Acesso não autorizado",
      description: "Autenticação obrigatória",
    },
    forbidden: {
      title: "Acesso negado",
      description: "Acesso negado",
    },
    notFound: {
      title: "Não encontrado",
      description: "Código de indicação não encontrado",
    },
    not_found: "Código de indicação não encontrado",
    server: {
      title: "Erro no servidor",
      description: "Ocorreu um erro interno no servidor",
    },
    serverError: {
      title: "Erro no servidor",
      description: "Ocorreu um erro interno no servidor",
      detail: "Algo deu errado do nosso lado: {{error}}",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu um erro desconhecido",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Você tem alterações não salvas",
    },
    conflict: {
      title: "Conflito",
      description: "Código de indicação já existe",
    },
    code_exists: "Este código de indicação já existe",
    code_expired: "Este código de indicação venceu",
    code_inactive: "Este código de indicação está inativo",
    max_uses_reached: "Este código de indicação chegou ao limite de usos",
    invalid_code: "Código de indicação inválido",
  },

  // Success types
  success: {
    title: "Sucesso",
    description: "Operação concluída",
    code_created: "Código de indicação criado",
    code_updated: "Código de indicação atualizado",
    code_deactivated: "Código de indicação desativado",
  },

  // Enum translations
  enums: {
    sourceType: {
      subscription: "Assinatura",
      creditPack: "Pacote de créditos",
    },
    earningStatus: {
      pending: "Pendente",
      confirmed: "Confirmados",
      canceled: "Cancelado",
    },
    payoutCurrency: {
      paypal: "PayPal",
      usdc: "USDC",
      btc: "Bitcoin",
      credits: "Créditos",
    },
    payoutStatus: {
      pending: "Pendente",
      processing: "Em processamento",
      completed: "Concluído",
      failed: "Com falha",
      rejected: "Rejeitado",
      approved: "Aprovado",
    },
  },
};
