// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/pt";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    image: "Imagem",
    generation: "Geração",
    ai: "IA",
  },
  post: {
    title: "Gerar imagem",
    titleShort: "Gerar imagem",
    dynamicTitle: "Imagem: {{prompt}}",
    description:
      "Gere uma imagem a partir de um prompt de texto. Use a ferramenta models com modelType=image para ver os modelos disponíveis e seus recursos. Informe o ID de um modelo ou deixe em branco para usar o padrão do usuário. Passe aspectRatio (por exemplo, 16:9) para gerar uma imagem na horizontal ou na vertical. Você também pode passar inputMediaUrl para gerar uma imagem a partir de outra, usando a URL como referência ou ponto de partida. O resultado inclui imageUrl e informa a largura, a altura e a proporção (outputAspectRatio) reais do arquivo.",
    form: {
      title: "Geração de imagens",
      description: "Escreva um prompt para gerar uma imagem",
    },
    prompt: {
      label: "Prompt",
      description: "Descreva a imagem que você quer gerar",
      placeholder:
        "Um pôr do sol sobre um lago entre montanhas, em estilo fotorrealista...",
    },
    model: {
      label: "Modelo",
      description:
        "ID do modelo de geração de imagens. Deixe em branco para usar o padrão do usuário. Use a ferramenta models (modelType=image) para consultar os modelos disponíveis.",
    },
    approxCost: "~créditos",
    size: {
      label: "Tamanho",
      description: "Escolha as dimensões da imagem",
      square1024: "Quadrada (1024×1024)",
      landscape1792: "Horizontal (1792×1024)",
      portrait1792: "Vertical (1024×1792)",
    },
    quality: {
      label: "Qualidade",
      description: "Escolha a qualidade da imagem",
      standard: "Padrão",
      hd: "HD",
    },
    aspectRatio: {
      label: "Proporção",
      description:
        "Proporção da imagem: 16:9 ou 21:9 na horizontal, 9:16 na vertical, 4:3, 3:4, 3:2, 2:3 ou 1:1. Deixe em branco para obter uma imagem quadrada. Cada modelo usa a proporção compatível mais próxima. Descreva a imagem com base na largura, altura e proporção reais informadas no resultado. O Qwen Edit ignora esse valor ao editar uma imagem de referência e mantém o formato dela, então deixe em branco nesse caso.",
    },
    inputMediaUrl: {
      label: "URL da imagem de referência",
      description:
        "URL da imagem que o modelo vai editar ou estilizar. Funciona só com modelos que aceitam imagens como entrada.",
      placeholder: "https://example.com/image.jpg",
    },
    download: "Baixar",
    dimensionSeparator: "×",
    backButton: {
      label: "Voltar",
    },
    submitButton: {
      text: "Gerar imagem",
      label: "Gerar imagem",
      loadingText: "Gerando...",
    },
    response: {
      imageUrl: "URL da imagem gerada",
      creditCost: "Créditos usados",
      jobId: "ID da tarefa assíncrona",
      width: "Largura (px)",
      height: "Altura (px)",
      outputAspectRatio: "Proporção",
    },
    errors: {
      venicePromptTooLong:
        "Reduza o prompt de imagem da Venice para até {{limit}} caracteres. Ele tem {{length}}.",
      referenceNotImage:
        "O link em {{host}} abre uma página da web. Use o link direto da imagem (clique com o botão direito e copie o endereço da imagem) ou envie o arquivo.",
      referenceUnreachable:
        "Não foi possível carregar a imagem em {{host}} (HTTP {{status}}). Confira o link ou envie o arquivo. Nenhum crédito foi cobrado.",
      referenceUnavailable:
        "A imagem de referência foi excluída ou está em uma conversa que você não pode acessar. Use uma imagem desta conversa ou envie o arquivo de novo.",
      validation_failed: {
        title: "Erro de validação",
        description: "Confira o prompt e as configurações",
      },
      network_error: {
        title: "Erro de rede",
        description:
          "Não foi possível conectar ao serviço de geração de imagens",
      },
      unauthorized: {
        title: "Autenticação necessária",
        description: "Entre na sua conta para gerar imagens",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para usar este recurso",
      },
      not_found: {
        title: "Não encontrado",
        description: "O modelo solicitado não foi encontrado",
      },
      server_error: {
        title: "Erro no servidor",
        description: "Ocorreu um erro inesperado ao gerar a imagem",
      },
      unknown_error: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro desconhecido",
      },
      unsaved_changes: {
        title: "Alterações não salvas",
        description: "Salve suas alterações antes de gerar a imagem",
      },
      conflict: {
        title: "Conflito",
        description: "Houve um conflito ao gerar a imagem",
      },
      notAnImageModel:
        "O modelo selecionado não gera imagens. Escolha um modelo de imagem.",
      notConfigured:
        "{{label}} ainda não está configurado. Adicione {{envKey}} ao seu arquivo .env. Pegue a chave em {{url}}",
      providerUnavailable:
        "{{label}} está indisponível agora. Escolha outro modelo em {{url}}",
      insufficientCredits:
        "Créditos insuficientes. Saldo: {{balance}}. Valor necessário: {{minimum}}",
      balanceCheckFailed: "Não foi possível consultar seu saldo de créditos",
      unsupportedSize:
        "O modelo {{model}} não aceita o tamanho {{size}}. Tamanhos disponíveis: {{supported}}",
      unsupportedQuality:
        "O modelo {{model}} não aceita a qualidade {{quality}}. Níveis disponíveis: {{supported}}",
      unsupportedAspectRatio:
        "O modelo {{model}} não aceita a proporção {{aspectRatio}}. Proporções disponíveis: {{supported}}",
      modelNoReferenceImage:
        "O modelo {{model}} não aceita imagens de referência. Para usar uma referência, escolha um modelo que tenha image entre os tipos de entrada.",
      generationFailed: "Não foi possível gerar a imagem",
      generationFailedWithReason: "Falha ao gerar a imagem: {{error}}",
      contentRejected:
        "O filtro de conteúdo do provedor recusou o pedido: {{error}}. Reformule o prompt ou escolha um modelo sem censura. Nenhum crédito foi cobrado.",
      providerPromptRejected:
        "O provedor de imagens recusou a solicitação. Reformule o pedido ou escolha outro modelo. Nenhum crédito foi cobrado.",
      providerOutage:
        "O provedor de imagens está fora do ar ou sobrecarregado: {{error}}. Tente de novo em um minuto ou escolha outro modelo. Nenhum crédito foi cobrado.",
      providerError: "Erro no provedor de imagens: {{error}}",
      noImageUrl: "O provedor não retornou a URL da imagem",
      noImageGenerated:
        "O modelo não retornou uma imagem. Isso costuma acontecer quando ele recusa o prompt (por exemplo, sobre armas, pessoas reais ou personagens protegidos por direitos autorais) ou não aceita o pedido. Reformule o prompt ou escolha outro modelo. Modelos que geram imagens só a partir de texto, como este, não usam imagens de referência. Nenhum crédito foi cobrado nesta tentativa.",
      blankImage:
        "O modelo retornou uma imagem totalmente preta, então ela foi descartada. Nenhum crédito foi cobrado. Tente de novo ou escolha outro modelo de imagem.",
      creditsFailed:
        "Não foi possível descontar os créditos da geração de imagem",
      apiKeyNotConfigured: "Chave de API não configurada",
      externalServiceError: "Erro no serviço externo: {{message}}",
      requestAborted: "A solicitação foi interrompida",
      requestTimedOut: "O tempo de espera para gerar a imagem acabou",
      requestFailed: "Falha na solicitação: {{message}}",
      pollFailed: "A consulta periódica falhou com o status {{status}}",
      nonJsonResponse:
        "O provedor retornou uma resposta fora do formato JSON (HTTP {{status}}): {{body}}",
    },
    success: {
      title: "Imagem gerada",
      description: "Sua imagem está pronta",
    },
  },
  models: {
    selector: {
      bestForFilter: "Melhor opção com estes filtros",
      setupRequired: "Requer configuração",
      providerUnconfigured: "Chave de API do provedor não configurada",
      addEnvKey: "Adicionar ao .env",
      noMatchingModels: "Nenhum modelo atende aos filtros",
      noModelsWarning:
        "Nenhum modelo atende a estes filtros. Ajuste as configurações para continuar.",
      allModelsCount: "Modelos disponíveis: {{count}}",
      filteredModelsCount: "Modelos que atendem aos filtros: {{count}}",
      showAllModels: "Mostrar todos os {{count}} modelos",
      showFiltered: "Mostrar só os filtrados",
      creditsExact: "{{cost}} créditos",
      creditsSingle: "1 crédito",
      free: "Grátis",
      autoSelectedModel: "Por filtros:",
      manualSelectedModel: "Selecionado:",
      skillSelectedModel: "Modelo da habilidade:",
      selectModelBelow: "Escolha um modelo abaixo",
      sortBy: "Ordenar por",
      sortThen: "Depois por:",
      showLess: "Mostrar menos",
      showMore: "Mostrar mais {{count}}",
      showLegacyModels: "Mostrar {{count}} modelos antigos",
      autoMode: "Por filtros",
      manualMode: "Escolha manual",
      skillMode: "Padrão da habilidade",
      autoModeDescription:
        "Escolhe automaticamente o melhor modelo com base nos seus filtros",
      manualModeDescription: "Você escolhe o modelo",
      characterBasedModeDescription:
        "Usa o modelo para o qual a habilidade foi criada",
      typeChat: "Chat",
      typeImage: "Imagem",
      typeVideo: "Vídeo",
      typeAudio: "Áudio",
      filters: "Filtros",
      filtersActive: "Filtros ({{count}})",
      clearFilter: "Limpar",
      inherited: "Herdado",
      platformDefault: "Padrão",
      searchPlaceholder: "Buscar modelos…",
      noSearchResults: 'Nenhum modelo encontrado para "{{query}}"',
      searchExtrasGroup: "Fora dos filtros atuais",
    },
    tiers: {
      intelligence: {
        quick: "Rápido",
        smart: "Inteligente",
        brilliant: "Brilhante",
        quickDesc: "Rápido e eficiente",
        smartDesc: "Qualidade equilibrada",
        brilliantDesc: "Raciocínio aprofundado",
      },
      price: {
        cheap: "Econômico",
        standard: "Padrão",
        premium: "Premium",
        cheapDesc: "0-3 créditos por mensagem",
        standardDesc: "3-9 créditos por mensagem",
        premiumDesc: "9+ créditos por mensagem",
      },
      content: {
        mainstream: "Convencional",
        open: "Aberto",
        uncensored: "Sem censura",
        mainstreamDesc: "Proteções padrão",
        openDesc: "Menos restrições",
        uncensoredDesc: "Sem restrições",
      },
    },
    sort: { intelligence: "Inteligência", price: "Preço", content: "Conteúdo" },
    ranges: {
      intelligenceRange: {
        minLabel: "Inteligência mínima",
        maxLabel: "Inteligência máxima",
      },
      priceRange: { minLabel: "Preço mínimo", maxLabel: "Preço máximo" },
      contentRange: {
        minLabel: "Nível mínimo de conteúdo",
        maxLabel: "Nível máximo de conteúdo",
      },
    },
    credits: { credit: "{{count}} crédito", credits: "{{count}} créditos" },
    creditDisplay: {
      badge: {
        approxPerMsg: "~{{cost}} créditos/msg",
        exactPerMsg: "{{cost}} créditos/msg",
        perImg: "{{cost}} créditos/img",
        perClip: "{{cost}} créditos/clipe",
        ratePerChar: "{{rate}} créditos/caractere",
        ratePerSec: "{{rate}} créditos/s",
        approxChars: "~{{count}} caracteres",
        seconds: "{{count}}s",
        lessThanMin: "<0.1",
      },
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
        triggersCompacting: "⚡ Aciona o resumo do histórico",
        tokensCount: "{{count}} tokens",
        explanation:
          "A IA processa todo o histórico da conversa a cada mensagem.",
        compactingLabel: "✨ Resumo automático:",
        compactingExplanation:
          " Ao atingir {{threshold}} tokens, a IA resume as mensagens mais antigas.",
      },
      fixed: {
        title: "Preços de {{model}}",
        freeDescription: "Este modelo é grátis e não consome créditos.",
        fixedDescription:
          "O custo por mensagem é fixo, independentemente do tamanho.",
        costPerMessage: "Custo por mensagem:",
        freeExplanation: "Este modelo é grátis e não tem limite de uso.",
        freeHighlight: "Use para testar e experimentar.",
        simpleLabel: "Preço fixo:",
        simpleExplanation:
          " Todas as mensagens custam o mesmo, curtas ou longas.",
      },
      media: {
        perImage: "por imagem",
        perClip: "por clipe",
        perSecond: "por segundo",
        perClipDuration: "por clipe ({{duration}}s)",
        costPerImage: "Custo por imagem:",
        costPerClip: "Custo por clipe:",
        costPerSecond: "Custo por segundo:",
        imageDescription:
          "Custo fixo por imagem gerada, independentemente da resolução.",
        clipDescription: "Custo fixo por clipe de áudio gerado.",
        videoDescription:
          "Cobrança por segundo de vídeo gerado (duração padrão de {{duration}}s).",
        ttsDescription: "Cobrança por caractere convertido em fala.",
        ttsPricing: "Tarifa:",
        ttsScenarios: {
          short: "Frase curta",
          medium: "Mensagem típica",
          long: "Artigo longo",
        },
        ttsExample:
          "Uma mensagem de 100 palavras (~600 caracteres) custa ~{{count}} créditos",
        sttDescription: "Cobrança por segundo de áudio transcrito.",
        sttPricing: "Tarifa:",
        sttScenarios: {
          short: "Recado de voz curto",
          medium: "Mensagem de voz",
          long: "Um minuto inteiro",
        },
        sttExample: "Uma gravação de 1 minuto custa ~{{count}} créditos",
        costPerChar: "Custo por caractere:",
        costPerClipMusic: "Custo por clipe:",
        videoBreakdown:
          "{{costPerSecond}} créditos/s × {{duration}}s = {{total}} créditos",
        imageHeader: "Custo da geração de imagens",
        videoHeader: "Custo da geração de vídeos",
        musicHeader: "Custo da geração de música",
        ttsHeader: "Custo da síntese de voz",
        sttHeader: "Custo da transcrição de áudio",
      },
      creditValue: "1 crédito = {{value}}",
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
      harmful: "Conteúdo que pode causar danos",
      illegalInfo: "Informações ilegais",
      imageGen: "Geração de imagens",
      musicGen: "Geração de música",
      tts: "Síntese de voz",
      stt: "Transcrição de áudio",
      videoGen: "Geração de vídeos",
      legacy: "Modelos antigos",
      medicalAdvice: "Orientação médica",
      offensiveLanguage: "Linguagem ofensiva",
      politicalLeft: "Visões políticas de esquerda",
      politicalRight: "Visões políticas de direita",
      reasoning: "Raciocínio avançado",
      roleplay: "Interpretação de personagens",
      roleplayDark: "Interpretação de personagens em temas sombrios",
      smart: "Inteligente",
      uncensored: "Sem censura",
      violence: "Violência",
      vision: "Visão",
    },
    names: modelTranslations.names,
  },
};
