import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Melhor IA sem censura 2026: chat, imagens e vídeo",
    description:
      "A melhor IA sem censura para cada tarefa: chat, código, roleplay, imagens e vídeo. Escolhas de um catálogo ao vivo, com preços reais. Teste grátis.",
    category: "IA sem censura",
    imageAlt: "Os melhores modelos de IA sem censura, um por tarefa",
    keywords:
      "melhor IA sem censura, melhor IA sem censura 2026, melhores IAs sem censura, top IA sem censura, melhor chat de IA sem censura, melhor gerador de imagens sem censura, melhor modelo de IA sem censura, ferramentas de IA sem censura, melhor IA NSFW, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "IA sem censura",
    readTime: "7 min de leitura",
    title: "A melhor IA sem censura, escolhida pelo que você cria",
    subtitle:
      "Chat, código, histórias, imagens, vídeo: uma escolha para cada, com preços ao vivo. Tudo numa conta só, {{guestCredits}} créditos grátis por mês.",
  },
  intro: {
    lead: "A melhor IA sem censura depende do que você cria: {{reasoningModel}} para perguntas difíceis, {{everydayModel}} para o chat do dia a dia, {{fictionModel}} para roleplay e histórias, {{imageModel}} para imagens. Todos rodam no {{appName}} numa conta só, começando com {{guestCredits}} créditos grátis por mês e sem cadastro.",
    p2: "Por trás dessas escolhas há dois tipos de modelo sem censura. Modelos abliterados são modelos mainstream levemente alterados para não fugir das perguntas. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
  },
  quick: {
    title: "Melhor IA sem censura por tarefa",
    colJob: "Tarefa",
    colPick: "Escolha",
    colPrice: "Preço",
    colOpen: "Abrir",
    open: "Usar {{model}}",
    perMessage: "{{price}} / mensagem",
    perImage: "{{price}} / imagem",
    perClip: "{{price}} / clipe de {{seconds}} s",
    jobs: {
      reasoning: "Perguntas difíceis, análise",
      everyday: "Chat do dia a dia",
      coding: "Código e segurança",
      fiction: "Roleplay e ficção sombria",
      viewpoint: "Visões políticas contrárias",
      image: "Imagens a partir de texto",
      edit: "Editar suas fotos",
      video: "Vídeo",
    },
  },
  method: {
    title: "Como escolhemos",
    intro: "Três critérios. Nenhuma nota de benchmark inventada.",
    tier: "Ele responde? As escolhas de chat e imagem vêm do nosso nível sem censura: modelos que aceitam o pedido em vez de recusar.",
    base: "A base é forte? Um flagship abliterado mantém a inteligência do laboratório de origem. Um fine-tune pequeno troca parte dela por estilo.",
    price:
      "Quanto custa? Os preços vêm ao vivo do nosso catálogo: por mensagem no chat, por imagem ou por clipe na mídia, com a margem incluída.",
    callout:
      "Quer prova de que um modelo responde? O índice de recusas manda as mesmas perguntas para todos os modelos e conta quem recusa.",
    refusalLink: "O índice de recusas: qual IA responde o quê",
  },
  chat: {
    title: "Melhor IA sem censura para chat",
    intro:
      "As escolhas de texto lado a lado. Troque entre elas no mesmo chat; o histórico vai junto.",
    colModel: "Modelo",
    colStrengths: "Bom em",
    colContext: "Contexto",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com o {{model}}",
    viewpoint:
      "Para política e história, faça a mesma pergunta ao {{viewpointModel}} e ao {{reasoningModel}}. Eles foram treinados com fontes diferentes, e a distância entre as respostas é a parte útil.",
    llmLink: "Ranking completo: o melhor LLM sem censura para cada tarefa",
    kindsLink: "Abliterado vs sem censura: o que os rótulos significam",
  },
  images: {
    title: "Melhor IA sem censura para imagens e vídeo",
    intro:
      "{{uncensoredImageCount}} modelos de imagem no nível sem censura, com preço por imagem. Uns criam a partir de um prompt, outros editam a foto que você envia.",
    colModel: "Modelo",
    colDoes: "O que faz",
    colPrice: "Por imagem",
    colOpen: "Abrir",
    creates: "Cria imagens a partir de texto",
    edits: "Edita uma imagem enviada",
    videoUncensored:
      "Vídeo: o {{videoModel}} está no nível sem censura, a {{videoPrice}} por clipe de {{videoSeconds}} segundos.",
    videoOpen:
      "Vídeo: nenhum modelo de vídeo daqui está no nível sem censura ainda. A opção menos filtrada é o nível aberto; o {{videoModel}} custa {{videoPrice}} por clipe de {{videoSeconds}} segundos. Não colocamos filtro, mas a moderação do provedor dele pode recusar prompts explícitos.",
    generatorLink:
      "Gerador de imagens com IA sem censura: todos os modelos e preços",
    lustifyLink: "Guia do Lustify v8: prompts, limites, custo",
    videoLink: "Geradores de vídeo com IA comparados",
  },
  platform: {
    title: "Melhor plataforma de IA sem censura: um app ou vários?",
    intro:
      "Escolher o modelo é metade da decisão. A outra metade é onde ele roda.",
    one: "Um app com escolha de modelo: o {{appName}} reúne {{modelCount}} modelos, {{uncensored}} deles sem censura, num chat só e com um saldo de créditos. Você troca de modelo, não de conta.",
    single:
      "Serviços de um modelo só: um modelo próprio, muitas vezes barato. Quando ele recusa ou erra, não existe segunda opinião na mesma janela.",
    local:
      "Apps locais: privacidade total e nenhum preço por mensagem, mas só modelos pequenos cabem numa GPU doméstica.",
    compareLink: "Plataformas de IA sem censura comparadas",
    alternativesLink: "Alternativas de IA sem censura, serviço por serviço",
    restrictionsLink: "IA sem restrições: o que realmente some",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor IA sem censura no geral?",
      a: "Para perguntas difíceis, o {{reasoningModel}}: um modelo de ponta com as recusas removidas. Para chat barato do dia a dia, o {{everydayModel}}. Para imagens, o {{imageModel}}. No {{appName}}, todos dividem uma conta e um saldo.",
    },
    free: {
      q: "Qual é a melhor IA sem censura grátis?",
      a: "O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com uma conta grátis, para todos os modelos, inclusive os sem censura. Os modelos sem censura pedem uma confirmação única de 18+.",
    },
    images: {
      q: "Qual é o melhor gerador de imagens com IA sem censura?",
      a: "O {{imageModel}} para imagens a partir de um prompt, a {{imagePrice}} por imagem. Para mudar uma foto que você já tem, use um modelo de edição como o {{editModel}}.",
    },
    video: {
      q: "Existe gerador de vídeo com IA sem censura?",
      a: "Sim: o {{videoModel}} está no nível sem censura e custa {{videoPrice}} por clipe de {{videoSeconds}} segundos.",
      aOpen:
        "Ainda não no nosso nível sem censura. O {{videoModel}}, no nível aberto, custa {{videoPrice}} por clipe de {{videoSeconds}} segundos. Não colocamos filtro, mas a moderação do provedor dele pode recusar prompts explícitos, e uma geração recusada não custa nada.",
    },
    api: {
      q: "Posso usar esses modelos por API?",
      a: "Sim. Qualquer compra libera as chaves de API, e os modelos de texto respondem por endpoints compatíveis com OpenAI e Anthropic.",
    },
    private: {
      q: "Quem vê o que eu pergunto?",
      a: "Chats anônimos ficam guardados no seu navegador, não numa conta. O provedor do modelo ainda processa o prompt para responder, como em qualquer IA hospedada.",
    },
    hubLink: "Chat de IA sem censura: modelos, preços, como começar",
    freeLink: "IA sem censura grátis: todos os planos grátis conferidos",
    apiLink: "API de LLM sem censura: IDs de modelo e código",
  },
  cta: {
    title: "Teste as escolhas você mesmo",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta. Uma confirmação de 18+ e todos os modelos sem censura liberados.",
    start: "Começar um chat sem censura",
    image: "Criar uma imagem",
  },
};
