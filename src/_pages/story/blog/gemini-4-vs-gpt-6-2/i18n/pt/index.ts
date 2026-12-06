import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 vs GPT-6.2: Hydrogen, Argon, Carbon e Sol",
    description:
      "Gemini 4 Hydrogen, Argon e Carbon contra GPT-6.2 Sol e Astra: preços ao vivo por milhão de tokens, entradas, contexto e qual modelo serve para cada tarefa.",
    category: "Comparação",
    imageAlt:
      "Modelos Gemini 4 e GPT-6.2 comparados em preço e tipos de entrada",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, preço Gemini 4 Argon, quanto custa Gemini 4 Argon, preço GPT-6.2 Astra, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "8 min de leitura",
    title: "Gemini 4 vs GPT-6.2: qual modelo para cada tarefa",
    subtitle:
      "Hydrogen, Argon e Carbon contra Sol e Astra. Preços lidos ao vivo do nosso registro; preços de tabela dos provedores conferidos em {{checked}}.",
  },
  intro: {
    lead: "O Google vende três modelos Gemini 4, a OpenAI dois modelos GPT-6.2, e os nomes não dizem nada sobre preço ou força. Esta página põe os cinco numa tabela só e diz qual abrir para cada tarefa.",
    p2: "Os cinco são modelos mainstream com os filtros de segurança das grandes empresas. Quando um deles recusa, o {{appName}} tem {{uncensored}} modelos sem censura no mesmo chat, a uma confirmação de 18+ de distância.",
  },
  answer: {
    title: "A resposta curta",
    cheap:
      "Chat e código do dia a dia: {{hydrogen}} ou {{sol}}. O mais barato dos cinco agora é o {{cheapestName}}.",
    media:
      "Vídeo ou áudio no prompt: Gemini 4. Os três modelos Gemini 4 leem vídeo e áudio; o GPT-6.2 aceita texto e imagens.",
    hard: "O raciocínio, o código e o trabalho de agente mais difíceis: {{carbon}} ou {{astra}}. O {{priciestName}} é o mais caro dos cinco.",
    refuse:
      "Recusou ou deu uma resposta aguada: pergunte a um modelo sem censura como o {{kimi}}, em vez de reescrever o prompt cinco vezes.",
  },
  models: {
    title: "Os cinco, com preços ao vivo",
    intro:
      "Lidos do nosso registro de modelos quando esta página carrega. Os preços por token incluem nossa margem; por mensagem significa uma mensagem de referência.",
    colModel: "Modelo",
    colInputs: "Lê",
    colContext: "Contexto",
    colTokens: "Por 1M tokens",
    colMessage: "Por mensagem",
    tokensValue: "{{input}} entrada / {{output}} saída",
    modality: {
      text: "texto",
      image: "imagens",
      video: "vídeo",
      audio: "áudio",
    },
    footnote:
      "Os nomes dos modelos levam à página completa de especificações. Quando os laboratórios mudam os preços, esta tabela acompanha.",
    longPrompt:
      "Prompts longos custam mais no GPT-6.2: acima de {{longPrompt}} tokens de prompt vale uma tarifa por token mais alta. O Gemini 4 mantém uma tarifa só em todo o contexto.",
  },
  families: {
    title: "O que cada nome significa",
    intro: "A versão curta de como cada laboratório posiciona seus modelos.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: o burro de carga. Código e análise rápidos, lê todos os tipos de mídia, cerca de {{hydrogenPrice}} por mensagem.",
    argon:
      "{{argon}}: o carro-chefe do Google, com raciocínio de ponta, cerca de {{argonPrice}} por mensagem.",
    carbon:
      "{{carbon}}: o Gemini mais forte do Google, para o código, os agentes e o raciocínio mais difíceis, cerca de {{carbonPrice}} por mensagem.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: lê texto e imagens, escreve código e chama ferramentas. Cerca de {{solPrice}} por mensagem.",
    astra:
      "{{astra}}: feito para engenharia e análise complexas. Cerca de {{astraPrice}} por mensagem, o topo da linha da OpenAI.",
  },
  jobs: {
    title: "Qual usar para cada tarefa",
    intro:
      "Comece pelo modelo mais barato. Só suba quando a resposta não for boa o bastante.",
    colJob: "Tarefa",
    colPick: "Escolha",
    colWhy: "Por quê",
    rows: {
      everyday: {
        job: "Chat do dia a dia, e-mails, resumos",
        pick: "{{hydrogen}} ou {{sol}}",
        why: "Os modelos fortes mais baratos de cada laboratório. Mais potência raramente muda a resposta aqui.",
      },
      media: {
        job: "Vídeo, áudios de voz, gravações",
        pick: "{{hydrogen}}",
        why: "O Gemini 4 lê vídeo e áudio direto. O GPT-6.2 aceita só texto e imagens.",
      },
      hardest: {
        job: "Código difícil, agentes, raciocínio em várias etapas",
        pick: "{{carbon}} ou {{astra}}",
        why: "O modelo topo de cada laboratório. Vale o preço quando os mais baratos travam.",
      },
      longDocs: {
        job: "Documentos muito longos",
        pick: "{{hydrogen}} ou {{argon}}",
        why: "O Gemini 4 mantém uma tarifa por token em todo o contexto; o GPT-6.2 cobra mais por prompts longos.",
      },
      budget: {
        job: "Orçamento apertado, muito volume",
        pick: "{{cheapestName}}",
        why: "O mais barato dos cinco por mensagem neste momento.",
      },
      refused: {
        job: "O modelo recusou ou enrolou",
        pick: "{{kimi}}",
        why: "Um modelo de raciocínio abliterado: capacidade parecida, sem as recusas.",
      },
    },
  },
  refusals: {
    title: "Quando o Gemini ou o GPT dizem não",
    intro:
      "Os dois laboratórios filtram: doses de remédios, pesquisa de segurança, ficção adulta, casos-limite de política.",
    p1: "Você não precisa de jailbreak. Troque o modelo no mesmo chat. O {{kimi}} é um modelo de raciocínio sem as recusas, cerca de {{kimiPrice}} por mensagem. O {{glm}} é a versão maior do GLM com o mesmo tratamento.",
    p2: "Quer outra visão de mundo, e não só menos recusas? O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    chatLink: "Perguntar ao {{model}} ({{price}} por mensagem)",
    indexLink: "Qual modelo recusa o quê: o índice de recusas",
    callout:
      "Não adicionamos filtro por cima dos modelos sem censura. Os modelos sem censura pedem uma confirmação única de 18+.",
  },
  price: {
    title: "Quanto custa no {{appName}}",
    intro:
      "Um único saldo de créditos paga os cinco e todos os outros modelos. Sem assinatura separada do Google ou da OpenAI.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês, o bastante para testar os modelos mais baratos algumas vezes.",
    free: "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter.",
    plans: "Planos: {{planList}} por mês. Todo plano inclui todos os modelos.",
    api: "Qualquer compra libera as chaves de API: os mesmos modelos por um endpoint compatível com OpenAI.",
    pricingLink: "Ver planos e preços de créditos",
    compareLink: "{{a}} vs {{b}}: lado a lado",
  },
  faq: {
    title: "Perguntas frequentes",
    better: {
      q: "O Gemini 4 ou o GPT-6.2 é melhor?",
      a: "Nenhum ganha em todas as tarefas. O Gemini 4 lê vídeo e áudio e mantém um preço só para prompts longos. O GPT-6.2 é forte em código e chamadas de ferramentas. Para problemas difíceis, compare o {{carbon}} e o {{astra}} com o seu próprio prompt.",
    },
    argonCarbon: {
      q: "Qual a diferença entre o Gemini 4 Argon e o Carbon?",
      a: "O Google posiciona o {{argon}} como seu carro-chefe com raciocínio de ponta e o {{carbon}} como o modelo mais forte para o código e o trabalho de agente mais difíceis. Agora eles custam cerca de {{argonPrice}} e {{carbonPrice}} por mensagem.",
    },
    solAstra: {
      q: "GPT-6.2 Sol ou Astra?",
      a: "{{sol}} para código, análise e chamadas de ferramentas do dia a dia, por cerca de {{solPrice}} por mensagem. {{astra}} para engenharia complexa, por cerca de {{astraPrice}}. Teste o Sol primeiro.",
    },
    price: {
      q: "Quanto custa o Gemini 4 Argon?",
      a: "Cerca de {{argonPrice}} por mensagem de referência aqui, com os preços por token na tabela acima. Você paga com os mesmos créditos de todos os outros modelos.",
    },
    video: {
      q: "Qual modelo consegue assistir a um vídeo?",
      a: "Os modelos Gemini 4: {{hydrogen}}, {{argon}} e {{carbon}} leem vídeo e áudio. O GPT-6.2 lê texto e imagens.",
    },
    refuse: {
      q: "O que fazer quando o Gemini ou o GPT recusam?",
      a: "Troque para um modelo sem censura no mesmo chat, por exemplo o {{kimi}}. Depois de uma confirmação única de 18+, ele responde sem recusar.",
    },
    chatgptLink: "Alternativas ao ChatGPT sem censura que funcionam",
    claudeLink: "Alternativas ao Claude: mainstream e sem censura",
    bestLink: "Melhores LLMs sem censura por tarefa e preço",
  },
  sources: {
    title: "Fontes",
    intro:
      "Preços de tabela dos provedores lidos em {{checked}}. Nossos preços, entradas e contexto vêm do registro de modelos quando esta página é gerada.",
    openrouter:
      "API de modelos da OpenRouter: preços de tabela, entradas e contexto dos modelos Gemini 4 e GPT-6.2.",
    registry:
      "Nosso registro de modelos (código aberto): rotas, entradas, faixas de preço para prompts longos e posicionamento de cada modelo.",
  },
  cta: {
    title: "Teste os cinco no mesmo chat",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta. Troque de modelo no meio da conversa e compare.",
    start: "Começar com o {{hydrogen}}",
    models: "Comparar todos os modelos",
  },
};
