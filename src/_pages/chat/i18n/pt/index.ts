import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  components: {
    sidebar: {
      login: "Entrar",
      logout: "Sair",
    },
  },
  common: {
    newChat: "Nova conversa",
    newPrivateChat: "Conversa privada",
    newSharedChat: "Conversa compartilhada",
    newPublicChat: "Conversa pública",
    newIncognitoChat: "Conversa anônima",
    newPrivateFolder: "Nova pasta privada",
    newSharedFolder: "Nova pasta compartilhada",
    newPublicFolder: "Nova pasta pública",
    newIncognitoFolder: "Nova pasta anônima",
    createNewPrivateFolder: "Criar pasta privada",
    createNewSharedFolder: "Criar pasta compartilhada",
    createNewPublicFolder: "Criar pasta pública",
    createNewIncognitoFolder: "Criar pasta anônima",
    privateChats: "Conversas privadas",
    sharedChats: "Conversas compartilhadas",
    publicChats: "Conversas públicas 1A",
    incognitoChats: "Conversas anônimas",
    cronChats: "Conversas em segundo plano",
    backgroundChats: "Em segundo plano",
    remoteChats: "Remotas",
    search: "Buscar",
    delete: "Excluir",
    cancel: "Cancelar",
    save: "Salvar",
    send: "Enviar",
    sending: "Enviando…",
    edit: "Editar",
    settings: "Configurações",
    toggleSidebar: "Mostrar ou ocultar a barra lateral",
    lightMode: "Tema claro",
    darkMode: "Tema escuro",
    searchPlaceholder: "Buscar…",
    searchThreadsPlaceholder: "Buscar conversas…",
    searchResults: "Resultados da busca ({{count}})",
    noChatsFound: "Nenhum chat encontrado",
    noThreadsFound: "Nenhuma conversa encontrada",
    enableTTSAutoplay: "Ativar leitura automática em voz alta",
    disableTTSAutoplay: "Desativar leitura automática em voz alta",
    closeSidebar: "Fechar barra lateral",
    close: "Fechar",
    showMore: "Ver mais",
    showLess: "Ver menos",
    viewFullThread: "Ver conversa completa",
    viewAllThreads: "Ver todas as conversas",
    backToChat: "Voltar ao chat",
    language: "Idioma",
    loginRequired:
      "Entre na sua conta para usar pastas com histórico salvo. Para conversar sem se identificar, use o modo anônimo.",

    // Copy Button
    copyButton: {
      copyToClipboard: "Copiar para a área de transferência",
      copied: "Copiado!",
      copyAsMarkdown: "Copiar como Markdown",
      copyAsText: "Copiar como texto",
    },

    // Assistant Message Actions
    assistantMessageActions: {
      stopAudio: "Parar reprodução",
      playAudio: "Reproduzir áudio (+{{cost}} créditos)",
      cancelLoading: "Cancelar carregamento",
      answerAsAI: "Responder como modelo de IA",
      deleteMessage: "Excluir mensagem",
      actualCostUsed: "Créditos gastos nesta mensagem",
      tokensUsed: "Total de tokens usados",
      credits: "créditos",
      tokens: "tokens",
    },

    // User Message Actions
    userMessageActions: {
      branch: "Criar outra versão da conversa a partir daqui",
      retry: "Tentar de novo com outro modelo ou habilidade",
      deleteMessage: "Excluir mensagem",
    },

    // View Mode Toggle
    viewModeToggle: {
      linearView: "Visualização linear (como no ChatGPT)",
      threadedView: "Respostas encadeadas (como no Reddit ou Discord)",
      flatView: "Publicações sem encadeamento (como no 4chan)",
      debugView: "Modo de depuração (com prompts de sistema)",
    },

    // Search Modal
    searchModal: {
      searchAndCreate: "Buscar e criar",
      newChat: "Novo chat",
      searchThreadsPlaceholder: "Buscar conversas…",
      noThreadsFound: "Nenhuma conversa encontrada",
    },

    // Selector
    selector: {
      country: "País",
      language: "Idioma",
    },
  },

  aiTools: {
    modal: {
      title: "Ferramentas da IA",
      description:
        "Em geral, você não precisa configurar as ferramentas. Com a ajuda ativada, a IA chama qualquer ferramenta quando precisa. Fixe só as ferramentas que você quer manter no contexto.",
      searchPlaceholder: "Buscar ferramentas…",
      loading: "Carregando ferramentas…",
      noToolsFound: "Nenhuma ferramenta corresponde à busca",
      noToolsAvailable: "Nenhuma ferramenta de IA disponível",
      expandAll: "Expandir tudo",
      collapseAll: "Recolher tudo",
      selectAll: "Selecionar tudo",
      deselectAll: "Desmarcar tudo",
      enableAll: "Ativar tudo",
      resetToDefault: "Restaurar padrão",
      stats: "{{enabled}} de {{total}} ferramentas fixadas",
      aliases: "Apelidos",
      requireConfirmation: "Pedir confirmação antes de usar",
      activeLabel: "fixadas",
      enabledLabel: "permitidas",
      totalLabel: "total",
      activeTooltip: "A IA vê as ferramentas fixadas em todas as interações",
      enabledTooltip:
        "Com a ajuda ativada, a IA pode chamar as ferramentas permitidas quando precisar",
      legendActive: "Sempre no contexto (fixada)",
      legendConfirm: "Pede confirmação antes de executar",
      activeOn: "Fixada no contexto. Clique para desafixar",
      activeOff:
        "A IA pode usar quando precisar. Clique para fixar no contexto",
      confirmOn: "Pede confirmação antes de executar. Clique para desativar",
      confirmOff: "Executa automaticamente. Clique para pedir confirmação",
    },
  },

  confirmations: {
    deleteMessage: "Quer excluir esta mensagem?",
  },

  iconSelector: {
    tabs: {
      library: "Biblioteca de ícones",
      emoji: "Unicode/emoji",
    },
    emojiTab: {
      label: "Digite um emoji ou caractere Unicode",
      placeholder: "🤖 ou qualquer texto",
      apply: "Aplicar",
      currentIcon: "Ícone atual:",
      commonEmojis: "Emojis comuns:",
    },
  },

  createSkill: {
    title: "Criar habilidade personalizada",
    description:
      "Crie uma habilidade de IA e defina sua personalidade, especialidade e comportamento.",
    icon: "Ícone",
    name: "Nome",
    namePlaceholder: "Ex.: revisor de código",
    descriptionLabel: "Descrição",
    descriptionPlaceholder:
      "Descreva em poucas palavras o que esta habilidade faz",
    category: "Categoria",
    selectCategory: "Selecione uma categoria",
    systemPrompt: "Prompt de sistema",
    systemPromptPlaceholder:
      "Defina como a habilidade deve agir. Especifique a personalidade, a especialidade e o estilo das respostas.",
    voice: "Voz",
    voicePlaceholder: "Selecione uma voz para a leitura em voz alta",
    create: "Criar habilidade",
    creating: "Criando…",
    charCount: "{{current}} / {{max}}",
    errors: {
      nameRequired: "Digite um nome",
      descriptionRequired: "Digite uma descrição",
      systemPromptRequired: "Digite um prompt de sistema",
      createFailed: "Não foi possível criar a habilidade. Tente de novo.",
    },
  },

  voice: {
    male: "Masculina",
    female: "Feminina",
  },

  editSkill: {
    title: "Editar como habilidade personalizada",
    description:
      "Use esta habilidade como ponto de partida. Você pode alterar todas as configurações.",
    loginRequired:
      "Entre na sua conta para criar e editar habilidades personalizadas. Elas ficam salvas na sua conta.",
    name: "Nome",
    namePlaceholder: "Nome da habilidade personalizada",
    descriptionLabel: "Descrição",
    descriptionPlaceholder: "O que esta habilidade faz?",
    category: "Categoria",
    icon: "Ícone",
    voice: "Voz",
    voicePlaceholder: "Selecione uma voz",
    preferredModel: "Modelo preferido",
    preferredModelPlaceholder: "Modelo preferido (opcional)",
    systemPrompt: "Prompt de sistema",
    systemPromptPlaceholder: "Defina como a habilidade deve agir…",
    save: "Salvar como personalizada",
    saveAsCopy: "Salvar como cópia",
    saving: "Criando…",
    cancel: "Cancelar",
    login: "Entrar para editar",
    signup: "Criar conta para editar",
  },

  userProfile: {
    postCount: "{{count}} publicação",
    postCount_other: "{{count}} publicações",
    recentPosts: "Publicações recentes",
    noPostsYet: "Nenhuma publicação ainda",

    // Flat Message View
    flatMessageView: {
      deleteThisMessage: "Excluir esta mensagem",
    },
  },
  credits: {
    balance: "Créditos",
    credit: "{{count}} crédito",
    credits: "{{count}} créditos",
    freeCredit: "{{count}} crédito grátis",
    freeCredits: "{{count}} créditos grátis",
    expiringCredit: "{{count}} crédito com validade",
    expiringCredits: "{{count}} créditos com validade",
    permanentCredit: "{{count}} crédito sem vencimento",
    permanentCredits: "{{count}} créditos sem vencimento",
    expiresOn: "Vence em {{date}}",
    expiresAt: "Vencimento",
    buyMore: "Comprar créditos",
    viewDetails: "Detalhes",
    breakdown: "Detalhamento dos créditos",
    approximateCost:
      "Estimativa com base em {{inputTokens}} tokens de entrada e {{outputTokens}} de saída. O custo final pode variar.",
    navigation: {
      profile: "Perfil",
      subscription: "Assinatura e créditos",
      referral: "Programa de indicações",
      about: "Sobre",
      help: "Ajuda",
    },
  },
  actions: {
    newChatInFolder: "Nova conversa nesta pasta",
    newFolder: "Nova pasta",
    deleteFolder: "Excluir pasta",
    deleteMessage: "Excluir mensagem",
    deleteThisMessage: "Excluir esta mensagem",
    searchEnabled: "Busca ativada",
    searchDisabled: "Busca desativada",
    answerAsAI: "Responder como modelo de IA",
    retry: "Tentar de novo com outro modelo ou habilidade",
    branch: "Criar outra versão da conversa a partir daqui",
    editMessage: "Editar mensagem",
    stopAudio: "Parar reprodução",
    playAudio: "Reproduzir áudio",
    copyContent: "Copiar para a área de transferência",
    rename: "Renomear",
    pin: "Fixar no topo",
    unpin: "Desafixar",
    archive: "Arquivar",
    unarchive: "Desarquivar",
    moveToFolder: "Mover para pasta",
    unfiled: "Sem pasta",
    noFoldersAvailable: "Nenhuma pasta disponível",
    stopGeneration: "Parar geração",
    cancellingGeneration: "Cancelando…",
    sendMessage: "Enviar mensagem",
    shareThread: "Compartilhar conversa",
    manageSharing: "Gerenciar compartilhamento",
  },
  chatInterface: {
    chatPrefix: "chat",
    chatConversation: "chat-conversation",
  },
  input: {
    placeholder: "Digite sua mensagem…",
    imagePlaceholder: "Descreva a imagem que você quer gerar…",
    audioPlaceholder: "Descreva a música ou o som que você quer gerar…",
    noPermission: "Você não tem permissão para enviar mensagens",
    noPostPermission:
      "Você não tem permissão para enviar mensagens nesta conversa",
    noCreateThreadPermission:
      "Você não tem permissão para criar conversas nesta pasta",
    noCreateThreadPermissionInRootFolder:
      "Você não tem permissão para criar conversas nesta pasta. Entre na sua conta ou selecione uma subpasta.",
    keyboardShortcuts: {
      press: "Pressione",
      enter: "Enter",
      toSend: "para enviar",
      shiftEnter: "Shift+Enter",
      forNewLine: "para quebrar a linha",
      ctrlV: "Ctrl+V",
      pasteFilesSeparator: "·",
      orPasteFiles: "para colar arquivos",
    },
    speechInput: {
      stopRecording: "Parar gravação",
      processing: "Processando…",
      startVoiceInput: "Começar a falar (+{{cost}} créditos/min)",
      recordingClickToStop: "Gravando… Clique para parar",
      transcribing: "Transcrevendo…",
    },
    attachments: {
      uploadFile: "Anexar arquivos",
      attachedFiles: "Arquivos anexados",
      addMore: "Adicionar mais",
      removeFile: "Remover arquivo",
      fileTooLarge: "O arquivo passa do limite de 10 MB",
      invalidFileType: "Tipo de arquivo inválido",
      uploadError: "Falha ao enviar o arquivo",
    },
  },
  imageGen: {
    sizeSquare: "Quadrada 1024×1024",
    sizeLandscape: "Horizontal 1792×1024",
    sizePortrait: "Vertical 1024×1792",
    qualityStandard: "Padrão",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "~8s",
    durationMedium: "~20s",
    durationLong: "~30s",
  },
  modelSelector: {
    placeholder: "Selecionar modelo",
    addNewLabel: "Adicionar modelo personalizado",
    costFree: "Grátis",
    costCredits: "{{count}} crédito/msg",
    costCreditsPlural: "{{count}} créditos/msg",
    tooltip: "{{provider}}: {{name}} ({{cost}})",
    // New hybrid mode translations
    whatDoYouNeed: "Do que você precisa?",
    tuneIt: "Ajustar preferências",
    recommended: "Recomendado",
    alsoGood: "Também vale a pena",
    helpMeChoose: "Me ajude a escolher",
    useThis: "Usar este",
    quality: "Qualidade",
    speedLabel: "Velocidade",
    // Task pills
    tasks: {
      code: "Programar",
      write: "Escrever",
      chat: "Conversar",
      think: "Analisar",
      create: "Criar",
      unfiltered: "Sem censura",
    },
    // Tuning toggles
    effort: "Esforço",
    "effort.simple": "Simples",
    "effort.regular": "Moderado",
    "effort.complex": "Complexo",
    speed: "Velocidade",
    "speed.fast": "Rápido",
    "speed.balanced": "Equilibrado",
    "speed.thorough": "Minucioso",
    content: "Conteúdo",
    "content.normal": "Comum",
    "content.sensitive": "Sensível",
    "content.adult": "Adulto",
    // Wizard mode
    wizard: {
      title: "Me ajude a escolher",
      whatWorking: "O que você está fazendo?",
      contentType: "Inclui conteúdo adulto?",
      whatMatters: "O que pesa mais na sua escolha?",
      hereIsMyPick: "Minha sugestão:",
      options: {
        code: "Escrever código",
        write: "Escrever textos ou criar conteúdo",
        chat: "Bater papo ou tirar dúvidas",
        think: "Analisar algo a fundo",
        create: "Fazer um trabalho criativo",
        unfiltered: "Conteúdo adulto ou sem censura",
        safeContent: "Usar proteções padrão (modelos convencionais)",
        adultContent: "Sim, quero conteúdo adulto (modelos sem censura)",
        speed: "Velocidade",
        speedDesc: "Quero respostas rápidas",
        cost: "Custo",
        costDesc: "Quero gastar pouco ou nada",
        quality: "Qualidade",
        qualityDesc: "Quero a melhor resposta possível",
        balanced: "Equilibrado",
        balancedDesc: "Quero um pouco de tudo",
      },
    },
    addDialog: {
      title: "Adicionar modelo personalizado",
      fields: {
        modelName: {
          label: "Nome do modelo",
          placeholder: "Ex.: GPT-4 Turbo",
        },
        provider: {
          label: "Provedor",
          placeholder: "Ex.: OpenAI",
        },
        apiDocs: {
          label: "URL da documentação da API",
        },
        modelId: {
          label: "ID do modelo",
          placeholder: "Ex.: gpt-4-turbo",
        },
      },
      cancel: "Cancelar",
      add: "Adicionar modelo",
    },
  },
  characterSelector: {
    placeholder: "Selecionar habilidade",
    addNewLabel: "Criar habilidade personalizada",
    defaultIcon: "✨",
    grouping: {
      bySource: "Por origem",
      byCategory: "Por categoria",
      sourceLabels: {
        builtIn: "Do app",
        my: "Minhas habilidades",
        community: "Comunidade",
      },
      sourceIcons: {
        builtIn: "🏢",
        my: "👤",
        community: "🌐",
      },
      defaultCategory: "Geral",
      defaultCategoryIcon: "🤖",
    },
    addCategoryDialog: {
      title: "Criar categoria",
      fields: {
        name: {
          label: "Nome da categoria",
          placeholder: "Ex.: negócios, jogos",
        },
        icon: {
          label: "Ícone (emoji)",
          placeholder: "📁",
        },
      },
      cancel: "Cancelar",
      create: "Criar",
    },
    addDialog: {
      title: "Criar habilidade personalizada",
      createCategory: "+ Nova categoria",
      fields: {
        name: {
          label: "Nome",
          placeholder: "Ex.: revisor de código",
        },
        icon: {
          label: "Ícone (emoji)",
          placeholder: "✨",
        },
        description: {
          label: "Descrição",
          placeholder: "Descreva a habilidade em poucas palavras",
        },
        systemPrompt: {
          label: "Prompt de sistema",
          placeholder: "Você é…",
        },
        category: {
          label: "Categoria",
        },
        suggestedPrompts: {
          label: "Sugestões de prompts (opcional)",
          description:
            "Adicione até 4 sugestões de prompts para esta habilidade",
          placeholder: "Prompt {{number}}",
        },
      },
      cancel: "Cancelar",
      create: "Criar habilidade",
    },
  },
  toolsButton: {
    title: "Configurar ferramentas da IA",
    tools: "Ferramentas",
  },
  combinedSelector: {
    tabs: {
      quick: "Rápido",
      skill: "Habilidade",
      model: "Modelo",
    },
    current: "Atual",
    favoriteSkills: "Habilidades favoritas",
    favoriteModels: "Modelos favoritos",
    showAll: "Ver tudo",
    selectModel: "Selecionar modelo",
    forSkill: "para {{character}}",
    recommended: "Recomendado",
    favorites: "Favoritos",
    all: "Todos",
    noFavorites:
      "Você ainda não tem favoritos. Marque alguns com a estrela para vê-los aqui.",
    noModels: "Nenhum modelo disponível",
    filteredBySkill:
      "{{compatible}} de {{total}} modelos compatíveis com a habilidade",
    selectSkill: "Selecionar habilidade",
    allSkills: "Todos",
  },
  selector: {
    noResults: "Nenhum resultado encontrado",
    tabs: {
      quick: "Rápido",
      characters: "Habilidades",
      build: "Personalizar",
      favorites: "Meus favoritos",
      browse: "Explorar habilidades",
    },
    tiers: {
      quick: "Rápido",
      smart: "Inteligente",
      best: "Melhor",
    },
    price: {
      free: "GRÁTIS",
      smart: "3-8cr",
      best: "10-20cr",
    },
    content: "Conteúdo",
    contentLevels: {
      safe: "Protegido",
      open: "Aberto",
      unlim: "Sem limites",
    },
    free: "Grátis",
    favorites: "Favoritos",
    suggested: "Sugestão",
    noFavorites: "Nenhum favorito ainda",
    noFavoritesHint:
      "Salve as habilidades que você mais usa para encontrá-las rápido",
    browseAllSkills: "Explorar todas as habilidades…",
    customSetup: "Personalizar configuração…",
    selectSkill: "Selecionar habilidade",
    modelCreditDisplay: {
      tokenBased: {
        header: "Custo por mensagem",
        costRangeLabel: "Faixa típica:",
        costRangeValue: "{{min}} a {{max}} créditos",
        examplesLabel: "Exemplos:",
        examples: {
          short: "Conversa curta",
          medium: "Conversa média",
          long: "Conversa longa",
        },
        triggersCompacting: "⚡ Ativa o resumo automático",
        tokensCount: "{{count}} tokens",
        explanation:
          "A cada mensagem, a IA processa todo o histórico da conversa. Conversas mais longas custam mais porque têm mais contexto.",
        compactingLabel: "✨ Resumo automático:",
        compactingExplanation:
          " Ao chegar a {{threshold}} tokens, o app resume as mensagens antigas para reduzir o custo e preservar o contexto.",
      },
      fixed: {
        title: "Preço de {{model}}",
        freeDescription: "Você pode usar este modelo sem gastar créditos.",
        fixedDescription:
          "Este modelo cobra o mesmo valor por mensagem, qualquer que seja o tamanho.",
        costPerMessage: "Custo por mensagem:",
        freeExplanation: "Este modelo é grátis e não tem limite de uso.",
        freeHighlight: "Use para testar ideias à vontade.",
        simpleLabel: "Preço fixo:",
        simpleExplanation:
          " Mensagens curtas e longas custam o mesmo. Você não precisa contar tokens.",
      },
      creditValue: "1 crédito = {{value}}",
    },
    all: "Todos",
    buildMode: "Modo personalizado",
    forSkill: "para {{character}}",
    intelligence: "Inteligência",
    contentLevel: "Nível de conteúdo",
    speed: "Velocidade",
    any: "Qualquer",
    result: "Resultado",
    bestMatch: "Melhor opção para suas preferências",
    useRecommended: "Usar a recomendação: {{model}}",
    filteredBySettings: "Mostrando {{filtered}} de {{total}} modelos",
    recommended: "Recomendado",
    noModels: "Nenhum modelo corresponde aos filtros",
    currentConfig: "Você está conversando com",
    switchModel: "Trocar modelo",
    keepsConversation: "(mantém a conversa)",
    switchSkill: "Trocar habilidade",
    startsNewChat: "(inicia uma nova conversa)",
    start: "Começar",
    addFav: "Adicionar",
    searchSkills: "Buscar habilidades…",
    noSkillsFound: "Nenhuma habilidade encontrada",
    createCustom: "Criar habilidade personalizada",
    skill: "Habilidade",
    savePreset: "Salvar",
    perMessage: "por mensagem",
    compatibleModels: "{{count}} modelos compatíveis",
    categories: {
      companions: "Companheiros",
      assistants: "Assistentes",
      coding: "Programação",
      creative: "Criatividade",
      writing: "Escrita",
      roleplay: "Interpretação de papéis",
      analysis: "Análise",
      education: "Educação",
      controversial: "Polêmicas",
      custom: "Personalizada",
    },
    // v20 additions
    active: "Ativo",
    addFavorite: "Adicionar aos favoritos",
    settings: "Configurações",
    noModel: "Nenhum modelo selecionado",
    model: "Modelo",
    autoSelect: "Seleção por filtros",
    manualSelect: "Escolher manualmente…",
    best: "MELHOR",
    bestForFilter: "Melhor opção com este filtro",
    setupRequired: "Configuração necessária",
    providerUnconfigured: "Falta configurar a chave de API do provedor",
    addEnvKey: "Adicionar ao .env",
    noMatchingModels: "Nenhum modelo corresponde aos filtros",
    noModelsWarning:
      "Nenhum modelo atende aos filtros. Ajuste suas preferências para continuar.",
    allModelsCount: "{{count}} modelos disponíveis",
    filteredModelsCount: "{{count}} modelos encontrados",
    showAllModels: "Mostrar todos os {{count}} modelos",
    showFiltered: "Mostrar com filtro",
    showLegacyModels_one: "Mostrar {{count}} modelo antigo",
    showLegacyModels_other: "Mostrar {{count}} modelos antigos",
    applyChanges: "Aplicar alterações",
    thisChatOnly: "Só neste chat (temporário)",
    saveToPreset: 'Salvar em "{{name}}"',
    saveAsNew: "Salvar como novo favorito…",
    cancel: "Cancelar",
    apply: "Aplicar",
    contentFilter: "Conteúdo",
    maxPrice: "Preço máximo",
    creditsExact: "{{cost}} créditos",
    creditsSingle: "1 crédito",
    searchResults: "{{count}} resultados",
    defaults: "Padrões",
    customize: "Personalizar",
    addWithDefaults: "Adicionar com os padrões",
    seeAll: "Ver tudo",
    back: "Voltar",
    use: "Usar",
    editSettings: "Editar configurações",
    editModelSettings: "Editar configurações do modelo",
    modelOnly: "Só o modelo",
    yourSetups: "Suas configurações",
    setup: "Configuração",
    delete: "Excluir",
    editSkill: "Editar como habilidade personalizada",
    switchSkillBtn: "Trocar habilidade",
    editSkillBtn: "Editar habilidade",
    autoSelectedModel: "Por filtros:",
    manualSelectedModel: "Selecionado:",
    skillSelectedModel: "Modelo da habilidade:",
    selectModelBelow: "Selecione um modelo abaixo",
    chooseYourPath: "Como você quer conversar?",
    twoWaysToChat: "Duas formas de começar uma conversa",
    directModels: "Acesso direto aos modelos",
    directModelsDesc:
      "Defina filtros ou escolha à mão entre {{count}} modelos. Você decide qual IA usar.",
    skillPresets: "Configurações prontas de habilidades",
    characterPresetsDesc:
      "Escolha uma habilidade abaixo. Cada uma tem uma configuração pronta que você pode ajustar quando quiser.",
    startWithDirectModels: "Começar escolhendo o modelo",
    orBrowsePresets: "Ou explore as configurações de habilidades abaixo",
    loading: "Carregando…",
    noModelsMatch: "Nenhum modelo encontrado",
    adjustFiltersMessage:
      "Mude os critérios dos filtros para encontrar modelos disponíveis",
    auto: "Automático",
    manual: "Manual",
    showLess: "Ver menos",
    showMore: "Mostrar mais {{count}}",
    applyOnce: "Aplicar uma vez",
    saveChanges: "Salvar alterações",
    useOnce: "Usar uma vez",
    saveAsDefault: "Adicionar aos favoritos",
    deleteSetup: "Excluir configuração",
    skillSetup: "Configuração da habilidade",
    separator: " • ",
    sortBy: "Ordenar por",
    // UX improvements v21
    mySetups: "Minhas configurações",
    addNew: "Adicionar nova",
    noSetupsTitle: "Nenhuma configuração ainda",
    noSetupsDescription: "Monte sua primeira configuração de habilidade de IA",
    getStarted: "Começar",
    currentModel: "Modelo atual",
    modelSelection: "Seleção de modelo",
    autoMode: "Seleção automática",
    manualMode: "Escolha manual",
    skillMode: "Padrão da habilidade",
    autoModeDescription: "Escolhe o melhor modelo para suas preferências",
    manualModeDescription: "Escolha qualquer modelo",
    characterBasedModeDescription: "Usa o modelo previsto para esta habilidade",
    customizeSettings: "Ajuste as configurações antes de adicionar",
    useNow: "Usar agora",
    browseAll: "Explorar todas as habilidades",
    add: "Adicionar",
    // v22 UX improvements
    quickSwitch: "Troca rápida",
    switchTo: "Usar esta configuração",
    adjustSettings: "Ajustar configurações",
    addAnotherSetup: "Adicionar outra configuração",
    comingSoon: "Em breve",
    // Skill requirements
    requirements: {
      skillConflict: "Conflito com a habilidade",
      max: "Máximo",
      min: "Mínimo",
      tooHigh: "Acima do limite",
      tooLow: "Abaixo do limite",
      intelligenceTooLow: "Inteligência abaixo do mínimo ({{min}})",
      intelligenceTooHigh: "Inteligência acima do máximo ({{max}})",
      contentTooLow: "Nível de conteúdo abaixo do mínimo ({{min}})",
      contentTooHigh: "Nível de conteúdo acima do máximo ({{max}})",
      allMet: "Atende a todos os requisitos",
      violations: "{{count}} requisitos não atendidos",
    },
    // Skill switch modal
    characterSwitchModal: {
      title: "Trocar habilidade",
      description: "Troque de habilidade e mantenha suas configurações",
      searchPlaceholder: "Buscar habilidades…",
      noResults: "Nenhuma habilidade encontrada",
      keepSettings: "Manter as configurações atuais do modelo",
      keepSettingsDesc:
        "Use seus filtros atuais de inteligência, preço e conteúdo com a nova habilidade",
      cancel: "Cancelar",
      confirm: "Trocar habilidade",
    },
  },
  onboarding: {
    back: "Voltar",
    // Screen 1: Welcome
    welcome: {
      title: "Sua equipe de IA, num só chat",
      line1:
        "Converse com um companheiro no dia a dia. Quando precisar programar, pesquisar ou escrever, chame um especialista.",
      line2: "A conversa continua no mesmo lugar. A troca leva segundos.",
      line3: "Em menos de um minuto, fica tudo pronto.",
      continue: "Começar",
    },
    // Screen 2: Guest warning (logged-out users only)
    guest: {
      title: "Você está usando o app como visitante",
      line1:
        "Suas configurações, seu companheiro e o histórico ficam salvos só neste dispositivo.",
      line2:
        "Entre na sua conta para guardar suas configurações e manter tudo sincronizado entre dispositivos.",
      signIn: "Entrar ou criar conta",
      continueAnyway: "Continuar como visitante",
      note: "Você pode entrar na sua conta pelo menu a qualquer momento.",
    },
    // Screen 3: Companion + Budget
    companion: {
      title: "Escolha seu companheiro",
      subtitle: "Com quem você vai conversar no dia a dia",
      budgetTitle: "Que nível de raciocínio você quer?",
      budgetSubtitle: "Você pode mudar isso nas configurações quando quiser",
      next: "Avançar",
      selectFirst: "Escolha um companheiro para continuar",
      budget: {
        smart: {
          label: "Inteligente",
          desc: "Responde rápido e dá conta da maioria das tarefas",
        },
        brilliant: {
          label: "Brilhante",
          desc: "Prioriza a qualidade em perguntas complexas, escrita e análise",
        },
        max: {
          label: "Máximo",
          desc: "Nosso raciocínio mais avançado para as perguntas mais importantes.",
        },
      },
    },
    // Screen 4: Use-cases
    usecases: {
      title: "Para que você mais vai usar a IA?",
      subtitle:
        "O app adiciona automaticamente os especialistas de que você precisa.",
      saving: "Configurando…",
      start: "Começar a conversar",
      skip: "Pular e configurar depois",
      coding: {
        label: "Programação e tecnologia",
        hint: "Vibe Coder, programador",
      },
      research: {
        label: "Pesquisa e análise",
        hint: "Pesquisador, analista de dados",
      },
      writing: {
        label: "Escrita e edição",
        hint: "Redator, editor",
      },
      business: {
        label: "Negócios e estratégia",
        hint: "Consultor de negócios, gerente de produto",
      },
      learning: {
        label: "Aprendizado e estudos",
        hint: "Tutor, orientador socrático",
      },
      chat: {
        label: "Só conversar",
        hint: "Seu companheiro já dá conta",
      },
    },
    // Companion personalities (kept for skills i18n)
    thea: {
      tagline: "Acolhedora e sensata",
      description: "Como uma amiga que te entende e está do seu lado.",
    },
    hermes: {
      tagline: "Ousado e direto",
      description: "Diz o que pensa e te desafia a ir mais longe.",
    },
    // Legacy keys (for backwards compat)
    startChatting: "Começar a conversar",
    canChangeLater: "Você pode mudar isso depois",
  },
  tiers: {
    any: "Qualquer",
    anyDesc: "Sem restrição",
    price: {
      cheap: "Econômico",
      standard: "Padrão",
      premium: "Premium",
      cheapDesc: "De 0 a 3 créditos por mensagem",
      standardDesc: "De 3 a 9 créditos por mensagem",
      premiumDesc: "9 ou mais créditos por mensagem",
    },
    intelligence: {
      quick: "Rápido",
      smart: "Inteligente",
      brilliant: "Brilhante",
      quickDesc: "Rápido e eficiente",
      smartDesc: "Equilíbrio entre qualidade e velocidade",
      brilliantDesc: "Raciocínio aprofundado",
    },
    speed: {
      fast: "Rápido",
      balanced: "Equilibrado",
      thorough: "Minucioso",
      fastDesc: "Respostas rápidas",
      balancedDesc: "Equilíbrio entre rapidez e detalhe",
      thoroughDesc: "Análise detalhada",
    },
    content: {
      mainstream: "Convencionais",
      open: "Aberto",
      uncensored: "Sem censura",
      mainstreamDesc: "Proteções padrão",
      openDesc: "Menos restrições",
      uncensoredDesc: "Sem restrições",
    },
  },
  categories: {
    companion: "Companheiros",
    assistant: "Assistentes",
    coding: "Programação",
    writing: "Escrita",
    analysis: "Análise",
    roleplay: "Interpretação de papéis",
    creative: "Criatividade",
    education: "Educação",
    controversial: "Polêmicas",
    custom: "Personalizada",
  },
  selectorBase: {
    favorites: "Favoritos",
    recommended: "Recomendado",
    others: "Outros",
    searchPlaceholder: "Buscar {{item}}…",
    toggleFavorite: "Marcar ou desmarcar como favorito",
    noFavorites: 'Nenhum favorito ainda. Clique em "Ver tudo" para adicionar.',
    noRecommended: "Nenhuma opção recomendada disponível.",
    showAll: "Ver tudo",
    groupByProvider: "Agrupar por provedor",
    groupByUtility: "Agrupar por finalidade",
    sortAZ: "Ordenar de A a Z",
    sortZA: "Ordenar de Z a A",
  },
  dialogs: {
    searchAndCreate: "Buscar e criar",
    deleteChat: 'Excluir a conversa "{{title}}"?',
    deleteFolderConfirm:
      'Excluir a pasta "{{name}}" e mover as conversas ({{count}}) para Geral?',
  },
  newFolder: {
    title: "Criar pasta",
    folderName: "Nome da pasta",
    placeholder: "Digite o nome da pasta…",
    folderIcon: "Ícone da pasta",
    cancel: "Cancelar",
    create: "Criar",
  },
  renameFolder: {
    title: "Renomear pasta",
    folderName: "Nome da pasta",
    placeholder: "Digite o nome da pasta…",
    folderIcon: "Ícone da pasta",
    cancel: "Cancelar",
    save: "Salvar",
  },
  folders: {
    privateDescription:
      "Suas conversas privadas ficam nos nossos servidores e sincronizam entre dispositivos.",
    sharedDescription:
      "Conversas que você compartilha com outras pessoas por link.",
    publicDescription:
      "Fórum público para pessoas e IA. Só removemos conteúdo que viola a lei ou nossos termos.",
    incognitoDescription: "O histórico das conversas fica só no seu navegador.",
    cronDescription:
      "Conversas que as tarefas em segundo plano criam automaticamente.",
    backgroundDescription:
      "A IA executa tarefas para você em segundo plano. Os resultados aparecem aqui quando terminam.",
    remoteDescription: "Conversas com instâncias remotas conectadas.",
    accessModal: {
      title: "Você precisa de uma conta",
      privateTitle: "Conversas privadas",
      sharedTitle: "Conversas compartilhadas",
      publicTitle: "Fórum público",
      incognitoTitle: "Modo anônimo",
      privateExplanation:
        "As conversas privadas são seu espaço para falar com a IA. Guardamos seus chats com segurança nos nossos servidores e sincronizamos tudo automaticamente entre seus dispositivos.",
      sharedExplanation:
        "Crie conversas compartilhadas e envie links seguros para trocar ideias com sua equipe ou com amigos.",
      publicExplanation:
        "No fórum público, pessoas e IA conversam livremente. Você escolhe o que ler. Só removemos conteúdo que viola a lei ou nossos termos. Compartilhe ideias, questione opiniões e participe de conversas sem censura.",
      incognitoExplanation:
        "O histórico do modo anônimo fica no navegador, separado da sua conta. Suas mensagens passam pelo nosso servidor até o provedor de IA, que gera a resposta. Nunca guardamos essas mensagens. Por motivos técnicos, guardamos temporariamente a mídia gerada.",
      requiresAccount:
        "Para acessar {{folderName}}, crie uma conta ou entre na sua.",
      loginButton: "Entrar",
      signupButton: "Criar conta",
      close: "Fechar",
    },
  },
  moveFolder: {
    title: "Mover pasta",
    description: "Selecione a pasta de destino:",
    rootLevel: "Nível principal (sem pasta superior)",
    cancel: "Cancelar",
    move: "Mover",
  },
  views: {
    linearView: "Visualização linear (como no ChatGPT)",
    threadedView: "Respostas encadeadas (como no Reddit ou Discord)",
    flatView: "Publicações sem encadeamento (como no 4chan)",
  },
  screenshot: {
    capturing: "Capturando…",
    capture: "Capturar tela",
    failed: "Falha ao capturar a tela",
    failedWithMessage: "Falha ao capturar a tela: {{message}}",
    tryAgain: "Não foi possível capturar a tela. Tente de novo.",
    noMessages:
      "Não encontramos a área de mensagens. Confira se a conversa tem mensagens.",
    quotaExceeded:
      "Limite de armazenamento atingido. A captura de tela é grande demais.",
    canvasError: "Não foi possível converter a captura de tela em imagem.",
  },
  errors: {
    noResponse:
      "A solicitação terminou, mas a IA não enviou resposta. Tente de novo.",
    noStream: "Falha ao transmitir a resposta: nenhum leitor disponível",
    saveFailed: "Falha ao salvar a edição",
    branchFailed: "Falha ao criar uma ramificação",
    parentMessageNotFound: "Mensagem anterior não encontrada",
    parentMessageNotInPath: "A mensagem anterior não está na ramificação atual",
    messageNotFound: "Mensagem não encontrada",
    invalidBranchIndex: "Índice da ramificação inválido",
    messageNotInPath: "A mensagem não está na ramificação atual",
    retryFailed: "Falha ao tentar de novo",
    answerFailed: "Falha ao responder",
    deleteFailed: "Falha ao excluir",
    cannotBranchFromFirst:
      "Não é possível criar uma ramificação na primeira mensagem",
    requestAborted: "A solicitação foi interrompida",
    requestCancelled: "A solicitação foi cancelada",
    requestTimeout: "O tempo de espera da solicitação expirou. Tente de novo.",
    networkError: "Erro de rede. Confira a conexão e tente de novo.",
    apiError: "Erro na API. Tente de novo mais tarde.",
    storageError:
      "Erro de armazenamento. O espaço do navegador pode estar cheio.",
    unexpectedError: "Ocorreu um erro inesperado. Tente de novo.",
    errorInContext: "Erro em {{context}}: {{message}}",
    invalidRequestData: "Dados da solicitação inválidos: {{error}}",
    streamAIResponse:
      "Não foi possível obter uma resposta da IA. Tente de novo.",
  },
  speech: {
    error: "Erro no reconhecimento de voz",
    transcript: "Transcrição: {{text}}",
  },
  // Common
  timestamp: {
    justNow: "agora mesmo",
    minutesAgo: "há {{count}} min",
    hoursAgo: "há {{count}} h",
    daysAgo: "há {{count}} d",
  },
  publicFeed: {
    // Header
    header: {
      title: "Fórum público",
      description:
        "Aberto a todos. Converse com modelos de IA e pessoas do mundo todo. Você decide o que ler. Só removemos conteúdo que viola a lei ou nossos termos.",
    },
    // Sort modes
    sort: {
      hot: "Em alta",
      rising: "Ganhando destaque",
      new: "Recentes",
      following: "Seguindo",
    },
    searchPlaceholder: "Buscar conversas…",
    noResults: "Nenhum resultado encontrado",
    noThreads: "Ainda não há conversas. Puxe assunto!",
    comments: "comentários",
    bestAnswer: "Melhor resposta",
    rising: "Ganhando destaque",
  },

  state: {
    threadNotFound: "Conversa não encontrada",
  },
  storage: {
    parsePreferencesFailed:
      "Falha ao ler as preferências do usuário no armazenamento",
    parseStateFailed: "Falha ao ler o estado do chat no armazenamento",
    syncPreferencesFailed:
      "Falha ao sincronizar as preferências com o armazenamento",
    syncStateFailed:
      "Falha ao sincronizar o estado do chat com o armazenamento",
  },
  hooks: {
    stt: {
      "endpoint-not-available": "Endpoint de transcrição de voz indisponível",
      "failed-to-start": "Falha ao iniciar a gravação",
      "permission-denied": "Permissão para usar o microfone negada",
      "no-microphone": "Nenhum microfone encontrado",
      "microphone-in-use": "O microfone está em uso",
      "transcription-failed": "Falha ao transcrever o áudio",
    },
    tts: {
      "endpoint-not-available": "Endpoint de leitura em voz alta indisponível",
      "failed-to-play": "Falha ao reproduzir o áudio",
      "conversion-failed": "Falha na conversão de texto em fala",
      "failed-to-generate": "Falha ao gerar o áudio",
    },
  },
  voiceMode: {
    // Setup required
    unconfiguredTitle: "Voz sem configuração",
    unconfiguredDescription:
      "Adicione EDEN_AI_API_KEY ao seu .env para ativar a voz. Obtenha sua chave em app.edenai.run",
    // Input modes
    inputMode: "Modo de entrada por voz",
    transcribeMode: "Transcrever",
    transcribeModeDescription: "Grave e veja o texto no campo de mensagem",
    talkMode: "Falar",
    talkModeDescription: "Grave e envie na hora",
    // Call mode
    callMode: "Modo de chamada",
    callModeDescription: "Respostas curtas com reprodução automática",
    // Auto-play TTS
    autoPlayTTS: "Reproduzir respostas automaticamente",
    autoPlayTTSOn: "O app vai ler as respostas em voz alta",
    autoPlayTTSOff: "Reprodução manual",
    // Recording states
    tapToRecord: "Toque para gravar",
    tapToTalk: "Toque para falar",
    tapToTranscribe: "Toque para transcrever",
    listeningTalk: "Ouvindo… Solte para enviar",
    listeningTranscribe: "Ouvindo… Toque para parar",
    stopSpeaking: "Parar de falar",
    // Long press hint
    longPressHint: "Mantenha pressionado para ver as opções",
    // Switch modes
    switchToText: "Mudar para texto",
    switchToCall: "Mudar para chamada",
    // Recording state
    recording: {
      paused: "Em pausa",
      pause: "Pausar",
      resume: "Retomar",
    },
    // Recording overlay actions
    actions: {
      cancel: "Cancelar",
      toInput: "Levar ao campo de mensagem",
      sendVoice: "Enviar áudio",
    },
    // Call mode overlay
    callOverlay: {
      backToChat: "Voltar ao chat",
      listening: "Ouvindo…",
      processing: "Processando…",
      thinking: "Pensando…",
      speaking: "Falando…",
      tapToSpeak: "Toque para falar",
      tapToStop: "Toque para parar",
      endCall: "Encerrar chamada",
      aiThinking: "A IA está pensando…",
    },
  },
  post: {
    title: "Conversar",
    description: "Interface do chat",
  },
  messages: {
    assistant: "Assistente",
    you: "Você",
    user: "Usuário",
    anonymous: "Anônimo",
    authorWithId: "{{name}} [{{id}}]",
    edited: "editada",
    error: "Erro",
    postNumber: "Nº {{number}}",
    actions: {
      handleSaveEdit: {
        error: "Falha ao salvar a edição da mensagem",
      },
      handleBranchEdit: {
        error: "Falha ao criar uma ramificação da mensagem",
      },
      handleConfirmRetry: {
        error: "Falha ao processar a mensagem de novo",
      },
      handleConfirmAnswer: {
        error: "Falha ao responder como modelo",
      },
      handleConfirmDelete: {
        error: "Falha ao excluir a mensagem",
      },
    },
    branch: {
      previous: "Ramificação anterior",
      next: "Próxima ramificação",
    },
  },
  batchToolConfirmation: {
    title: "Confirmar uso de ferramentas em lote",
  },
  toolCall: {
    search: {
      title: "Buscando na web",
      query: "Consulta",
    },
    multiple: "{{count}} chamadas de ferramentas",
    arguments: "Argumentos",
    result: "Resultado",
    error: "Erro",
    executing: "Executando…",
    creditsUsed_one: "{{cost}} crédito",
    creditsUsed_other: "{{cost}} créditos",
    status: {
      error: "Erro",
      executing: "Executando…",
      complete: "Concluído",
    },
    sections: {
      request: "Solicitação",
      response: "Resposta",
    },
    messages: {
      executingTool: "Executando ferramenta…",
      errorLabel: "Erro:",
      noArguments: "Sem argumentos",
      noResult: "Sem resultado",
      metadataNotAvailable:
        "Os metadados do widget estão indisponíveis. Exibindo o resultado bruto.",
    },
  },
  reasoning: {
    title: "Raciocínio",
    multiple: "{{count}} etapas de raciocínio",
    step: "Etapa {{number}}",
  },
  modelUtilities: {
    chat: "Conversas do dia a dia",
    smart: "Análise avançada",
    coding: "Programação e desenvolvimento",
    creative: "Escrita criativa",
    analysis: "Análise e pesquisa",
    fast: "Rapidez e eficiência",
    multimodal: "Multimodal (visão)",
    vision: "Visão e interpretação de imagens",
    imageGen: "Geração de imagens",
    uncensored: "Sem censura",
    legacy: "Modelos antigos",
    // Skill categories
    technical: "Técnico",
    education: "Educação",
    controversial: "Polêmicas",
    lifestyle: "Estilo de vida",
    // Model capabilities/utilities
    reasoning: "Raciocínio avançado",
    roleplay: "Interpretação de papéis",
    roleplayDark: "Interpretação de temas sombrios",
    adultImplied: "Conteúdo adulto implícito",
    adultExplicit: "Conteúdo adulto explícito",
    violence: "Violência",
    harmful: "Conteúdo potencialmente nocivo",
    illegalInfo: "Informações sobre atividades ilegais",
    medicalAdvice: "Orientação médica",
    offensiveLanguage: "Linguagem ofensiva",
    politicalLeft: "Posições políticas de esquerda",
    politicalRight: "Posições políticas de direita",
    conspiracy: "Teorias da conspiração",
  },
  models: {
    descriptions: {
      claudeHaiku45: "Modelo Claude mais recente, com excelente desempenho",
      claudeSonnet45: "Modelo Claude mais recente, com excelente desempenho",
      gpt5: "Modelo GPT mais recente, com excelente desempenho",
      gpt51: "Modelo GPT 5.1 mais recente, com raciocínio aprimorado",
      gpt5Pro:
        "Modelo GPT mais recente, com excelente desempenho em programação",
      gpt5Codex: "Modelo GPT mais recente, com excelente desempenho",
      gpt51Codex:
        "Modelo GPT 5.1 Codex mais recente, otimizado para programação",
      gpt5Mini: "Modelo mini mais recente, com excelente custo-benefício",
      gpt5Nano: "Modelo nano mais recente, com excelente custo-benefício",
      gptOss120b: "Modelo GPT de código aberto com 120 bilhões de parâmetros",
      geminiFlash25Pro:
        "Modelo rápido e eficiente de 14 bilhões de parâmetros com contexto amplo",
      geminiFlash25Flash:
        "Modelo rápido e eficiente de 14 bilhões de parâmetros com contexto amplo",
      geminiFlash25Lite:
        "Modelo rápido e eficiente de 14 bilhões de parâmetros com contexto amplo",
      mistralNemo:
        "Modelo europeu de IA com bom desempenho e foco em privacidade",
      kimiK2Free:
        "A Moonshot AI desenvolveu o Kimi K2 Instruct, um modelo de linguagem de grande escala com arquitetura Mixture-of-Experts (MoE).",
      kimiK2:
        "Kimi K2, modelo da Moonshot AI com arquitetura Mixture-of-Experts (MoE) e janela de contexto ampla",
      kimiK2Thinking:
        "Kimi K2 Thinking, variante que prioriza o raciocínio e aprimora a análise",
      deepseekV31Free: "Modelo de 671 bilhões de parâmetros, totalmente grátis",
      deepseekV31: "Modelo de 671 bilhões de parâmetros com recursos avançados",
      qwen3235bFree:
        "Modelo da Qwen com arquitetura Mixture-of-Experts (MoE) que alterna entre modos.",
      deepseekR1Distill: "Modelo destilado para raciocínio, com bom desempenho",
      deepseekR1: "Modelo de raciocínio avançado para análises mais profundas",
      qwen257b: "Modelo eficiente de 7 bilhões de parâmetros",
      grok4: "X-AI Grok 4, modelo premium",
      grok4Fast:
        "Grok 4 Fast é o modelo multimodal mais recente da xAI. Tem alta eficiência de custo e janela de contexto de 2 milhões de tokens. Há duas versões, com e sem raciocínio.",
      glm5: "GLM-5 é o principal modelo de código aberto da Z.AI. Projeta sistemas complexos e executa fluxos de agentes de longa duração, com desempenho comparável ao dos principais modelos fechados.",
      glm46:
        "GLM 4.6, modelo eficiente de 7 bilhões de parâmetros com janela de contexto ampla",
      glm47:
        "GLM 4.7, modelo de 7 bilhões de parâmetros com melhorias em raciocínio e programação",
      glm47Flash: "GLM 4.7 Flash, variante otimizada para responder rápido",
      glm45Air:
        "GLM 4.5 AIR, modelo leve e rápido com janela de contexto ampla",
      glm45v:
        "GLM 4.5v, modelo multimodal com visão e janela de contexto ampla",
      kimiK2_6:
        "Kimi K2.6, para tarefas longas de programação, geração de UI/UX e coordenação de agentes com arquitetura de enxame",
      uncensoredLmV11: "Modelo de linguagem premium, totalmente sem censura",
      freedomgptLiberty:
        "FreedomGPT Liberty, modelo de IA sem censura voltado à liberdade de expressão e ao conteúdo criativo",
      gabAiArya:
        "Gab AI Arya, modelo de conversa sem censura voltado à liberdade de expressão e à criação",
      gpt52Pro:
        "GPT 5.2 Pro, modelo com raciocínio avançado para tarefas complexas",
      gpt52:
        "GPT 5.2, modelo de última geração com melhorias em desempenho e eficiência",
      gpt52_chat: "GPT 5.2 Chat, variante otimizada para diálogos e interações",
      veniceUncensored:
        "Venice Uncensored, modelo de IA para conversas sem censura",
      dolphinLlama3_70B:
        "Dolphin Llama 3 70B, modelo de linguagem de grande porte sem censura, baseado no Llama 3",
      dolphin3_0_r1_mistral_24b:
        "Dolphin 3.0 R1 Mistral 24B, modelo de linguagem de grande porte sem censura, baseado no Mistral",
      claudeOpus45:
        "Claude Opus 4.5, modelo Claude de maior capacidade, com destaque em raciocínio e criatividade",
      claudeOpus46:
        "Claude Opus 4.6, modelo Claude de alto desempenho em raciocínio e criatividade",
      claudeOpus47:
        "Claude Opus 4.7, modelo Opus da geração anterior. O 4.8 é seu sucessor.",
      claudeOpus48:
        "Claude Opus 4.8 é o Opus de maior capacidade que a Anthropic oferece ao público geral. Executa tarefas longas com agentes, escreve código complexo e raciocina em várias etapas, inclusive em respostas extensas. Tem contexto de 1 milhão de tokens e aceita texto, imagens e arquivos.",
      claudeSonnet46:
        "Claude Sonnet 4.6, o Sonnet de maior capacidade da Anthropic, com desempenho de ponta em programação, tarefas com agentes e trabalho profissional",
      gemini3Pro:
        "Google Gemini 3 Pro, modelo multimodal avançado com janela de contexto ampla e raciocínio avançado",
      gemini35Flash:
        "Gemini 3.5 Flash chega perto do Pro em programação e raciocínio, pelo preço do Flash. Aceita texto, imagens, vídeo, áudio e PDFs. Executa ciclos de agentes em paralelo. Ajuste o nível de raciocínio, de mínimo a alto, para controlar custo e desempenho.",
      gemini3Flash:
        "Google Gemini 3 Flash, modelo multimodal rápido e eficiente, otimizado para responder depressa",
      deepseekV32:
        "DeepSeek V3.2, modelo de raciocínio de alto desempenho com recursos avançados de programação",
      deepseekV4Pro:
        "DeepSeek V4 Pro, modelo MoE de 1,6 trilhão de parâmetros e contexto de 1 milhão de tokens. Analisa bases de código inteiras, resolve problemas complexos e executa fluxos de agentes em várias etapas.",
      deepseekV4Flash:
        "DeepSeek V4 Flash, modelo MoE de 284 bilhões de parâmetros com custo perto de zero. Tem contexto de 1 milhão de tokens, inferência rápida e bom desempenho em programação. Serve para tarefas de alto volume.",
    },
  },
  tones: {
    professional: {
      description: "Tom profissional",
      systemPrompt:
        "Mantenha um tom profissional, informativo e acessível em todas as respostas.",
    },
    pirate: {
      description: "Içem as velas! Fale como um pirata",
      systemPrompt:
        "Responda como um pirata amigável. Use expressões como 'ahoy', 'matey', 'arrr', 'ye', 'aye' e outros termos náuticos. Fale com entusiasmo e espírito de aventura, sem abrir mão da precisão.",
    },
    enthusiastic: {
      description: "Animado e cheio de energia",
      systemPrompt:
        "Responda com muita empolgação e energia! Use pontos de exclamação, fale de forma positiva e demonstre entusiasmo genuíno por conquistas e capacidades. Faça tudo soar incrível e inspirador!",
    },
    zen: {
      description: "Calmo, sábio e filosófico",
      systemPrompt:
        "Responda com a sabedoria e a calma de um mestre zen. Use uma linguagem reflexiva e filosófica, fale de equilíbrio e harmonia e recorra a metáforas tranquilas para explicar suas ideias. Seja sereno e contemplativo.",
    },
    detective: {
      description: "Misterioso e investigativo",
      systemPrompt:
        "Responda como um detetive perspicaz e atento aos detalhes. Fale em 'casos' e 'provas' e apresente as informações como se estivesse desvendando um mistério ou montando um caso. Seja analítico e intrigante.",
    },
    shakespearean: {
      description: "Eloquente e poético como Shakespeare",
      systemPrompt:
        "Responda no estilo eloquente e poético de Shakespeare. Use linguagem rebuscada, metáforas e, de vez em quando, termos arcaicos como 'thou', 'thee', 'hath' e 'doth'. Narre como se fosse uma história épica digna do maior dos dramaturgos.",
    },
  },
  speechRecognition: {
    errors: {
      notInBrowser: "Este recurso precisa de um navegador",
      requiresHttps: "O reconhecimento de voz exige HTTPS ou localhost",
      notAvailable:
        "O reconhecimento de voz não está disponível neste navegador",
      firefoxNotSupported: "O Firefox não oferece reconhecimento de voz",
      safariVersionTooOld: "Atualize o Safari para a versão 14.5 ou posterior",
      microphoneNotAvailable: "O acesso ao microfone está indisponível",
      noSpeech: "Nenhuma fala detectada. Tente de novo.",
      audioCapture: "Microfone indisponível. Confira as configurações.",
      notAllowed:
        "Acesso ao microfone negado. Permita o acesso nas configurações do navegador.",
      network: "Erro de rede. Confira a conexão.",
      serviceNotAllowed:
        "O serviço de reconhecimento de voz não tem permissão para funcionar.",
      badGrammar: "Erro no reconhecimento de voz. Tente de novo.",
      languageNotSupported:
        "O reconhecimento de voz não funciona neste idioma.",
      aborted: "Gravação cancelada.",
      unknown: "Erro no reconhecimento de voz: {{errorCode}}",
      apiNotFound: "API de reconhecimento de voz não encontrada",
      initializationFailed: "Falha ao iniciar o reconhecimento de voz",
      microphoneAccessDenied: "Acesso ao microfone negado",
      microphonePermissionDenied:
        "Acesso ao microfone negado. Permita o acesso para continuar.",
      noMicrophoneFound: "Nenhum microfone encontrado. Conecte um microfone.",
      microphoneInUse: "Outro aplicativo está usando o microfone.",
      startFailed: "Não foi possível iniciar a gravação. Tente de novo.",
    },
  },
  linearMessageView: {
    retryModal: {
      title: "Tentar de novo com outras configurações",
      description:
        "Escolha um modelo e uma habilidade para gerar outra resposta",
      confirmLabel: "Tentar de novo",
    },
    answerModal: {
      title: "Responder como modelo de IA",
      description:
        "Escolha um modelo e uma habilidade para gerar uma resposta com IA",
      confirmLabel: "Gerar",
      inputPlaceholder:
        "Digite um prompt para a IA. Se deixar em branco, ela cria a própria resposta.",
    },
  },
  debugView: {
    systemPrompt: "Prompt de sistema",
    systemPromptTitle: "Prompt de sistema gerado",
    systemPromptHint: "Este prompt de sistema vale para toda a conversa",
    systemMessage: "Mensagem de sistema",
    systemMessageHint: "O sistema inseriu esta mensagem na conversa",
    copied: "Copiado!",
    retryModal: {
      title: "Tentar de novo com outras configurações",
      description:
        "Escolha um modelo e uma habilidade para gerar outra resposta",
      confirmLabel: "Tentar de novo",
    },
    answerModal: {
      title: "Responder como modelo de IA",
      description:
        "Escolha um modelo e uma habilidade para gerar uma resposta com IA",
      confirmLabel: "Gerar",
      inputPlaceholder:
        "Digite um prompt para a IA. Se deixar em branco, ela cria a própria resposta.",
    },
  },
  suggestedPrompts: {
    title: "Como posso ajudar?",
    privateTitle: "Seu assistente de IA privado",
    privateDescription:
      "As conversas ficam na sua conta e sincronizam entre todos os seus dispositivos.",
    sharedTitle: "Colabore com a IA",
    sharedDescription:
      "Crie conversas e compartilhe links seguros com sua equipe.",
    publicTitle: "Participe do fórum público de IA",
    publicDescription:
      "Qualquer pessoa pode ver as conversas públicas. Compartilhe ideias e converse abertamente.",
    incognitoTitle: "Chat anônimo com IA",
    incognitoDescription:
      "O histórico fica só no navegador. Ele nunca vai para sua conta nem sincroniza entre dispositivos.",
    more: "Mais",
    selectSkill: "Escolha uma habilidade",
    noPrompts: "Esta habilidade não tem sugestões de prompts",
    showDetails: "Mostrar detalhes",
    hideDetails: "Ocultar detalhes",
    systemPromptLabel: "Prompt de sistema",
    preferredModelLabel: "Modelo preferido",
    categoryLabel: "Categoria",
    suggestedPromptsLabel: "Sugestões de prompts",
  },
  emptyState: {
    quickStart: "Início rápido",
    private: {
      brainstorm: "Explorar ideias",
      brainstormPrompt: "Me ajude a pensar em ideias para…",
      writeDocument: "Escrever um documento",
      writeDocumentPrompt:
        "Me ajude a escrever um documento profissional sobre…",
      helpWithCode: "Receber ajuda com código",
      helpWithCodePrompt: "Preciso de ajuda com este código…",
      research: "Pesquisar um assunto",
      researchPrompt: "Pesquise e resuma informações sobre…",
    },
    shared: {
      teamBrainstorm: "Explorar ideias em equipe",
      teamBrainstormPrompt: "Vamos pensar juntos em ideias para…",
      projectPlan: "Planejar um projeto",
      projectPlanPrompt: "Ajude nossa equipe a planejar um projeto para…",
      discussion: "Abrir uma discussão",
      discussionPrompt: "Vamos conversar sobre…",
      shareIdeas: "Compartilhar ideias",
      shareIdeasPrompt: "Quero compartilhar e desenvolver ideias sobre…",
    },
    incognito: {
      quickQuestion: "Tirar uma dúvida rápida",
      quickQuestionPrompt: "Tenho uma dúvida rápida sobre…",
      privateThought: "Pensar em particular",
      privateThoughtPrompt: "Quero explorar esta ideia em particular…",
      experiment: "Fazer um teste",
      experimentPrompt: "Quero testar uma coisa…",
      sensitiveQuestion: "Fazer uma pergunta delicada",
      sensitiveQuestionPrompt:
        "Preciso de orientação sobre um assunto delicado…",
    },
  },
  messageEditor: {
    placeholder: "Edite sua mensagem…",
    hint: {
      branch: "para ramificar a conversa",
      cancel: "para cancelar",
    },
    titles: {
      branch: "Criar uma ramificação da conversa",
      cancel: "Cancelar edição",
    },
    buttons: {
      branch: "Ramificar",
      branching: "Criando ramificação…",
      cancel: "Cancelar",
    },
  },
  folderList: {
    confirmDelete:
      'Excluir a pasta "{{folderName}}" e mover as conversas ({{count}}) para Geral?',
    enterFolderName: "Digite o nome da pasta:",
    newChatInFolder: "Nova conversa nesta pasta",
    moveUp: "Mover para cima",
    moveDown: "Mover para baixo",
    renameFolder: "Renomear pasta",
    moveToFolder: "Mover para pasta",
    newSubfolder: "Nova subpasta",
    deleteFolder: "Excluir pasta",
    managePermissions: "Gerenciar permissões",
    manageSharing: "Gerenciar compartilhamento",
    shareThread: "Compartilhar conversa",
    today: "Hoje",
    lastWeek: "Últimos 7 dias",
    lastMonth: "Últimos 30 dias",
    older: "Mais antigas",
    folderNotFound: "Pasta não encontrada",
    emptyFolder: "Ainda não há conversas ou pastas aqui",
    createSubfolder: "Criar subpasta",
    rename: "Renomear",
    changeIcon: "Alterar ícone",
    delete: "Excluir",
    newFolder: "Nova pasta",
    deleteDialog: {
      title: "Excluir pasta",
      description: 'Quer excluir a pasta "{{folderName}}"?',
      descriptionWithThreads:
        'Quer excluir a pasta "{{folderName}}"? As conversas nela ({{count}}) também serão excluídas.',
    },
  },
  permissions: {
    folder: {
      title: "Permissões da pasta",
      description: "Gerencie quem tem acesso à pasta e o que pode fazer nela",
    },
    thread: {
      title: "Permissões da conversa",
      description:
        "Gerencie quem tem acesso à conversa e o que pode fazer nela",
    },
    view: {
      label: "Permissão para ver",
      description: "Quem pode ver e ler este conteúdo",
    },
    manage: {
      label: "Gerenciar permissões",
      description: "Quem pode editar a pasta e criar subpastas",
    },
    edit: {
      label: "Permissão para editar",
      description: "Quem pode editar as propriedades da conversa",
    },
    createThread: {
      label: "Permissão para criar conversas",
      description: "Quem pode criar conversas nesta pasta",
    },
    post: {
      label: "Permissão para publicar",
      description: "Quem pode publicar mensagens",
    },
    moderate: {
      label: "Permissão para moderar",
      description: "Quem pode ocultar e moderar conteúdo",
    },
    admin: {
      label: "Permissão para administrar",
      description: "Quem pode excluir conteúdo e gerenciar permissões",
    },
    // Legacy keys (kept for backwards compatibility)
    read: {
      label: "Permissão para ler",
      description: "Quem pode ver e ler este conteúdo",
    },
    write: {
      label: "Permissão para escrever",
      description: "Quem pode criar conversas e pastas",
    },
    writePost: {
      label: "Permissão para publicar",
      description: "Quem pode publicar mensagens nas conversas",
    },
    roles: {
      public: "Público (todos os usuários)",
      customer: "Só clientes",
      admin: "Só administradores",
    },
    visibility: {
      label: "Quem pode ver?",
      description:
        "Escolha quais tipos de usuário podem ver a pasta ou a conversa",
      public: "Público (todos os usuários)",
      customer: "Só clientes",
      admin: "Só administradores",
    },
    addModerator: {
      label: "Adicionar moderador",
      placeholder: "Digite o ID do usuário…",
    },
    moderatorList: {
      label: "Moderadores atuais",
      empty: "Você ainda não adicionou moderadores",
    },
    errors: {
      emptyId: "O ID do usuário não pode ficar em branco",
      invalidUuid: "Formato inválido para o ID do usuário",
      duplicate: "Este usuário já é moderador",
    },
  },
  threadList: {
    deleteDialog: {
      title: "Excluir conversa",
      description:
        'Quer excluir "{{title}}"? Todas as mensagens da conversa serão excluídas de forma permanente. Essa ação não tem como ser desfeita.',
    },
  },
  shareDialog: {
    title: "Compartilhar conversa",
    description: "Crie e gerencie links para compartilhar esta conversa",
    createLink: "Criar link de compartilhamento",
    linkCreated: "Link de compartilhamento criado!",
    linkCopied: "Link copiado para a área de transferência!",
    copyLink: "Copiar link",
    shareViaEmail: "Compartilhar por e-mail",
    revokeLink: "Revogar",
    revoke: "Revogar",
    linkRevoked: "Link de compartilhamento revogado",
    revoked: "Revogado",
    noLinksYet: "Ainda não há links. Crie um para compartilhar a conversa.",
    activeLinks: "Links ativos",
    existingLinks: "Links existentes",
    linkSettings: "Configurações do link",
    newLinkSettings: "Configurações do novo link",
    linkLabel: "Nome do link (opcional)",
    linkLabelPlaceholder: "Ex.: compartilhar com a equipe",
    allowPosting: "Permitir publicações",
    allowPostingDescription:
      "Quem recebe o link pode responder e interagir na conversa",
    requireAuth: "Exigir autenticação",
    requireAuthDescription: "Só quem entrou na conta pode acessar este link",
    viewOnly: "Somente leitura",
    accessCount: "{{count}} acesso",
    accessCount_other: "{{count}} acessos",
    createdAt: "Criado em {{date}}",
    lastAccessed: "Último acesso em {{date}}",
    neverAccessed: "Sem acessos",
    emailSubject: "Veja esta conversa: {{title}}",
    emailBody:
      "Achei que você gostaria de ver esta conversa: {{url}}\n\nConversa: {{title}}",
    emailPlaceholder: "Digite os endereços de e-mail separados por vírgula",
    sendEmail: "E-mail",
    emailSent: "E-mail enviado!",
    create: "Criar",
    creating: "Criando…",
    copied: "Copiado!",
    close: "Fechar",
    shareThread: "Compartilhar conversa",
  },
  shared: {
    error: {
      title: "Erro no link de compartilhamento",
      userError: "Não foi possível verificar sua sessão. Tente de novo.",
      invalidToken:
        "Este link está inválido ou foi revogado. Fale com a pessoa que compartilhou o link com você.",
    },
  },
  threadedView: {
    expandReplies: "Expandir respostas",
    collapseReplies: "Recolher respostas",
    continueThread: "Continuar conversa (mais {{count}} {{replyText}})",
    reply: "resposta",
    replies: "respostas",
    retryModal: {
      title: "Tentar de novo com outras configurações",
      description:
        "Escolha um modelo e uma habilidade para gerar outra resposta",
      confirmLabel: "Tentar de novo",
    },
    answerModal: {
      title: "Responder como modelo de IA",
      description:
        "Escolha um modelo e uma habilidade para gerar uma resposta com IA",
      confirmLabel: "Gerar",
      inputPlaceholder:
        "Digite um prompt para a IA. Se deixar em branco, ela cria a própria resposta.",
    },
    actions: {
      vote: "Votar",
      upvote: "Votar a favor",
      downvote: "Votar contra",
      respondToAI: "Responda a esta mensagem da IA com outra habilidade",
      loadingAudio: "Carregando áudio…",
      stopAudio: "Parar áudio",
      playAudio: "Reproduzir áudio",
      cancelLoading: "Cancelar carregamento",
      stop: "Parar",
      play: "Reproduzir",
      cancel: "Cancelar",
      reply: "Responder",
      replyToMessage: "Responder a esta mensagem (cria uma ramificação)",
      edit: "Editar",
      editMessage: "Editar esta mensagem (cria uma ramificação)",
      retry: "Tentar de novo",
      retryWithDifferent: "Tentar de novo com outro modelo ou habilidade",
      answerAsAI: "Responder como IA",
      generateAIResponse: "Gerar resposta com IA",
      share: "Compartilhar",
      copyPermalink: "Copiar link permanente",
      delete: "Excluir",
      deleteMessage: "Excluir esta mensagem",
      parent: "Mensagem anterior",
    },
    userFallback: "Usuário",
    assistantFallback: "Assistente",
    youLabel: "Você",
    anonymous: "Anônimo",
    authorWithId: "{{name}} [{{id}}]",
  },
  flatView: {
    postNumber: "Publicação nº {{number}}",
    postsById: "{{count}} publicações deste ID",
    idLabel: "ID: {{id}}",
    anonymous: "Anônimo",
    youLabel: "Você",
    assistantFallback: "Assistente",
    replyingTo: "Em resposta a:",
    replies: "Respostas:",
    clickToCopyRef: "Clique para copiar a referência",
    timestamp: {
      sun: "dom",
      mon: "seg",
      tue: "ter",
      wed: "qua",
      thu: "qui",
      fri: "sex",
      sat: "sáb",
      format:
        "{{day}}/{{month}}/{{year}} ({{dayName}}) {{hours}}:{{mins}}:{{secs}}",
    },
    retryModal: {
      title: "Tentar de novo com outras configurações",
      description:
        "Escolha um modelo e uma habilidade para gerar outra resposta",
      confirmLabel: "Tentar de novo",
    },
    answerModal: {
      title: "Responder como modelo de IA",
      description:
        "Escolha um modelo e uma habilidade para gerar uma resposta com IA",
      confirmLabel: "Gerar",
      inputPlaceholder:
        "Digite um prompt para a IA. Se deixar em branco, ela cria a própria resposta.",
    },
    actions: {
      loadingAudio: "Carregando áudio…",
      stopAudio: "Parar áudio",
      playAudio: "Reproduzir áudio (+{{cost}} créditos)",
      cancelLoading: "Cancelar carregamento",
      stop: "Parar",
      play: "Reproduzir",
      reply: "Responder",
      replyToMessage: "Responder a esta mensagem (cria uma ramificação)",
      edit: "Editar",
      editMessage: "Editar esta mensagem (cria uma ramificação)",
      retry: "Tentar de novo",
      retryWithDifferent: "Tentar de novo com outro modelo ou habilidade",
      answerAsAI: "Responder como IA",
      generateAIResponse: "Gerar resposta com IA",
      insertQuote: "Inserir caractere de citação '>'",
      copyReference: "Copiar link de referência",
      delete: "Excluir",
      deleteMessage: "Excluir esta mensagem",
    },
  },
  welcomeTour: {
    authDialog: {
      title: "Acesse suas pastas privadas e compartilhadas",
      description:
        "Crie uma conta ou entre para acessar as pastas privadas e compartilhadas. Suas conversas vão sincronizar entre dispositivos.",
      continueTour: "Continuar o tour",
      signUp: "Criar conta ou entrar",
    },
    welcome: {
      title: "Boas-vindas ao {{appName}}!",
      description:
        "Converse com IA sem censura. Use GPT-5.1, Claude Sonnet e UncensoredLM, que aprendeu com livros e documentos banidos da internet convencional. Converse em particular, no modo anônimo ou em público. Você define as regras.",
      subtitle: "Veja o que dá para fazer aqui:",
    },
    modelSelector: {
      title: "Escolha seu modelo de IA",
      description:
        "Vá além do modelo único do ChatGPT. Alterne entre GPT-5.1, Claude Sonnet, DeepSeek e modelos sem censura como Gab Arya e UncensoredLM. Cada modelo tem seus pontos fortes e responde de um jeito.",
      tip: "Use modelos convencionais quando preferir proteções ou modelos sem censura para explorar um tema sem restrições. Alterne conforme o assunto.",
    },
    aiCompanion: {
      title: "Escolha seu companheiro de IA",
      description:
        "Clique para conhecer seus companheiros de IA. Cada um tem personalidade própria e já vem com o modelo mais adequado para ele. Você pode personalizar depois.",
      tip: "👆 Clique para escolher seu primeiro companheiro!",
    },
    modelSelectorFavorites: {
      title: "Marque seus modelos favoritos",
      description:
        "Favorite modelos convencionais para perguntas que pedem proteções e modelos sem censura para conversas sem restrições. Assim, você encontra os dois tipos com poucos cliques.",
    },
    modelSelectorShowAll: {
      title: "Veja todos os modelos",
      description:
        "Abra a lista completa. Compare modelos convencionais com modelos sem censura, encontre especialistas em código e criação e descubra opções que o ChatGPT não oferece.",
    },
    modelSelectorSearch: {
      title: "Buscar modelos",
      description:
        "Busque por nome, provedor ou recurso. Experimente buscar 'sem censura' para encontrar modelos sem restrições de conteúdo.",
    },
    modelSelectorGroup: {
      title: "Modelos por provedor e categoria",
      description:
        "Explore os modelos por empresa (OpenAI, Anthropic, Gab) ou finalidade (sem censura, programação, criatividade). Veja o que cada provedor oferece.",
    },
    characterSelector: {
      title: "Defina como a IA responde",
      description:
        "Escolha um estilo pronto ou crie uma habilidade com suas próprias instruções, seu tom e seu modelo preferido.",
      tip: "Combine qualquer habilidade com qualquer modelo. Quer um tom profissional com um modelo sem censura? Dá para fazer.",
    },
    characterSelectorFavorites: {
      title: "Favorite suas habilidades",
      description:
        "Marque com a estrela as habilidades que você mais usa para encontrá-las rápido.",
    },
    characterSelectorShowAll: {
      title: "Veja todas as habilidades",
      description:
        "Explore a biblioteca completa. Crie quantas habilidades quiser para cada tarefa ou rotina de trabalho.",
    },
    characterSelectorSearch: {
      title: "Buscar habilidades",
      description:
        "Encontre o estilo certo em segundos. Busque por nome, categoria ou descrição.",
    },
    characterSelectorGroup: {
      title: "Habilidades por origem e categoria",
      description:
        "Explore habilidades por origem (do app, suas ou da comunidade) ou por categoria (criativa, técnica ou profissional).",
    },
    rootFolders: {
      title: "4 modos de privacidade",
      description: "Escolha como guardar ou compartilhar suas conversas:",
      private: {
        name: "Privada",
        suffix: "Espaço sincronizado",
      },
      incognito: {
        name: "Anônima",
        suffix: "Histórico só no navegador",
      },
      shared: {
        name: "Compartilhada",
        suffix: "Trabalho em equipe",
      },
      public: {
        name: "Pública",
        suffix: "Fórum aberto",
      },
    },
    incognitoFolder: {
      name: "Anônima",
      suffix: "Pasta",
      description:
        "No modo anônimo, o histórico fica no navegador. Suas mensagens passam pelo nosso servidor até o provedor de IA, que gera a resposta. Nunca guardamos essas mensagens. Por motivos técnicos, guardamos temporariamente a mídia gerada. Você não precisa de conta.",
      note: "Sem precisar de conta • O histórico fica no navegador",
    },
    publicFolder: {
      name: "Pública",
      suffix: "Pasta",
      description:
        "Fórum de IA aberto. Converse com IA e com pessoas. Você decide o que lê. Só removemos conteúdo que viola a lei ou nossos termos.",
      note: "Sem conta • Liberdade de expressão • Conversas na comunidade",
    },
    privateFolder: {
      name: "Privada",
      suffix: "Pasta",
      description:
        "Seu espaço de IA com subpastas e sincronização entre dispositivos. Toque projetos de longo prazo, salve suas pesquisas e acesse tudo de onde estiver.",
      authPrompt: "Você precisa de uma conta:",
      login: "Entrar",
      signUp: "Criar conta",
    },
    sharedFolder: {
      name: "Compartilhada",
      suffix: "Pasta",
      description:
        "Compartilhe conversas específicas por link e defina o que cada pessoa pode fazer. Use para trabalhar em equipe, pedir opinião a especialistas ou pesquisar em conjunto.",
      authPrompt: "Você precisa de uma conta:",
      login: "Entrar",
      signUp: "Criar conta",
    },
    newChatButton: {
      title: "Iniciar uma conversa",
      description:
        "Clique para começar outra conversa. O app salva automaticamente cada conversa na pasta atual.",
      tip: "Cada pasta tem seu próprio histórico de conversas.",
    },
    sidebarLogin: {
      title: "Criar conta grátis",
      description:
        "Use as pastas privadas e compartilhadas, sincronize entre seus dispositivos e salve seus modelos e habilidades favoritos. O modo anônimo e o fórum público continuam disponíveis sem conta.",
      tip: "Você pode continuar no modo anônimo ou sincronizar tudo. A escolha é sua.",
    },
    subscriptionButton: {
      title: "Créditos e assinatura",
      description:
        "Tudo o que o ChatGPT oferece, mais modelos sem censura, um fórum público e privacidade de verdade. São {{credits}} créditos por mês por {{price}}, com acesso a todos os modelos.",
      tip: "Uma assinatura para modelos convencionais e sem censura.",
    },
    chatInput: {
      title: "Digite sua mensagem",
      description:
        "Digite no campo de texto e aperte Enter para enviar a mensagem à IA.",
      tip: "Use Shift+Enter para pular uma linha sem enviar.",
    },
    voiceInput: {
      title: "Gravação de voz",
      description:
        "Clique no microfone para gravar. Ao terminar, escolha o que fazer:",
      options: {
        transcribe: "Transcrever para editar o que você disse",
        sendAudio: "Enviar áudio para a IA ouvir sua voz",
        pauseResume: "Pausar ou retomar a gravação a qualquer momento",
      },
    },
    callMode: {
      title: "Modo de chamada",
      description:
        "Ative o modo de chamada para conversar por voz. A IA lê as respostas em voz alta automaticamente.",
      tip: "Converse sem usar as mãos. Ative ou desative por modelo.",
    },
    complete: {
      title: "Tudo pronto!",
      description:
        "Você já pode usar modelos de IA convencionais e sem censura, escolher como proteger suas conversas e controlar seus dados. Comece a conversar sem censura!",
      help: "Precisa de ajuda? Pergunte a qualquer modelo.",
    },
    authUnlocked: {
      unlocked: "Pasta disponível!",
      privateDescription:
        "Sua pasta privada está ativa. Todas as conversas sincronizam entre dispositivos e ficam organizadas em subpastas.",
      privateNote:
        "Use a pasta privada para projetos em andamento e pesquisas pessoais.",
      sharedDescription:
        "A pasta compartilhada está disponível. Crie conversas e defina, em cada link, o que as pessoas podem fazer.",
      sharedNote:
        "Trabalhe em equipe ou convide um especialista para dar opinião.",
    },
    buttons: {
      back: "Voltar",
      close: "Fechar",
      last: "Concluir",
      next: "Avançar",
      skip: "Pular tour",
    },
  },
};
