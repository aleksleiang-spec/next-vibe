import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "A alternativa ao ChatGPT sem censura | {{appName}}",
    description:
      "A alternativa ao ChatGPT sem censura: modelos sem censura ao lado do GPT, no mesmo chat. O que respondem quando o GPT recusa e créditos grátis todo mês.",
    category: "Guia",
    imageAlt: "{{appName}}: alternativas ao ChatGPT sem restrições",
    keywords:
      "alternativa ao ChatGPT sem censura, alternativas ao ChatGPT sem censura, alternativa ao chat GPT sem censura, alternativa ao ChatGPT sem restrições, alternativa ao ChatGPT, ChatGPT sem restrições, chat de IA sem censura, IA sem censura, UncensoredLM, IA sem censura para política, {{appName}}, Claude, GPT, Gemini, DeepSeek, Venice",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia",
    readTime: "7 min de leitura",
    title:
      "Alternativa ao ChatGPT sem censura: modelos que respondem o que o GPT recusa",
    subtitle:
      "O GPT mantém as salvaguardas em todo lugar. Os modelos sem censura respondem, no mesmo chat. Compare modelos mainstream, abertos e sem censura no {{appName}} e quanto cada um custa.",
  },
  intro: {
    lead: "A alternativa ao ChatGPT sem censura que funciona é outro modelo no mesmo tipo de chat: no {{appName}}, {{uncensored}} modelos sem censura ficam ao lado do GPT, e você troca com um clique. Já o GPT mantém as salvaguardas da OpenAI no app, na API e no {{appName}}, e os prompts de jailbreak param de funcionar na próxima atualização.",
    p2: "O {{appName}} deixa você escolher entre {{modelCount}} modelos de chat em três níveis de conteúdo, com um só saldo de créditos.",
  },
  exists: {
    title: "Por que o GPT mantém as salvaguardas em todo lugar",
    p1: "O ChatGPT usa as salvaguardas da OpenAI. No {{appName}}, escolher o GPT ainda te dá um modelo GPT com as salvaguardas do provedor.",
    p2: "Para testar um chat menos restrito, escolha outro modelo do nível sem censura no {{appName}}. Dá para começar no navegador como visitante.",
  },
  versus: {
    title: "ChatGPT ou uma alternativa sem censura",
    intro: "O que muda de verdade quando você troca o modelo, não o app.",
    colTopic: "O que muda",
    colChatgpt: "ChatGPT",
    colUs: "Modelos sem censura no {{appName}}",
    rows: {
      rules: {
        topic: "Quem decide o que é respondido",
        chatgpt: "As políticas de uso e as salvaguardas da OpenAI.",
        us: "Nenhuma camada de recusa e nenhum filtro extra no nível sem censura.",
      },
      models: {
        topic: "Modelos para escolher",
        chatgpt: "Os modelos GPT da OpenAI.",
        us: "{{modelCount}} modelos, {{uncensored}} deles sem censura, GPT incluído.",
      },
      viewpoint: {
        topic: "Outra visão de mundo",
        chatgpt: "Os dados de treino e o ajuste de um único laboratório.",
        us: "O UncensoredLM, um modelo com opiniões políticas contrárias, ao lado dos modelos abliterados.",
      },
      switch: {
        topic: "Trocar no meio do chat",
        chatgpt: "Só entre versões do GPT.",
        us: "Qualquer modelo na próxima mensagem; o histórico vai junto.",
      },
      api: {
        topic: "API",
        chatgpt: "API da OpenAI, com as mesmas salvaguardas.",
        us: "Endpoints compatíveis com OpenAI e Anthropic, chaves com qualquer compra.",
      },
    },
    restrictionsLink: "IA sem restrições: o que some, o que fica",
  },
  tiers: {
    title: 'O que "sem censura" quer dizer de verdade?',
    intro: "Todo modelo tem um nível de conteúdo. São três.",
    mainstream:
      "Mainstream ({{count}} modelos). Valem as salvaguardas do provedor.",
    open: "Abertos ({{count}} modelos). O comportamento de recusa varia por modelo.",
    uncensored:
      "Sem censura ({{count}} modelos). Esses modelos são agrupados pela forma como lidam com temas sensíveis.",
    vendorRefusals:
      "No {{appName}}, trocar de modelo muda qual modelo responde. As salvaguardas dele continuam valendo.",
    twoKinds:
      "Alguns modelos sem censura usam abliteração ou fine-tuning para reduzir as recusas. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias. Confira as afirmações factuais nas suas fontes.",
    modelsLink: "Veja todos os modelos por nível de filtro",
  },
  switch: {
    title: "Posso trocar de modelo no meio de um chat?",
    intro: "Sim. Você escolhe o modelo para a próxima mensagem.",
    p1: "Troque de modelo numa conversa existente para manter o fio. O novo modelo só usa o histórico que cabe na janela de contexto dele.",
    p2: "Você pode escrever um rascunho com um modelo e pedir a outro que revise no mesmo chat.",
    caveat:
      "Cada modelo aplica as próprias salvaguardas ao rascunho e ao seu próximo pedido.",
  },
  picks: {
    title: "Qual modelo usar no lugar do ChatGPT?",
    intro:
      "Comece pela tarefa. Cada nome leva à página do modelo, com preço e especificações.",
    builtUncensored: {
      title: "Política e pontos de vista",
      body: "O UncensoredLM pode trazer outra perspectiva sobre temas políticos e polêmicos. Confira as afirmações factuais dele nas suas fontes.",
    },
    everyday: {
      title: "Trabalho do dia a dia",
      body: "Teste estes modelos mainstream para escrita, código e análise.",
    },
    open: {
      title: "Modelos abertos para código e raciocínio",
      body: "Teste estes modelos abertos para código e raciocínio. Compare como cada um lida com o mesmo prompt.",
    },
    unfiltered: {
      title: "Modelos sem censura para análise",
      body: "Teste estes modelos para análise, código ou textos longos. Eles ainda podem recusar pedidos.",
    },
    fiction: {
      title: "Roleplay e ficção sombria",
      body: "Para uma história contínua, compare as janelas de contexto e veja se o modelo aceita imagens como entrada.",
    },
    cheap: {
      title: "Modelos mais baratos",
      body: "Confira o custo estimado na página de cada modelo. Entradas e saídas mais longas podem usar mais créditos.",
    },
    compare:
      "Compare os pares disponíveis por preço, janela de contexto e recursos.",
    compareLink: "Comparar {{a}} com {{b}}",
    guideLink: "Leia o guia de todos os modelos sem censura",
  },
  privacy: {
    title: "Um chat de IA sem censura é privado?",
    intro: "Depende da pasta. Veja exatamente o que acontece.",
    incognito:
      "Chats anônimos ficam no armazenamento local do seu navegador. A conversa não é salva nos nossos servidores (a mídia gerada fica guardada temporariamente por motivos técnicos). Limpe os dados do navegador e ela some.",
    transit:
      "Cada mensagem ainda passa pelo nosso servidor até o provedor do modelo que escreve a resposta. É assim com toda IA hospedada. O uso de créditos é registrado para a cobrança funcionar.",
    memory:
      "A memória fica desligada no modo anônimo. Memória persistente exige uma conta grátis e a pasta privada.",
    private:
      "Chats privados ficam salvos no servidor e só a sua conta vê. Abra de qualquer dispositivo em que você entrar.",
    callout:
      "Resumindo: o modo anônimo deixa seu histórico fora dos nossos servidores. Ele não esconde suas mensagens do modelo que as responde.",
  },
  pricing: {
    title: "Quanto custa?",
    intro: "Créditos. Um saldo para todos os modelos.",
    free: "Grátis: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com conta e newsletter. Dá para testar vários modelos com os seus próprios prompts.",
    sub: "Planos mensais: quatro tamanhos, a partir de {{subCredits}} créditos por {{subPrice}}.",
    pack: "Pacotes de créditos: uma recarga para assinantes, {{packCredits}} créditos por {{packPrice}}. Nunca expiram. Aceitamos agora: {{payment}}.",
    oneBalance:
      "O mesmo saldo cobre geração de imagem, vídeo e música, entrada e saída de voz e busca na web.",
    metered:
      "Cada mensagem custa créditos conforme o modelo. Modelos Flash custam uma fração de um modelo de ponta. A página de cada modelo mostra o preço.",
    link: "Ver planos e pacotes de créditos",
  },
  chatgptBetter: {
    title: "Quando o ChatGPT é a melhor escolha?",
    intro: "Às vezes. Veja quando.",
    oneVendor:
      "Você só usa modelos da OpenAI e nunca esbarra numa recusa. Aí um fornecedor, um app e uma assinatura é mais simples.",
    flatRate:
      "Você quer um preço fixo e nunca quer pensar no custo por mensagem. Créditos são cobrados por uso, e o uso pesado diário de modelos de ponta soma.",
    firstFeatures:
      "Você quer os recursos mais novos de um laboratório no dia do lançamento. Os laboratórios costumam lançar novidades primeiro nos próprios apps.",
    wantFilter:
      "Você quer o filtro. A conta de uma criança ou um trabalho com regras rígidas precisa de proteções. Aqui você pode ficar no nível mainstream, mas um produto mais travado pode servir melhor.",
  },
  limits: {
    title: "Quais são as desvantagens?",
    intro: "Sem censura tem seus custos. Conheça antes de trocar.",
    smaller:
      "A maioria dos modelos sem censura é menor que os modelos de ponta. Vários foram feitos para conversa e ficção, não para análise pesada. O UncensoredLM foi feito para respostas francas, não para código. Nas tarefas de raciocínio mais difíceis e em código longo, os melhores modelos mainstream ainda ganham.",
    tools:
      "Nem todo modelo sem censura suporta chamadas de ferramentas. Veja a página do modelo antes de contar com busca na web ou outras ferramentas.",
    vendor:
      "Modelos mainstream mantêm as salvaguardas do provedor. Modelos sem censura também podem recusar um pedido.",
    responsibility:
      "Confira afirmações importantes e pense nas consequências antes de compartilhar ou agir com base numa resposta.",
  },
  faq: {
    filters: {
      q: "Posso desligar as salvaguardas do GPT numa alternativa ao ChatGPT?",
      a: "O GPT mantém as salvaguardas do provedor no {{appName}}. Um modelo sem censura é outra opção, com comportamento próprio. Escolher ele muda qual modelo responde.",
    },
    title: "Perguntas frequentes",
    free: {
      q: "O {{appName}} é grátis?",
      a: "Sem conta: {{guestCredits}} créditos grátis por mês. Conta grátis: {{freeCredits}}. Conta + newsletter: {{maxCredits}}. Depois disso: um plano, a partir de {{subPrice}} por mês.",
    },
    account: {
      q: "Preciso de uma conta?",
      a: "Não. O chat anônimo funciona sem conta. Você precisa de conta para memória e para chats salvos no servidor.",
    },
    api: {
      q: "Posso usar esses modelos nas minhas próprias ferramentas?",
      a: "Sim. Todo plano pago inclui uma API compatível com OpenAI. Uma chave, todos os modelos, inclusive os sem censura.",
    },
    openSource: {
      q: "O {{appName}} é open source?",
      a: "Sim. O código é open source sob MIT e GPL v3, e você pode rodar sua própria instância.",
    },
    apiLink: "Configure a API nas suas ferramentas de código",
    selfHostLink: "Rode sua própria instância",
  },
  partners: {
    body: "Tem um canal, newsletter ou comunidade sobre IA? O programa de parceiros do {{appName}} paga uma parte recorrente de cada pagamento que você indicar.",
    link: "Ver o programa de parceiros",
  },
  cta: {
    title: "Escolha um modelo e comece a conversar",
    subtitle:
      "Comece sem conta, com até {{guestCredits}} créditos grátis por mês.",
    chat: "Testar chat de IA sem censura",
    models: "Comparar todos os modelos",
  },
};
