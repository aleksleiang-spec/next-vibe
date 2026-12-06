import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao NanoGPT: IA pré-paga e sem censura (2026)",
    description:
      "O NanoGPT limitou o PRO, subiu o preço e revelou vazamentos em provedores. Compare {{appName}}, OpenRouter, Venice, Featherless, Arli AI, Infermatic e mais.",
    category: "Comparação",
    imageAlt: "Alternativas ao NanoGPT para modelos pré-pagos e sem censura",
    keywords:
      "alternativas ao NanoGPT, alternativa ao NanoGPT, alternativa nano-gpt, sites parecidos com NanoGPT, NanoGPT vs OpenRouter, IA pré-paga, API de IA sem censura, API de modelos abliterados, API de modelos abliterated, alternativa ao Featherless, NanoGPT PRO, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "9 min de leitura",
    title: "Alternativas ao NanoGPT para modelos pré-pagos e sem censura",
    subtitle:
      "{{count}} alternativas e {{appName}}, conferidas nas próprias páginas de preço, privacidade e modelos em {{date}}.",
  },
  intro: {
    lead: "O NanoGPT faz uma coisa muito bem: todos os modelos, pagamento por uso, a partir de dez centavos. Em 2026 ele também limitou o plano PRO, subiu o preço, suspendeu cadastros uma vez e revelou exposição de prompts em vários provedores de origem.",
    p2: "Transparência total: compramos do NanoGPT. Hoje o {{appName}} roteia {{nanoGptModels}} modelos por ele, {{nanoGptUncensored}} deles sem censura. Aqui estão as alternativas, conferidas em {{date}}, e onde o NanoGPT ainda ganha.",
  },
  subject: {
    title: "O NanoGPT hoje",
    intro: "Das páginas de preços, termos, privacidade e do blog.",
    plans:
      "Preço: pagamento por uso a partir de US$ 0,10 em cripto ou US$ 1 no cartão. PRO: {{plans}}, com 60M de tokens de entrada por semana em modelos abertos selecionados e 100 imagens por dia. Claude, GPT, Gemini e Grok são cobrados do seu saldo.",
    filter:
      "Filtro: 18+, sem proibição geral de conteúdo adulto. Os termos proíbem conteúdo sexual envolvendo menores e deepfakes de pessoas reais.",
    privacy:
      "Privacidade: histórico no seu navegador por padrão, sincronização criptografada opcional. O NanoGPT diz que não registra prompts no uso normal, mas algumas rotas permitem treino.",
    extra:
      "Taxas: a maioria dos modelos a preço de tabela. Escolher um provedor, o Private Mode ou sua própria chave acrescenta cerca de 5%.",
  },
  why: {
    title: "Por que as pessoas procuram outra coisa",
    intro: "Quatro motivos, cada um com fonte pública.",
    exposure:
      "Exposição em provedores. Em novembro de 2026 o NanoGPT revelou que prompts e respostas ficaram expostos em vários provedores de origem por semanas ou meses, e cortou essas rotas.",
    caps: "Limites. O PRO passou de entrada ilimitada para 60M de tokens de entrada por semana em fevereiro de 2026, além de limites de pico.",
    paused:
      "Cadastros suspensos. Novos cadastros no PRO foram interrompidos em março de 2026 por abuso e instabilidade.",
    reliability:
      "Confiabilidade. Avaliações reclamam de chamadas de ferramentas que falham e mesmo assim custam dinheiro.",
  },
  criteria: {
    title: "O que comparar antes de trocar",
    intro: "Cinco perguntas decidem.",
    one: "Cobrança: por token, por mensagem, plano fixo, e a recarga mínima.",
    two: "Modelos: quantos sem censura e abliterados, e Claude, GPT e Gemini também estão lá?",
    three:
      "Privacidade: quem registra prompts, quais rotas permitem treino, o que fica no seu dispositivo.",
    four: "API: formato OpenAI ou Anthropic, e qual plano libera o acesso.",
    five: "Mídia: imagens, vídeo, voz e música no mesmo saldo.",
  },
  table: {
    title: "Todos lado a lado",
  },
  us: {
    title: "{{appName}}: todo tipo de modelo, um saldo",
    intro:
      "{{modelCount}} modelos num só chat. Você escolhe o nível de filtro a cada mensagem.",
    models:
      "Modelos: {{uncensored}} sem censura ao lado de {{mainstream}} mainstream e {{open}} abertos. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    fit: "NanoGPT por dentro: {{nanoGptModels}} dos nossos modelos rodam pelo NanoGPT, incluindo {{nanoGptExamples}}. Mais {{imageModels}} modelos de imagem, {{videoModels}} de vídeo e {{musicModels}} de música no mesmo saldo.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta.",
    price:
      "Preço: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter. Planos: {{planList}}. Pacotes de créditos recarregam uma assinatura ativa e nunca expiram.",
    api: "API: endpoints compatíveis com OpenAI e Anthropic. Qualquer compra libera o acesso.",
    weak: "Onde somos mais fracos: o NanoGPT lista muito mais modelos e cobra a maioria a preço de tabela. Nós somamos uma margem de {{markup}}% e exigimos uma assinatura antes de você comprar pacotes de créditos.",
    ownLink: "Conheça o {{ownModel}}",
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
  },
  list: {
    title: "As alternativas documentadas, uma a uma",
    intro:
      "As plataformas com perfil completo nos nossos dados de comparação, conferidas nas próprias páginas. Hosts de modelos com tarifa fixa e gateways estão na tabela acima.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    price: "Preço:",
    priceValue: "Plano grátis: {{free}}. Pago: {{plans}}.",
    pro: "Ponto forte:",
    con: "Porém:",
    forWho: "Escolha se:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    visit: "Visitar {{name}}",
  },
  stay: {
    title: "Quando o NanoGPT ainda é a melhor escolha",
    intro: "Às vezes o original compensa mais.",
    one: "Você quer a lista de modelos mais ampla a preço de tabela e nenhuma assinatura.",
    two: "Você paga valores pequenos em cripto, a partir de dez centavos, ou quer pagar a API sem conta.",
    three:
      "Você vive de modelos abertos e a cota de tokens do PRO cobre o seu mês.",
    versusLink: "{{appName}} vs NanoGPT: o comparativo completo",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor alternativa ao NanoGPT?",
      a: "Para desenvolvedores que pagam por token: OpenRouter. Para privacidade e um app criativo: Venice. Para modelos abertos e sem censura com tarifa fixa: Featherless ou Arli AI. Para modelos sem censura, abertos e mainstream mais mídia num só chat e num só saldo: {{appName}}.",
    },
    free: {
      q: "Existe uma alternativa grátis ao NanoGPT?",
      a: "O OpenRouter tem limites diários em modelos grátis. LM Studio e Ollama são grátis no seu próprio hardware. O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com conta, {{maxCredits}} com a newsletter.",
    },
    filter: {
      q: "Quais alternativas têm modelos sem censura?",
      a: "Venice, uncensored.ai, Featherless, Arli AI, Infermatic e {{appName}} oferecem modelos sem censura ou abliterados. O OpenRouter tem poucos. No {{appName}} eles são liberados após uma confirmação 18+ feita uma única vez.",
    },
    privacy: {
      q: "Qual alternativa é mais segura para prompts privados?",
      a: "Um runner local como LM Studio ou Ollama mantém os prompts na sua máquina. Entre os hospedados, veja quais provedores de origem o serviço usa e se ele registra logs. Todo modelo hospedado vê o prompt que responde.",
    },
    move: {
      q: "Dá para trocar sem reescrever meu código?",
      a: "Quase sempre. NanoGPT, OpenRouter e {{appName}} falam o formato OpenAI, então você troca a base URL, a chave e o ID do modelo. O {{appName}} também fala o formato Anthropic.",
    },
  },
  cta: {
    title: "Todos os modelos. Um saldo.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece no modo anônimo e escolha qualquer modelo.",
    start: "Começar um chat anônimo",
    models: "Comparar todos os modelos",
  },
};
