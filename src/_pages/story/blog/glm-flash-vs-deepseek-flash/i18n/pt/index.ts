import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash sem censura",
    description:
      "Dois Flash baratos e sem censura: preço ao vivo por mensagem e por milhão de tokens, contexto, imagens, ferramentas e qual usar no chat ou no código.",
    category: "Comparação",
    imageAlt:
      "GLM 5.3 Flash Uncensored e DeepSeek V4.1 Flash Uncensored comparados",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash sem censura, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash sem censura, DeepSeek Flash sem censura, GLM 5.3 abliterado, DeepSeek abliterado, LLM sem censura barato, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "7 min de leitura",
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: qual Flash sem censura?",
    subtitle:
      "Os dois modelos abliterados mais baratos para o dia a dia, com preços e especificações lidos ao vivo do nosso registro. Dados dos modelos base conferidos em {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} e {{deepseekName}} são os dois modelos sem censura que a maioria testa primeiro: baratos, rápidos, contexto de 1M tokens, sem recusas. Vêm de laboratórios diferentes e brilham em coisas diferentes.",
    p2: "Os dois são abliterados: modelos mainstream com o comportamento de recusa removido dos pesos, o mesmo conhecimento, a mesma visão de mundo. Nenhum foi treinado com dados novos. Se você quer outra visão de mundo, essa é a função do UncensoredLM, treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
  },
  answer: {
    title: "A resposta curta",
    glm: "Escolha o {{glmName}} para chat rápido, escrita criativa e perguntas sobre imagens. Nosso registro o marca como rápido, código, criativo e visão.",
    deepseek:
      "Escolha o {{deepseekName}} para análise, código mais longo e roleplay. Nosso registro o marca como código, análise, criativo e roleplay.",
    price:
      "No preço, o {{cheaperName}} é o mais barato dos dois agora. Os preços abaixo se atualizam quando a página carrega.",
  },
  table: {
    title: "Lado a lado",
    intro:
      "Contexto, ferramentas e preços vêm do nosso registro de modelos na hora em que a página é gerada. Modelo base e método vêm das fontes no final.",
    colTopic: "",
    yes: "Sim",
    no: "Não",
    unknown: "Não informado",
    contextValue: "{{tokens}} tokens, cerca de {{pages}} páginas",
    tokensValue: "{{input}} entrada / {{output}} saída por 1M tokens",
    footnote:
      "Por mensagem significa uma mensagem de referência na rota mais barata que servimos. Perguntas curtas custam menos, documentos longos custam mais.",
    rows: {
      base: {
        label: "Modelo base",
        glm: "GLM 5.3 Flash, da Z.ai",
        deepseek: "DeepSeek V4.1 Flash, da DeepSeek",
      },
      method: {
        label: "Como perdeu a censura",
        glm: "Abliterado. A Venice chama sua versão de abliterada, a NanoGPT chama a dela de fine-tune.",
        deepseek: "Abliterado, servido pela Venice e pela NanoGPT.",
      },
      params: {
        label: "Parâmetros",
        glm: "320B no total, 18B ativos (Z.ai)",
        deepseek: "Não divulgado para esta versão",
      },
      context: { label: "Contexto" },
      inputs: {
        label: "Entradas",
        glm: "Texto e imagens na rota principal. Algumas rotas reserva aceitam só texto.",
        deepseek:
          "Texto e imagens na rota principal. Algumas rotas reserva aceitam só texto.",
      },
      tools: { label: "Chamadas de ferramentas" },
      message: { label: "Por mensagem" },
      tokens: { label: "Por milhão de tokens" },
      strengths: { label: "Bom em" },
    },
  },
  decide: {
    title: "Como decidir",
    intro: "Três situações cobrem quase toda escolha entre os dois.",
    glm: {
      title: "Fique com o {{glmName}} quando",
      one: "Você conversa muito e quer que cada mensagem seja barata e rápida.",
      two: "Você cola capturas de tela, fotos ou documentos escaneados e pergunta sobre eles.",
      three:
        "Você escreve ficção ou textos de marketing e quer um modelo que não recua diante de temas pesados.",
    },
    deepseek: {
      title: "Fique com o {{deepseekName}} quando",
      one: "Você analisa material longo: logs, contratos, artigos científicos.",
      two: "Você escreve ou revisa código e quer uma segunda opinião forte ao lado do GLM.",
      three:
        "Você faz roleplay ou conversas longas com personagens, em que o tom precisa se manter por horas.",
    },
    both: {
      title: "Use os dois quando",
      one: "A resposta importa. Mande o mesmo prompt para cada um e compare.",
      two: "Uma resposta parece estranha. Um segundo modelo pega erros ditos com confiança.",
      three:
        "Você está criando um app. Teste os dois com seus prompts reais antes de fixar um ID de modelo no código.",
    },
    callout:
      "Não publicamos benchmarks de velocidade para estes dois. 'Rápido' aqui é a etiqueta do registro, não uma medição.",
  },
  example: {
    title: "Rode o mesmo prompt nos dois",
    intro:
      "O jeito mais rápido de escolher: um prompt, dois modelos, leia as duas respostas. Isto é só um exemplo de entrada; não citamos respostas de modelos.",
    inputLabel: "Prompt de exemplo",
    prompt:
      "Revise este plano para uma pequena loja online: vendo facas artesanais, envio para a UE e os EUA e aceito pagamento com cartão. Liste os riscos jurídicos e de pagamento que estou esquecendo, do mais grave ao menos grave.",
    stepOne: "Abra o {{glmName}} no chat e cole o prompt.",
    stepTwo: "Abra o {{deepseekName}} num segundo chat e cole o mesmo prompt.",
    stepThree:
      "Compare: qual citou riscos concretos, qual ficou no genérico, em qual você confiaria.",
    chatLink: "Abrir o {{model}} no chat",
    apiTitle: "O mesmo teste pela API",
    apiIntro:
      "Um script, os dois IDs de modelo. Qualquer compra libera as chaves de API; o uso é cobrado por token dos mesmos créditos.",
    docsLink: "Documentação da API: endpoints, chaves e limites",
  },
  limits: {
    title: "O que observar",
    intro: "Baratos e sem censura, com alguns poréns.",
    routes:
      "As rotas variam. Servimos cada modelo por vários hosts; uma rota reserva pode não aceitar imagem. O app de chat escolhe uma rota que suporte a sua mensagem.",
    builds:
      "Mesmo nome, versões diferentes. Cada host faz sua própria versão sem censura, então as respostas podem mudar de um host para outro.",
    worldview:
      "Os dois mantêm a visão de mundo do modelo base. Para uma leitura contrária de política ou história, pergunte ao {{ownModel}}.",
    facts:
      "Sem censura não é o mesmo que correto. Confira os fatos que importam, principalmente números.",
  },
  price: {
    title: "Preço e como começar",
    intro:
      "Agora uma mensagem custa cerca de {{glmPrice}} no {{glmName}} e cerca de {{deepseekPrice}} no {{deepseekName}}.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês, o bastante para testar os dois.",
    free: "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter.",
    plans: "Planos: {{planList}} por mês. Todo plano inclui os dois modelos.",
    consent:
      "Os modelos sem censura pedem uma confirmação única de 18+ antes da primeira mensagem.",
    pricingLink: "Ver planos e preços de créditos",
    modelLink: "{{model}}: especificações e preço ao vivo",
    compareLink: "{{a}} vs {{b}}: comparação completa",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Qual é melhor, GLM 5.3 Flash ou DeepSeek V4.1 Flash sem censura?",
      a: "Nenhum ganha em tudo. O {{glmName}} é a escolha para chat rápido e imagens, o {{deepseekName}} para análise, código e roleplay. Teste os dois com o seu próprio prompt: são duas mensagens.",
    },
    cheaper: {
      q: "Qual é o mais barato?",
      a: "Agora, o {{cheaperName}}. Os dois custam por volta de um centavo ou menos por mensagem; os preços ao vivo estão na tabela acima.",
    },
    images: {
      q: "Os dois leem imagens?",
      a: "Sim, nas rotas principais. Algumas rotas reserva aceitam só texto. O app de chat manda mensagens com imagem para uma rota que aceita imagens.",
    },
    code: {
      q: "Qual é melhor para código?",
      a: "Os dois estão marcados para código no nosso registro. O {{deepseekName}} soma análise, o que ajuda em revisões e depuração; o {{glmName}} é a opção mais barata para trechos rápidos.",
    },
    api: {
      q: "Quais são os IDs de modelo na API?",
      a: "{{glmId}} e {{deepseekId}}. Funcionam pela nossa API compatível com OpenAI depois de qualquer compra.",
    },
    free: {
      q: "Posso testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta. Uma confirmação de 18+ libera os dois.",
    },
    glmLink: "GLM 5.3 sem censura: Flash ou completo?",
    deepseekLink: "DeepSeek sem censura online: as versões abliteradas",
    quickstartLink: "Guia rápido da API DeepSeek sem censura",
  },
  sources: {
    title: "Fontes",
    intro:
      "Dados externos desta página, lidos em {{checked}}. Preços, contexto e suporte a ferramentas vêm do nosso próprio registro.",
    zaiFlash:
      "Documentação da Z.ai para o GLM-5.3-Flash: 320B de parâmetros no total, 18B ativos, contexto de 1M.",
    veniceGlm:
      "Página do modelo na Venice: GLM 5.3 Flash Uncensored descrito como variante abliterada, com entrada de texto e imagens.",
    nanoGlm:
      "Página do modelo na NanoGPT: o mesmo nome de modelo, descrito como fine-tune sem censura.",
    deepseekDocs:
      "Documentação da API DeepSeek: deepseek-flash é o snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Lista de modelos de texto da Venice: o ID próprio da Venice para o DeepSeek V4.1 Flash Uncensored.",
    own: "Do nosso lado: IDs de modelo, rotas, preços e suporte a ferramentas, lidos ao vivo do registro de modelos quando esta página é gerada.",
  },
  cta: {
    title: "Duas mensagens resolvem",
    subtitle:
      "Mande um prompt para cada um. {{guestCredits}} créditos grátis por mês, sem precisar de conta.",
    start: "Começar com o {{cheaperName}}",
    models: "Comparar todos os modelos",
  },
};
