import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW? O que ele aceita e o que usar",
    description:
      "O Seedream é sem censura? Como o 4.5 e o 5.5 lidam com prompts NSFW, por que os listamos como Abertos e quais modelos de imagem usar para conteúdo explícito.",
    category: "Modelos de imagem",
    imageAlt:
      "Modelos de imagem Seedream ao lado de modelos de imagem sem censura",
    keywords:
      "Seedream 4.5 NSFW, Seedream sem censura, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternativa ao Seedream NSFW, gerador de imagens sem censura, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Modelos de imagem",
    readTime: "6 min de leitura",
    title:
      "Seedream sem censura? O que o 4.5 e o 5.5 aceitam e o que usar no lugar",
    subtitle:
      "O Seedream é um ótimo editor, não um modelo sem censura. Níveis e preços por imagem ao vivo, mais os modelos que aceitam prompts explícitos.",
  },
  intro: {
    lead: "O Seedream não é sem censura. {{newName}} e {{oldName}} são modelos de imagem da ByteDance com filtros leves; para imagens explícitas, o {{appName}} tem modelos de imagem sem censura no mesmo app.",
    p2: "Isso não torna o Seedream inútil para criadores de conteúdo adulto. Ele é muito bom em edições, rostos e na combinação de várias imagens de referência. Use-o no que ele faz bem e troque de modelo para o resto.",
  },
  answer: {
    title: "A resposta curta",
    tier: "Os dois modelos Seedream estão no nosso nível Abertos: menos restrições que os modelos mainstream, mas não sem censura. Prompts explícitos podem ser recusados na origem.",
    instead:
      "Para imagens NSFW, use o {{lustifyName}} (cerca de {{lustifyPrice}} por imagem) ou o {{chromaName}} (cerca de {{chromaPrice}}). Os dois estão no nível Sem censura.",
    edit: "Para editar uma imagem existente sem censura, use o {{editName}}. Ele recebe a sua imagem como entrada.",
  },
  models: {
    title: "Os modelos, com preços ao vivo",
    intro:
      "Nível, suporte a edição e preço por imagem lidos do nosso registro de mídia quando esta página carrega.",
    colModel: "Modelo",
    colTier: "Nível",
    colEdits: "Aceita imagens",
    colPrice: "Por imagem",
    colTry: "Testar",
    yes: "Sim",
    no: "Não",
    legacy: "Legado: substituído por um modelo mais novo",
    tryLink: "Abrir no Create",
    footnote:
      "Os nomes dos modelos levam à página completa de especificações. Os preços são por imagem gerada no tamanho padrão.",
  },
  seedream: {
    title: "No que o Seedream é bom",
    intro:
      "Use o Seedream onde ele é forte: o {{newName}} custa cerca de {{newPrice}} por imagem.",
    edit: "Edições que mantêm o personagem igual: troque o fundo, a luz ou a roupa sem mudar o rosto.",
    refs: "O {{newName}} aceita várias imagens de referência de uma vez e junta tudo numa só: um produto, uma modelo e um cenário.",
    old: "O {{oldName}} é a versão anterior. Mantemos para fluxos de trabalho existentes; o {{newName}} o substituiu e custa menos.",
    weak: "Onde ele para: nudez explícita e conteúdo sexual. Prompts assim podem voltar recusados.",
  },
  tiers: {
    title: "Abertos vs Sem censura: o que os rótulos significam",
    intro:
      "Todo modelo do nosso catálogo tem um de três níveis. O Seedream e os modelos NSFW ficam em níveis diferentes.",
    openTitle: "Abertos (Seedream)",
    open: "Filtros leves. Encara a maioria dos temas ousados, mas a ByteDance e o host pelo qual roteamos mantêm suas próprias regras de conteúdo. Não acrescentamos nada por cima, e não temos como desligar as regras deles.",
    uncensoredTitle:
      "Sem censura ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Nenhuma restrição de conteúdo por parte do modelo. Esses modelos são treinados ou ajustados para conteúdo adulto e aceitam prompts explícitos como foram escritos, depois de uma confirmação única de 18+.",
    callout:
      "Nunca adicionamos filtro de conteúdo nem camada de recusa. Se um modelo Aberto recusa, a recusa vem do modelo ou do host de origem, não de nós. Troque para um modelo Sem censura em vez de reescrever o prompt.",
  },
  workflow: {
    title: "Um fluxo de trabalho que usa os dois",
    intro:
      "Muitos criadores combinam um bom editor com um gerador sem censura. Quatro passos.",
    oneTitle: "Gere a cena",
    one: "Use o {{lustifyName}} ou o {{chromaName}} para a imagem explícita. Descreva pose, luz e estilo com palavras simples.",
    twoTitle: "Ajuste detalhes sem censura",
    two: "Precisa mudar algo nessa imagem? Mande para o {{editName}}: ele edita a sua imagem em vez de começar do zero.",
    threeTitle: "Use o Seedream nas partes seguras",
    three:
      "Fotos de produto, capas, teasers e tudo que precisa passar nas plataformas mainstream: o {{newName}} é barato e mantém os rostos consistentes.",
    fourTitle: "Mude uma coisa por vez",
    four: "Modelos de imagem são aleatórios. Mantenha o prompt, mude um detalhe, compare. Funciona melhor que reescrever tudo.",
    createLink: "Abrir o {{lustifyName}} no Create",
    chatLink: "Ou peça imagens dentro de um chat",
  },
  price: {
    title: "Quanto custa",
    intro:
      "As imagens são pagas com os mesmos créditos do chat. O {{newName}} custa cerca de {{newPrice}}, o {{lustifyName}} cerca de {{lustifyPrice}} por imagem.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês, o bastante para algumas imagens de teste.",
    free: "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter.",
    plans:
      "Planos: {{planList}} por mês. Todo plano inclui todos os modelos de imagem.",
    consent:
      "Os modelos sem censura pedem uma confirmação única de 18+ antes do primeiro uso.",
    pricingLink: "Ver planos e preços de créditos",
    modelLink: "{{model}}: especificações e preço ao vivo",
  },
  faq: {
    title: "Perguntas frequentes",
    nsfw: {
      q: "O Seedream 4.5 gera imagens NSFW?",
      a: "Não de forma confiável. Listamos o {{oldName}} e o {{newName}} no nível Abertos: filtros leves, e o modelo e o host de origem mantêm suas próprias regras de conteúdo. Para imagens explícitas, use o {{lustifyName}} ou o {{chromaName}}.",
    },
    filter: {
      q: "O {{appName}} adiciona filtro ao Seedream?",
      a: "Não. Não adicionamos filtro de conteúdo a nenhum modelo. As recusas no Seedream vêm do modelo ou do host por trás dele.",
    },
    which: {
      q: "Qual modelo de imagem é sem censura?",
      a: "O {{lustifyName}} e o {{chromaName}} para imagens novas, o {{editName}} para edições. Os três estão no nosso nível Sem censura.",
    },
    legacy: {
      q: "Seedream 4.5 ou 5.5?",
      a: "O {{newName}}. Ele substituiu o {{oldName}}, aceita várias imagens de referência e custa menos por imagem.",
    },
    edit: {
      q: "Posso editar minha própria foto sem censura?",
      a: "Sim, com o {{editName}}. Envie a imagem e diga o que mudar. Antes, ele pede a confirmação única de 18+.",
    },
    free: {
      q: "Posso testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta. Dá para várias imagens de teste nos modelos mais baratos.",
    },
    lustifyLink: "Guia do Lustify v8: controles, preço, limites",
    imageLink: "Geradores de imagem com IA sem censura e seus preços",
    videoLink: "Seedance 2.5 vs Wan 3.0 para vídeo",
  },
  sources: {
    title: "Fontes",
    intro:
      "De onde vêm os dados desta página. Níveis e preços são lidos ao vivo do nosso registro.",
    registry:
      "Nosso registro de modelos de imagem (código aberto): níveis, status de legado, limites de imagens de referência e rotas.",
    openrouter:
      "API de modelos da OpenRouter: os modelos Seedream e seus preços de tabela por imagem.",
    veniceModels:
      "Lista de modelos de imagem da Venice: Lustify v8, Chroma e o modelo de edição sem censura.",
  },
  cta: {
    title: "Crie a imagem que o Seedream recusa",
    subtitle:
      "O {{lustifyName}} e o {{chromaName}} aceitam prompts explícitos. {{guestCredits}} créditos grátis por mês, sem precisar de conta.",
    start: "Abrir o {{lustifyName}}",
    chat: "Começar um chat",
  },
};
