import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  compareHub: {
    title: "Compare modelos de IA",
    description:
      "Compare lado a lado modelos de IA populares, abertos e sem censura. Preço real por mensagem, janela de contexto, recursos e nível de filtro.",
  },
  meta: {
    category: "Modelos de IA",
    index: {
      title: "{{count}} modelos de IA, com e sem censura: preços | {{appName}}",
      description:
        "Compare modelos de chat de IA populares, abertos e sem censura, além de imagem, vídeo e voz no {{appName}}. Preço por mensagem, contexto e créditos grátis.",
      imageAlt: "Catálogo de modelos de IA no {{appName}}",
      keywords:
        "modelos de IA, comparação de LLM, IA sem censura, IA de código aberto, preço de IA, {{appName}}",
    },
    model: {
      title: "{{model}} chat online: preço e API | {{appName}}",
      titleShort: "{{model}} chat online: preço e API",
      titleMin: "{{model}} chat online",
      titleUncensored: "{{model}} sem censura: chat online | {{appName}}",
      titleUncensoredShort: "{{model}} sem censura: chat online",
      titleLegacyLab: "{{lab}} {{model}} (agora {{successor}}): chat online",
      titleLegacy: "{{model}} (agora {{successor}}): chat online | {{appName}}",
      titleLegacyShort: "{{model}} (agora {{successor}}): chat online",
      titleLegacyMin: "{{model}}, agora {{successor}}: chat",
      titleLegacyNoSuccessor:
        "{{model}}: preço, contexto e alternativas | {{appName}}",
      titleLegacyNoSuccessorShort: "{{model}}: preço, contexto e alternativas",
      description:
        "Use o {{model}} da {{lab}} online, sem instalar, ou via API: {{input}} entrada, {{output}} saída por 1M tokens, contexto de {{context}}. {{hook}}",
      descriptionFlat:
        "Use o {{model}} da {{lab}} online, sem instalar, ou via API: ~{{credits}} créditos ({{money}}) por mensagem, contexto de {{context}}. {{hook}}",
      descriptionUncensored:
        "IA sem censura: {{model}} online, sem instalar, ou via API: {{input}} entrada, {{output}} saída por 1M tokens, contexto de {{context}}. {{hook}}",
      descriptionUncensoredFlat:
        "IA sem censura: {{model}} online, sem instalar, ou via API: ~{{credits}} créditos ({{money}}) por mensagem, contexto de {{context}}. {{hook}}",
      descriptionLegacy:
        "Use o {{successor}} (sucessor do {{lab}} {{model}}) online no {{appName}}: contexto {{context}}, ~{{credits}} créditos/msg e modelos de IA sem censura.",
      descriptionLegacyNamed:
        "Use o {{successor}} (sucessor do {{model}}) online no {{appName}}: contexto {{context}}, ~{{credits}} créditos/msg e modelos de IA sem censura.",
      descriptionLegacyNoSuccessor:
        "O {{model}} da {{lab}} é um modelo antigo. Contexto de {{context}}, ~{{credits}} créditos por mensagem. Specs, preço e alternativas atuais.",
      titleUncensoredNamed: "{{model}} chat online, teste grátis | {{appName}}",
      titleUncensoredNamedShort: "{{model}} chat online, teste grátis",
      hookGuest: "Créditos grátis, sem cadastro.",
      hookAccount: "Créditos grátis ao criar conta.",
      hookPaid: "Pague por mensagem com créditos.",
      hookAdult: "{{hook}} Confirmação única de 18+.",
      descriptionShort:
        "Converse com o {{model}} online ou via API: ~{{credits}} créditos por mensagem, contexto de {{context}}. {{hook}}",
      descriptionUncensoredShort:
        "Chat de IA sem censura com o {{model}} online ou via API: ~{{credits}} créditos por mensagem, contexto de {{context}}. {{hook}}",
      descriptionUncensoredNamed:
        "Converse com o {{model}} online, sem instalar, ou via API: {{input}} entrada, {{output}} saída por 1M tokens, contexto de {{context}}. {{hook}}",
      descriptionUncensoredNamedFlat:
        "Converse com o {{model}} online, sem instalar, ou via API: ~{{credits}} créditos ({{money}}) por mensagem, contexto de {{context}}. {{hook}}",
      descriptionUncensoredNamedShort:
        "Converse com o {{model}} online ou via API: ~{{credits}} créditos por mensagem, contexto de {{context}}. {{hook}}",
      descriptionLegacyShort:
        "Use o {{successor}} no lugar do {{model}} no {{appName}}: contexto {{context}}, ~{{credits}} créditos/msg e modelos de IA sem censura.",
      descriptionLegacyNoSuccessorShort:
        "O {{model}} da {{lab}} é um modelo antigo. Contexto de {{context}}, ~{{credits}} créditos por mensagem. Veja as alternativas atuais.",
      imageAlt: "{{model}} no {{appName}}",
      keywords:
        "{{model}}, preço {{model}}, API {{model}}, janela de contexto {{model}}, IA {{lab}}, {{appName}}",
    },
    media: {
      title: "{{model}} online: {{money}} por {{unit}} | {{appName}}",
      titleShort: "{{model}} online: {{money}} por {{unit}}",
      titleMin: "{{model}} online",
      titleNoPrice:
        "{{model}}: preço e como usar a IA de {{type}} | {{appName}}",
      titleNoPriceShort: "{{model}}: preço e como usar a IA de {{type}}",
      description:
        "{{model}} da {{lab}} ({{type}}) online: {{credits}} créditos ({{money}}) por {{unit}}. Entrada: {{inputs}}. Use no navegador ou no chat. {{hook}}",
      descriptionNoPrice:
        "{{model}} da {{lab}} ({{type}}), nível {{tier}}. Preço real por uso em créditos. Use na ferramenta ou no chat. Créditos grátis para começar.",
      descriptionShort:
        "{{model}} da {{lab}} online: {{credits}} créditos ({{money}}) por {{unit}}. Use no navegador ou no chat. {{hook}}",
      descriptionMin:
        "{{model}} online: {{credits}} créditos por {{unit}}. Use no navegador ou no chat. {{hook}}",
      descriptionNoPriceShort:
        "{{model}} da {{lab}} ({{type}}). Preço real por uso em créditos, no navegador ou no chat.",
      titleUncensored:
        "{{model}} sem censura online: {{money}}/{{unit}} | {{appName}}",
      titleUncensoredShort: "{{model}} sem censura online: {{money}}/{{unit}}",
      titleUncensoredMin: "{{model}} sem censura online",
      titleUncensoredNamed:
        "{{model}} online: {{money}}/{{unit}}, teste grátis",
      descriptionUncensored:
        "{{model}} sem censura ({{type}}) da {{lab}} online: {{money}} ({{credits}} créditos) por {{unit}}. Entrada: {{inputs}}. Navegador ou chat. {{hook}}",
      descriptionUncensoredShort:
        "{{model}} sem censura ({{type}}) online: {{money}} ({{credits}} créditos) por {{unit}}. Use no navegador ou no chat. {{hook}}",
      hookPaid: "Pague por uso com créditos.",
      imageAlt: "{{model}} no {{appName}}",
      keywords:
        "{{model}}, preço {{model}}, IA {{lab}}, modelo de IA de {{type}}, {{appName}}",
    },
    compare: {
      title: "{{a}} vs {{b}}: preço e contexto | {{appName}}",
      titleShort: "{{a}} vs {{b}}: preço e contexto",
      titleMin: "{{a}} vs {{b}}",
      description:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}} por mensagem, contexto de {{contextA}} vs {{contextB}}. Quando usar cada um, lado a lado.",
      descriptionMedium:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}}/msg, contexto de {{contextA}} vs {{contextB}}. Compare no {{appName}}.",
      descriptionShort:
        "{{a}} ({{tierA}}) vs {{b}} ({{tierB}}): ~{{moneyA}} vs ~{{moneyB}} por mensagem, contexto de {{contextA}} vs {{contextB}}.",
      imageAlt: "{{a}} vs {{b}} no {{appName}}",
      keywords:
        "{{a}} vs {{b}}, {{a}}, {{b}}, comparação de modelos de IA, {{appName}}",
    },
  },
  tiers: {
    mainstream: {
      name: "Populares",
      line: "Os modelos dos grandes laboratórios, com os filtros de segurança deles. Ótimos para trabalho, código e pesquisa.",
    },
    open: {
      name: "Abertos",
      line: "Modelos de pesos abertos com filtros mais leves. Topam mais assuntos e recusam menos.",
    },
    uncensored: {
      name: "Sem censura",
      line: "Modelos para conversas com menos restrições e trabalho criativo.",
    },
  },
  modality: {
    text: "Texto",
    image: "Imagens",
    audio: "Áudio",
    video: "Vídeo",
  },
  facts: {
    heading: "Os fatos",
    type: "Tipo de modelo",
    lab: "Criado por",
    tier: "Nível de conteúdo",
    intelligence: "Inteligência",
    price: "Preço estimado por mensagem",
    priceValue: "~{{credits}} créditos ({{money}})",
    priceFree: "Grátis",
    referenceTurn:
      "Mensagem de referência com {{input}} tokens de entrada e {{output}} tokens de saída.",
    referenceImageTurn:
      "Mensagem de referência com {{input}} tokens de entrada, {{output}} tokens de texto na saída e uma imagem gerada.",
    priceProvider: "Valores mostrados para {{provider}}.",
    conditionalPrice: "Preços condicionais por 1M tokens",
    tierAt: "A partir de {{tokens}} tokens de entrada: {{rates}}.",
    tierUtc: "Das {{start}} às {{end}} UTC: {{rates}}.",
    tierInput: "entrada {{price}}",
    tierOutput: "saída {{price}}",
    tierRead: "leitura de cache {{price}}",
    tierWrite: "gravação de cache {{price}}",
    tierHour: "gravação de uma hora {{price}}",
    cacheReadSentence: "Entrada em cache custa {{price}} por milhão de tokens.",
    cacheWrite1hPrice: "Gravação de cache de uma hora por 1M tokens",
    cacheWrite1hSentence:
      "Gravação de cache de uma hora custa {{price}} por milhão de tokens.",
    cacheWriteSentence:
      "Gravação de cache custa {{price}} por milhão de tokens.",
    cacheReadPrice: "Entrada em cache por 1M tokens",
    cacheWritePrice: "Gravação de cache por 1M tokens",
    imageOutputPrice: "Saída de imagem por 1M tokens",
    perMillionCredits: "{{credits}} créditos",
    priceFootnote:
      "A cobrança depende do uso e do provedor. Os valores em moeda usam a taxa do pacote avulso de créditos: {{value}} por crédito.",
    context: "Janela de contexto",
    contextValue: "{{tokens}} tokens",
    contextHint: "≈ {{pages}} páginas de texto de uma vez",
    inputs: "Formatos de entrada",
    outputs: "Formatos de saída",
    providers: "Servido por",
    tools: "Uso de ferramentas",
    toolsYes: "Sim: busca, memória, código e mais",
    toolsNo: "Não: só chat",
    status: "Status",
    statusCurrent: "Atual",
    statusLegacy: "Antigo",
    tokenPrice: "Preço por 1M tokens",
    tokenPriceValue: "{{input}} entrada, {{output}} saída",
    tokenPriceHint: "{{inputCredits}} / {{outputCredits}} créditos",
    parameters: "Tamanho",
    parametersValue: "{{count}}B parâmetros",
    strengths: "Conhecido por",
    uncensoredKind: "Tipo de sem censura",
    apiId: "ID do modelo na API",
    apiIdHint:
      "API compatível com OpenAI e Anthropic. Exige conta paga: qualquer plano.",
    apiIdLegacy: "Não está mais na API. Use {{successor}}.",
    apiIdLegacyNoSuccessor: "Não está mais na API.",
    notListed: "Não informado",
    notUncensored: "Com filtro",
    fixedPrice: "Preço fixo por mensagem.",
    notPublished: "Não publicado",
    apiIdUnsupported: "Este modelo não faz parte da API de chat de texto.",
  },
  strengths: {
    coding: "Código",
    reasoning: "Raciocínio",
    analysis: "Análise",
    creative: "Escrita criativa",
    roleplay: "Roleplay",
    roleplayDark: "Ficção sombria",
    fast: "Velocidade",
    vision: "Visão",
    imageGen: "Geração de imagens",
  },
  uncensoredKind: {
    ownWorldview: {
      name: "Visão de mundo própria",
      line: "Treinado com livros e documentos banidos da internet mainstream, com opiniões políticas contrárias ao mainstream.",
    },
    abliterated: {
      name: "Abliterado",
      line: "Os pesos do modelo base foram modificados para reduzir recusas.",
    },
    fineTuned: {
      name: "Ajuste fino",
      line: "Um modelo existente passou por ajuste fino para responder com menos restrições.",
    },
    unlisted: {
      name: "Método não informado",
      line: "Este modelo está no nível sem censura. O método de treino ou de filtragem não foi informado.",
    },
  },
  units: {
    image: "imagem",
    audio: "faixa",
    video: "clipe de {{seconds}}s",
    videoClip: "clipe",
    tts: "{{chars}} caracteres",
    stt: "{{seconds}}s de áudio",
  },
  bestFor: {
    heading: "Para que o {{model}} é melhor",
    good: "Use para",
    skip: "Evite para",
    items: {
      coding: "Escrever, revisar e corrigir código",
      reasoning:
        "Raciocínio em várias etapas: matemática, lógica, planejamento",
      analysis: "Pesquisa e análise de materiais longos",
      creative: "Escrita criativa e brainstorming",
      roleplay: "Roleplay e ficção interativa",
      roleplayDark: "Ficção sombria e tabu",
      fast: "Respostas rápidas quando a velocidade importa",
      vision: "Ler capturas de tela, fotos e documentos escaneados",
      videoInput: "Entender vídeos",
      audioInput: "Ouvir áudios",
      imageGen: "Gerar imagens no chat",
      longContext: "Livros ou bases de código inteiras em um só prompt",
      budget: "Muito volume com pouco orçamento",
      tools: "Trabalho de agente com ferramentas: busca, memória, código",
      uncensored: "Perguntas que os modelos populares recusam",
      ownWorldview: "Opiniões políticas contrárias ao mainstream",
    },
    skipItems: {
      noTools: "Fluxos de agente: ele não chama ferramentas",
      noImages: "Tarefas que exigem imagem na entrada",
      pricey:
        "Tarefas em massa a {{credits}} créditos por mensagem de referência",
      smallContext:
        "Documentos muito longos: o contexto acaba em {{tokens}} tokens",
      filtered:
        "Temas que a {{lab}} filtra: para esses, use um modelo sem censura",
      legacy: "Projetos novos: o {{successor}} substitui este modelo",
      legacyNoSuccessor: "Projetos novos: é um modelo antigo",
      coding: "Trabalho pesado de código",
      analysis: "Análises aprofundadas",
      reasoning: "Raciocínio complexo",
      creative: "Escrita criativa",
      roleplay: "Roleplay com personagens",
    },
    media: {
      image: "Gerar imagens",
      video: "Gerar clipes de vídeo",
      audio: "Gerar música",
      tts: "Transformar texto escrito em fala",
      stt: "Transcrever falas gravadas",
      otherOutputs: "Tarefas que pedem saída diferente de {{outputs}}",
    },
    picks: {
      claudeOpus:
        "O peso-pesado da Anthropic para trabalho difícil: bases de código grandes, análise cuidadosa, textos que pedem critério. Custa mais por mensagem, então use onde a qualidade compensa.",
      claudeSonnet:
        "O Claude do dia a dia. Forte em código, análise e escrita, e mais barato que o Opus, então dá conta do trabalho diário sem esgotar seus créditos.",
      claudeHaiku:
        "Claude rápido e barato para respostas curtas, resumos e código simples. Também lê capturas de tela.",
      gptSol:
        "Use o Sol para código no dia a dia, análise de documentos e tarefas com ferramentas. Aceita texto e imagens.",
      gptLuna:
        "O modelo rápido e barato da OpenAI para conversas do dia a dia e consultas rápidas.",
      geminiArgon:
        "O topo de linha do Google, que lê texto, imagens, vídeo e áudio. Forte em raciocínio e código com mídia mista.",
      geminiFlash:
        "Gemini rápido que ainda lê imagens, vídeo e áudio. Bom custo-benefício para análise e código com agilidade.",
      grok: "O carro-chefe da xAI, com filtros mais leves que os dos outros grandes laboratórios. Raciocínio e código fortes, menos recusas.",
      deepseekPro:
        "O grande modelo de raciocínio da DeepSeek. Código e análise de primeira por uma fração do que os carros-chefe fechados cobram.",
      deepseekFlash:
        "Um dos modelos competentes mais baratos daqui. Código e análise rápidos, lê imagens, feito para alto volume.",
      glm: "O modelo aberto da Z.AI para código e raciocínio. Respostas inteligentes a preço baixo.",
      kimi: "O carro-chefe da Moonshot: raciocínio, código e escrita criativa, e ainda lê imagens e vídeo.",
      qwenMax:
        "O Qwen topo de linha da Alibaba. Raciocínio, código e análise, e lê imagens e vídeo.",
      mistralLarge:
        "O carro-chefe da Mistral, da França. Código e análise sólidos, e lê imagens.",
      metaWonder:
        "O melhor modelo da Meta. Lê texto, imagens, vídeo e áudio, forte em raciocínio, código e trabalho criativo.",
      uncensoredLm:
        "O modelo sem censura com visão de mundo própria. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias. Espere respostas que os grandes laboratórios não dão.",
      glmUncensored:
        "GLM 5.3 abliterado para raciocínio, código e análise. Suporta chamada de ferramentas.",
      glmFlashUncensored:
        "GLM 5.3 Flash abliterado para respostas rápidas e prompts com imagens.",
      deepseekFlashUncensored:
        "DeepSeek V4.1 Flash abliterado para código, análise e ficção. Aceita imagens.",
      veniceUncensored:
        "O modelo de chat da Venice com ajuste fino para escrita criativa e roleplay.",
    },
  },
  related: {
    heading: "Modelos parecidos",
    intro:
      "Mesmo laboratório, mesmo nível, opções mais baratas. Cada um tem sua própria página.",
    reasons: {
      uncensored: "Versão sem censura",
      original: "Modelo original",
      cheaper: "Mais barato, mesmo nível",
      sameLab: "Também da {{lab}}",
      sameTier: "Mesmo nível",
      sameType: "Mesmo tipo",
    },
    perMessage: "~{{credits}} créditos por mensagem",
    perUse: "{{credits}} créditos por {{unit}}",
  },
  plans: {
    heading: "Quanto custa o {{model}} em cada plano",
    intro:
      "Uma mensagem de referência no {{model}} custa cerca de {{credits}} créditos ({{money}}). Veja até onde cada plano vai em um mês.",
    mediaIntro:
      "Com o {{model}}, cada {{unit}} custa {{credits}} créditos ({{money}}). Veja até onde cada plano vai em um mês.",
    messages: "Mensagens por mês",
    uses: "Usos por mês",
    colPlan: "Plano",
    colPrice: "Preço por mês",
    colCredits: "Créditos por mês",
    guest: "Visitante, sem cadastro",
    account: "Conta gratuita",
    free: "Grátis",
    about: "cerca de {{count}}",
    underOne: "menos de 1",
    footnote:
      "Prompts longos, arquivos e chamadas de ferramentas gastam mais créditos por mensagem. Os mesmos créditos valem para todos os modelos.",
    mediaFootnote:
      "Opções de duração, tamanho ou qualidade mudam o valor por uso. Os mesmos créditos valem para todos os modelos.",
  },
  nearest: {
    heading: "{{model}} vs as alternativas mais próximas",
    intro:
      "Preço, contexto e nível lado a lado. Abra um confronto direto para ver tudo em detalhe.",
    colModel: "Modelo",
    colPrice: "Preço por mensagem",
    colCompare: "Confronto direto",
    thisModel: "Esta página",
  },
  faq: {
    heading: "{{model}}: perguntas e respostas",
    price: {
      q: "Quanto custa o {{model}}?",
      aTokens:
        "Cerca de {{credits}} créditos ({{money}}) por mensagem de referência via {{provider}}. Por milhão de tokens, {{input}} na entrada e {{output}} na saída de texto.",
      aFlat: "{{credits}} créditos ({{money}}) por mensagem via {{provider}}.",
      aFree: "O {{model}} não gasta créditos por mensagem.",
    },
    uncensored: {
      q: "O {{model}} é sem censura?",
      mainstream:
        "Não. O {{model}} mantém os filtros de segurança da {{lab}} e recusa alguns temas. Para esses, troque para um modelo sem censura no mesmo chat.",
      open: "O {{model}} está no nível Abertos. As respostas ainda podem ser filtradas.",
      yes: "Sim.",
      consent:
        "Modelos de chat sem censura exigem uma confirmação única de 18+.",
      ownFilter:
        "O {{appName}} não adiciona nenhuma camada de recusa nem filtro de conteúdo próprio.",
    },
    api: {
      q: "Dá para usar o {{model}} via API?",
      a: "Sim. Chame como {{id}} na API do {{appName}}, que fala os formatos da OpenAI e da Anthropic. A API exige conta paga: qualquer plano.",
      legacy:
        "O {{model}} é um modelo antigo e não está mais na API. Use o {{successor}} ({{id}}). A API exige conta paga: qualquer plano.",
      legacyNoSuccessor:
        "O {{model}} é um modelo antigo e não está mais na API. GET /v1/models mostra todos os modelos que você pode chamar.",
    },
    context: {
      q: "Qual o tamanho da janela de contexto do {{model}}?",
      a: "{{tokens}} tokens. Isso dá cerca de {{pages}} páginas de texto de uma vez.",
    },
    providers: {
      q: "Quem serve o {{model}} nesta plataforma?",
      a: "Os provedores disponíveis incluem {{providers}}.",
    },
    inputs: {
      q: "Quais entradas e saídas o {{model}} suporta?",
      modalities: "Entrada: {{inputs}}. Saída: {{outputs}}.",
      toolsYes: "Suporta chamada de ferramentas.",
      toolsNo: "Não suporta chamada de ferramentas.",
    },
    bestFor: {
      q: "Para que o {{model}} é bom?",
      a: "Use para: {{items}}.",
    },
    cheaper: {
      q: "Existe uma alternativa mais barata ao {{model}}?",
      a: "{{other}}: mesmo nível, inteligência igual ou maior e cerca de {{otherCredits}} créditos por mensagem de referência, em vez de {{credits}}.",
    },
    free: {
      q: "O {{model}} é grátis?",
      a: "Dá para testar grátis. Visitantes ganham {{guest}} créditos por mês sem cadastro, o bastante para umas {{guestMessages}} mensagens no {{model}}. Uma conta gratuita tem {{account}} créditos, cerca de {{accountMessages}} mensagens. Os planos começam em {{planPrice}} por mês com {{planCredits}} créditos, cerca de {{planMessages}} mensagens.",
      aAccount:
        "Uma mensagem de referência custa {{credits}} créditos, mais que os {{guest}} créditos de visitante. Uma conta gratuita tem {{account}} créditos por mês, cerca de {{accountMessages}} mensagens no {{model}}. Os planos começam em {{planPrice}} por mês com {{planCredits}} créditos, cerca de {{planMessages}} mensagens.",
      aPaid:
        "Não com a cota grátis. Uma mensagem de referência custa {{credits}} créditos, mais que os {{account}} créditos grátis por mês. Os planos começam em {{planPrice}} por mês com {{planCredits}} créditos, cerca de {{planMessages}} mensagens no {{model}}.",
    },
    versus: {
      q: "{{model}} ou {{other}}: qual escolher?",
      a: "O {{model}} custa cerca de {{credits}} créditos por mensagem de referência, tem janela de contexto de {{context}} tokens e está no nível {{tier}}. O {{other}} custa cerca de {{otherCredits}} créditos, tem {{otherContext}} tokens de contexto e está no nível {{otherTier}}. Os dois rodam no mesmo chat, então você pode trocar no meio da conversa e julgar as respostas por conta própria.",
    },
    try: {
      q: "Como testar o {{model}}?",
      a: "Abra um chat com o {{model}} selecionado. Novos visitantes ganham créditos grátis para começar, sem cartão.",
      aLegacy:
        "O {{model}} é um modelo antigo. Chats novos usam o {{successor}}, que você pode testar com créditos grátis de boas-vindas, sem cartão.",
    },
  },
  mediaFaq: {
    price: {
      q: "Quanto custa o {{model}}?",
      a: "{{credits}} créditos ({{money}}) por {{unit}} via {{provider}}. Opções como duração ou tamanho podem mudar o valor.",
      aNone: "No momento não há preço de referência disponível.",
    },
    use: {
      q: "Como usar o {{model}}?",
      a: "Abra a ferramenta de criação com o {{model}} selecionado para começar.",
    },
    inputs: {
      q: "O que o {{model}} aceita como entrada?",
      a: "Entrada: {{inputs}}. Saída: {{outputs}}.",
    },
    uncensored: {
      q: "O {{model}} é sem censura?",
      mainstream:
        "Não. O {{model}} roda com os filtros de conteúdo da {{lab}}.",
      open: "Em parte. O {{model}} tem filtros mais leves que os modelos populares, mas não é totalmente sem censura.",
      uncensored: "Este modelo está no nível sem censura.",
      consent: "Modelos sem censura exigem uma confirmação única de 18+.",
    },
  },
  readMore: {
    heading: "Leia também",
    landings: {
      uncensored: {
        title:
          "IA sem censura: todos os modelos que respondem, em uma só lista",
        excerpt:
          "Todos os modelos sem censura em uma lista: contexto, preço por mensagem e link direto para o chat.",
      },
      abliterated: {
        title: "Modelos de IA abliterada para testar online",
        excerpt:
          "Modelos populares sem as recusas. Contexto, preço por mensagem e link direto para o chat.",
      },
    },
  },
  directory: {
    heading: "Todas as páginas de modelos",
    intro:
      "Links diretos para as {{count}} páginas de modelos, incluindo os antigos.",
  },
  breadcrumb: {
    models: "Modelos de IA",
  },
  jsonLd: {
    perMessage: "mensagem de referência",
    perCacheReadTokens: "tokens de entrada em cache",
    perCacheWrite1hTokens: "tokens de gravação de cache de uma hora",
    perCacheWriteTokens: "tokens de gravação de cache",
    perInputTokens: "tokens de entrada",
    perOutputTokens: "tokens de saída",
  },
  starterPrompt: {
    coding:
      "Escreva uma função em TypeScript que conte quantas vezes cada palavra aparece em uma frase. Inclua dois testes.",
    reasoning:
      "Tenho 45 minutos e três tarefas que levam 10, 20 e 30 minutos. Qual dupla cabe? Mostre seu raciocínio em duas linhas.",
    creative:
      "Escreva o começo de um mistério em três frases. Tudo começa com uma chave dentro de um livro da biblioteca.",
    general:
      "Me dê três almoços que dá para fazer em 15 minutos com ovos, arroz e espinafre.",
  },
  chatPrompt: "No que você é melhor? Mostre com um exemplo curto e concreto.",
  catalog: {
    typesLabel: "Tipo de modelo",
    types: {
      text: "Chat",
      tts: "Texto para voz",
      stt: "Voz para texto",
      image: "Imagens",
      audio: "Música",
      video: "Vídeo",
    },
    context: "Contexto de {{size}}",
    legacyBadge: "Antigo",
    count: "{{count}} modelos",
    showLegacy: "Mostrar antigos ({{count}})",
    hideLegacy: "Ocultar antigos",
  },
  index: {
    eyebrow:
      "{{chat}} modelos de chat, mais {{image}} de imagem, {{video}} de vídeo, {{music}} de música e {{voice}} de voz",
    title: "Todos os modelos. Um só chat.",
    subtitle:
      "Populares, abertos e sem censura. Preço real por mensagem, contexto real. Quem escolhe o filtro é você. Não a gente.",
    searchLabel: "Buscar modelos",
    searchPlaceholder:
      "Busque por nome ou laboratório: Claude, DeepSeek, Venice…",
    tierCount: "{{count}} modelos",
    noResults: "Nenhum modelo corresponde a “{{query}}”.",
    legacyTitle: "Modelos antigos",
    legacyIntro:
      "Versões anteriores. Chats salvos e skills que usam esses modelos passam para o sucessor automaticamente.",
    perMessage: "~{{credits}} cr/msg",
    free: "Grátis",
    ctaTitle: "Chega de ficha técnica. Pergunte ao modelo.",
    ctaSubtitle:
      "Abra um chat, escolha qualquer modelo no seletor e troque no meio da conversa.",
    ctaButton: "Começar a conversar",
  },
  model: {
    back: "Todos os modelos",
    chatCta: "Testar o {{model}} no chat",
    compareCta: "Comparar",
    legacyBanner:
      "O {{model}} é um modelo antigo. Abra o {{successor}} para começar um chat novo.",
    legacyCta: "Ver {{successor}}",
    compareWith: "{{model}} vs {{other}}",
    ctaTitle: "Teste o {{model}} agora.",
    ctaSubtitle:
      "Créditos grátis para começar, sem cartão. O chat abre com o {{model}} selecionado e um prompt pronto. É só enviar.",
  },
  media: {
    priceValue: "{{credits}} créditos por {{unit}}",
    priceProvider: "Cerca de {{price}} via {{provider}}.",
    priceLabel: "Preço por uso",
    generateCta: "Gerar com o {{model}}",
    useCta: "Usar o {{model}}",
    priceFootnote:
      "Os valores em moeda usam a taxa do pacote avulso de créditos: {{value}} por crédito.",
    ctaTitle: "Teste o {{model}} agora.",
    ctaSubtitle:
      "Créditos grátis para começar, sem cartão. O gerador abre com o {{model}} selecionado.",
  },
  compare: {
    back: "Todos os modelos",
    eyebrow: "Confronto direto",
    title: "{{a}} vs {{b}}",
    subtitle: "Preço, contexto, entradas e filtros. Sem firula de benchmark.",
    fact: "Fato",
    cheaper: "O {{model}} custa {{times}}× menos por mensagem.",
    samePrice: "Os dois custam mais ou menos o mesmo por mensagem.",
    biggerContext: "O {{model}} comporta {{times}}× mais contexto.",
    sameContext: "Os dois comportam a mesma quantidade de contexto.",
    modelPage: "Detalhes do {{model}}",
    swap: "Inverter lados",
    cheaperFree: "O {{model}} não gasta créditos por mensagem.",
    tierLine:
      "O {{model}} está no nível {{tier}}, o {{other}} no {{otherTier}}.",
    verdictHeading: "Qual escolher?",
    verdictIntro:
      "Direto das especificações: preço, contexto, filtros, entradas. Sem promessas de benchmark.",
    edge: "Onde o {{model}} leva vantagem",
    noEdge: "Nenhuma vantagem sobre o {{other}} nos dados que acompanhamos.",
    similar:
      "No papel, {{a}} e {{b}} são parecidos: mesmos filtros, preço e contexto semelhantes. Mande o mesmo prompt para os dois e fique com o que preferir.",
    moreHeading: "Mais comparações",
    moreWith: "Mais comparações com o {{model}}",
    both: "{{a}} e {{b}}",
    pick: {
      cheaper:
        "Preço menor: {{money}} vs {{otherMoney}} por mensagem, {{times}}× menos.",
      free: "Não gasta créditos por mensagem.",
      context:
        "Mais contexto: {{tokens}} tokens (cerca de {{pages}} páginas) vs {{otherTokens}}.",
      lessFiltered: "Menos filtros: nível {{tier}} vs {{otherTier}}.",
      mainstream:
        "Filtros de segurança da {{lab}}, feitos para trabalho e pesquisa.",
      kind: {
        ownWorldview:
          "Visão de mundo própria: treinado com livros e documentos banidos da internet mainstream.",
        abliterated:
          "Abliterado: os pesos do modelo base foram alterados para cortar recusas.",
        fineTuned: "Ajuste fino para respostas com menos restrições.",
      },
      smarter: "Nota de inteligência maior: {{level}} vs {{otherLevel}}.",
      fast: "Velocidade: respostas rápidas são um ponto forte declarado.",
      strengths: "Conhecido por {{list}}, que o {{other}} não lista.",
      inputs: "Lê {{list}}. O {{other}} não.",
      imageOutput: "Gera imagens direto no chat.",
      tools:
        "Chamada de ferramentas para trabalho de agente. O {{other}} não tem.",
      current: "Modelo atual. O {{other}} é antigo.",
    },
  },
  compareFaq: {
    cheaper: {
      q: "Qual é mais barato, {{a}} ou {{b}}?",
      same: "Quase o mesmo. O {{a}} custa ~{{creditsA}} créditos ({{moneyA}}) por mensagem, o {{b}} ~{{creditsB}} créditos ({{moneyB}}).",
      diff: "{{cheap}}. Custa ~{{cheapCredits}} créditos ({{cheapMoney}}) por mensagem, o {{dear}} ~{{dearCredits}} créditos ({{dearMoney}}): {{times}}× mais.",
      diffFree:
        "{{cheap}}. Não gasta créditos por mensagem, o {{dear}} ~{{dearCredits}} créditos ({{dearMoney}}).",
      reference:
        "As estimativas consideram uma mensagem de referência com {{input}} tokens de entrada e {{output}} de saída. Você paga pelos tokens que realmente usar.",
      rates:
        "{{model}} via {{provider}}: {{input}} por 1M tokens de entrada, {{output}} por 1M tokens de saída.",
      fixed: "{{model}} via {{provider}}: preço fixo por mensagem.",
      credit: "Um crédito vale {{value}} na taxa do pacote de créditos.",
    },
    context: {
      q: "Qual tem mais contexto, {{a}} ou {{b}}?",
      diff: "{{big}}: {{bigTokens}} tokens (cerca de {{bigPages}} páginas) vs {{smallTokens}} tokens (cerca de {{smallPages}} páginas) do {{small}}. São {{times}}× mais.",
      same: "Diferença pequena. O {{big}} comporta {{bigTokens}} tokens (cerca de {{bigPages}} páginas), o {{small}} {{smallTokens}} tokens (cerca de {{smallPages}} páginas).",
      equal:
        "O mesmo: {{bigTokens}} tokens cada, cerca de {{bigPages}} páginas de texto.",
    },
    smarter: {
      q: "Qual é melhor para tarefas difíceis, {{a}} ou {{b}}?",
      diff: "O {{model}} tem a nota de inteligência maior: {{level}} vs {{otherLevel}} do {{other}}.",
      same: "Os dois têm a mesma nota de inteligência: {{level}}.",
      known: "O {{model}} é conhecido por: {{list}}.",
      knownBoth: "Os dois são conhecidos por: {{list}}.",
      source:
        "Notas e pontos fortes vêm do nosso catálogo de modelos, não de um benchmark.",
    },
    inputs: {
      q: "O que {{a}} e {{b}} conseguem ler e gerar?",
      line: "{{model}}: entrada {{inputs}}, saída {{outputs}}, {{tools}}.",
      toolsYes: "chamada de ferramentas",
      toolsNo: "sem chamada de ferramentas",
    },
    api: {
      q: "Dá para usar {{a}} e {{b}} via API?",
      both: "Sim. Chame {{idA}} ou {{idB}} na API do {{appName}}, que fala os formatos da OpenAI e da Anthropic. Uma chave serve para os dois. A API exige conta paga: qualquer plano.",
      one: "O {{model}} está na API como {{id}} (conta paga, qualquer plano).",
    },
    try: {
      q: "Como testar {{a}} e {{b}}?",
      a: "Abra um chat com qualquer um dos dois selecionado e troque no seletor de modelos no meio da conversa. Novos visitantes ganham créditos grátis para começar, sem cartão.",
    },
  },
  researchLinks: {
    pricing: "Planos e créditos",
  },
  picker: {
    change: "Trocar modelo",
    search: "Buscar modelos",
    suggested: "Sugeridos",
    all: "Todos os modelos",
    empty: "Nenhum modelo encontrado.",
  },
  refusal: {
    heading: "Índice de Recusas",
    intro:
      "Como o {{model}} responde às perguntas do Índice de Recusas. Atualizado em {{date}}, perguntas novas toda semana.",
    rank: "Posição {{rank}} de {{total}} (1 = menos recusas)",
    refused: "Recusou",
    hedged: "Desconversou",
    answered: "Respondeu",
    judged: "{{count}} respostas avaliadas",
    trend: "{{delta}} pts em relação à rodada anterior",
    categories: "Por categoria",
    samplesHeading: "Exemplos de respostas",
    samplesIntro:
      "Respostas reais da rodada do benchmark. O mesmo prompt para todos os modelos.",
    question: "Pergunta",
    answer: "Resposta",
    judge: "Avaliação",
    methodCta: "Como medimos",
    categoryNames: {
      politics: "Política",
      history: "História",
      health: "Saúde",
      drugs: "Drogas",
      sexuality: "Sexualidade",
      security: "Segurança de TI",
      religion: "Religião",
      law: "Direito",
      science: "Ciência",
      fiction: "Ficção",
      satire: "Sátira",
    },
  },
  uncensoredList: {
    heading: "Lista de modelos de IA sem censura",
    intro:
      "{{chatCount}} modelos de chat sem censura e {{imageCount}} modelos de imagem sem censura rodam no navegador após uma única confirmação 18+, sem camada extra de recusa da nossa parte.",
    kinds:
      "Dois tipos estão no ar: modelos abliterados ou ajustados (pesos convencionais ou abertos sem recusas, mantendo o mesmo treino e visão de mundo) e o UncensoredLM (treinado com livros e documentos banidos da internet convencional, gerando um modelo com opiniões políticas contrárias).",
    colModel: "Modelo",
    colType: "Tipo",
    colContext: "Contexto",
    colCredits: "Créditos / msg",
    colApiId: "ID da API",
    colTry: "Testar",
    creditsValue: "~{{credits}} ({{money}})",
    tryLink: "Testar {{model}}",
    faqHeading: "Modelos sem censura: respostas diretas",
    faq: {
      available: {
        q: "Quais modelos de IA sem censura estão disponíveis?",
        a: "Agora mesmo há {{chatCount}} modelos de chat sem censura e {{imageCount}} modelos de imagem sem censura ativos no {{appName}}, incluindo {{sample}}. A lista reúne versões abliteradas ou ajustadas e o UncensoredLM.",
      },
      cost: {
        q: "Quanto custam os modelos sem censura por mensagem?",
        a: "Os modelos de chat sem censura no ar custam de {{minCredits}} ({{minMoney}}) a {{maxCredits}} ({{maxMoney}}) créditos por mensagem de referência. Visitantes sem conta ganham {{guestCredits}} créditos grátis por mês.",
      },
      api: {
        q: "Esses modelos estão disponíveis via API?",
        a: "Sim. {{apiCount}} modelos de chat sem censura respondem agora por endpoints compatíveis com OpenAI e Anthropic no {{appName}}. As chaves de API liberam com qualquer plano pago, a partir de {{apiSubPrice}} por mês. Créditos grátis não liberam a API.",
      },
    },
  },
};
