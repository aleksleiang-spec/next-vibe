import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    threads: "Conversas",
    folders: "Pastas",
    files: "Arquivos",
    messages: "Mensagens",
    characters: "Habilidades",
    memories: "Memórias",
    favorites: "Favoritos",
    credits: "Créditos",
    balance: "Saldo",
    permissions: "Permissões",
    hotkey: "Atalho",
    cli: "CLI",
    speech: "Voz",
    sharing: "Compartilhamento",
    settings: "Configurações",
  },
  config: {
    appName: "unbottled.ai",
    folders: {
      private: "Privado",
      shared: "Compartilhado",
      public: "Público",
      incognito: "Anônimo",
      background: "Segundo plano",
      remote: "Remoto",
    },
    foldersShort: {
      private: "Privado",
      shared: "Compartilhado",
      public: "Público",
      incognito: "Anônimo",
      background: "Segundo plano",
      remote: "Remoto",
    },
  },
  enums: {
    role: {
      user: "Usuário",
      assistant: "Assistente",
      system: "Sistema",
      tool: "Ferramenta",
      error: "Erro",
    },
    threadModerationStatus: {
      visible: "Visível",
      underReview: "Em análise",
      removed: "Removido",
    },
    threadReportReason: {
      spam: "Spam",
      illegal: "Conteúdo ilegal",
      abuse: "Abuso ou assédio",
      csamFlag: "Risco à segurança de menores",
      other: "Outro",
    },
    threadModerationAction: {
      dismiss: "Descartar denúncias (restaurar conteúdo)",
      remove: "Remover conteúdo",
      banAuthor: "Remover conteúdo e banir o autor",
    },
    threadStatus: {
      active: "Ativo",
      archived: "Arquivado",
      deleted: "Excluído",
    },
    viewMode: {
      linear: "Linear",
      threaded: "Em árvore",
      flat: "Em lista",
      debug: "Depuração",
    },
  },
  components: {
    sidebar: {
      login: "Entrar",
      logout: "Sair",
      footer: {
        account: "Conta",
        profile: "Perfil",
        balance: "Saldo",
        buy: "Comprar",
        freeCreditsLeft: "Créditos grátis",
      },
    },
    credits: {
      credit: "{{count}} crédito",
      credits: "{{count}} créditos",
    },
    navigation: {
      subscription: "Assinatura e créditos",
      referral: "Programa de indicações",
      help: "Ajuda",
      about: "Sobre",
    },
    confirmations: {
      deleteMessage: "Quer excluir esta mensagem?",
    },
    welcomeTour: {
      authDialog: {
        title: "Acesse pastas privadas e compartilhadas",
        description:
          "Crie uma conta ou entre para acessar pastas privadas e compartilhadas. Suas conversas ficam sincronizadas entre dispositivos.",
        continueTour: "Continuar o tour",
        signUp: "Criar conta ou entrar",
      },
      buttons: {
        back: "Voltar",
        close: "Fechar",
        last: "Concluir",
        next: "Avançar",
        skip: "Pular",
      },
      welcome: {
        title: "Boas-vindas ao {{appName}}!",
        description:
          "Converse com {{modelCount}} modelos de IA e escolha como filtrar o conteúdo. A plataforma prioriza a privacidade e a liberdade de expressão.",
        subtitle: "Veja em poucos passos como começar.",
      },
      aiCompanion: {
        title: "Escolha com qual IA conversar",
        description:
          "Você tem {{modelCount}} modelos de IA à disposição, entre opções populares, de código aberto e sem censura.",
        tip: "Abra a lista de modelos e escolha com qual conversar.",
      },
      rootFolders: {
        title: "Suas pastas de conversas",
        description:
          "Organize suas conversas em pastas com diferentes níveis de privacidade.",
        private: {
          name: "Privado",
          suffix: "(só você pode ver)",
        },
        incognito: {
          name: "Anônimo",
          suffix: "(sem salvar histórico)",
        },
        shared: {
          name: "Compartilhado",
          suffix: "(para colaborar com outras pessoas)",
        },
        public: {
          name: "Público",
          suffix: "(visível para todo mundo)",
        },
      },
      privateFolder: {
        name: "Privado",
        suffix: "Pasta",
        description:
          "Só você vê suas conversas privadas. Use essa pasta para assuntos delicados.",
      },
      incognitoFolder: {
        name: "Anônimo",
        suffix: "Pasta",
        description:
          "Converse sem guardar o histórico no servidor. As mensagens ficam no navegador até você apagá-las.",
        note: "Durante sessões anônimas, não guardamos dados nos nossos servidores. Por motivos técnicos, guardamos temporariamente as mídias geradas.",
      },
      sharedFolder: {
        name: "Compartilhado",
        suffix: "Pasta",
        description:
          "Compartilhe o acesso à pasta com as pessoas com quem você quer colaborar.",
      },
      publicFolder: {
        name: "Público",
        suffix: "Pasta",
        description:
          "Publique suas conversas com IA. Outras pessoas podem ler e criar ramificações a partir delas.",
        note: "Qualquer pessoa e os mecanismos de busca podem ver tudo na pasta de conversas públicas.",
      },
      newChatButton: {
        title: "Comece uma conversa",
        description:
          "Use este botão para começar uma conversa em qualquer pasta.",
      },
      sidebarLogin: {
        title: "Entre para acessar mais recursos",
        description:
          "Crie uma conta grátis para usar pastas privadas e compartilhadas, sincronizar seu histórico entre dispositivos e permitir que a IA se lembre de informações sobre você.",
        tip: "Criar conta é grátis!",
      },
      subscriptionButton: {
        title: "Créditos e assinatura",
        description:
          "Assine por {{price}} por mês e receba {{credits}} créditos mensais. Contas grátis recebem {{freeCredits}} créditos por mês, ou {{freeCreditsMax}} com a newsletter.",
      },
      chatInput: {
        title: "Digite sua mensagem",
        description:
          "Escreva sua mensagem e pressione Enter ou clique em Enviar para conversar com a IA.",
        tip: "Use Shift+Enter para pular linha. Você também pode anexar arquivos e imagens.",
      },
      voiceInput: {
        title: "Entrada por voz",
        description: "Use o microfone para falar com a IA.",
        options: {
          transcribe: "Transcrever fala em texto",
          sendAudio: "Enviar áudio diretamente à IA",
          pauseResume: "Pausar e retomar a gravação",
        },
      },
      callMode: {
        title: "Modo chamada",
        description:
          "Ative o modo chamada para conversar por voz, sem usar as mãos, com respostas da IA em tempo real.",
        tip: "Use quando estiver em movimento ou preferir falar a digitar.",
      },
      complete: {
        title: "Tudo pronto!",
        description: "Você terminou o tour. Já pode conversar com a IA.",
        help: "Precisa de ajuda? Clique no ponto de interrogação da barra lateral a qualquer momento.",
      },
      authUnlocked: {
        unlocked: "Acesso liberado!",
        privateDescription:
          "Sua pasta privada já está disponível. Só você vê as conversas que ficam nela.",
        privateNote:
          "Suas conversas privadas ficam sincronizadas automaticamente entre todos os seus dispositivos.",
        sharedDescription:
          "Sua pasta compartilhada já está disponível. Convide outras pessoas para conversar com a IA em conjunto.",
        sharedNote:
          "Você escolhe quem pode acessar suas pastas e conversas compartilhadas.",
      },
    },
  },
  selector: {
    loading: "Carregando...",
    best: "Melhor opção",
    free: "GRÁTIS",
    creditsSingle: "1 crédito",
    creditsExact: "{{cost}} créditos",
    modelOnly: "Só o modelo",
    editModelSettings: "Editar configurações do modelo",
    editSettings: "Editar configurações",
    switchSkill: "Trocar habilidade",
    editSkill: "Editar habilidade",
    delete: "Excluir",
    autoSelectedModel: "POR FILTROS",
    manualSelectedModel: "SELEÇÃO MANUAL",
    intelligence: "Inteligência",
    contentFilter: "Conteúdo",
    maxPrice: "Preço máximo",
    modelSelection: "Seleção de modelo",
    autoModeDescription:
      "A seleção usa seus filtros para escolher o modelo mais adequado.",
    manualModeDescription: "Escolha um modelo específico manualmente.",
    autoMode: "Por filtros",
    manualMode: "Manual",
    allModelsCount: "Todos os {{count}} modelos",
    filteredModelsCount: "{{count}} modelos correspondem aos filtros",
    showFiltered: "Mostrar filtrados",
    showAllModels: "Mostrar todos os modelos",
    showLess: "Mostrar menos",
    showMore: "Mostrar mais {{remaining}}",
    showLegacyModels_one: "Mostrar {{count}} modelo legado",
    showLegacyModels_other: "Mostrar {{count}} modelos legados",
    noMatchingModels: "Nenhum modelo encontrado",
    noModelsWarning: "Nenhum modelo corresponde aos seus filtros.",
    useOnce: "Usar uma vez",
    saveAsDefault: "Adicionar aos favoritos",
    deleteSetup: "Excluir configuração",
    content: "Buscar conteúdo...",
    characterSetup: "Configuração da habilidade",
    noResults: "Nenhum resultado",
    add: "Adicionar aos favoritos",
    added: "Adicionado",
    addNew: "Adicionar",
    searchSkills: "Buscar habilidades...",
    createCustom: "Criar personalizada",
    customizeSettings: "Personalizar configurações",
    requirements: {
      characterConflict: "Conflito nos requisitos da habilidade",
      tooLow: "abaixo do mínimo",
      tooHigh: "acima do máximo",
      min: "mín.",
      max: "máx.",
    },
  },
  common: {
    newChat: "Nova conversa",
    privateChats: "Conversas privadas",
    search: "Buscar",
    delete: "Excluir",
    cancel: "Cancelar",
    save: "Salvar",
    edit: "Editar",
    settings: "Configurações",
    close: "Fechar",
    toggleSidebar: "Mostrar ou ocultar a barra lateral",
    lightMode: "Modo claro",
    darkMode: "Modo escuro",
    searchPlaceholder: "Buscar...",
    searchThreadsPlaceholder: "Buscar conversas...",
    searchResults: "Resultados da busca",
    noChatsFound: "Nenhuma conversa encontrada",
    noThreadsFound: "Nenhuma conversa encontrada",
    enableTTSAutoplay: "Ativar leitura automática",
    disableTTSAutoplay: "Desativar leitura automática",
    selector: {
      country: "País",
      language: "Idioma",
    },
    copyButton: {
      copied: "Copiado!",
      copyToClipboard: "Copiar para a área de transferência",
      copyAsMarkdown: "Copiar como Markdown",
      copyAsText: "Copiar como texto",
    },
    assistantMessageActions: {
      cancelLoading: "Cancelar carregamento",
      stopAudio: "Parar áudio",
      playAudio: "Reproduzir áudio",
      answerAsAI: "Responder com um modelo de IA",
      deleteMessage: "Excluir mensagem",
    },
    characterSelector: {
      placeholder: "Selecionar habilidade",
      addNewLabel: "Criar habilidade personalizada",
      grouping: {
        bySource: "Por origem",
        byCategory: "Por categoria",
        sourceLabels: {
          builtIn: "Do sistema",
          my: "Minhas habilidades",
          community: "Comunidade",
        },
        sourceIcons: {
          builtIn: "sparkles",
          my: "user",
          community: "people",
        },
      },
      addDialog: {
        title: "Criar habilidade personalizada",
        fields: {
          name: {
            label: "Nome",
            placeholder: "Digite o nome da habilidade",
          },
          icon: {
            label: "Ícone (emoji)",
            placeholder: "😊",
          },
          description: {
            label: "Descrição",
            placeholder: "Descreva a habilidade em poucas palavras",
          },
          systemPrompt: {
            label: "Prompt de sistema",
            placeholder: "Defina como a habilidade deve se comportar...",
          },
          category: {
            label: "Categoria",
          },
        },
        createCategory: "Criar categoria",
        cancel: "Cancelar",
        create: "Criar habilidade",
      },
      addCategoryDialog: {
        title: "Criar categoria",
        fields: {
          name: {
            label: "Nome da categoria",
            placeholder: "Digite o nome da categoria",
          },
          icon: {
            label: "Ícone (emoji)",
            placeholder: "📁",
          },
        },
        cancel: "Cancelar",
        create: "Criar categoria",
      },
    },
  },
  actions: {
    newChatInFolder: "Nova conversa na pasta",
    newFolder: "Nova pasta",
    deleteFolder: "Excluir pasta",
    deleteMessage: "Excluir mensagem",
    deleteThisMessage: "Excluir esta mensagem",
    searchEnabled: "Busca ativada",
    searchDisabled: "Busca desativada",
    answerAsAI: "Responder com um modelo de IA",
    retry: "Tentar de novo com outro modelo ou habilidade",
    branch: "Criar ramificação a partir daqui",
    editMessage: "Editar mensagem",
    stopAudio: "Parar a reprodução do áudio",
    playAudio: "Reproduzir áudio",
    copyContent: "Copiar para a área de transferência",
  },
  dialogs: {
    searchAndCreate: "Buscar e criar",
    deleteChat: 'Excluir a conversa "{{title}}"?',
    deleteFolderConfirm:
      'Excluir a pasta "{{name}}" e mover {{count}} conversa(s) para Geral?',
  },
  views: {
    linearView: "Visualização linear (estilo ChatGPT)",
    threadedView: "Visualização em árvore (estilo Reddit/Discord)",
    flatView: "Visualização em lista (estilo 4chan)",
    debugView: "Visualização de depuração (com prompts de sistema)",
  },

  screenshot: {
    capturing: "Capturando...",
    capture: "Capturar tela",
    failed: "Não foi possível capturar a tela",
    failedWithMessage: "Não foi possível capturar a tela: {{message}}",
    tryAgain: "Não foi possível capturar a tela. Tente de novo.",
    noMessages:
      "A área de mensagens não apareceu. Confira se a conversa tem mensagens.",
    quotaExceeded:
      "O armazenamento atingiu o limite. A captura de tela é grande demais.",
    canvasError: "Não foi possível converter a captura de tela em imagem.",
  },
  errors: {
    noResponse:
      "A solicitação terminou, mas a IA não enviou nenhuma resposta. Tente de novo.",
    noStream:
      "Não foi possível transmitir a resposta. Nenhum leitor de fluxo disponível.",
    saveFailed: "Não foi possível salvar a edição",
    branchFailed: "Não foi possível criar a ramificação",
    retryFailed: "Não foi possível tentar de novo",
    answerFailed: "Não foi possível responder",
    deleteFailed: "Não foi possível excluir",
  },
  errorTypes: {
    streamError: "Erro na transmissão",
  },
  hooks: {
    stt: {
      "endpoint-not-available":
        "O endpoint de transcrição de voz está indisponível",
      "failed-to-start": "Não foi possível iniciar a gravação",
      "permission-denied":
        "O microfone está bloqueado. Permita o acesso nas configurações do navegador e recarregue a página.",
      "permission-denied-ios":
        "O microfone está bloqueado. Abra Ajustes → Safari → Microfone e permita o acesso para este site.",
      "permission-denied-android":
        "O microfone está bloqueado. Toque no cadeado da barra de endereço e abra Configurações do site → Microfone → Permitir.",
      "permission-denied-mac":
        "O microfone está bloqueado. Abra Ajustes do Sistema → Privacidade e Segurança → Microfone e habilite o navegador.",
      "permission-dismissed":
        "A solicitação de acesso ao microfone foi fechada. Toque no microfone de novo e escolha Permitir.",
      "permission-denied-site":
        "O microfone está bloqueado para este site. Clique no ícone à esquerda da barra de endereço, escolha Microfone → Permitir e tente de novo.",
      "permission-denied-windows":
        "O microfone está bloqueado. Abra Configurações → Privacidade → Microfone e confira se seu navegador tem acesso.",
      "no-microphone":
        "Nenhum microfone encontrado. Conecte um microfone ou fone com microfone e tente de novo.",
      "microphone-in-use":
        "Outro aplicativo está usando o microfone. Feche esse aplicativo e tente de novo.",
      "not-supported":
        "Seu navegador não permite acessar o microfone. Tente o Chrome, o Firefox ou o Safari.",
      "transcription-failed": "Não foi possível transcrever o áudio",
      "audio-too-short":
        "A gravação ficou curta demais. Mantenha o botão do microfone pressionado, fale com clareza e tente de novo.",
    },
    tts: {
      "endpoint-not-available":
        "O endpoint de conversão de texto em fala está indisponível",
      "failed-to-play": "Não foi possível reproduzir o áudio",
      "conversion-failed": "Falha ao converter texto em fala",
      "failed-to-generate": "Não foi possível gerar o áudio",
    },
  },
  post: {
    title: "Chat",
    description: "Interface de conversa",
  },
  modelUtilities: {
    adultExplicit: "Conteúdo adulto explícito",
    adultImplied: "Conteúdo adulto implícito",
    analysis: "Análise",
    chat: "Chat",
    coding: "Programação",
    conspiracy: "Teorias da conspiração",
    controversial: "Temas polêmicos",
    creative: "Escrita criativa",
    fast: "Rápido",
    harmful: "Conteúdo potencialmente nocivo",
    illegalInfo: "Informações sobre atos ilegais",
    imageGen: "Geração de imagens",
    legacy: "Legado",
    medicalAdvice: "Orientação médica",
    offensiveLanguage: "Linguagem ofensiva",
    politicalLeft: "Posições políticas de esquerda",
    politicalRight: "Posições políticas de direita",
    reasoning: "Raciocínio avançado",
    roleplay: "Interpretação de personagens",
    roleplayDark: "Interpretação de personagens em cenários sombrios",
    smart: "Inteligente",
    uncensored: "Sem censura",
    violence: "Violência",
    vision: "Leitura de imagens",
  },
  input: {
    attachments: {
      uploadFile: "Anexar arquivos",
      attachedFiles: "Arquivos anexados",
      addMore: "Anexar mais",
    },
  },
};
