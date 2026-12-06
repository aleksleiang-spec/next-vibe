import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gerador de imagens IA sem censura: sem borrão, teste grátis",
    description:
      "{{uncensoredCount}} modelos de imagem sem censura e edição de fotos sem censura. Sem borrão, preço por imagem à vista, créditos grátis para começar. Compare os {{modelCount}}.",
    category: "Comparação de modelos",
    imageAlt: "{{appName}}: geradores de imagem com IA sem censura comparados",
    keywords:
      "gerador de imagens com IA sem censura, gerador de imagens com IA sem restrições, gerador de imagens IA sem censura, gerador de imagens NSFW com IA, edição de imagem sem censura, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, preço por imagem gerador de IA, gerador de imagens com IA mais barato, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação de modelos",
    readTime: "8 min de leitura",
    title: "Gerador de imagens IA sem censura: sem borrão, preços ao vivo",
    subtitle:
      "{{modelCount}} modelos de imagem de {{labCount}} laboratórios em um único saldo, {{uncensoredCount}} deles sem censura. O que cada um faz, quanto custa por imagem e onde deixa a desejar.",
  },
  intro: {
    lead: "O {{appName}} roda {{uncensoredCount}} modelos de imagem com IA sem censura ao lado de {{openCount}} abertos e {{mainstreamCount}} mainstream, a partir de {{uncensoredPrice}} por imagem sem censura. Sem borrão. Teste no navegador com {{guestCredits}} créditos grátis de visitante por mês e sem criar conta, ou chame os mesmos modelos pela API de imagem /v1 com qualquer plano a partir de {{subPrice}} por mês. Para chat, o mesmo saldo roda modelos abliterados e o UncensoredLM, treinado com livros e documentos banidos da internet mainstream.",
    p2: "Qual usar? Chroma para imagens sem censura em qualquer estilo, Lustify para corpos fotorrealistas e Qwen Edit Uncensored para mudar uma foto que você já tem. A seguir: todos os modelos ativos lado a lado com nível de filtro e preço real por imagem, as escolhas para cada trabalho e como criar ou editar uma imagem pelo chat ou pela página do gerador de imagens.",
  },
  exists: {
    title: "Existe gerador de imagens com IA sem censura?",
    intro:
      "Sim. {{uncensoredCount}} modelos de imagem sem censura rodam aqui, listados na nossa página de modelos ao vivo, sem nenhum borrão nosso. Dois criam imagens a partir de texto, dois editam uma imagem que você envia. Você escolhe o nível de filtro por imagem; os modelos mainstream mantêm os filtros dos próprios provedores.",
    models: {
      lustify:
        "Imagens adultas fotorrealistas. Feito para corpos e pele. Fraco com texto nas imagens e cenas complexas.",
      chroma:
        "Pesos abertos, retreinado sem censura. Prompts longos, grande variedade de estilos artísticos, conteúdo explícito incluso.",
      qwenEdit:
        "Edição sem censura. Entregue uma imagem e uma instrução: troque roupas, mude o estilo, refaça a cena.",
      fireRed:
        "Edições precisas. Muda o que você descreve e deixa o resto da imagem intacto.",
      other:
        "Modelo de imagem sem censura. Veja a página do modelo para saber no que ele é melhor.",
    },
    consent:
      "Modelos sem censura são para adultos. Na primeira vez que usar um, você confirma que tem 18 anos ou mais. Uma vez só. Depois disso, quem decide o que você cria é você, não uma empresa.",
  },
  levels: {
    title: "O que os níveis de filtro significam para imagens",
    intro: "Todo modelo de imagem tem um de três níveis.",
    mainstream:
      "Mainstream ({{mainstreamCount}} modelos): OpenAI e Recraft. Filtros rígidos. Ótimos com texto e design, inúteis para qualquer coisa que um time de brand safety marcaria.",
    open: "Aberto ({{openCount}} modelos): FLUX, Seedream, Qwen, Grok Imagine, Wan e outros. Filtros mais leves, bons para arte sombria e temas adultos, mas não explícitos.",
    uncensored:
      "Sem censura ({{uncensoredCount}} modelos): nenhuma camada de censura nossa. Modelos de imagem dedicados e sem censura, listados na nossa página de modelos ao vivo, feitos para resultados explícitos quando você escolhe esse nível de filtro.",
    p1: "Escolha o nível por imagem, não por conta. Precisa de uma foto de produto limpa? Use um modelo aberto. Precisa da cena que sua história realmente pede? Use um sem censura. Mesmo saldo, mesmo chat.",
  },
  table: {
    title: "Os {{modelCount}} modelos de imagem, lado a lado",
    intro:
      "Primeiro os sem censura, depois os abertos, depois os mainstream. Do mais barato ao mais caro dentro de cada nível. Os preços incluem nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colFilter: "Nível de filtro",
    colInput: "Entrada",
    colCredits: "Créditos / imagem",
    colPrice: "Preço / imagem",
    inputText: "Texto",
    inputEdit: "Texto ou imagem",
    perUnit: "{{perUnit}} imagens por {{unit}}",
    footnote:
      '"Texto ou imagem" significa que o modelo aceita uma imagem de referência: edições, imagem para imagem, personagens consistentes. O preço é o do tamanho padrão; alguns modelos cobram mais por tamanhos maiores. Modelos cobrados por token em vez de por imagem estão na lista completa de modelos.',
    allModels: "Ver todos os modelos com specs completas",
  },
  picks: {
    title: "O melhor gerador de imagens com IA para cada trabalho",
    intro:
      "Nenhum modelo ganha em tudo. Seis trabalhos, os modelos que servem para cada um e os dados concretos de cada.",
    factLine:
      "{{credits}} créditos ({{price}}) · {{perUnit}} por {{unit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Sem censura: explícito e tabu",
      body: "A partir de texto, nada borrado. Chroma para variedade: ilustração, pintura, fantasia, prompts longos e detalhados. Lustify para corpos fotorrealistas. Os dois estão entre os modelos mais baratos da plataforma.",
    },
    uncensoredEdit: {
      title: "Sem censura: edite a sua própria imagem",
      body: "Envie uma imagem e diga o que muda. O Qwen Edit Uncensored é o marcado para resultados explícitos. O FireRed é o preciso. Em edições difíceis, rode os dois.",
    },
    cheap: {
      title: "Mais barato: rascunhos e volume",
      body: "Miniaturas, moodboards, testar um prompt antes da renderização final. O {{cheapestName}} custa {{cheapestCredits}} créditos, {{cheapestPerUnit}} imagens por {{unit}}.",
    },
    quality: {
      title: "Mais detalhe: a renderização final",
      body: "Quando a imagem é a entrega. Detalhe mais nítido, mais fiel ao prompt. Faça o rascunho em um modelo barato e renderize a escolhida aqui.",
    },
    text: {
      title: "Texto na imagem: pôsteres, logos, anúncios",
      body: "A maioria dos modelos estraga as letras. Estes não. O Recraft é feito para design. O GPT Image mantém layouts densos intactos. O Qwen Image 3 Pro é a opção aberta. Todos têm filtro.",
    },
    references: {
      title: "Imagens de referência e personagens consistentes",
      body: "Mesmo rosto, mesmo produto, imagem após imagem. Estes aceitam uma ou mais imagens de referência. {{editCount}} modelos daqui aceitam imagem como entrada.",
    },
  },
  chat: {
    title: "Crie uma imagem em qualquer chat",
    intro:
      "Nada de app separado. Peça em qualquer chat no {{appName}} e a IA chama o gerador de imagens para você.",
    steps: {
      ask: {
        title: "Descreva a imagem",
        body: "Tema, estilo, luz, enquadramento. Palavras simples. A IA escreve o prompt de geração.",
      },
      model: {
        title: "Use o padrão ou cite um modelo",
        body: 'A configuração de imagem da sua skill escolhe o modelo: {{defaultModel}} se você não tiver mudado. Quer outro? É só dizer: "use o FLUX.3".',
      },
      edit: {
        title: "Anexe uma imagem para editar",
        body: "Solte uma imagem e diga o que muda. Edições precisam de um modelo que aceite imagens, como Qwen Edit Uncensored ou Seedream. Modelos só de texto não conseguem ler sua imagem.",
      },
      result: {
        title: "Veja e guarde",
        body: "A imagem aparece no chat em segundos e fica salva no seu armazenamento. Continue conversando para refinar.",
      },
    },
    toolPage:
      "Quer controle total? A página do gerador de imagens define modelo, tamanho, proporção e qualidade diretamente.",
    toolLink: "Abrir o gerador de imagens",
    roleplayLink:
      "Arte de personagem para o seu roleplay: o guia de roleplay sem censura",
  },
  pricing: {
    title: "Quanto custa uma imagem com IA aqui",
    intro: "Créditos por imagem. Um saldo paga todos os modelos.",
    perImage:
      "Cada modelo tem um preço por imagem: o que o provedor nos cobra mais a nossa margem, arredondado para cima até um décimo de crédito. 1 crédito = {{creditValue}}.",
    range:
      "Mais barato agora: {{cheapestName}} a {{cheapestPrice}}. Mais barato sem censura: {{uncensoredName}} a {{uncensoredPrice}}. Mais caro: {{priciestName}} a {{priciestPrice}}.",
    failed:
      "Os créditos só saem depois que a imagem é entregue. Trabalho com falha ou recusa do provedor: você não paga nada.",
    free: "Grátis: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. No {{uncensoredName}}, isso dá {{freeUncensoredImages}} imagens por mês sem pagar nada.",
    sub: "Planos mensais: quatro tamanhos, a partir de {{subCredits}} créditos por {{subPrice}}.",
    pack: "Pacotes de créditos: uma recarga para assinantes, {{packCredits}} créditos por {{packPrice}}. Nunca expiram. Aceitamos agora: {{payment}}.",
    link: "Ver planos e pacotes de créditos",
  },
  limits: {
    title: "Os limites, sem rodeios",
    intro: "Conheça os limites antes de gastar.",
    textOnly:
      "Os dois geradores sem censura aceitam só texto. Para editar uma imagem existente sem censura, troque para um modelo de edição sem censura.",
    specialists:
      "Modelos sem censura são especialistas. Para tipografia, logos e fotos de produto limpas, os modelos mainstream e abertos são melhores.",
    upstream:
      "Modelos abertos e mainstream rodam atrás da moderação dos provedores. Se um recusar, não custa nada. Troque para um modelo sem censura em vez de reescrever o pedido.",
    video:
      "Vídeo é outra história. Todo modelo de vídeo daqui vem de um laboratório mainstream, com os filtros do provedor. O sem censura para nas imagens estáticas.",
    law: "Sem censura significa sem rede de proteção. O que você cria e publica é responsabilidade sua, e a lei de onde você mora continua valendo. Imagens sexuais de menores são crime em todo lugar. Em muitos países, imagens sexuais de uma pessoa real feitas sem o consentimento dela também são.",
    callout:
      "Adultos decidem o que querem ver. Damos as ferramentas e os fatos, não um sermão.",
  },
  faq: {
    title: "Perguntas frequentes",
    exists: {
      q: "Existe gerador de imagens com IA sem restrições?",
      a: "Sim. O {{appName}} roda {{uncensoredCount}} modelos de imagem sem censura na nossa página de modelos ao vivo: Chroma e Lustify criam imagens a partir de texto, Qwen Edit Uncensored e FireRed editam suas próprias imagens. Você escolhe o nível de filtro por imagem; os modelos mainstream mantêm seus próprios filtros. Uma confirmação única de 18+ libera o nível sem censura.",
    },
    best: {
      q: "Qual é o melhor modelo de imagem sem censura?",
      a: "Depende da imagem. O Chroma cobre a maior variedade de estilos e aguenta prompts longos. O Lustify foi feito para corpos fotorrealistas. Para editar sua própria foto, Qwen Edit Uncensored, ou FireRed para mudanças precisas. O mais barato sem censura agora: {{uncensoredName}}, a {{uncensoredPrice}} por imagem.",
    },
    free: {
      q: "Existe gerador de imagens com IA sem censura grátis?",
      a: "Você pode começar de graça. {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. O {{uncensoredName}} custa {{uncensoredCredits}} créditos por imagem. Depois disso: um plano, a partir de {{subPrice}} por mês.",
    },
    cheapest: {
      q: "Qual é o gerador de imagens com IA mais barato?",
      a: "Agora, o {{cheapestName}}, a {{cheapestCredits}} créditos ({{cheapestPrice}}) por imagem. Os {{modelCount}} preços estão na tabela acima, lidos ao vivo do nosso catálogo de modelos.",
    },
    edit: {
      q: "Posso editar uma foto com um modelo sem censura?",
      a: "Sim. Anexe a imagem em um chat, descreva a mudança e cite o Qwen Edit Uncensored ou o FireRed. Os modelos de edição mainstream e abertos aplicam os filtros dos provedores.",
    },
    consent: {
      q: "Por que preciso confirmar que tenho 18 anos?",
      a: "Modelos sem censura podem gerar conteúdo explícito. Você confirma uma vez que é adulto e pronto. Sem envio de documento, sem avisos repetidos.",
    },
    watermark: {
      q: "As imagens têm marca d'água?",
      a: "Não da nossa parte. Sem logo, sem sobreposição. Alguns laboratórios embutem por conta própria dados de procedência invisíveis; isso vem do laboratório.",
    },
    api: {
      q: "Posso gerar imagens pela API?",
      a: "Sim. A API compatível com OpenAI oferece os mesmos modelos de imagem em POST /v1/images/generations e POST /v1/images/edits, incluindo os sem censura após uma confirmação única de 18+. Qualquer compra libera as chaves de API, com planos a partir de {{subPrice}} por mês.",
    },
    videoLink:
      "Gerador de vídeo com IA sem censura? Compare todos os modelos de vídeo",
    abliteratedLink: "Modelos abliterados online: teste no navegador",
    noSignUpLink:
      "Chat de IA sem censura e sem cadastro: créditos de visitante",
    apiLink: "API de IA sem censura: compatível com OpenAI e Anthropic",
    faqLink: "Perguntas sobre IA sem censura: respostas diretas",
    chatLink: "Ler o guia de todos os modelos de chat sem censura",
  },
  partners: {
    body: "Tem um canal ou uma comunidade sobre arte com IA? O programa de parceiros do {{appName}} paga uma parte recorrente de cada pagamento que você indicar.",
    link: "Ver o programa de parceiros",
  },
  cta: {
    title: "Escolha um modelo. Crie a imagem.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem criar conta. Sem censura, aberto ou mainstream: escolha a cada imagem.",
    generate: "Gerar uma imagem",
    models: "Ver todos os modelos",
  },
};
