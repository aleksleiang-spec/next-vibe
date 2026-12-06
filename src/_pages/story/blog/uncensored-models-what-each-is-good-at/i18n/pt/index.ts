import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos de IA sem censura: para que serve cada um",
    description:
      "{{uncensoredCount}} modelos de IA sem censura comparados por tarefa: versões abliteradas que não fogem mais da pergunta e UncensoredLM, com visão própria. Teste grátis.",
    category: "Guia de modelos",
    imageAlt: "Guia de modelos sem censura do {{appName}}",
    keywords:
      "{{appName}}, modelos de IA sem censura, modelos abliterados, abliterado vs sem censura, Venice, GLM sem censura, DeepSeek sem censura, Gab Arya, FreedomGPT, UncensoredLM, roleplay sem censura, IA para roleplay sombrio, IA sem censura para política, IA de liberdade de expressão",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "7 min de leitura",
    title: "Modelos de IA sem censura: no que cada um é bom",
    subtitle:
      "Nenhum modelo é o melhor em tudo. Veja o que cada modelo sem censura faz bem, onde ele falha e como escolher o certo para cada tarefa.",
  },
  intro: {
    lead: "Qual modelo de IA sem censura usar? Hoje rodamos {{uncensoredCount}}, e a resposta depende da tarefa. Código e análise: um modelo de raciocínio como {{reasoningModel}} ou {{coderModel}}. Muito volume por pouco dinheiro: {{flashModel}}. Política, opiniões contra a corrente e a ficção mais sombria: {{ownModel}}, o modelo com visão de mundo própria.",
    p2: "Este é o tour honesto. Provedores reais, pontos fortes reais, fraquezas reais. E dois tipos de sem censura. A maioria dos modelos aqui são modelos mainstream com as recusas cortadas: mesmo treino, mesma visão de mundo, eles só param de fugir da pergunta. O UncensoredLM é o outro tipo: treinado com livros e documentos banidos da internet mainstream, com posições políticas que vão contra o mainstream. Essa diferença decide qual você leva para política, visões fora do mainstream e a ficção mais sombria. Para todo o resto, escolha pelo trabalho que você tem na frente, não pelo rótulo mais chamativo.",
  },
  whatItMeans: {
    title: 'O que "sem censura" significa de verdade aqui',
    p1: "Todo modelo da plataforma tem um nível de conteúdo: mainstream, aberto ou sem censura. Modelos sem censura respondem sem o teatro da recusa e sem o sermão moral. Eles chegam lá de dois jeitos. A maioria são modelos mainstream com o reflexo de recusa removido, por abliteração (a direção da recusa é cortada dos pesos) ou por um fine-tune de descensura. Mesma inteligência, mesmos dados de treino, mesma visão de mundo. Eles só param de dizer não. O outro jeito é uma visão de mundo diferente. O UncensoredLM vem da uncensored.ai e é treinado com livros e documentos banidos da internet mainstream. Pergunte sobre política e você recebe posições que os modelos mainstream não dão, com ou sem desbloqueio.",
    callout:
      "Desbloqueado versus uma visão de mundo diferente. Um modelo abliterado é um modelo mainstream que responde tudo: pergunte sobre política e ele responde como o laboratório de origem responderia, só que sem fugir. O UncensoredLM vê o mundo de outro jeito, então espere posições políticas contrárias. Escolha o primeiro para ter capacidade sem recusas. Escolha o segundo para ouvir o outro lado do debate.",
    p2: "Você escolhe o nível. Ninguém escolhe por você. Um modelo sem censura só responde assim porque você o selecionou, e você pode voltar para um modelo mainstream no mesmo chat, na mesma conta.",
  },
  groups: {
    builtUncensored: {
      title: "Conheça o que tem visão de mundo própria",
      intro:
        "O UncensoredLM é o ponto fora da curva. Não é um modelo mainstream desbloqueado que mantém a visão de mundo daquele modelo. Ele é treinado com livros e documentos banidos da internet mainstream, por isso lidera em três tarefas: perguntas políticas e polêmicas, visões que o mainstream não expressa e roleplay sombrio e tabu.",
    },
    creative: {
      title: "Quando você precisa de roleplay e ficção sombria",
      intro:
        "Personagens que não saem do papel, cenas que vão aonde a história vai. O UncensoredLM lidera no sombrio e no tabu. As alternativas ganham em campanhas longas, entrada de imagem ou preço.",
      topPickReason:
        "Roleplay e ficção sombrios e tabu, escritos sem rodeio. Nada de cena suavizada, de comentário moral do nada ou de personagem saindo do papel para te dar lição. O material de treino fica fora do consenso seguro, então nada empurra a história para algo mais manso. Um limite: 32K de contexto, então em campanhas muito longas ele esquece as primeiras cenas.",
    },
    viewpoint: {
      title: "Quando você quer política, polêmica ou outro ponto de vista",
      intro:
        "Parte de uma plataforma de liberdade de expressão é oferecer modelos que outras plataformas não oferecem. O UncensoredLM lidera aqui. A Gab Arya traz uma inclinação de direita assumida. O FreedomGPT vai direto ao ponto.",
      topPickReason:
        "Perguntas políticas e polêmicas respondidas no seu enquadramento. Posições heterodoxas defendidas por inteiro. Advogado do diabo levado a sério, sem puxar de volta para a linha do consenso e sem moralismo. Não é neutro e afirma pontos polêmicos com a mesma segurança que fatos estabelecidos, então confira os fatos.",
    },
    reasoning: {
      title: "Quando você precisa que ele pense",
      intro:
        "Raciocínio, código, análise. Modelos base fortes com as recusas removidas. A maior inteligência do conjunto sem censura.",
    },
    fast: {
      title: "Quando você precisa de rapidez e preço baixo",
      intro:
        "Custo baixo por mensagem, respostas rápidas, contexto grande, e os três leem imagens. Os burros de carga do dia a dia.",
    },
  },
  cards: {
    goodLabel: "Bom em",
    weakLabel: "Mais fraco em",
    pageLink: "Ver a página do {{model}}",
    topPickLabel: "Escolha principal",
    alternativesLabel: "Alternativas",
    uncensoredLm: {
      maker: "Uncensored.ai",
      basis:
        "Feito pela uncensored.ai e treinado com livros e documentos banidos da internet mainstream. 32K de contexto, só texto.",
      good: "Roleplay e ficção sombrios e tabu. Perguntas políticas e polêmicas. Visões fora do mainstream, defendidas no seu enquadramento. Sem moralismo, sem puxar de volta para a linha do consenso. Chama ferramentas.",
      weak: "Campanhas muito longas (32K de contexto), código e imagens. É experimental e afirma pontos polêmicos com a mesma segurança que fatos estabelecidos, então confira os fatos que ele te dá.",
    },
    freedomgpt: {
      maker: "Age of AI",
      basis: "Linhagem de pesos abertos. 32K de contexto.",
      good: "Respostas diretas e rápidas, sem sermão. O chatbot que abriu a categoria de liberdade de expressão, ajustado para falar sem rodeio.",
      weak: "Profundidade. Ferramentas, código e argumentos longos não são o forte dele. Para uma visão de mundo diferente, e não só menos recusas, o UncensoredLM vai mais longe.",
    },
    arya: {
      maker: "Gab",
      basis: "Modelo base não divulgado. 131K de contexto.",
      good: "Uma assistente de direita, nas palavras do próprio criador. Escolha quando quiser essa inclinação de propósito. Contexto longo, chama ferramentas.",
      weak: "Amplitude. Ela argumenta de um lado só, por design. A base e o treino não são divulgados, então trate os detalhes como não verificados. Não é feita para programar.",
    },
    venice: {
      maker: "Venice.ai",
      basis:
        "Dolphin Mistral 24B, edição Venice. 128K de contexto, lê imagens.",
      good: "Generalista sem censura barato, com uma das menores taxas de recusa que existem. Ficção, conversa aberta, entrada de imagem, 128K de contexto.",
      weak: "Recusas removidas, visão de mundo mantida: é um fine-tune do Mistral, e isso aparece em cenas sombrias e em política. Código e análise pesada. As chamadas de ferramenta passam por um caminho baseado em prompt.",
    },
    veniceRoleplay: {
      maker: "Venice.ai",
      basis: "24B ajustado para roleplay. 128K de contexto, lê imagens.",
      good: "Campanhas longas. Os 128K de contexto mantêm as primeiras cenas ao alcance, e ele foi ajustado para manter a voz do personagem. Lê imagens para arte de personagem e referências de cena.",
      weak: "Recusas removidas, visão de mundo mantida, então o enquadramento da base pode suavizar o material mais sombrio. Qualquer coisa analítica: ele é um contador de histórias, não um assistente.",
    },
    deepseekFlash: {
      maker: "DeepSeek (via Venice)",
      basis:
        "DeepSeek V4.1 Flash, recusas removidas. 1M de contexto, lê imagens.",
      good: "Contexto enorme para mundos extensos a preço baixo. Lê imagens, chama ferramentas e escreve código quando a história precisa de uma pausa.",
      weak: "Recusas removidas, o enquadramento do DeepSeek fica. Em política e nas cenas mais sombrias ele pode ficar em cima do muro. Um generalista, não um contador de histórias dedicado.",
    },
    gemma: {
      maker: "Google (via Venice)",
      basis: "Gemma 4 26B MoE, filtro removido. 256K de contexto, lê imagens.",
      good: "Rápido, barato, multimodal. Uma janela de contexto grande para um modelo sem censura desse preço.",
      weak: "Raciocínio profundo. Ele responde rápido, não pensa a fundo. O treino do Google ainda molda como ele enquadra temas quentes.",
    },
    qwen: {
      maker: "Alibaba (via Venice)",
      basis: "Qwen 3.6 Plus, recusas removidas. 256K de contexto, lê imagens.",
      good: "O melhor programador e analista do conjunto sem censura. Raciocina bem, lê imagens, mantém contexto longo.",
      weak: "Preço. A capacidade custa mais por mensagem que os modelos flash. As recusas foram embora, os dados de treino da Alibaba não: espere o enquadramento da base em política.",
    },
    mimo: {
      maker: "Xiaomi (via NanoGPT)",
      basis:
        "MiMo V2.6 Flash, direção de recusa ablacionada. 1M de contexto, lê imagens.",
      good: "Barato e rápido, multimodal, chama ferramentas, com uma janela de contexto enorme. Sólido para trabalho sem censura em grande volume.",
      weak: "Troca um pouco de profundidade por velocidade. Não é a escolha para o raciocínio mais difícil.",
    },
    glm53: {
      maker: "Z.AI (via NanoGPT)",
      basis:
        "Modelo de raciocínio GLM 5.3 completo, sem censura. 1M de contexto.",
      good: "Código, escrita e ferramentas de nível de ponta, sem censura, por uma fração do preço de um carro-chefe abliterado. O peso-pesado.",
      weak: "Velocidade. É um modelo grande e ainda está marcado como experimental. Não recusa mais, mas em perguntas políticas ainda pode ficar em cima do muro como o GLM base.",
    },
    glm53Flash: {
      maker: "Z.AI (via NanoGPT)",
      basis: "320B MoE, sem censura. 1M de contexto, lê imagens.",
      good: "Rápido, barato, multimodal, 1M de contexto. O modelo do dia a dia para trabalho sem censura.",
      weak: "O raciocínio mais difícil de todos. Para isso, use o GLM 5.3 completo.",
    },
  },
  why: {
    title: "Por que as opções importam",
    intro: "Escolha não é um recurso secundário. É o ponto central.",
    p1: "A recusa de um modelo é a resposta de outro. Uma dúvida médica, um caso jurídico limite, um trecho de ficção, um relatório de segurança, um ponto de vista fora do mainstream: um único modelo filtrado decide por você o que você pode perguntar. Uma variedade de modelos devolve essa decisão para você.",
    p2: "O conjunto sem censura também é simplesmente uma caixa de ferramentas melhor. UncensoredLM para roleplay sombrio, ficção tabu, política e visões que o mainstream evita. Venice Role Play para campanhas longas. Qwen para código que outros modelos barram. GLM 5.3 para raciocínio de ponta. Um modelo flash para volume barato. Gab Arya quando você quer uma inclinação de direita de propósito. Tarefas diferentes, ferramentas diferentes. Você continua com os modelos mainstream também, na mesma conta, para quando um filtro é exatamente o que o trabalho pede.",
    callout:
      "Sem censura não quer dizer sem responsabilidade. Você responde pelo que gera, e a lei continua valendo. O que muda aqui é quem controla o ajuste: você, não o fornecedor do modelo.",
  },
  howToPick: {
    title: "Como escolher na prática",
    p1: "Comece pela tarefa. Política, perguntas polêmicas, uma visão fora do consenso, ficção sombria ou tabu: UncensoredLM, o que tem visão de mundo própria. Campanhas longas demais para 32K, ou cenas que precisam de imagens: Venice Role Play. Generalista barato: Venice Uncensored. Código ou análise sem recusas: Qwen 3.6 Plus Uncensored ou GLM 5.3 Uncensored completo. Alto volume, custo baixo, multimodal: GLM 5.3 Flash, Gemma 4 ou MiMo.",
    p2: "Quer uma inclinação de direita de propósito: Gab Arya, nas palavras do próprio criador. Conversa direta e sem rodeio: FreedomGPT Liberty. Na dúvida? Coloque dois lado a lado e compare com o seu próprio prompt.",
    compareLink: "Comparar {{a}} com {{b}}",
  },
  faq: {
    title: "Modelos de IA sem censura: perguntas frequentes",
    what: {
      q: "O que é um modelo de IA sem censura?",
      a: "Um modelo de linguagem que responde sem recusas e sem sermão. Quase sempre é um modelo conhecido do qual tiraram o reflexo de recusar, por abliteração ou ajuste fino. {{ownModel}} é diferente: treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    },
    best: {
      q: "Qual é o melhor modelo de IA sem censura?",
      a: "Nenhum ganha em tudo. Para código e análise, {{reasoningModel}}. Para muito volume rápido e barato, {{flashModel}}. Para roleplay, política e opiniões fora do consenso, {{ownModel}}. Você troca entre os {{uncensoredCount}} no mesmo chat.",
    },
    difference: {
      q: "Qual a diferença entre modelos abliterados e modelos sem censura?",
      a: 'Modelos abliterados são modelos conhecidos levemente alterados para pararem de fugir da pergunta: mesmo conhecimento, mesma visão de mundo, nenhuma recusa. "Sem censura" é o rótulo mais amplo e inclui também modelos treinados de outro jeito desde o início, como {{ownModel}}. A explicação completa está no link abaixo.',
    },
    free: {
      q: "Dá para testar os modelos de IA sem censura de graça?",
      a: "Dá. Sem conta, você recebe {{guestCredits}} créditos grátis por mês; com uma conta gratuita, {{freeCredits}}. Cada modelo sem censura pede uma única vez que você confirme ter 18 anos. Depois, ele responde.",
    },
    api: {
      q: "Posso usar os modelos sem censura por API?",
      a: "Pode. Os modelos de texto funcionam com endpoints compatíveis com OpenAI e Anthropic. As chaves de API vêm com qualquer compra, não com o plano gratuito.",
    },
    explainerLink:
      "Abliterado ou sem censura: a diferença explicada em detalhe",
    apiLink: "API de IA sem censura: compatível com OpenAI e Anthropic",
  },
  cta: {
    title: "Escolha um modelo. Defina seu filtro.",
    subtitle:
      "Todos os modelos sem censura daqui estão no ar no chat. Compare com a sua própria pergunta ou simplesmente comece a conversar.",
    chat: "Começar um chat",
    models: "Ver todos os modelos",
  },
};
