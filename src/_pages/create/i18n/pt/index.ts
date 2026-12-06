import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Geração com IA",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Estúdio de mídia",
  navName: "Estúdio",
  hub: {
    metaTitle: "Estúdio de IA sem censura: imagem, vídeo, voz e música",
    metaDescription:
      "Crie imagens, vídeos, músicas, efeitos sonoros, voz e transcrições com IA em um só estúdio. Modelos sem censura e populares lado a lado. Pague por resultado.",
    keywords:
      "estúdio de mídia com IA, gerador de imagens com IA sem censura, gerador de vídeo com IA, gerador de música com IA, texto para fala, fala para texto",
    title: "Estúdio de mídia",
    subtitle:
      "{{count}} ferramentas. Todos os grandes modelos, inclusive os sem censura. Pague por resultado e fique com tudo o que criar.",
    from: "A partir de {{price}}",
    free: "Grátis",
    models: "{{count}} modelos",
    voices: "{{count}} vozes",
    open: "Abrir",
  },
  asyncProgress:
    "Gerando. Vídeo, música e efeitos sonoros costumam levar de um a três minutos. O progresso também aparece no seu histórico.",
  ooc: {
    title: "Créditos grátis insuficientes",
    need: "Esta geração precisa de {{amount}} créditos.",
    description:
      "Uma conta grátis recebe {{signedIn}} créditos por mês, {{max}} com a newsletter. Crie sua conta e você volta para cá com suas configurações salvas.",
    signUp: "Criar conta grátis",
    defaults: "Testar configurações mais baratas",
    haveAccount: "Já tem conta?",
    logIn: "Entrar",
  },
  moreOptions: "Mais opções",
  modelDefault: "Automático",
  model: "Modelo",
  voice: "Voz",
  estimate: "Custo estimado",
  credits: "{{amount}} créditos",
  failed: "A geração falhou",
  historyError:
    "Não foi possível abrir seu histórico do Estúdio. Tente de novo.",
  unavailable: "Nenhum modelo está disponível para este gerador agora.",
  file: "Arquivo de áudio",
  language: "Idioma da gravação",
  languageAuto: "Detectar automaticamente",
  needsImage: "Precisa de uma imagem de entrada",
  commercialUse: {
    compare: "Todos os modelos por licença",
    title: "Uso comercial por modelo",
    intro:
      "A licença de cada modelo define o que você pode fazer com o resultado, por exemplo em um anúncio ou num projeto para cliente. Confira o status antes de publicar.",
    showAll:
      "Todos os {{count}} modelos por licença ({{allowed}} permitem uso comercial)",
  },
  referenceAudio: "URL do áudio de referência",
  durationSeconds: "Duração da gravação em segundos",
  duration: "Duração",
  ratio: "Proporção",
  size: "Tamanho",
  quality: "Qualidade",
  reference: "URL da imagem de referência",
  startImageRequired:
    "Este modelo anima uma imagem. Adicione uma imagem inicial para gerar.",
  lastFrame: "URL do último quadro",
  creating: "Gerando · {{seconds}} s",
  submitImage: "Gerar imagem",
  submitVideo: "Gerar vídeo",
  submitMusic: "Gerar música",
  submitSound: "Gerar som",
  submitEdit: "Editar imagem",
  submitUpscale: "Ampliar imagem",
  imageModes: {
    label: "Ferramentas de imagem",
    generate: "Criar",
    edit: "Editar",
    upscale: "Ampliar",
  },
  editSource: "Imagem para editar",
  upscaleSource: "Imagem para ampliar",
  sourceHint:
    "Cole um link direto para um arquivo PNG, JPEG ou WebP, ou abra um resultado no seu histórico e toque em Editar ou Ampliar.",
  noEditModels: "Nenhum modelo de edição de imagem está disponível agora.",
  submitSpeech: "Gerar voz",
  submitTranscribe: "Transcrever áudio",
  meteredCost: "A cobrança final usa o consumo informado pelo provedor.",
  estimatePending: "Adicione um áudio para estimar o custo.",
  needsCredits: "Precisa de {{amount}} créditos",
  units: {
    image: "{{amount}} créditos / imagem",
    video: "{{amount}} créditos / s",
    music: "{{amount}} créditos / faixa",
    sound: "{{amount}} créditos / s",
    speech: "{{amount}} créditos / 1.000 caracteres",
    transcribe: "{{amount}} créditos / min",
    tokenImage: "≈ {{amount}} créditos / imagem",
  },
  kinds: {
    image: {
      label: "Imagem",
      tab: "Imagem",
      pitch:
        "Texto para imagem, edição de foto ou ampliação em 4x. Foto realista, anime, arte, o que você descrever.",
      title: "Criar uma imagem",
      metaTitle: "Gerador de imagens com IA sem censura | {{appName}}",
      metaDescription:
        "Gere imagens a partir de texto ou edite fotos com modelos de IA sem censura, abertos e populares lado a lado. Pague por imagem, com créditos grátis.",
      description:
        "Gere imagens a partir de texto, edite uma foto ou amplie com modelos sem censura, abertos e populares, tudo no mesmo saldo de créditos.",
      keywords:
        "gerador de imagens com IA sem censura, arte com IA, texto para imagem",
    },
    video: {
      label: "Vídeo",
      tab: "Vídeo",
      pitch:
        "Texto ou um quadro inicial vira um clipe. Escolha duração, proporção e resolução.",
      title: "Criar um vídeo",
      metaTitle: "Gerador de vídeo com IA: modelos ativos | {{appName}}",
      metaDescription:
        "Transforme um prompt ou um quadro inicial em um clipe com os principais modelos, sem marca d'água nossa. Escolha duração e formato. Pague por resultado.",
      description:
        "Transforme um prompt ou um quadro de referência em um clipe, com controle total de duração, proporção e resolução.",
      keywords:
        "gerador de vídeo com IA, gerador de vídeo com IA sem censura, texto para vídeo, imagem para vídeo",
    },
    music: {
      label: "Música",
      tab: "Música",
      pitch:
        "Uma faixa completa a partir de um prompt: clima, gênero, instrumentos, duração.",
      title: "Criar música",
      metaTitle: "Gerador de música com IA: {{appName}}",
      metaDescription:
        "Gere uma faixa completa a partir de um prompt: clima, gênero, instrumentos e duração. Vários modelos de música em um só estúdio. Pague por resultado.",
      description:
        "Descreva o clima, os instrumentos e a duração da sua faixa.",
      keywords: "gerador de música com IA, texto para música, música com IA",
    },
    sound: {
      label: "Som",
      tab: "Som",
      pitch:
        "Passos, chuva, explosões, cliques de interface. Descreva um som e receba o clipe.",
      title: "Criar um efeito sonoro",
      metaTitle: "Gerador de efeitos sonoros com IA | {{appName}}",
      metaDescription:
        "Descreva um som e receba o clipe em segundos: foley, ambientes, impactos, cliques de interface. ElevenLabs e modelos abertos lado a lado. Pague por segundo de áudio.",
      description: "Descreva o som, escolha a duração e baixe o clipe.",
      keywords:
        "gerador de efeitos sonoros com IA, texto para efeito sonoro, gerador de SFX, foley",
    },
    speech: {
      label: "Voz",
      tab: "Voz",
      pitch:
        "Seu roteiro lido em voz alta por vozes naturais em vários idiomas.",
      title: "Dê voz ao seu texto",
      metaTitle: "Texto para fala com IA: {{appName}}",
      metaDescription:
        "Cole um roteiro, escolha uma voz e baixe o áudio. Vozes de IA naturais em vários idiomas, de diversos provedores. Pague só pelo que gerar.",
      description: "Escolha uma voz para ler seu roteiro em voz alta.",
      keywords: "texto para fala, voz com IA, TTS",
    },
    transcribe: {
      label: "Transcrever",
      tab: "Transcrever",
      pitch: "Envie uma gravação e receba o texto limpo. Baixe como arquivo.",
      title: "Transcrever áudio",
      metaTitle: "Transcrição de áudio com IA online | {{appName}}",
      metaDescription:
        "Envie um áudio e transforme a fala em texto limpo para baixar, em dezenas de idiomas. Compare Whisper, Deepgram e outros modelos. Pague por resultado.",
      description: "Transforme uma gravação em uma transcrição para baixar.",
      keywords: "fala para texto, transcrição com IA, áudio para texto",
    },
  },
  answer: {
    faqTitle: "Perguntas frequentes",
    table: {
      colModel: "Modelo",
      colTier: "Nível de filtro",
      colInput: "Entrada",
      colCost: "Preço",
      imageRequired: "Imagem obrigatória",
      textOrImage: "Prompt de texto",
    },
    links: {
      abliterated: "Modelos abliterados online: teste no navegador",
      noSignUp: "Chat de IA sem censura e sem cadastro: créditos de visitante",
      api: "API de IA sem censura: compatível com OpenAI e Anthropic",
      faq: "FAQ de IA sem censura: respostas diretas",
    },
    image: {
      heading:
        "Gerador de imagens com IA sem censura: modelos, níveis e preços",
      lead: "O {{appName}} roda {{uncensoredCount}} modelos de imagem com IA sem censura ao lado de modelos abertos e populares, {{modelCount}} no total, a partir de {{uncensoredPrice}} por imagem sem censura. Sem desfoque. Comece com {{guestCredits}} créditos grátis de visitante por mês, sem cadastro, ou use os mesmos modelos pela API de imagens /v1 com qualquer plano a partir de {{subPrice}} por mês. O chat, no mesmo saldo, roda modelos abliterados e o UncensoredLM, treinado com livros e documentos banidos da internet mainstream.",
      tableTitle: "Os {{modelCount}} modelos de imagem ativos comparados",
      guideLink:
        "Guia completo do gerador de imagens com IA sem censura e melhores escolhas por tarefa",
      faq: {
        uncensored: {
          q: "Quais modelos de imagem são realmente sem censura?",
          a: "Os {{uncensoredCount}} modelos marcados como Sem censura na tabela acima. O mais barato é o {{uncensoredName}}, a {{uncensoredPrice}} por imagem. Eles são liberados depois de uma confirmação única de maioridade (18+).",
        },
        free: {
          q: "Posso usar o gerador de imagens com IA sem censura sem criar conta?",
          a: "Sim. Visitantes recebem {{guestCredits}} créditos grátis por mês, sem conta. Uma conta grátis dá até {{freeCredits}} créditos por mês ({{maxCredits}} com a newsletter).",
        },
        api: {
          q: "Esses modelos de imagem estão disponíveis via API?",
          a: "Sim. Os mesmos modelos de imagem rodam nos nossos endpoints /v1/images/generations e /v1/images/edits, compatíveis com OpenAI. Qualquer compra libera chaves de API, com planos a partir de {{subPrice}} por mês.",
        },
      },
    },
    video: {
      heading: "Existe um gerador de vídeo com IA sem censura aqui?",
      lead: "Sim, para nudez e cenas sensuais. O Seedance 2.5 Uncensored e sua versão rápida Flash geram o que os modelos de vídeo comuns recusam, depois de você confirmar uma única vez que tem 18 anos. Sexo explícito ainda sai suavizado. Todos os outros modelos de vídeo rodam com os filtros dos seus laboratórios e provedores. Vídeo a partir de {{cheapestPrice}} por segundo no {{cheapestName}}, sem marca d'água nossa. Para conteúdo totalmente explícito com o mesmo saldo, use os modelos de imagem sem censura ou o chat sem censura: modelos abliterados e o UncensoredLM, treinado com livros e documentos banidos da internet convencional.",
      tableTitle: "Os {{modelCount}} modelos de vídeo ativos comparados",
      guideLink:
        "Comparativo completo de geradores de vídeo com IA: duração, áudio e quadros",
      faq: {
        uncensored: {
          q: "Existe um gerador de vídeo com IA sem censura no {{appName}}?",
          a: "Sim. O Seedance 2.5 Uncensored e o Seedance 2.5 Flash Uncensored mostram nudez e cenas sensuais depois de você confirmar uma única vez que tem 18 anos. Sexo explícito sai suavizado. Todo outro modelo de vídeo roda com os filtros do seu provedor, e trabalho recusado não custa nada.",
        },
        free: {
          q: "Posso testar a geração de vídeo com IA sem conta?",
          a: "Sim. Visitantes recebem {{guestCredits}} créditos grátis por mês, {{freeCredits}} com uma conta grátis e {{maxCredits}} com a newsletter. O modelo mais barato agora é o {{cheapestName}}, a {{cheapestCredits}} créditos por segundo.",
        },
        api: {
          q: "Posso gerar vídeos pela API?",
          a: "Sim. Os mesmos modelos de vídeo rodam de forma assíncrona em POST /v1/videos, cobrados dos mesmos créditos. Qualquer compra libera chaves de API, com planos a partir de {{subPrice}} por mês.",
        },
      },
    },
  },
};
