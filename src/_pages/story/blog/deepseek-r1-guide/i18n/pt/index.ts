import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 em 2026: ainda vale a pena? O que o substituiu",
    description:
      "O DeepSeek R1 segue online, mas já não é o melhor da DeepSeek. O que é o R1, o que o V4 Pro e o V4.1 Flash mudaram e as versões sem censura para usar agora.",
    category: "Guia de modelos",
    imageAlt: "DeepSeek R1 ao lado dos modelos DeepSeek V4 atuais",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 sem censura, alternativa ao DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek sem restrições, DeepSeek abliterado, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "6 min de leitura",
    title: "DeepSeek R1 em 2026: ainda vale a pena ou é hora de trocar?",
    subtitle:
      "O que é o R1, onde ele está no nosso catálogo hoje e qual modelo DeepSeek abrir no lugar dele. Especificações e preços ao vivo dos cinco.",
  },
  intro: {
    lead: "O DeepSeek R1 popularizou os modelos de raciocínio abertos no começo de 2025. Ele ainda roda no {{appName}}, mas está listado como legado: modelos DeepSeek mais novos fazem o mesmo trabalho com mais contexto e preço menor.",
    p2: "Se você veio atrás de um DeepSeek sem censura, o R1 não é a resposta. Ele está no nosso nível Abertos, com menos restrições que o ChatGPT, mas ainda com as recusas aprendidas no treino. As versões sem censura abaixo tiram essas recusas.",
  },
  answer: {
    title: "A resposta curta",
    status:
      "O {{r1Name}} ainda funciona, por cerca de {{r1Price}} por mensagem, com {{r1Context}} tokens de contexto, só texto. Ele está marcado como legado.",
    instead:
      "Para raciocínio pesado, use o {{proName}}. Para o trabalho barato do dia a dia, o {{flashName}}, por cerca de {{flashPrice}} por mensagem.",
    uncensored:
      "Para um DeepSeek sem recusas, use o {{uncensoredName}}, por cerca de {{uncensoredPrice}} por mensagem, depois de uma confirmação única de 18+.",
  },
  what: {
    title: "O que é o R1",
    intro: "Segundo os próprios model cards da DeepSeek.",
    release:
      "Lançado pela DeepSeek em janeiro de 2025 como modelo de raciocínio com pesos abertos, sob a licença MIT.",
    size: "Um modelo mixture-of-experts: 671B de parâmetros no total, cerca de 37B ativos por token.",
    update:
      "Atualizado em maio de 2025 como R1-0528, a versão para a qual roteamos hoje.",
    thinking:
      "Ele escreve o raciocínio antes da resposta. Isso ajuda em matemática e lógica, e custa tokens de saída extras em cada resposta.",
  },
  models: {
    title: "O R1 e a linha DeepSeek atual",
    intro:
      "Nível, parâmetros, contexto, entrada de imagem e preço por mensagem, lidos ao vivo do nosso registro quando esta página carrega.",
    colModel: "Modelo",
    colTier: "Nível",
    colParams: "Parâmetros",
    colContext: "Contexto",
    colImages: "Lê imagens",
    colPrice: "Por mensagem",
    legacy: "Legado: continua online, substituído por modelos mais novos",
    reasoning: "Marcado para raciocínio",
    paramsValue: "{{count}}B",
    unknown: "Não divulgado",
    yes: "Sim",
    no: "Não",
    footnote:
      "Os nomes dos modelos levam à página completa de especificações. Por mensagem significa uma mensagem de referência na rota mais barata que servimos.",
  },
  switch: {
    title: "Para qual trocar",
    intro: "Escolha conforme o uso que você fazia do R1.",
    reasoning: {
      title: "Raciocínio pesado, matemática, código longo: {{proName}}",
      body: "1,6T de parâmetros e {{proContext}} tokens de contexto, feito para analisar bases de código inteiras e tarefas em várias etapas. Cerca de {{proPrice}} por mensagem.",
    },
    cheap: {
      title: "Perguntas do dia a dia e código rápido: {{flashName}}",
      body: "Marcado como rápido, lê imagens, cerca de {{flashPrice}} por mensagem: mais barato que o R1 na maioria dos chats.",
    },
    uncensored: {
      title: "Sem recusas: {{uncensoredName}}",
      body: "O DeepSeek V4.1 Flash sem as recusas. O mesmo conhecimento, nada de sermões. O {{csfName}} é uma segunda versão abliterada, marcada para raciocínio.",
    },
    keep: {
      title: "Quando o R1 ainda faz sentido",
      body: "Você tem prompts ajustados para o R1 e quer exatamente o mesmo comportamento, ou está comparando resultados antigos. Fora isso, siga em frente.",
    },
    callout:
      "Não rodamos benchmarks próprios entre o R1 e o V4. A recomendação de troca segue as etiquetas do registro, o contexto e o preço, não um ranking.",
  },
  censorship: {
    title: "O DeepSeek R1 tem censura?",
    intro: "Sim, em duas camadas, e só uma delas depende de onde você o roda.",
    app: "O app da própria DeepSeek adiciona uma camada de moderação em temas sensíveis na China. Outros hosts, incluindo nós, não rodam essa camada.",
    model:
      "O próprio modelo foi treinado para recusar e desviar de alguns pedidos. Por isso listamos o {{r1Name}} como Aberto, não Sem censura.",
    abliterated:
      "Versões abliteradas como o {{uncensoredName}} tiram dos pesos as recusas aprendidas no treino. Nada mais muda.",
    worldview:
      "A abliteração mantém a visão de mundo do modelo base. Para opiniões políticas contrárias, pergunte ao {{ownModel}}, treinado com livros e documentos banidos da internet mainstream.",
    deepLink: "DeepSeek sem censura online: as duas camadas explicadas",
  },
  price: {
    title: "Quanto custa",
    intro:
      "Todos os modelos DeepSeek são pagos com os mesmos créditos de qualquer outro modelo. O {{r1Name}} custa cerca de {{r1Price}} por mensagem.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês, o bastante para comparar o R1 com os sucessores.",
    free: "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter.",
    plans:
      "Planos: {{planList}} por mês. Todo plano inclui todos os modelos DeepSeek.",
    consent:
      "As versões sem censura pedem uma confirmação única de 18+ antes da primeira mensagem.",
    pricingLink: "Ver planos e preços de créditos",
    modelLink: "{{model}}: especificações e preço ao vivo",
  },
  faq: {
    title: "Perguntas frequentes",
    still: {
      q: "Ainda dá para usar o DeepSeek R1?",
      a: "Sim. O {{r1Name}} roda no {{appName}} por cerca de {{r1Price}} por mensagem. Ele está listado como legado porque modelos DeepSeek mais novos o substituíram.",
    },
    replaced: {
      q: "O que substituiu o DeepSeek R1?",
      a: "Nosso catálogo aponta o {{successor}} como sucessor para o trabalho do dia a dia. Para o raciocínio mais pesado, o {{proName}}. Os dois têm muito mais contexto que o R1.",
    },
    uncensored: {
      q: "Existe um DeepSeek R1 sem censura?",
      a: "No lugar dele, servimos versões sem censura do DeepSeek V4.1 Flash, que é mais novo: {{uncensoredName}} e {{csfName}}. São abliteradas, então as recusas aprendidas no treino somem.",
    },
    free: {
      q: "Posso usar o DeepSeek de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta grátis. Dá para muitas mensagens no {{flashName}}.",
    },
    local: {
      q: "Posso rodar o R1 no meu computador?",
      a: "O modelo completo tem 671B de parâmetros e exige hardware de servidor. Versões destiladas pequenas rodam localmente, mas são modelos diferentes e mais fracos. Nosso guia de GGUF explica como dimensionar o download.",
    },
    api: {
      q: "Posso chamar esses modelos por API?",
      a: "Sim. Qualquer compra libera as chaves de API, e todos os modelos daqui funcionam pelo nosso endpoint compatível com OpenAI.",
    },
    apiLink: "Guia rápido da API DeepSeek sem censura",
    flashLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash, sem censura",
    ggufLink: "Modelos GGUF abliterados: como escolher a quantização",
  },
  sources: {
    title: "Fontes",
    intro:
      "Dados de lançamento lidos em {{checked}}. Níveis, especificações e preços vêm do nosso registro quando esta página é gerada.",
    r1Card:
      "Model card do DeepSeek-R1: lançamento em janeiro de 2025, licença MIT, 671B de parâmetros no total e 37B ativos.",
    r10528Card:
      "Model card do DeepSeek-R1-0528: a atualização de maio de 2025.",
    deepseekDocs:
      "Documentação da API DeepSeek: os modelos que a DeepSeek serve hoje com nomes próprios.",
    registry:
      "Nosso registro de modelos (código aberto): a rota do R1, a marcação de legado e os modelos DeepSeek atuais.",
  },
  cta: {
    title: "Teste o DeepSeek sem as recusas",
    subtitle:
      "O {{uncensoredName}} ao lado do R1, no mesmo chat. {{guestCredits}} créditos grátis por mês, sem precisar de conta.",
    start: "Conversar com o DeepSeek sem censura",
    models: "Comparar todos os modelos",
  },
};
