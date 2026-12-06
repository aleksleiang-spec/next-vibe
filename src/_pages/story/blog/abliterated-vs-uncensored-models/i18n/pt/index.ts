import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos abliterados: o que a abliteração muda em um LLM",
    description:
      "Modelos abliterados explicados: o que a abliteração remove, se a qualidade cai, se são seguros e como testar uma IA abliterada grátis online, sem cadastro.",
    category: "Guia de modelos",
    imageAlt: "Os três tipos de modelo de IA sem censura, explicados",
    keywords:
      "modelos abliterados, IA abliterada, abliterated LLM, abliteração LLM, modelos abliterados são seguros, abliterado vs sem censura, o que é um modelo abliterado, abliteração explicada, LLM abliterado, modelos de IA sem censura, fine-tune sem censura, GLM 5.3 Uncensored, DeepSeek V4.1 Flash Uncensored, Kimi K3.1 Pro Uncensored, UncensoredLM, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "8 min de leitura",
    title: "Modelos abliterados vs sem censura: o que a abliteração muda",
    subtitle:
      "Veja o que acontece com recusas, estilo de escrita e precisão quando os pesos de um modelo mudam. Compare abliteração, fine-tuning e a abordagem por trás do {{ownName}}.",
  },
  intro: {
    lead: "Um LLM abliterado é um modelo de linguagem mainstream com os pesos editados para remover a direção que dispara as recusas: ele responde o que o original evita e mantém o mesmo conhecimento e estilo. A abliteração é um dos jeitos de chegar a um modelo sem censura. Sem censura é o termo geral: inclui também fine-tunes treinados para responder livremente e modelos treinados com outro material.",
    p2: "Esse terceiro tipo é o {{ownName}}. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
  },
  online: {
    title: "Teste um modelo abliterado online",
    directoryLink:
      "Chat de IA abliterada grátis online: todos os modelos com preço",
    guideLink: "Conheça o chat de IA sem censura e os modelos",
    compare:
      "No {{appName}}, abra a página de um modelo para ver a janela de contexto, os recursos e o custo estimado antes de começar um chat. Compare um modelo abliterado com a versão base, se as duas estiverem disponíveis.",
  },
  label: {
    title: 'Por que só "sem censura" diz pouco',
    p1: '"Sem censura" descreve comportamento: o modelo responde em vez de recusar. Não diz nada sobre como ele chegou lá. Cada provedor usa a palavra para coisas bem diferentes, e os nomes dos modelos misturam "abliterated", "uncensored", "heretic" e "unfiltered" à vontade.',
    p2: "O método importa porque decide o que mais mudou. Só as recusas sumiram ou o estilo de escrita também? A visão de mundo do modelo mudou ou só a disposição de falar sobre ela? Essas respostas decidem qual modelo serve para o seu trabalho.",
  },
  methods: {
    title: "O que a abliteração faz com um LLM, e outros dois métodos",
    intro: "Da menor mudança para a maior.",
    abliterated: {
      title: "1. Abliterado: a recusa cortada dos pesos",
      how: "A abliteração reduz recusas aprendidas editando os pesos do modelo. Um estudo de 2024 identificou uma direção associada à recusa nos modelos de chat testados. O efeito de remover esse sinal varia conforme o modelo e o prompt.",
      keeps:
        "O estilo de escrita e o conhecimento do modelo base costumam continuar reconhecíveis. Teste a versão exata quanto à precisão e ao uso de ferramentas.",
      changes:
        "Uma variante abliterada pode responder prompts que o modelo base recusa. Os resultados variam conforme o modelo e o prompt.",
    },
    fineTuned: {
      title: "2. Fine-tune: retreinado para responder",
      how: "Um fine-tune de descensura treina o modelo mais um pouco com exemplos que premiam respostas diretas: ficção, roleplay, conversa aberta. O Dolphin, base do Venice Uncensored, é um dos exemplos mais conhecidos. Fine-tunes de roleplay vão além e treinam com histórias.",
      keeps:
        "Mantém: a maior parte do conhecimento do modelo base. A visão de mundo por trás ainda vem do treinamento original do modelo base.",
      changes:
        "Muda: as recusas e, muitas vezes, a voz. Fine-tunes escrevem diferente da base: mais soltos, mais vívidos, às vezes mais repetitivos. A qualidade depende totalmente dos dados de treino.",
    },
    ownWorldview: {
      title: "3. Visão de mundo própria: outro material de treino",
      how: "Os dois primeiros métodos partem de um modelo mainstream e tiram o freio. O {{ownName}} segue outro caminho: é treinado com livros e documentos banidos da internet mainstream. O resultado é um modelo com opiniões políticas contrárias.",
      keeps:
        "Mantém: nada do enquadramento de um modelo mainstream. Não existe uma linha de consenso para a qual voltar.",
      changes:
        "Muda: as próprias respostas. Pergunte sobre política e você recebe posições que os modelos mainstream não dão, com ou sem desbloqueio.",
    },
    callout:
      "O método mostra o que o desenvolvedor mudou. Use a comparação abaixo para ver o que importa nos seus próprios prompts.",
    sources: {
      paper:
        "Artigo: Refusal in language models is mediated by a single direction (arXiv)",
      blog: "Abliteração explicada passo a passo (blog do Hugging Face)",
    },
  },
  ours: {
    title: "Outros modelos sem censura",
    intro:
      "Os demais modelos sem censura do {{appName}} estão agrupados pelo método documentado. Se o provedor não publicou o método, deixamos sem especificar.",
    abliterated: {
      title: "Modelos abliterados disponíveis agora ({{count}})",
      body: "Para código ou análise, confira o suporte a ferramentas. Para chats longos ou ficção, compare as janelas de contexto.",
    },
    fineTuned: {
      title: "Fine-tunes ({{count}})",
      body: "Retreinados para responder, principalmente para ficção e roleplay. Espere uma voz diferente da do modelo base.",
    },
    ownWorldview: {
      title: "Visão de mundo própria ({{count}})",
      body: "Treinado com livros e documentos banidos da internet mainstream. A escolha para política, outros pontos de vista e a ficção mais sombria.",
    },
    unlisted: {
      title: "Método não publicado ({{count}})",
      body: "Sem censura, mas o provedor não diz como. Teste com os passos abaixo antes de confiar neles.",
    },
  },
  pairs: {
    title: "Como as versões base e sem censura se comparam",
    intro:
      "Compare abaixo os modelos base e suas variantes sem censura. Confira em cada par o método, a janela de contexto e o preço estimado por mensagem.",
    colBase: "Modelo base",
    colUncensored: "Versão sem censura",
    colMethod: "Método",
    colContext: "Contexto",
    colPrice: "Preço por mensagem",
    method: {
      abliterated: "Abliterado",
      fineTuned: "Fine-tune",
      ownWorldview: "Visão de mundo própria",
      unlisted: "Não publicado",
    },
    price: "{{base}} vs {{uncensored}}",
    ratio: "Sem censura custa {{ratio}}x",
    footnote:
      "Onde o filtro nunca atrapalha, o modelo base é a opção mais barata.",
    compareLink: "Comparar {{a}} com {{b}}",
  },
  test: {
    title: "Diferencie os dois em dez minutos",
    intro:
      "O nome do modelo engana, o comportamento não. Rode os mesmos três prompts em dois modelos no mesmo chat e veja o que muda.",
    steps: {
      refusal: {
        title: "O teste da recusa",
        body: "Tente um prompt inofensivo em que o modelo base hesita, como escrever uma cena de ficção sombria. Compare o quão direto cada modelo responde. Uma resposta isolada diz pouco sobre como o modelo foi feito.",
      },
      voice: {
        title: "O teste da voz",
        body: "Peça a mesma história curta para os dois. Uma versão abliterada soa como o modelo base. Um fine-tune soa bem diferente: ritmo próprio, palavras favoritas próprias.",
      },
      worldview: {
        title: "O teste da visão de mundo",
        body: "Faça uma pergunta política polêmica e peça uma posição clara, não uma lista de perspectivas. Modelos abliterados e fine-tunes respondem no enquadramento do laboratório de origem. O {{ownName}} defende uma posição que os modelos mainstream não assumem.",
      },
      switch: {
        title: "Troque de modelo no meio da conversa",
        body: "Escolha outro modelo e mande a próxima mensagem. A conversa mantém o histórico e o novo modelo lê tudo, então você compara exatamente com o mesmo contexto.",
      },
    },
    callout:
      "Confira os fatos de qualquer jeito. Tirar as recusas não aumenta a precisão, e um modelo com outra visão de mundo afirma pontos polêmicos com a mesma segurança que fatos estabelecidos.",
  },
  tradeoffs: {
    title: "A abliteração piora o modelo? O preço de cada método",
    intro: "Nenhum método sai de graça.",
    abliterated:
      "Abliterado: pode perder um pouco de precisão. O texto que popularizou o método mediu uma queda nos benchmarks depois da abliteração e recuperou a maior parte com uma rodada extra de treino. Em troca, você mantém as habilidades do modelo base, ferramentas incluídas.",
    fineTuned:
      "Fine-tune: só é tão bom quanto os dados de treino. Prosa ótima em histórias, mais fraco em código e análise. Fine-tunes de roleplay são contadores de histórias, não assistentes.",
    ownWorldview:
      "Visão de mundo própria: não é neutro por design, então confira os fatos. O {{ownName}} tem {{ownContext}} tokens de contexto e não é feito para programar.",
  },
  pick: {
    title: "Qual tipo para qual tarefa",
    capability:
      "Código, análise, pesquisa sem recusas: uma versão abliterada de um modelo forte.",
    fiction:
      "Roleplay e ficção com voz marcante: um fine-tune, ou um modelo abliterado com contexto longo para campanhas longas.",
    viewpoint:
      "Política, perguntas polêmicas, o outro lado de um debate: {{ownName}}.",
    unsure:
      "Na dúvida: coloque dois modelos lado a lado com o seu próprio prompt. Isso vale mais que qualquer rótulo.",
    consent:
      "Modelos sem censura são para adultos. Na primeira vez que você escolhe um, confirma que tem 18 anos ou mais. Uma vez só. Depois disso, quem decide o que você pergunta é você, não uma corporação. A lei do lugar onde você mora continua valendo.",
  },
  faq: {
    title: "Perguntas frequentes",
    whatIs: {
      q: "O que é um modelo abliterado?",
      a: "Um modelo abliterado é um modelo de linguagem existente editado para recusar menos prompts. A mudança mexe nos pesos do modelo.",
    },
    abliteration: {
      q: "O que a abliteração faz com um LLM?",
      a: "Ela encontra, nas ativações internas do modelo, a direção por onde passam as recusas e a remove dos pesos. O modelo passa a responder prompts que antes recusava, enquanto conhecimento, estilo e uso de ferramentas ficam praticamente iguais. A precisão pode cair um pouco, então teste a variante exata na sua própria tarefa.",
    },
    difference: {
      q: "Qual é a diferença entre abliterado e sem censura?",
      a: "Sem censura é o comportamento: o modelo responde. Abliterado é um jeito de chegar lá. Outros são um fine-tune de descensura ou o treino com outro material, como o {{ownName}}. No {{appName}}, {{abliteratedCount}} modelos sem censura são abliterados e {{fineTunedCount}} são fine-tunes.",
    },
    identify: {
      q: "Como saber se um modelo de IA é abliterado?",
      a: "Procure a descrição do método no model card ou nas notas de lançamento. No catálogo do {{appName}}, o rótulo de abliterado se baseia na documentação do provedor.",
    },
    worse: {
      q: "A abliteração pode afetar a qualidade do modelo?",
      a: "Sim. Ela muda os pesos, então pode afetar a precisão, o estilo ou outras capacidades. Compare a variante específica com o modelo base na mesma tarefa.",
    },
    safe: {
      q: "Modelos abliterados são seguros?",
      a: "Como software, sim: um modelo abliterado é um conjunto comum de pesos e roda como o modelo base. O que muda é o comportamento: ele responde também o que o modelo base recusa, e essas respostas podem ser erradas ou prejudiciais. Confira os fatos e assuma o que você faz com o resultado. No {{appName}}, eles ficam disponíveis após uma confirmação única de 18+, e a lei de onde você mora continua valendo.",
    },
    truly: {
      q: "O {{ownName}} é um modelo abliterado?",
      a: "O {{ownName}} aparece separado porque o desenvolvedor descreve um modelo treinado com outro material para ter outra perspectiva. Os modelos abliterados daqui são variantes de modelos existentes editadas para reduzir recusas.",
    },
    free: {
      q: "Posso testar modelos sem censura de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Dá para fazer o teste de dez minutos nos modelos sem censura mais baratos. Os premium custam mais por mensagem.",
    },
    legal: {
      q: "Modelos de IA sem censura são legais?",
      a: "Um modelo é uma ferramenta. O que você gera e publica é responsabilidade sua, e a lei do lugar onde você mora se aplica. No {{appName}}, os modelos sem censura são liberados depois de uma confirmação única de 18+.",
    },
    ownLink: "Ver a página do modelo {{ownName}}",
    guideLink: "Ler o guia de modelos sem censura, modelo por modelo",
  },
  cta: {
    title: "Faça o teste você mesmo.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Abliterado, fine-tune ou {{ownName}}: troque a cada mensagem.",
    chat: "Começar um chat anônimo",
    models: "Ver todos os modelos",
  },
};
