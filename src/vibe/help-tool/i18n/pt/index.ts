import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  taskHome: {
    startView: "Áreas de trabalho",
    all: "Todas as tarefas",
    accountant: "Contabilidade",
    ceo: "Resultados do negócio",
    support: "Vendas e atendimento",
    nextTasks: "Iniciar uma tarefa",
    moreTasks: "Mais tarefas",
    noTasks: "Nenhuma tarefa disponível nesta visualização.",
    selectCompany: "Escolha uma empresa para abrir esta tarefa.",
    searchPlaceholder: "Buscar tarefas, ex.: reembolso",
    today: "Movimento do caixa hoje (UTC)",
    orders: "Vendas concluídas",
    refunds: "Reembolsos",
    sales: "Vendas por moeda",
    todayError: "O movimento de caixa de hoje não está disponível.",
    platformToday: "Plataforma hoje (UTC)",
    platformScope: "Toda a plataforma",
    collections: "Recebimentos brutos (USD)",
    signups: "Novas contas",
    firstChats: "Primeiros chats",
    metricUnavailable: "Indisponível",
    platformTodayError: "O resumo de hoje da plataforma não está disponível.",
    recentHint: "Abra uma tarefa e ela aparecerá aqui.",
    jobs: {
      checkTrialBalance: {
        title: "Conferir o balancete de verificação",
        terms:
          "balancete, balancete de verificação, débito crédito, saldos contábeis",
      },
      closeTill: {
        title: "Fechar o caixa e conferir o dinheiro",
        terms:
          "fechar caixa, contagem de caixa, diferença de caixa, encerrar turno",
      },
      exportJournal: {
        title: "Exportar o livro diário",
        terms: "livro diário CSV, exportar diário, entrega contábil",
      },
      findCustomer: {
        title: "Localizar um cliente",
        terms: "buscar conta, e-mail do cliente, suporte, usuário",
      },
      findInvoice: {
        title: "Localizar uma fatura de cliente",
        terms: "lista de faturas, fatura comercial, faturas, número da fatura",
      },
      findJournal: {
        title: "Localizar o lançamento contábil de um documento",
        terms:
          "lista do diário, lançamento contábil, lançamento, documento de origem",
      },
      findReceipt: {
        title: "Localizar uma venda ou recibo de caixa",
        terms:
          "recibo PDV, número do recibo, venda concluída, devolução, reembolso de caixa",
      },
      findSubscription: {
        title: "Localizar uma assinatura de cliente",
        terms: "plano de cobrança, status da assinatura, assinatura, renovação",
      },
      grantCredits: {
        title: "Conceder créditos a um cliente",
        terms: "ajuste de créditos, adicionar créditos, dar créditos, carteira",
      },
      importBank: {
        title: "Importar um extrato bancário",
        terms: "envio de extrato, importação bancária, CSV, importar extrato",
      },
      openTill: {
        title: "Abrir o caixa para o turno",
        terms: "abrir caixa, iniciar turno, gaveta de dinheiro",
      },
      prepareVat: {
        title: "Preparar uma declaração de IVA",
        terms:
          "rascunho de IVA, exportação fiscal, declaração de IVA, imposto sobre vendas",
      },
      reconcileBank: {
        title: "Conciliar transações bancárias",
        terms:
          "conferir extrato bancário, conciliar banco, extrato, transações não conciliadas",
      },
      recordBill: {
        title: "Lançar uma conta de fornecedor",
        terms:
          "lançar fatura, lançar conta, registrar fatura de fornecedor, contas a pagar",
        description:
          "Abra a conta do fornecedor ou crie uma a partir do documento de origem.",
      },
      refundPayment: {
        title: "Localizar um pagamento ou iniciar reembolso",
        terms:
          "reembolso, reembolsar pagamento, pagamento falhou, cobrança, transação, Stripe",
        description:
          "Escolha uma transação para verificar se pode ser reembolsada.",
      },
      refundTill: {
        title: "Reembolsar uma venda de caixa",
        terms:
          "reembolso em dinheiro, devolução PDV, reembolso de caixa, devolver produtos",
        description: "Localize o recibo antes de iniciar uma devolução.",
      },
      revenueRefunds: {
        title: "Ver reembolsos deste mês",
        terms:
          "reembolsos mensais, comparativo de reembolsos, pagamentos estornados",
      },
      reviewAcquisition: {
        title: "Ver de onde vieram os clientes",
        terms: "aquisição, origem, atribuição, cadastros, conversões",
      },
      reviewBooks: {
        title: "Conferir caixa e saldos da empresa",
        terms:
          "painel contábil, dinheiro em caixa, saldos bancários da empresa",
      },
      reviewBusiness: {
        title: "Ver vendas e atividade de hoje",
        terms: "visão geral do negócio, KPIs, painel de desempenho, hoje",
      },
      reviewPayables: {
        title: "Ver contas de fornecedores em aberto",
        terms: "vencimentos a pagar, contas a pagar vencidas, contas em aberto",
      },
      reviewPeriod: {
        title: "Revisar ou fechar um período",
        terms:
          "fechamento mensal, fechar mês, período fiscal, bloquear período",
      },
      reviewProfit: {
        title: "Ver lucros e perdas deste mês",
        terms: "DRE, lucro lançado, demonstração de resultados, ganhos",
      },
      reviewReceivables: {
        title: "Ver faturas de clientes vencidas",
        terms:
          "contas a receber, vencimentos a receber, faturas não pagas, em aberto",
      },
      reviewRevenue: {
        title: "Ver recebimentos deste mês",
        terms: "relatório de receita, recebimentos mensais, pagamentos, MRR",
      },
      reviewSubscriptions: {
        title: "Contar assinaturas pagas ativas",
        terms: "renovações, assinaturas ativas, churn, carteira",
      },
      takePayment: {
        title: "Iniciar uma venda e receber pagamento",
        terms:
          "PDV, caixa registradora, pagamento com cartão, venda em dinheiro",
        description: "Abra o caixa para iniciar uma venda ou revisar o turno.",
      },
      topCustomers: {
        title: "Classificar clientes por total pago (USD)",
        terms:
          "melhores clientes, principais clientes, ranking por gasto, total pago",
        description:
          "Clientes da plataforma classificados pelo total acumulado recebido em USD.",
      },
    },
  },
  category: "Ajuda e documentação",
  tag: "Ajuda",
  uncategorized: "Outros",
  admin: {
    recordBackTo: "Voltar para {{section}}",
    recordAccessDenied: "Você não tem acesso a este registro",
    overviewLoadError: "Não foi possível carregar a visão geral",
    accountMenu: "Configurações da conta",
    homeDescription: "Gerencie a plataforma e veja o que precisa de atenção.",
    new: "Novo",
    destinations: "Listas e relatórios",
    noDestinations: "Não há listas ou relatórios disponíveis nesta área.",
    automations: "Automações",
    developer: "Ferramentas de desenvolvimento",
    openDeveloper: "Abrir catálogo de desenvolvimento",
    title: "O que você quer fazer?",
    workspaces: "Espaços de trabalho",
    pinned: "Ferramentas fixadas",
    categoryTools: "Ferramentas neste espaço",
    results: "Resultados da busca",
    resultsForOne: "1 resultado para “{{query}}”",
    resultsFor: "{{count}} resultados para “{{query}}”",
    jumpTo: "Ou abra um espaço de trabalho",
    tool: "Ferramenta",
  },
  erp: {
    navigation: {
      sales: "Vendas",
      purchases: "Compras",
      invoices: "Faturas",
      estimates: "Orçamentos",
      bills: "Contas de fornecedores",
    },
    overview: {
      noCompany: "Crie ou entre em uma empresa para usar esta ferramenta.",
      chooseCompany: "Escolha uma empresa para ver o relatório.",
      loading: "Carregando visão geral da empresa",
      loadError: "Não foi possível carregar a visão geral da empresa",
    },
    home: "Início",
    title: "Espaço contábil",
    description:
      "Configure sua empresa, gerencie faturas e mantenha sua contabilidade pronta para o fechamento mensal.",
    companies: "Gerenciar empresas",
    activeDescription: "Revise seus lançamentos e crie sua próxima fatura.",
    newInvoice: "Nova fatura",
    createCompany: "Configurar sua empresa",
    companySwitch: {
      label: "Empresa contábil",
      select: "Selecionar empresa",
      current: "Empresa atual: {{name}}",
    },
    workflows: "Fluxos mais usados",
    sales: {
      title: "Faturar um cliente",
      description:
        "Crie um rascunho de fatura ou abra uma fatura existente para registrar um pagamento.",
      primary: "Criar fatura",
      secondary: "Ver faturas",
    },
    expenses: {
      title: "Lançar uma conta de fornecedor",
      description:
        "Registre o que você deve a fornecedores e acompanhe o pagamento pela conta.",
      primary: "Criar conta",
      secondary: "Ver contas",
    },
    receivables: {
      title: "Ver quem deve a você",
      description:
        "Veja saldos em aberto de clientes agrupados pelo tempo de atraso.",
      primary: "Ver contas a receber",
    },
    payables: {
      title: "Ver o que você deve a fornecedores",
      description:
        "Veja saldos em aberto de fornecedores, contas para aprovar e valores contestados.",
      primary: "Ver contas a pagar",
    },
    bank: {
      title: "Importar movimentação bancária",
      description:
        "Importe um extrato em CSV e depois revise as transações não conciliadas.",
      primary: "Importar extrato bancário",
      secondary: "Ver transações não conciliadas",
    },
    stock: {
      title: "Revisar seu estoque",
      description: "Confira os níveis de estoque e veja o que precisa repor.",
      primary: "Abrir estoque",
    },
    tax: {
      title: "Revisar IVA",
      description:
        "Confira os totais de impostos do período de apuração antes da entrega.",
      primary: "Abrir relatório fiscal",
    },
    exports: {
      title: "Revisar e exportar o livro diário",
      description:
        "Verifique pendências de lançamento ou baixe os lançamentos contabilizados em CSV.",
      primary: "Revisar lançamentos",
      secondary: "Abrir exportação do diário",
    },
    close: {
      title: "Fechar um período contábil",
      description:
        "Revise o balancete de verificação antes de fechar o período.",
      primary: "Ver períodos",
      secondary: "Abrir balancete",
    },
  },
  catalog: {
    homeTitle: "Administração",
    openDestination: "Abrir {{title}}",
    sectionLabel: "Gerenciar {{title}}",
    navigation: "Navegação de ferramentas",
    breadcrumbs: "Localização da ferramenta",
    favorites: "Favoritas",
    viewFavorites: "Ver todas",
    noFavorites: "Nenhuma ferramenta favorita ainda",
    recent: "Abertas recentemente",
    noRecent: "Nenhuma ferramenta aberta recentemente",
    rolePreview:
      "Prévia do catálogo para {{role}}. As ferramentas executam com as suas permissões atuais.",
    hidden: "Ferramentas ocultas",
    restoreTool: "Restaurar",
    toolOptions: "Opções da ferramenta",
    unfavoriteTool: "Remover das favoritas",
    favoriteTool: "Adicionar às favoritas",
    hideTool: "Ocultar ferramenta",
    disableAi: "Desativar para IA",
    enableAi: "Ativar para IA",
    aiRestricted: "Restrita pelo perfil atual da IA",
    preferenceError:
      "Não foi possível salvar a preferência da ferramenta. Tente novamente.",
    moreMatches: "Mais resultados ({{count}})",
    title: "Catálogo de ferramentas",
    searchLabel: "Buscar no catálogo de ferramentas",
    searchAction: "Buscar ferramentas",
    clearSearch: "Limpar busca de ferramentas",
    overview: "Visão geral do negócio",
    allTools: "Todas as ferramentas",
    selectRecord: "Selecione um registro para ver os detalhes.",
    openRecord: "Abrir registro",
    findRecord: "Localizar um registro",
    recordPlaceholder: "Nome, e-mail ou referência",
    loadError: "Não foi possível carregar o catálogo",
    retry: "Tentar novamente",
    noTools: "Nenhuma ferramenta disponível nesta visualização",
    noMatches:
      "Nenhuma ferramenta corresponde a “{{query}}”. Tente outro nome.",
    openPrimary: "Abrir {{title}}",
    allInCategory: "Todas as ferramentas",
    general: "Geral",
    toolUnavailable: "Disponível em outra plataforma",
    previous: "Anterior",
    next: "Próxima",
    page: "Página {{page}} de {{total}}",
    openSidebar: "Abrir barra lateral de ferramentas",
    browse: "Explorar ferramentas",
    backHome: "Ir para o início da administração",
    toolUnavailableHint:
      "Este link pode estar desatualizado ou seu perfil pode não ter acesso. Explore as ferramentas disponíveis para você.",
    openError: "Não foi possível abrir esta ferramenta",
    toolNotFound: "Esta ferramenta não está disponível",
    localInstance: "Instância local",
    allowTool: "Permitir que a IA chame esta ferramenta",
    blockTool: "Bloquear o uso desta ferramenta pela IA",
    pinWeb: "Fixar na barra lateral",
    unpinWeb: "Desafixar da barra lateral",
    webSidebar: "Barra lateral web",
    webSidebarHint: "Ferramentas fixadas na sua barra lateral.",
  },
  groups: {
    ai: "IA",
    analytics: "Crescimento",
    business: "Negócios",
    system: "Operações",
    comms: "Comunicação",
    platform: "Plataforma",
    people: "Pessoas e CRM",
    billing: "Cobrança",
    content: "Conteúdo",
  },
  get: {
    title: "Ajuda de ferramentas: descubra ferramentas disponíveis",
    titleShort: "Ajuda de ferramentas",
    description:
      "Pesquise e descubra todas as ferramentas disponíveis para você. Chame sem parâmetros para listar todas as ferramentas e categorias. Use query para buscar por nome, descrição ou alias. Use toolName para obter o esquema completo de parâmetros de uma ferramenta específica. Use category para filtrar por categoria. Suporta paginação com page/pageSize. O tamanho de página padrão para IA/MCP é 100.",
    tags: {
      tools: "ferramentas",
    },
    fields: {
      interactive: {
        label: "Interativo",
        description: "Abrir o navegador interativo completo de ferramentas",
      },
      query: {
        label: "Termo de busca (opcional)",
        description:
          "Filtra ferramentas por palavra-chave. Todas as palavras separadas por espaço são obrigatórias (ex.: 'fetch url' retorna ferramentas com ambas). A busca não diferencia maiúsculas e minúsculas em nome, aliases, descrição e tags, com prioridade para nome e alias. Uma correspondência exata de nome ou alias exibe todos os detalhes. Deixe vazio para listar todas.",
        placeholder: "ex.: buscar url, gerar imagem, memória...",
      },
      category: {
        label: "Filtro de categoria",
        description:
          "Filtra ferramentas pelo nome da categoria ou subcategoria (sem diferenciar maiúsculas e minúsculas). Aceita uma chave de categoria pai (ex.: 'ai') ou o nome de uma subcategoria (ex.: 'Search'). Deixe vazio para ver todas as categorias.",
      },
      toolName: {
        label: "Nome da ferramenta (detalhes)",
        description:
          "Obtém o esquema completo de parâmetros de uma ferramenta pelo toolName exato (ex.: agent_search_brave_GET) ou alias. Use antes de chamar uma ferramenta desconhecida.",
      },
      page: {
        label: "Página",
        description: "Número da página para resultados paginados (padrão: 1)",
        title: "Número da página atual",
      },
      pageSize: {
        label: "Tamanho da página",
        description:
          "Número de resultados por página. Padrão IA/MCP: 100. Padrão Web/CLI: 800. Máximo: 1000.",
        title: "Tamanho efetivo da página",
      },
      tools: {
        title: "Ferramentas disponíveis",
      },
      totalCount: {
        title: "Total de ferramentas",
      },
      matchedCount: {
        title: "Ferramentas encontradas",
      },
      categories: {
        title: "Categorias de ferramentas",
      },
      hint: {
        title: "Dica de uso",
      },
      pinnedCount: {
        title: "Ferramentas fixadas",
      },
      allowedCount: {
        title: "Ferramentas permitidas",
      },
      webPinnedCount: {
        title: "Fixadas na web",
      },
      currentPage: {
        title: "Página atual",
      },
      effectivePageSize: {
        title: "Tamanho efetivo da página",
      },
      totalPages: {
        title: "Total de páginas",
      },
      parameters: {
        title: "Parâmetros",
      },
      aliases: {
        title: "Aliases",
      },
      openTool: {
        label: "Abrir ferramenta",
      },
      platform: {
        label: "Plataforma",
        description:
          "Filtra ferramentas por plataforma (somente admin). Mostra ferramentas disponíveis na plataforma escolhida. Use 'all' para ver ferramentas de todas as plataformas.",
      },
      includeProdOnly: {
        label: "Incluir ferramentas apenas de produção",
        description:
          "Quando ativado, inclui ferramentas marcadas apenas para produção (somente admin). Use o filtro de plataforma 'all' para ver ferramentas de todas as plataformas.",
      },
      platforms: {
        title: "Plataformas disponíveis",
      },
      viewAsRole: {
        label: "Visualizar como perfil",
        description:
          "Veja quais ferramentas ficam visíveis para um perfil específico (somente admin)",
        options: {
          admin: "Admin",
          customer: "Cliente",
          public: "Público",
        },
      },
      instanceId: {
        label: "ID da instância",
        description:
          "Opcional. Filtra apenas ferramentas de uma instância remota específica. Deixe vazio para buscar ferramentas locais.",
      },
      pinnedToolIds: {
        label: "IDs de ferramentas fixadas",
        description:
          "Lista opcional de IDs de ferramentas fixadas pelo usuário. Quando informada, o servidor filtra apenas essas ferramentas, mas continua retornando o totalCount completo.",
      },
      statsFilter: {
        label: "Filtro de ferramentas",
        description:
          "Mostrar todas as ferramentas, apenas as fixadas ou apenas as permitidas",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'Nenhum snapshot de capacidades para a instância "{{instanceId}}". Conecte a instância e aguarde um pulso de sincronização.',
      remoteFullSchema:
        'Esquema completo para {{count}} ferramenta(s) de "{{instanceId}}". Chame via: execute-tool toolName="{{instanceId}}__<name>" input={...}.',
      remoteList:
        '{{matched}} de {{total}} ferramentas da instância remota "{{instanceId}}". Refine a busca para ≤{{detailThreshold}} resultados para ver esquemas completos, ou passe toolName= para uma ferramenta específica.{{pagination}}',
      toolNotFound:
        'Ferramenta "{{name}}" não encontrada. Use query para buscar por palavra-chave.',
      detailMode:
        'Chame como: execute-tool toolName="{{name}}"{{aliases}}. CLI: vibe {{name}} [--field=value].',
      detailModeAliases: " (aliases: {{aliases}})",
      noToolsMatched:
        "Nenhuma ferramenta encontrada. Tente uma busca mais ampla ou chame sem parâmetros para ver todas as categorias.",
      compactFullSchema:
        'Esquema completo para {{count}} ferramenta(s). Chame via: execute-tool toolName="<name>" input={...}.',
      compactCategoryOnly:
        '{{matched}} ferramentas em {{categories}} categorias. Use category="<name>" para filtrar os resultados (aceita categoria pai ou subcategoria). Abaixo de {{listThreshold}} resultados mostra os nomes; abaixo de {{detailThreshold}} mostra os esquemas completos.',
      compactList:
        '{{matched}} ferramentas. Refine para ≤{{detailThreshold}} para ver esquemas completos, ou passe toolName="<name>" para detalhes. Chame qualquer ferramenta: execute-tool toolName="<name>".{{pagination}}',
      cliFullDetail:
        "Exibindo detalhes completos para {{count}} ferramenta(s). CLI: vibe <name> [--field=value].",
      cliList:
        "Página {{page}}/{{total}}: {{matched}} ferramentas encontradas. Use vibe help <name> para ver todos os detalhes.",
      cliListSingle:
        "{{matched}} ferramentas encontradas. Use vibe help <name> para ver todos os detalhes.",
      pagination:
        " Página {{page}}/{{total}}: passe page={{next}} para continuar.",
      paginationCli: " - vibe help --page={{next}}",
    },
    success: {
      title: "Ferramentas obtidas com sucesso",
      description: "Ferramentas disponíveis carregadas",
    },
    errors: {
      validation: {
        title: "Erro de validação",
        description: "Parâmetros de solicitação inválidos",
      },
      network: {
        title: "Erro de rede",
        description: "Falha ao conectar ao servidor",
      },
      unauthorized: {
        title: "Não autorizado",
        description: "Autenticação necessária",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para acessar as ferramentas",
      },
      notFound: {
        title: "Não encontrado",
        description: "Endpoint de ferramentas não encontrado",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao buscar ferramentas",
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
        description: "Ocorreu um conflito ao buscar as ferramentas",
      },
    },
  },
  interactive: {
    post: {
      title: "Modo interativo",
      description:
        "Inicia o modo explorador interativo para navegar e executar rotas",
      category: "Ajuda do sistema",
      tags: {
        system: "sistema",
        help: "ajuda",
      },
      summary: "Iniciar modo interativo",
    },
    ui: {
      title: "Explorador interativo de API",
      description: "Navegue e execute todos os",
      availableEndpoints: "endpoints disponíveis",
      endpointsLabel: "Endpoints",
      aliasesLabel: "Aliases:",
      selectEndpoint: "Selecione um endpoint da lista para começar",
    },
    response: {
      started: "Modo interativo iniciado com sucesso",
    },
    errors: {
      cliOnly: {
        title: "Somente CLI",
        description: "O modo interativo só está disponível pela CLI",
      },
      unauthorized: {
        title: "Não autorizado",
        description: "Autenticação necessária para o modo interativo",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao iniciar o modo interativo",
      },
    },
    success: {
      title: "Sucesso",
      description: "Modo interativo iniciado com sucesso",
    },
    grouping: {
      category: "Categoria",
      tags: "Tags",
      path: "Caminho",
    },
  },
  post: {
    title: "Mostrar informações de ajuda",
    description: "Exibe informações de ajuda sobre comandos da CLI",
    form: {
      title: "Opções de ajuda",
      description: "Obtenha ajuda sobre comandos específicos ou uso geral",
    },
    errors: {
      validation: {
        title: "Erro de validação",
        description: "Parâmetros inválidos para o comando de ajuda",
      },
      network: {
        title: "Erro de rede",
        description: "Falha ao buscar informações de ajuda",
      },
      unauthorized: {
        title: "Não autorizado",
        description: "Você não tem autorização para ver a ajuda",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para ver a ajuda",
      },
      notFound: {
        title: "Comando não encontrado",
        description: "O comando informado não foi encontrado",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao gerar informações de ajuda",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado ao gerar a ajuda",
      },
      conflict: {
        title: "Conflito",
        description: "Conflito detectado ao gerar a ajuda",
      },
    },
    success: {
      title: "Ajuda gerada",
      description: "Informações de ajuda geradas com sucesso",
    },
  },
  fields: {
    command: {
      label: "Comando",
      description:
        "Comando específico para consultar ajuda (deixe vazio para ajuda geral)",
      placeholder: "ex.: check, list, db:ping",
    },
    header: {
      title: "Cabeçalho",
      description: "Descrição do cabeçalho",
    },
    title: {
      label: "Título",
    },
    description: {
      label: "Descrição",
    },
    usage: {
      title: "Uso",
      patterns: {
        item: "Padrão",
      },
    },
    commonCommands: {
      title: "Comandos comuns",
      items: "Comandos",
      command: "Comando",
      description: "Descrição",
    },
    options: {
      title: "Opções",
      items: "Opções",
      flag: "Flag",
      description: "Descrição",
    },
    examples: {
      title: "Exemplos",
      items: "Exemplos",
      command: "Comando",
      description: "Descrição",
    },
    details: {
      title: "Detalhes",
      category: {
        content: "Categoria",
      },
      path: {
        content: "Caminho",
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
      webPinnedLabel: "fixadas na web",
      webPinnedTooltip:
        "Ferramentas fixadas na barra lateral para acesso rápido",
      pinnedLabel: "fixadas",
      pinnedTooltip:
        "Ferramentas fixadas ficam sempre no contexto para a IA ver em toda resposta",
      enabledLabel: "permitidas à IA",
      enabledTooltip:
        "Ferramentas permitidas à IA podem ser chamadas sob demanda quando a ajuda estiver ativa",
      totalLabel: "total",
      totalTooltip: "Mostrar todas as ferramentas. Clique para limpar o filtro",
      searchPlaceholder: "Buscar ferramentas...",
      chipWeb: "Web",
      chipAiPins: "Fixadas IA",
      chipAiAllowed: "Permitidas IA",
      chipAll: "Todas",
      chipCli: "CLI",
      chipMcpPinned: "Visíveis MCP",
      chipMcpAllowed: "Todas MCP",
      searchNoResults: "Nenhum resultado",
      searchResultOne: "1 resultado",
      searchResultMany: "{{count}} resultados",
      expandAll: "Expandir tudo",
      collapseAll: "Recolher tudo",
      deselectAll: "Desmarcar tudo",
      selectAll: "Selecionar tudo",
      resetToDefault: "Restaurar padrão",
      loading: "Carregando...",
      noToolsFound: "Nenhuma ferramenta corresponde à sua busca",
      noToolsAvailable: "Nenhuma ferramenta de IA disponível",
      legendActive: "Sempre no contexto (fixada)",
      legendConfirm: "Pede confirmação antes de executar",
      legendWebPin: "Fixada na barra lateral",
      stats: "{{pinned}} de {{total}} ferramentas fixadas",
      activeOn:
        "Sempre no contexto da IA. Desafixe para deixar apenas sob demanda",
      activeOff: "Fora do contexto. Fixe para incluir em cada turno da IA",
      confirmOn:
        "A IA pede permissão antes de executar. Clique para aprovar automaticamente",
      confirmOff: "Executa sem perguntar. Clique para exigir sua aprovação",
      closeSidebar: "Fechar barra lateral de ferramentas",
      selectTool: "Selecione uma ferramenta",
      selectToolHint: "Escolha uma ferramenta na barra lateral para começar",
      allPlatforms: "Todas as plataformas",
      prodOnly: "Somente produção",
      adminFilters: "Filtros de admin",
      resetPins: "Restaurar fixações padrão",
      aiPinsTitle: "Ferramentas fixadas para IA",
      aiPinsDescription:
        "Estas ferramentas ficam ativas em toda conversa com a IA. Ela pode chamá-las automaticamente, sem você precisar pedir.",
      resetToDefaults: "Restaurar padrões",
      noPinnedTools: "Nenhuma ferramenta fixada ainda",
      noPinnedToolsHint:
        "Explore todas as ferramentas e fixe as que você quer que a IA use",
      webPinsDescription:
        "Atalhos na barra lateral para abrir ferramentas direto do painel de administração.",
      aiAllowedDescription:
        "Ferramentas que a IA pode chamar sob demanda. Qualquer item aqui pode ser usado quando a IA julgar necessário.",
      noAllowedTools: "Nenhuma ferramenta permitida",
    },

    platformFilter: {
      all: "Todas as plataformas",
      cli: "CLI",
      cliPackage: "Pacote CLI",
      mcp: "MCP",
      ai: "IA",
      web: "Web",
      cron: "Cron",
      electron: "Desktop",
      frame: "Frame",
      skill: "Skill",
      nextPage: "Página Next",
      nextApi: "API Next",
    },
    envFilter: {
      development: "Desenvolvimento",
      production: "Produção",
    },
  },
  list: {
    post: {
      title: "Listar comandos disponíveis",
      description:
        "Mostra todos os comandos disponíveis da CLI com suas descrições e aliases",
      form: {
        title: "Opções da lista de comandos",
        description: "Configure como os comandos serão exibidos",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Parâmetros inválidos para listar comandos",
        },
        network: {
          title: "Erro de rede",
          description: "Falha ao buscar a lista de comandos",
        },
        unauthorized: {
          title: "Não autorizado",
          description: "Você não tem autorização para listar comandos",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para listar comandos",
        },
        notFound: {
          title: "Não encontrado",
          description: "Lista de comandos não encontrada",
        },
        server: {
          title: "Erro no servidor",
          description: "Falha ao gerar a lista de comandos",
          errorLoading: "Erro ao carregar comandos: {{error}}",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado ao listar comandos",
        },
        conflict: {
          title: "Conflito",
          description: "Conflito detectado na lista de comandos",
        },
      },
      success: {
        title: "Comandos listados",
        description: "Lista de comandos obtida com sucesso",
      },
    },
    tag: "Ajuda",
    fields: {
      category: {
        label: "Filtrar por categoria",
        description: "Mostrar apenas comandos desta categoria",
        placeholder: "ex.: system, database, user",
      },
      format: {
        label: "Formato de saída",
        description: "Como exibir a lista de comandos",
        options: {
          tree: "Visualização em árvore (hierarquia aninhada)",
          flat: "Lista simples (listagem direta)",
          json: "Formato JSON (para análise)",
        },
      },
      showAliases: {
        label: "Mostrar aliases",
        description: "Exibir todos os aliases disponíveis dos comandos",
      },
      showDescriptions: {
        label: "Mostrar descrições",
        description: "Incluir as descrições dos comandos na saída",
      },
      success: {
        label: "Sucesso",
      },
      totalCommands: {
        label: "Total de comandos",
        description: "Número de comandos disponíveis",
      },
      commandsText: {
        label: "Comandos disponíveis",
        description: "Lista formatada de todos os comandos disponíveis",
      },
      commands: {
        alias: "Alias do comando",
        message: "Mensagem do comando",
        description: "Descrição do comando",
        category: "Categoria do comando",
        aliases: "Aliases do comando",
        rule: "Regra do comando",
      },
    },
    response: {
      commands: {
        title: "Comandos disponíveis",
        emptyState: {
          description: "Nenhum comando encontrado",
        },
        alias: "Comando",
        path: "Caminho da API",
        method: "Método HTTP",
        category: "Categoria",
        description: "Descrição",
        aliases: "Aliases",
      },
    },
  },
};
