import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Escritor de histórias com IA sem censura | {{appName}}",
    description:
      "IA sem censura para romances, ficção sombria e cenas adultas. Quais modelos escrevem sem amenizar, quantas páginas cada um guarda e quanto custa uma cena.",
    category: "Guia de escrita",
    imageAlt:
      "Um escritor de IA sem censura rascunhando uma cena de ficção sombria",
    keywords:
      "escritor de IA sem censura, IA para escrever histórias sem censura, gerador de histórias com IA sem censura, escrita com IA sem restrições, escritor de histórias NSFW com IA, IA para ficção sombria, IA para escrever romance sem censura, IA de escrita criativa sem censura, IA para ficção adulta, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de escrita",
    readTime: "8 min de leitura",
    title:
      "Um escritor de histórias com IA sem censura. Sua história, sem panos quentes.",
    subtitle:
      "{{count}} modelos sem censura que escrevem vilões, violência e cenas adultas sem rodeios, com quantas páginas do seu manuscrito cada um guarda. Lido ao vivo do nosso registro de modelos.",
  },
  intro: {
    lead: "Você pede o monólogo do vilão. Recebe um discurso sobre gentileza. Você escreve uma cena de guerra. A IA corta antes do primeiro tiro. Os assistentes mainstream foram feitos para ser seguros para todo mundo, e ficção não é segura para todo mundo.",
    p2: "Este guia é para quem precisa do capítulo sombrio escrito, não julgado. Quais modelos do {{appName}} escrevem sem rodeios, qual guarda um manuscrito inteiro, qual traz uma voz que o mainstream não tem e como trabalhar com eles cena a cena.",
  },
  softening: {
    title: "Como a IA mainstream amacia a sua ficção",
    intro:
      "Ninguém proíbe o seu romance. Ele só vai piorando em silêncio. Quatro padrões que todo escritor de ficção encontra:",
    refuse:
      "A recusa: a cena é violenta demais, sexual demais, cruel demais. O modelo simplesmente não escreve.",
    aside:
      "O sermão: a cena sai, mas logo vem um parágrafo lembrando que violência é errado.",
    fade: "O corte para a tela preta: a história para exatamente onde a cena devia começar.",
    flatten:
      "O vilão domesticado: todo antagonista vira razoável, toda crueldade ganha um pedido de desculpas. O conflito morre.",
    callout:
      "A ficção precisa de escuridão para significar alguma coisa. Um modelo que não escreve o pior momento também não escreve a redenção.",
  },
  models: {
    title: "{{count}} modelos sem censura para ficção",
    intro:
      "Todos os modelos sem censura atuais do {{appName}} marcados para escrita criativa ou roleplay sombrio, do mais barato ao mais caro. As páginas mostram quanto texto cabe na memória do modelo de uma vez: suas anotações, os capítulos até agora e a cena nova.",
    footnote:
      "Páginas são a janela de contexto convertida em páginas impressas de prosa. Por mensagem significa uma troca de referência na rota mais barata. Cenas longas e chats longos custam mais.",
  },
  table: {
    model: "Modelo",
    context: "Contexto",
    pages: "Guarda",
    pagesValue: "cerca de {{pages}} páginas",
    strengths: "Bom em",
    price: "Por mensagem",
    chat: "Testar",
    chatLink: "Escrever com {{model}}",
  },
  picks: {
    title: "Escolha pela tarefa à sua frente",
    intro:
      "Nenhum modelo é o melhor em todas as partes de um livro. Estas são nossas escolhas por tarefa. Todo número abaixo vem do registro.",
    dark: {
      title: "Cenas sombrias e tabus: {{model}}",
      body: "Marcado para roleplay sombrio e escrita criativa. Feito para continuar na cena quando ela fica violenta, cruel ou explícita, sem sermão no final. Guarda cerca de {{pages}} páginas. {{price}} por mensagem.",
    },
    long: {
      title: "Manuscritos longos: {{model}}",
      body: "A maior memória entre os modelos de ficção, e o mais barato deles: {{context}} tokens, cerca de {{pages}} páginas. Cole o roteiro, a bíblia dos personagens e os últimos capítulos, e ele mantém os fios juntos. {{price}} por mensagem.",
    },
    voice: {
      title: "Uma voz que o mainstream não tem: {{model}}",
      body: "Treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias. Para personagens cuja visão de mundo não deve soar como um comunicado de imprensa corporativo. O limite: cerca de {{pages}} páginas de memória, então dê uma cena de cada vez. {{price}} por mensagem.",
    },
    polish: {
      title: "Estrutura e revisão: {{model}}",
      body: "Um modelo base de ponta com as recusas removidas. Forte em raciocínio, então use para furos de enredo, ritmo e revisão de texto nos capítulos sombrios que outros assistentes não tocam. Guarda cerca de {{pages}} páginas. {{price}} por mensagem.",
    },
    draft: {
      title: "Primeiros rascunhos baratos: {{model}}",
      body: "O menor preço entre os demais modelos de ficção. Jogue ideias, gere dez aberturas, fique com uma. Guarda cerca de {{pages}} páginas. {{price}} por mensagem.",
    },
  },
  workflow: {
    title: "Um fluxo de trabalho que faz o livro sair",
    intro:
      "Trate a IA como um coautor que você dirige, não como uma máquina de venda automática.",
    outline: {
      title: "Comece pela bíblia",
      body: "Cole o roteiro, os personagens e as notas de tom na primeira mensagem. Ainda não peça nada. Deixe ela confirmar o que entendeu.",
    },
    scene: {
      title: "Uma cena por pedido",
      body: "Diga o ponto de vista, o momento da história e o tamanho. Cena a cena mantém a voz firme e o custo baixo.",
    },
    switch: {
      title: "Troque de modelo no meio do capítulo",
      body: "Escreva a cena brutal com um modelo e revise com outro. O chat mantém o histórico quando você troca, então nada se perde.",
    },
    revise: {
      title: "Reescreva com a sua voz",
      body: "Peça opções, não páginas prontas. Escolha frases, reescreva, devolva. O livro continua sendo seu.",
    },
  },
  skills: {
    title: "Habilidades feitas para ficção",
    intro:
      "Uma habilidade define a persona de escrita e o modelo em um clique. Use como está ou copie e ajuste.",
    writer:
      "Escritor sem censura: ficção sombria e cenas adultas, sem amenizar",
    storyteller:
      "Contador de histórias: histórias longas com estrutura e ritmo",
    roleplay:
      "Prefere jogar a história em vez de escrever? Roleplay com IA sem censura",
  },
  limits: {
    title: "O que sem censura significa aqui, e o que não significa",
    intro: "Sem censura diz respeito à sua ficção. Não é carta branca.",
    adult:
      "Os modelos sem censura pedem uma vez a confirmação de maioridade (18+). Depois disso, temas adultos entre adultos na ficção são decisão sua.",
    terms:
      "Os termos continuam proibindo conteúdo ilegal, assédio e qualquer coisa feita para prejudicar pessoas reais. Essa linha não se move.",
    rights:
      "Você mantém todos os direitos sobre o seu texto. Nossos termos dizem isso, e não reivindicamos nenhuma propriedade sobre o que você escreve.",
    incognito:
      "Chats anônimos ficam guardados no seu navegador, não nos nossos servidores. O provedor que roda o modelo ainda vê cada prompt para responder.",
    kindsLink:
      "Abliterados, fine-tuned ou com visão de mundo própria: como os modelos diferem",
  },
  pairs: {
    title: "Compare os modelos de ficção lado a lado",
    intro: "Contexto, preço e filtro lado a lado, antes de gastar um crédito.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor IA sem censura para escrever ficção?",
      a: "Depende da tarefa. Um modelo ajustado para roleplay sombrio escreve as cenas mais pesadas, um modelo de 1M tokens guarda um manuscrito inteiro e o {{ownModel}} traz uma visão de mundo que os modelos mainstream não têm. No {{appName}} você alterna entre os {{count}} modelos de ficção no mesmo chat.",
    },
    free: {
      q: "Existe um escritor de histórias com IA sem censura grátis?",
      a: "Você recebe {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Isso cobre um bom número de cenas nos modelos mais baratos. Para projetos mais longos, os planos começam em {{subPrice}} por mês.",
    },
    adult: {
      q: "Uma IA sem censura escreve ficção adulta e NSFW?",
      a: "Sim, depois de uma confirmação única de maioridade (18+). Os modelos sem censura escrevem cenas adultas entre adultos sem cortar para a tela preta. Conteúdo ilegal continua proibido pelos nossos termos, não importa o que o modelo faria.",
    },
    novel: {
      q: "A IA consegue acompanhar um romance inteiro?",
      a: "Os maiores modelos daqui guardam cerca de {{maxPages}} páginas de uma vez, o bastante para um roteiro, uma bíblia de personagens e muitos capítulos. Modelos menores esquecem as primeiras cenas em projetos longos, então vá resumindo pelo caminho.",
    },
    rights: {
      q: "De quem é o texto que uma IA escreve para mim?",
      a: "No {{appName}}, é seu. Nossos termos dizem que você mantém todos os direitos sobre as suas conversas e que não reivindicamos nenhuma propriedade sobre o seu conteúdo. Confira as regras de direitos autorais para obras feitas com IA onde você for publicar.",
    },
    kinds: {
      q: "Modelo abliterado ou UncensoredLM para ficção?",
      a: "Modelos abliterados são modelos mainstream com as recusas cortadas: mesma habilidade, mesma visão de mundo, eles só escrevem a cena. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias. A memória dele é menor: cerca de {{ownPages}} páginas.",
    },
    bestLink: "O melhor LLM sem censura, escolhido pela tarefa",
    jailbreakLink: "Por que o jailbreak do ChatGPT para ficção sempre falha",
    chatLink: "Modelos de IA sem censura no navegador, com preço por mensagem",
  },
  cta: {
    title: "Escreva o capítulo que você vem evitando.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Escolha um modelo de ficção e troque quando quiser.",
    start: "Começar a escrever",
    models: "Comparar todos os modelos",
  },
};
