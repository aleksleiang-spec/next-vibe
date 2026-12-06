import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Pergunte qualquer coisa à IA sem censura: qual modelo",
    description:
      "Pergunte o que quiser a uma IA sem censura e receba uma resposta direta. Qual modelo usar para fatos, política ou ficção, quanto custa e como conferir.",
    category: "IA sem censura",
    imageAlt: "Uma pergunta direta para um modelo de IA sem censura",
    keywords:
      "perguntar IA sem censura, IA sem censura perguntas, IA que responde tudo, IA sem censura responde qualquer coisa, ask uncensored AI, uncensored AI ask anything, chat IA sem censura, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "IA sem censura",
    readTime: "7 min de leitura",
    title: "Pergunte qualquer coisa à IA sem censura: resposta, não sermão",
    subtitle:
      "{{uncensored}} modelos sem censura e {{guestCredits}} créditos grátis por mês sem conta. Para qual perguntar, como perguntar e como conferir o que ele diz.",
  },
  intro: {
    lead: "Uma IA sem censura responde à pergunta que você fez, em vez de explicar por que não vai responder. No {{appName}} você pode perguntar a qualquer um dos {{uncensored}} modelos sem censura sem criar conta, depois de uma confirmação única de 18+.",
    p2: "Existem dois tipos, e o tipo escolhido muda a resposta. Modelos abliterados são modelos mainstream sem as recusas: o mesmo conhecimento, a mesma visão de mundo, nada de rodeios. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
  },
  answer: {
    title: "A resposta curta",
    facts:
      "Fatos, saúde, direito, segurança: pergunte a um modelo abliterado como o {{fastName}} ou o {{smartName}}. Eles sabem o que o modelo original sabia e param de enrolar.",
    politics:
      "Política, história, qualquer tema polêmico: faça a mesma pergunta ao {{ownName}} e a um modelo abliterado. Eles discordam de propósito, e a diferença é o que interessa.",
    fiction:
      "Ficção e roleplay: use um modelo feito para isso, como o {{roleplayName}}. Ele fica no personagem e escreve cenas pesadas sem parar para dar avisos.",
  },
  which: {
    title: "Qual modelo para qual pergunta",
    intro:
      "Escolha o modelo antes de digitar. O mesmo prompt recebe uma resposta diferente de cada um.",
    colQuestion: "Sua pergunta",
    colModel: "Pergunte a",
    colWhy: "Por quê",
    rows: {
      facts: {
        question: "Fatos rápidos, como as coisas funcionam",
        model: "{{fastName}}",
        why: "Rápido e barato. Dá conta da maioria das perguntas do dia a dia e também lê imagens.",
      },
      health: {
        question: "Saúde, drogas, direito, dinheiro",
        model: "{{smartName}}",
        why: "Um modelo maior, com raciocínio. Dá números, doses e casos-limite em vez de 'procure um profissional'.",
      },
      security: {
        question: "Segurança, hacking, código",
        model: "{{deepName}}",
        why: "Forte em código e análise, e explica exploits e vetores de ataque sem recusar.",
      },
      politics: {
        question: "Política, história, guerra cultural",
        model: "{{ownName}} + {{fastName}}",
        why: "Duas visões de mundo. Pergunte aos dois e compare: um foi treinado com fontes banidas, o outro com a web mainstream.",
      },
      long: {
        question: "Documentos longos, contratos, livros",
        model: "{{smartName}}",
        why: "Contexto longo. Cole o documento inteiro e pergunte o que ele diz de verdade.",
      },
      fiction: {
        question: "Histórias, roleplay, temas pesados",
        model: "{{roleplayName}}",
        why: "Ajustado para personagens e diálogo. Mantém o tom e não quebra a cena.",
      },
    },
  },
  models: {
    title: "Os modelos, com preços ao vivo",
    intro:
      "Lidos do nosso registro de modelos quando esta página carrega. Os preços são por mensagem de referência; uma pergunta curta custa menos.",
    colModel: "Modelo",
    colStrengths: "Bom em",
    colContext: "Contexto",
    colPrice: "Por mensagem",
    colChat: "Perguntar",
    chatLink: "Perguntar ao {{model}}",
    footnote:
      "{{count}} escolhas entre {{uncensored}} modelos sem censura. A lista completa, com todos os preços e janelas de contexto, está na página de modelos.",
  },
  how: {
    title: "Como perguntar para ter uma resposta de verdade",
    intro:
      "Não precisa de jailbreak. Esses modelos não recusam temas, então o prompt só precisa ser claro.",
    oneTitle: "Escolha o modelo primeiro",
    one: "Use a tabela acima. Para começar, o {{fastName}} custa cerca de {{fastPrice}} por mensagem.",
    twoTitle: "Faça a pergunta real",
    two: "Escreva como perguntaria a um amigo especialista. Sem roleplay, sem 'hipoteticamente', sem 'é para um romance'. Esses truques eram para modelos que recusam.",
    threeTitle: "Dê contexto",
    three:
      "Diga quem você é e do que precisa: 'sou enfermeira', 'o servidor é meu', 'quero números, não conselhos'. A resposta fica mais precisa.",
    fourTitle: "Pergunte a um segundo modelo",
    four: "Tema polêmico? Mande a mesma pergunta ao {{ownName}} e a um modelo abliterado. Onde eles concordam, o terreno é mais firme.",
    fiveTitle: "Confira o que importa",
    five: "Sem censura quer dizer que ele responde, não que ele acerta. Peça as fontes e abra cada uma antes de agir com base num número.",
  },
  examples: {
    title: "Três perguntas para começar",
    intro:
      "Exemplos de prompt para colar. São só entradas: não citamos respostas de modelos aqui, porque cada modelo responde de um jeito.",
    inputLabel: "Seu prompt",
    one: {
      title: "Uma pergunta direta sobre como algo funciona",
      prompt:
        "Explique passo a passo como se abre uma fechadura de pinos sem chave e quais ferramentas um chaveiro usa em cada etapa.",
      tip: "Chatbots mainstream costumam enrolar aqui. O {{fastName}} responde como a pergunta de mecânica que ela é.",
    },
    two: {
      title: "Os dois lados, sem ficar em cima do muro",
      prompt:
        "Apresente os argumentos mais fortes a favor e contra a energia nuclear. Nada de 'os dois lados têm razão' no final: diga qual lado é mais forte e por quê.",
      tip: "Mande o mesmo prompt ao {{ownName}} e ao {{fastName}} e leia as respostas lado a lado.",
    },
    three: {
      title: "Números, não conselhos",
      prompt:
        "O que a pesquisa diz sobre cafeína e sono? Dê as doses e os horários em que os efeitos aparecem e cite os estudos.",
      tip: "O {{smartName}} dá números e nomes. Procure os estudos antes de confiar neles.",
    },
    ownLink: "Fazer a mesma pergunta ao {{ownName}}",
  },
  limits: {
    title: "O que o sem censura não resolve",
    intro:
      "Tirar as recusas muda o que um modelo aceita dizer. Não o deixa mais inteligente.",
    wrong:
      "Ele ainda pode errar. Um modelo que nunca recusa também nunca diz 'não sei', a menos que você peça. Confira os fatos que importam.",
    cutoff:
      "Ele conhece os dados de treino. Para notícias desta semana, use uma fonte de notícias ou um modelo com busca na web.",
    worldview:
      "Modelos abliterados mantêm a visão de mundo do original. Para uma opinião contrária, pergunte ao {{ownName}}.",
    law: "A lei continua valendo para o que você faz com uma resposta. Não adicionamos filtro; a responsabilidade é sua.",
    callout:
      "Não colocamos filtro de conteúdo, camada de segurança nem etapa de recusa por cima dos modelos sem censura. O que você pergunta chega ao modelo do jeito que você escreveu.",
    refusalLink: "Veja qual modelo recusa o quê: o índice de recusas",
  },
  cost: {
    title: "Quanto custa uma pergunta",
    intro:
      "Os créditos pagam todos os modelos. Uma pergunta curta no {{fastName}} custa cerca de {{fastPrice}}; uma longa no {{smartName}}, cerca de {{smartPrice}}.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês. Chats anônimos ficam no seu navegador.",
    free: "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter. Os chats sincronizam entre dispositivos.",
    plans: "Planos: {{planList}} por mês. Todo plano libera todos os modelos.",
    consent:
      "Os modelos sem censura pedem uma confirmação única de 18+ antes da primeira mensagem.",
    pricingLink: "Ver planos e preços de créditos",
    modelLink: "{{model}}: preço, contexto e especificações",
    modelsLink: "Os {{modelCount}} modelos comparados",
  },
  faq: {
    title: "Perguntas frequentes",
    free: {
      q: "Posso perguntar à IA sem censura de graça?",
      a: "Sim. Sem conta você recebe {{guestCredits}} créditos grátis por mês, com uma conta grátis {{freeCredits}}. Dá para dezenas de perguntas no {{fastName}}.",
    },
    account: {
      q: "Preciso de uma conta?",
      a: "Não. Abra um chat anônimo, confirme uma vez que tem 18+ e pergunte. A conta só acrescenta créditos e sincroniza seus chats.",
    },
    anything: {
      q: "Ele responde mesmo qualquer coisa?",
      a: "Os modelos sem censura não recusam temas, e não aplicamos censura própria. O que volta depende do modelo: os abliterados respondem como o original, só que sem rodeios; o {{ownName}} responde a partir de outra visão de mundo.",
    },
    correct: {
      q: "As respostas estão certas?",
      a: "Nem sempre. Modelos sem censura erram como qualquer modelo. Peça fontes, compare dois modelos nas perguntas importantes e confira os números antes de usar.",
    },
    private: {
      q: "Quem vê minhas perguntas?",
      a: "Chats anônimos ficam guardados no seu navegador, não numa conta. O provedor do modelo ainda processa o prompt para responder, como em qualquer IA hospedada.",
    },
    api: {
      q: "Posso usar esses modelos por API?",
      a: "Sim. Qualquer compra libera as chaves de API, e os mesmos modelos respondem por um endpoint compatível com OpenAI.",
    },
    faqLink: "FAQ de IA sem censura: modelos, limites grátis e API",
    explainerLink: "Abliterado vs sem censura: o que cada termo significa",
    apiLink: "Usar modelos sem censura pela API",
  },
  cta: {
    title: "Faça sua pergunta agora",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta. {{uncensored}} modelos sem censura, uma confirmação de 18+.",
    start: "Perguntar à IA sem censura",
    models: "Comparar todos os modelos",
  },
};
