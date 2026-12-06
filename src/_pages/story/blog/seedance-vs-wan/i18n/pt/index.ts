import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 vs Wan 3.0: qual escolher? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash ou Wan 3.0? Os mesmos trabalhos com preço lado a lado, duração, resolução, controle de frames, regras de cada provedor.",
    category: "Comparação de modelos",
    imageAlt: "{{appName}}: comparação entre Seedance 2.5 e Wan 3.0",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Wan 3.0 vs Seedance 2.5, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 uncensored, Seedance sem censura, Wan 3 uncensored, melhor modelo de vídeo com IA, preço de vídeo com IA por segundo, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação de modelos",
    readTime: "8 min de leitura",
    title: "Seedance 2.5 vs Wan 3.0: qual usar no seu plano",
    subtitle:
      "Duas famílias de modelos de vídeo, três rotas, um saldo. Preço dos mesmos trabalhos, as especificações que importam para quem cria e quem filtra o quê.",
  },
  intro: {
    lead: "Resposta curta. Rascunho mais barato: {{cheapSketch}}. Maior resolução aqui: {{hiResPick}}. Frame final fixo: {{endFramePick}}. Os {{count}} rodam no nosso nível Aberto, com os filtros dos provedores, então nenhum deles é sem censura no {{appName}}.",
    p2: "Abaixo: as especificações lado a lado, tiradas do nosso registro, os mesmos quatro trabalhos com preço em cada modelo, indicações para trabalhos comuns de artistas, as regras dos provedores por trás das buscas por “uncensored” e os limites.",
    unavailable:
      "Alguns destes modelos não estão disponíveis nesta instância agora. As tabelas só listam os ativos.",
  },
  specs: {
    title: "Lado a lado",
    intro:
      "Lido ao vivo do nosso registro de modelos. As tarifas incluem a nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    colSpec: "Especificação",
    rows: {
      provider: "Servido por",
      tier: "Nível de filtro aqui",
      input: "Entrada",
      frames: "Controle de frames",
      length: "Duração",
      resolution: "Resolução",
      aspect: "Proporções",
      audio: "Som",
      negative: "Prompt negativo",
      rateLow: "Créditos / segundo, menor resolução",
      rateHigh: "Créditos / segundo, maior resolução",
    },
    inputText: "Texto",
    inputImage: "Texto ou imagem inicial",
    framesBoth: "Frame inicial e final",
    framesFirst: "Só frame inicial",
    framesNone: "Nenhum",
    seconds: "{{min}} a {{max}} s",
    audioYes: "Nativo, em todo clipe",
    audioNo: "Sem som",
    negativeYes: "Enviado",
    negativeNo: "Não enviado",
    higherTiers:
      "O OpenRouter também lista faixas de 1080p e 4K para o Seedance 2.5. A nossa rota ainda não oferece essas faixas, por isso elas não estão nesta tabela.",
  },
  jobs: {
    title: "Os mesmos quatro trabalhos, com preço em cada modelo",
    intro:
      "Preço de tabela por clipe, margem incluída. A duração se ajusta ao que cada modelo suporta.",
    colJob: "Trabalho",
    sketch: "Rascunho: {{seconds}} s em {{resolution}}",
    social: "Clipe para redes: {{seconds}} s em {{resolution}}",
    long: "Tomada longa: {{seconds}} s em {{resolution}}",
    top: "O máximo desta rota: clipe mais longo, maior resolução",
    topCell: "{{seconds}} s em {{resolution}}",
    note: "As rotas do OpenRouter cobram o custo real informado pelo provedor mais a nossa margem; a rota do Venice cobra a tarifa de tabela. O valor final pode ficar um pouco diferente destes números. Jobs com falha ou recusados não custam nada.",
  },
  test: {
    title: "Teste você mesmo antes de decidir",
    intro:
      "As especificações não dizem qual estética você prefere. Rode um prompt em cada modelo com as configurações de rascunho e compare.",
    label:
      "Prompt de teste de exemplo (o que você escreve, não uma resposta do modelo)",
    prompt:
      "Uma raposa de papel recortado atravessa a paisagem de um livro pop-up, a câmera acompanha devagar para a direita, luz quente de luminária de mesa, leve farfalhar de papel.",
    cost: "Um rascunho em cada um dos {{count}} modelos custa {{testTotal}} créditos ({{testTotalPrice}}) no total.",
    generatorLink: "Abrir o gerador de vídeo",
  },
  picks: {
    title: "Qual modelo para qual trabalho",
    intro:
      "Regras, não gosto pessoal. Cada indicação é calculada a partir das especificações acima, então continua certa quando a lista de modelos muda.",
    pickLine: "Escolha: {{names}}",
    none: "Nenhum dos três nas nossas rotas hoje.",
    hiRes: {
      title: "Peça de portfólio na maior resolução",
      body: "Quando o clipe é o produto final e a resolução pesa mais que tudo.",
    },
    endFrame: {
      title: "Um plano que precisa terminar num frame exato",
      body: "Loops, revelações, transições para o plano seguinte. Você precisa controlar o frame final.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Enquadramento com faixas pretas, estilo cinema, sem precisar cortar depois.",
    },
    sketch: {
      title: "Rascunhos mais baratos",
      body: "Testar movimento e enquadramento em quantidade antes do render de verdade.",
    },
    longCheap: {
      title: "Tomada longa gastando pouco",
      body: "O menor preço de tabela para uma tomada longa em 720p.",
    },
    negative: {
      title: "Você depende de prompt negativo",
      body: "Só as rotas que repassam o campo de prompt negativo ao provedor.",
    },
  },
  claims: {
    title: "O que os laboratórios prometem, e o que as nossas rotas oferecem",
    intro:
      "Descrições dos fabricantes, conferidas em 3 de dezembro de 2026. Elas descrevem os modelos, não o que você recebe em cada serviço.",
    seedance:
      "A ByteDance Seed descreve o Seedance 2.5 como feito para narrativas de 30 segundos, com controle por referência, edição e a opção de estender um clipe duas vezes.",
    wan: "O OpenRouter descreve o Wan 3.0 como texto para vídeo, imagem para vídeo e vídeo guiado por referência, de 2 a 30 segundos, de 480p a 1080p.",
    ours: "No {{appName}}, as três rotas aceitam texto mais uma imagem inicial; Seedance 2.5 e Wan 3.0 também aceitam uma imagem final. Edição de vídeo, extensão de clipe e vídeos de referência não estão disponíveis aqui.",
  },
  policy: {
    title:
      "“Seedance uncensored”, “Wan 3 uncensored”: as regras dos provedores",
    intro:
      "Quem define o filtro é o serviço que roda o job. Conferido em 3 de dezembro de 2026:",
    ours: "No {{appName}}: os {{count}} modelos ficam no nosso nível Aberto. Não aplicamos censura própria, a moderação do provedor vale, e um job recusado não custa nada.",
    openrouter:
      "OpenRouter (Seedance 2.5 pela ByteDance Seed, Wan 3.0 pela Alibaba): os termos exigem que você siga os termos do modelo e do provedor, e permitem que ele faça triagem das entradas.",
    venice:
      "Venice.ai (a nossa rota para o Seedance 2.5 Flash): a lista pública de modelos marca as variantes próprias do Wan 3.0 como sem censura, mas não as do Seedance. Não passamos o Wan 3.0 pelo Venice, então essa marcação não vale no {{appName}}.",
    takeaway:
      "Resultado sem censura no {{appName}} hoje significa os modelos de chat sem censura e os modelos de imagem sem censura dedicados. Vídeo explícito não está disponível.",
    lustifyLink: "Guia do Lustify v8: imagens fotorrealistas sem censura",
  },
  limits: {
    title: "Os limites, sem rodeios",
    intro: "Conheça as bordas antes de gastar.",
    chat: "No chat, duração, resolução e proporção ficam no padrão ({{chatSeconds}} segundos). A página do gerador de vídeo ajusta tudo isso.",
    time: "Um clipe leva de um minuto a vários minutos. Tempo esgotado não custa nada.",
    stitch: "Um clipe por pedido. Filmes mais longos você monta no seu editor.",
    taste:
      "Não fazemos ranking de qualidade visual. Rode o prompt de teste e julgue com os próprios olhos.",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Seedance 2.5 ou Wan 3.0: qual é melhor?",
      a: "Depende do plano. Maior resolução aqui: {{hiResPick}}. Frame final fixo: {{endFramePick}}. Rascunho mais barato: {{cheapSketch}}. Rode o mesmo prompt em cada um com as configurações de rascunho, por {{testTotal}} créditos no total, e decida no olho.",
    },
    uncensored: {
      q: "O Seedance 2.5 ou o Wan 3.0 é sem censura?",
      a: "Não no {{appName}}. As {{count}} rotas ficam no nosso nível Aberto, com os filtros dos provedores. O Venice.ai marca as variantes próprias do Wan 3.0 como sem censura, mas o {{appName}} não roda o Wan 3.0 pelo Venice.",
    },
    flash: {
      q: "Qual a diferença entre o Seedance 2.5 e o Seedance 2.5 Flash?",
      a: "Aqui, o Flash roda pelo Venice.ai, aceita só o frame inicial e repassa o prompt negativo. O Seedance 2.5 roda pelo OpenRouter e aceita frame inicial e final. Compare as tarifas na tabela acima.",
    },
    length: {
      q: "Qual deles gera os clipes mais longos?",
      a: "Os três chegam a {{longest}} segundos por clipe nas nossas rotas. Defina a duração na página do gerador de vídeo; o chat pede {{chatSeconds}} segundos.",
    },
    artist: {
      q: "Posso usar os clipes comercialmente?",
      a: "Nossas páginas de modelo marcam o uso comercial dos três como incerto, porque os termos não estão confirmados ou são limitados pelo host. Leia os termos do provedor antes de vender trabalhos feitos com eles.",
    },
    wanLink: "Guia do Wan 3.0: do storyboard ao vídeo",
    imageLink:
      "Gerador de imagens IA sem censura: todos os modelos e o preço por imagem",
    allLink: "Todos os modelos de vídeo comparados, com preços",
    faqLink: "FAQ de IA sem censura: respostas diretas",
  },
  sources: {
    title: "Fontes",
    intro: "Fontes primárias, conferidas em 3 de dezembro de 2026.",
    items: {
      seed: "ByteDance Seed, página do Seedance 2.5: descrição do fabricante, clipes de 30 segundos, extensão.",
      openrouterSeedance:
        "OpenRouter, página do modelo Seedance 2.5: provedor, entradas, faixas de resolução, preço de tabela.",
      openrouterWan:
        "OpenRouter, página do modelo Wan 3.0: provedor, entradas, durações, preço de tabela.",
      openrouterTerms:
        "Termos de serviço do OpenRouter: valem os termos do modelo e do provedor, triagem de entradas.",
      veniceModels:
        "API do Venice, lista ao vivo de modelos de vídeo: especificação do Seedance 2.5 Flash, marcações sem censura.",
      registry:
        "Nosso registro de modelos de vídeo (código aberto): rotas, níveis, durações, tarifas.",
    },
  },
  cta: {
    title: "Faça o teste. Depois escolha.",
    subtitle:
      "Os três modelos com um saldo só, e controle total na página do gerador de vídeo.",
    generate: "Abrir o gerador de vídeo",
    wan: "Ler o guia do Wan 3.0",
  },
};
