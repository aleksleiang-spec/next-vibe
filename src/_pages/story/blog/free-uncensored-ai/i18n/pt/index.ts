import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chat de IA sem censura grátis: o que cada plano dá (2026)",
    description:
      "IA sem censura grátis: Venice, uncensored.ai, FreedomGPT, Gab AI, NanoGPT, OpenRouter, LM Studio, Ollama, {{appName}}. Limites, filtros, o porém.",
    category: "Guia",
    imageAlt: "Opções de IA sem censura grátis comparadas",
    keywords:
      "IA sem censura grátis, chat de IA sem censura grátis, IA sem censura chat grátis, chat IA sem censura grátis, IA sem censura gratuita, IA sem censura sem cadastro grátis, IA grátis sem restrições, chatbot sem censura grátis, IA sem censura ilimitada, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia",
    readTime: "8 min de leitura",
    title: "Chat de IA sem censura grátis. O que grátis realmente significa.",
    subtitle:
      "{{count}} opções grátis e {{appName}}, conferidas nas próprias páginas de preço, filtro e privacidade. Todos os limites que a landing page não conta.",
  },
  intro: {
    lead: "Sim, dá para conversar com IA sem censura de graça: o {{appName}} dá {{guestCredits}} créditos por mês sem conta, cerca de {{cheapMessages}} mensagens no {{cheapName}}. Muito site também promete grátis e sem censura; aí vem o limite diário, o modelo básico no lugar do bom ou um download de 40 GB.",
    leadNone:
      "Grátis e sem censura: muito site promete. Aí vem o limite diário depois de três respostas, o modelo básico no lugar do bom, a confirmação de email antes de qualquer crédito ou um download de 40 GB.",
    p2: "Aqui está o que cada opção realmente dá de graça, segundo as próprias páginas (última conferência em {{date}}). Transparência total: compramos modelos de alguns desses provedores e oferecemos no nosso chat. Quando eles dão mais de graça, a gente diz.",
  },
  short: {
    title: "A resposta curta",
    intro: "Três linhas antes de seguir lendo.",
    local:
      "Só a IA local é realmente grátis e ilimitada: Ollama ou LM Studio no seu próprio computador. Você paga com hardware em vez de dinheiro.",
    hosted:
      "IA sem censura hospedada é sempre grátis com limite: respostas por dia, créditos por mês ou um único modelo básico.",
    us: "No {{appName}} você ganha {{guestCredits}} créditos grátis por mês sem conta, para todos os {{modelCount}} modelos, incluindo os {{uncensored}} sem censura.",
  },
  catch: {
    title: "Onde está o porém da IA grátis",
    intro: "Cinco lugares onde o grátis custa alguma coisa.",
    limit:
      "O limite: cotas diárias muitas vezes acabam depois de poucas mensagens. Em chats longos, cada resposta conta.",
    models:
      "Os modelos: muitos planos grátis dão um único modelo básico ou próprio. Os modelos fortes ficam atrás da assinatura.",
    account:
      "A conta: alguns serviços exigem email confirmado antes de qualquer crédito grátis. Outros começam na hora.",
    data: "Os dados: grátis não quer dizer privado. Leia o que fica registrado e se seus chats treinam algum modelo.",
    hardware:
      "O hardware: mensagens locais não custam nada, mas modelos bons precisam de muita memória e de uma placa de vídeo forte.",
    callout:
      "Todo modelo hospedado vê seu prompt, grátis ou pago. Só um app local mantém tudo no seu dispositivo.",
  },
  budget: {
    title: "Até onde vão os créditos grátis",
    intro:
      "Os três modelos sem censura mais baratos, com preços ao vivo. Uma mensagem de referência para cada; chats longos e respostas longas custam mais.",
    colModel: "Modelo",
    colPrice: "Por mensagem",
    colGuest: "Com {{guestCredits}} créditos de visitante",
    colAccount: "Com {{freeCredits}} créditos da conta",
    messages: "cerca de {{count}} mensagens",
    footnote:
      "Os créditos grátis renovam todo mês. Acabaram no meio do mês? Espere a renovação, crie uma conta grátis ou escolha um plano.",
    restrictionsLink: "IA sem restrições: o que some, o que fica",
    bestLink: "A melhor IA sem censura para cada tarefa",
  },
  table: {
    title: "Todas as opções grátis lado a lado",
    intro:
      "No celular, role para o lado. Dados dos provedores conferidos nas próprias páginas, a data está em cada item. Os dados do {{appName}} vêm ao vivo da nossa configuração.",
  },
  us: {
    title: "O que você ganha de graça no {{appName}}",
    intro:
      "Um chat, {{modelCount}} modelos, um saldo. Grátis aqui é uma cota fixa para todos os modelos, não só para o mais fraco.",
    guest:
      "Sem conta: {{guestCredits}} créditos grátis por mês. Abra o chat e digite. Sem email, sem número de telefone.",
    account:
      "Conta grátis: {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter. Os chats ficam salvos em todos os dispositivos.",
    models:
      "Todos os modelos estão incluídos: {{uncensored}} sem censura ao lado de Claude, GPT, Gemini e modelos abertos. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream. O resultado é um modelo com opiniões políticas contrárias.",
    consent:
      "Para os modelos sem censura, você confirma uma vez que tem 18 anos ou mais. Ninguém pergunta de novo.",
    after:
      "Quando os créditos acabarem: espere o próximo mês ou escolha um plano a partir de {{subPrice}} por mês.",
    weak: "Onde somos mais fracos no grátis: são créditos, não uma tarifa fixa. Quantas mensagens sua cota rende depende do modelo. A página de cada modelo faz a conta para você.",
    hubLink: "Todos os modelos sem censura, com contexto e preço",
    ownLink: "Conheça o {{ownModel}}",
  },
  list: {
    title: "As {{count}} opções grátis, uma a uma",
    intro:
      "O que cada uma é, o que dá de graça, o que o filtro permite e o que acontece com seus chats.",
    heading: "{{number}}. {{name}}: {{kind}}",
    free: "Grátis:",
    filter: "Filtro:",
    privacy: "Privacidade:",
    con: "Porém:",
    forWho: "Escolha se:",
    checked: "Conferido em {{date}}.",
    versusLink: "{{appName}} vs {{name}}: a comparação completa",
    visit: "Visitar {{name}}",
  },
  local: {
    title: "Local: a única IA sem limite",
    intro: "Ollama e LM Studio rodam no seu próprio computador.",
    cost: "Custo: nada por mensagem, sem limite diário. Você paga o hardware uma vez, depois a energia.",
    quality:
      "Qualidade: sua máquina define o teto. Modelos pequenos rodam em quase qualquer notebook, os grandes precisam de muita memória de vídeo.",
    privacy:
      "Privacidade: os prompts nunca saem do seu dispositivo. Mais privado que isso, impossível.",
    link: "Sem um computador forte? Modelos sem censura online, sem GPU",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor IA sem censura grátis?",
      a: "Depende do seu dispositivo. Com um computador forte: Ollama ou LM Studio, grátis e sem limite. No navegador: o {{appName}} dá {{guestCredits}} créditos por mês para todos os modelos, a Venice 10 prompts de texto por dia em modelos básicos, o uncensored.ai 3 respostas por dia.",
    },
    noAccount: {
      q: "Existe IA sem censura grátis sem cadastro?",
      a: "Sim. No {{appName}} você abre o chat anônimo e digita, sem conta e sem email. O FreedomGPT também diz que dá para começar sem cartão e sem conta. O Gab AI só libera créditos grátis depois que você confirma o email.",
    },
    unlimited: {
      q: "Existe IA sem censura grátis e ilimitada?",
      a: "Só localmente. Ollama e LM Studio não custam nada por mensagem no seu próprio hardware. Todo plano grátis hospedado tem limite, porque alguém paga pelas placas de vídeo em que o modelo roda.",
    },
    language: {
      q: "A IA sem censura responde no meu idioma?",
      a: "Os modelos grandes respondem no idioma em que você escreve. Escreva em português, espanhol ou francês e recebe a resposta no mesmo idioma. Com modelos locais pequenos vale um teste rápido, alguns escorregam para o inglês em respostas longas.",
    },
    api: {
      q: "Existe uma API sem censura grátis?",
      a: "Localmente, sim: Ollama e LM Studio trazem um servidor compatível com OpenAI na sua máquina. O OpenRouter dá 50 requisições grátis por dia nos modelos grátis, mas modelos sem censura são raros lá. No {{appName}} qualquer compra libera a API, planos a partir de {{apiSubPrice}} por mês. Os créditos grátis valem só para o chat.",
    },
    legal: {
      q: "IA sem censura é legal?",
      a: "Um modelo que recusa menos não muda a lei. O que é ilegal fora da internet continua ilegal num chat, e nossos termos de uso valem por cima. Isto não é aconselhamento jurídico. Se você lida com dados sensíveis, leia a política de privacidade do provedor ou trabalhe localmente.",
    },
    noSignUpLink: "Chat de IA grátis sem cadastro: como funciona",
    modelsGuideLink: "Modelos de IA sem censura: no que cada um é bom",
    kindsLink:
      "Abliterados, fine-tuned ou visão de mundo própria: os três tipos",
  },
  cta: {
    title: "Teste grátis. Sem conta.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês para todos os modelos. Abra um chat anônimo e faça sua primeira pergunta.",
    start: "Conversar de graça",
    models: "Ver os modelos sem censura",
  },
};
