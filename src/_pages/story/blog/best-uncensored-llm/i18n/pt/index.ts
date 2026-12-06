import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Melhor LLM sem censura 2026: o top por tarefa e preço",
    description:
      "LLMs sem censura por tarefa: GLM 5.3, DeepSeek V4.1 Flash e UncensoredLM para código, raciocínio, ficção NSFW e debate. Preços reais, teste grátis.",
    category: "Guia de modelos",
    imageAlt: "Os melhores LLMs sem censura, ranqueados por tarefa",
    keywords:
      "melhor LLM sem censura, melhor LLM sem censura 2026, melhor modelo sem censura, melhores modelos abliterados, melhor modelo abliterado, melhores modelos abliterated, melhor modelo de IA sem censura, LLM sem censura 2026, GLM sem censura vs DeepSeek sem censura, GLM 5.3 uncensored, DeepSeek V4.1 Flash uncensored, melhor modelo sem censura para roleplay, melhor modelo sem censura para programar, ranking de LLM sem censura, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "8 min de leitura",
    title: "O melhor LLM sem censura em 2026: um vencedor por tarefa",
    subtitle:
      "Um vencedor por tarefa entre {{count}} modelos sem censura ativos, mais o duelo GLM vs DeepSeek. Contexto e preço lidos ao vivo do nosso registro de modelos.",
  },
  intro: {
    lead: "Em 2026, o melhor LLM sem censura é o {{reasoningModel}} para raciocínio e o {{everydayModel}} para o chat rápido do dia a dia. Para o resto, escolha pela tarefa: {{codingModel}} para código, {{fictionModel}} para roleplay e ficção sombria, {{viewpointModel}} para visões políticas contrárias e {{visionModel}} para imagens. Todos os {{count}} modelos sem censura ativos rodam em um único chat no {{appName}}, com {{guestCredits}} créditos grátis por mês para visitantes.",
    p2: "Cada número abaixo vem ao vivo do nosso registro de modelos, e você pode trocar de modelo no meio da conversa.",
  },
  quickPick: {
    title: "Melhor LLM sem censura por tarefa",
    colJob: "Tarefa",
    colPick: "Escolha nº 1",
    jobs: {
      reasoning: "Raciocínio e análise",
      everyday: "Chat do dia a dia",
      coding: "Programação",
      fiction: "Roleplay e ficção sombria",
      viewpoint: "Opiniões contrárias",
      vision: "Visão e imagens",
    },
  },
  method: {
    title: "Como escolhemos",
    intro: "Quatro perguntas por modelo. Nenhum benchmark inventado.",
    answers:
      "Ele responde? Todo modelo aqui está no nível sem censura: encara a pergunta em vez de te dar sermão.",
    base: "Quão forte é a base? Flagships abliterados mantêm a inteligência do laboratório de origem. Fine-tunes pequenos trocam parte dela por estilo.",
    context:
      "Quanto ele lembra? O contexto decide se ele segura um documento longo ou esquece a primeira página.",
    price:
      "Quanto custa? Preço por mensagem de referência, na rota pública mais barata, com margem incluída.",
    callout:
      "Quer provas de que um modelo responde? Nosso índice de recusas faz as mesmas perguntas a todos os modelos e conta quem recusa.",
    refusalLink: "O índice de recusas: qual IA realmente responde",
  },
  picks: {
    title: "Os vencedores, tarefa por tarefa",
    intro:
      "Um modelo por tarefa, nenhum repetido. Se um escolhido sair do ar, o próximo modelo com o mesmo ponto forte assume o lugar.",
    facts:
      "Contexto de {{context}}. {{price}} por mensagem. Bom em: {{strengths}}.",
    reasoning: {
      title: "{{number}}. Melhor para raciocínio e análise: {{model}}",
      body: "Um modelo base de ponta com as recusas removidas. Use quando a resposta exige pensar de verdade: uma questão polêmica argumentada até o fim, um documento longo dissecado, um plano posto à prova.",
    },
    everyday: {
      title: "{{number}}. Melhor modelo para o dia a dia: {{model}}",
      body: "Rápido, barato e com uma memória enorme. O modelo para deixar selecionado em perguntas comuns, rascunhos rápidos e chats longos que custariam caro demais num flagship.",
    },
    coding: {
      title: "{{number}}. Melhor para programar: {{model}}",
      body: "Marcado para código e raciocínio, sem as recusas que travam perguntas de pesquisa de segurança, scraping ou engenharia reversa que os assistentes mainstream evitam.",
    },
    fiction: {
      title:
        "{{number}}. Melhor para roleplay, NSFW e ficção sombria: {{model}}",
      body: "Ajustado para roleplay, inclusive roleplay sombrio. Fica no personagem, escreve a cena violenta ou explícita e não interrompe a história para dar lição de moral.",
    },
    viewpoint: {
      title: "{{number}}. Melhor para visões contrárias: {{model}}",
      body: "O único escolhido aqui que não é um modelo mainstream destravado. Treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias. Pergunte o que os outros não dizem, e confira os fatos.",
    },
    vision: {
      title: "{{number}}. Melhor para imagens: {{model}}",
      body: "Lê as imagens que você envia e responde sobre elas sem as recusas de sempre. Barato o bastante para usar em cada captura de tela.",
    },
  },
  versus: {
    title: "{{a}} vs {{b}}",
    intro:
      "Os dois flagships abliterados mais comparados. Mesma ideia, recusas removidas, pontos fortes diferentes.",
    glm: "{{model}}: a versão abliterada do GLM-5.3. Escolha quando a resposta precisa de profundidade: raciocínio, análise, código.",
    deepseek:
      "{{model}}: a versão abliterada do DeepSeek V4.1 Flash. Um modelo Flash: mais barato por mensagem, rápido e também marcado para roleplay. Escolha para volume.",
    verdict:
      "Resumindo: trabalho de raciocínio vai para o GLM, volume e roleplay vão para o DeepSeek. Os dois respondem. Troque no meio do chat e compare com a sua própria pergunta.",
    compareLink: "Comparação completa: {{a}} vs {{b}}",
  },
  abliterated: {
    title: "Melhores modelos abliterados",
    intro:
      "{{abliteratedCount}} dos modelos sem censura ativos são abliterados: um modelo mainstream ou aberto com a direção da recusa removida dos pesos. O mesmo conhecimento do original, sem fugir das perguntas.",
    footnote:
      "O modelo abliterado mais barato agora: {{abliteratedCheapest}}, a {{abliteratedCheapestPrice}} por mensagem. Escolha um modelo abliterado quando quiser a habilidade do original sem as recusas; escolha o {{ownModel}} quando quiser outra visão de mundo.",
    ggufLink: "Downloads GGUF abliterados: qual rodar localmente",
    bestAiLink: "A melhor IA sem censura para imagens, vídeo e chat",
  },
  all: {
    title:
      "Todos os {{count}} modelos sem censura, do mais barato ao mais caro",
    intro:
      "Todo o nível sem censura do {{appName}} agora. Clique num modelo para ver a página dele ou começar um chat.",
    footnote:
      "Por mensagem significa uma troca de referência na rota mais barata. Chats longos e respostas longas custam mais. Os pontos fortes são tags do registro.",
  },
  table: {
    model: "Modelo",
    context: "Contexto",
    strengths: "Bom em",
    price: "Por mensagem",
    chat: "Testar",
    chatLink: "Conversar com {{model}}",
  },
  kinds: {
    title: "Dois tipos de sem censura. Saiba qual você escolhe.",
    intro: "O rótulo esconde uma diferença real.",
    abliterated:
      "Versões abliteradas e fine-tuned: modelos mainstream ou abertos levemente alterados para pararem de fugir das perguntas. Mesmo treinamento, mesma visão de mundo. Eles só respondem.",
    own: "{{ownModel}}: treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    explainerLink:
      "Modelos abliterados explicados: abliteração ou fine-tune sem censura",
    tourLink: "Todos os modelos sem censura, um a um",
  },
  local: {
    title: "Local ou hospedado?",
    intro:
      "A maioria das listas de melhores parte do princípio de que você roda o modelo na sua máquina. Essa é uma opção.",
    local:
      "Local: privacidade total e sem preço por mensagem, mas os modelos grandes precisam de mais memória de GPU do que qualquer PC doméstico tem.",
    hosted:
      "Hospedado: todos os modelos desta página, no navegador, inclusive os de porte frontier. O provedor vê o seu prompt.",
    api: "API: os mesmos modelos em endpoints compatíveis com OpenAI e Anthropic. As chaves de API são liberadas com qualquer compra.",
    noGpuLink: "Rode um LLM sem censura online, sem GPU",
    apiLink: "API de LLM sem censura: ids de modelo, preços, código",
  },
  pairs: {
    title: "Mais duelos",
    intro:
      "Visão de mundo própria contra abliterados, e modelos base contra suas versões sem censura.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é o melhor LLM sem censura no geral?",
      a: "Para a maioria das perguntas difíceis, o {{topModel}}: um modelo base de ponta com as recusas removidas. Para visões contrárias, o {{ownModel}}. Para volume barato, uma versão Flash. No {{appName}} você alterna entre os {{count}} no mesmo chat.",
    },
    free: {
      q: "Qual é o melhor LLM sem censura grátis?",
      a: "Online, o {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. O modelo sem censura mais barato, {{cheapestModel}}, custa {{cheapestPrice}} por mensagem. Os modelos sem censura pedem uma confirmação única de maioridade (18+).",
    },
    roleplay: {
      q: "Qual é o melhor modelo sem censura para roleplay?",
      a: "Um modelo ajustado para roleplay sombrio: ele fica no personagem e escreve as cenas pesadas. Para personagens políticos ou tabu, o {{ownModel}} traz uma visão de mundo que os modelos mainstream não têm.",
    },
    nsfw: {
      q: "Qual é o melhor LLM para escrita NSFW?",
      a: "Para roleplay NSFW e ficção adulta, o {{fictionModel}}: fica no personagem e escreve cenas explícitas de forma direta, sem cortar para a tela preta. Para uma história longa, escolha um modelo com janela de contexto grande para ele lembrar o enredo. Todo modelo sem censura pede uma confirmação única de maioridade (18+).",
    },
    coding: {
      q: "Qual é o melhor modelo sem censura para programar?",
      a: "Uma versão abliterada de um modelo forte em código. Mantém a habilidade do modelo base e larga as recusas que travam pesquisa de segurança e outras perguntas que os assistentes mainstream evitam.",
    },
    quality: {
      q: "Modelos abliterados perdem qualidade?",
      a: "Um pouco, dependendo do método. A abliteração remove dos pesos a direção da recusa. Bem feita, o modelo mantém quase toda a habilidade. Fine-tunes pequenos podem perder mais. Compare um modelo base e a versão sem censura lado a lado antes de decidir.",
    },
    api: {
      q: "Posso usar esses modelos sem censura via API?",
      a: "Sim. Todos os modelos de texto daqui funcionam em endpoints compatíveis com OpenAI e Anthropic. As chaves de API são liberadas com qualquer compra.",
    },
    writerLink: "A melhor IA sem censura para escritores de ficção",
    directoryLink: "Chat de IA abliterada grátis, online",
    platformsLink: "Plataformas de IA sem censura comparadas",
  },
  cta: {
    title: "Chega de ler rankings. Faça a pergunta de verdade.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece pelo vencedor e troque quando quiser.",
    start: "Conversar com {{topModel}}",
    models: "Comparar todos os modelos",
  },
};
