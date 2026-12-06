import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "No {{appName}}, você pode conversar com {{modelCountClaim}} modelos de {{providerCount}} laboratórios. O catálogo reúne modelos populares, abertos e sem censura. Escolha o filtro de cada conversa e gaste créditos conforme o uso. O código é aberto e você pode hospedar a plataforma no seu servidor.",
  intro:
    "Modelos de chat, imagem, vídeo, música, voz e transcrição com um único saldo de créditos. Use no navegador, pela linha de comando, como servidor MCP ou por uma API compatível com OpenAI e Anthropic. Feito sobre o next-vibe, um framework TypeScript de código aberto em que uma única definição de endpoint vira a interface web, o comando de CLI, a ferramenta de IA e a ferramenta MCP.",
  facts: {
    heading: "Detalhes",
    models:
      "Modelos: {{modelCount}} modelos de chat ({{currentCount}} atuais: {{mainstream}} populares, {{open}} abertos, {{uncensored}} sem censura; mais {{legacyCount}} legados) de {{providerCount}} laboratórios, além de {{mediaCount}} modelos de imagem, vídeo, música, voz e transcrição.",
    free: "Créditos grátis todo mês: {{guest}} sem conta, {{signedIn}} com uma conta gratuita, {{max}} com uma conta gratuita e a inscrição na newsletter confirmada. Sem cartão.",
    paid: "Planos pagos: {{plans}}. Todo plano também pode ser pago por ano pelo preço de {{yearMonths}} meses (Starter: {{subYearPrice}} por ano). Assinantes podem recarregar com um pacote avulso de {{packCredits}} créditos por {{packPrice}}. Créditos de pacote nunca expiram.",
    planItem: "{{name}}: {{price}} por mês por {{credits}} créditos",
    credit:
      "1 crédito = {{creditValue}}. Cada página de modelo mostra o preço por mensagem.",
    api: "API: formatos OpenAI Chat Completions, OpenAI Responses e Anthropic Messages numa única URL base ({{apiBaseUrl}}). A mesma chave chama {{mediaCount}} modelos de mídia por endpoints no formato OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (vídeo e música rodam como tarefas assíncronas). Embeddings de texto para busca e RAG: /v1/embeddings. Exige uma conta paga: qualquer plano, a partir de {{subPrice}} por mês. Contas gratuitas recebem HTTP 402. Sem limite fixo de requisições: cada requisição é cobrada dos seus créditos, com uma proteção generosa contra abuso.",
    uncensored:
      "Nível sem censura: dois tipos de modelo. Modelos abliterados são modelos populares com as recusas removidas dos pesos, então respondem em vez de desconversar. O UncensoredLM foi treinado com livros e documentos banidos da internet convencional, o que resulta num modelo com opiniões políticas contrárias. O nível sem censura exige uma confirmação única de que você tem 18 anos ou mais.",
    consent:
      "Confirmação de 18+ e filtros: no primeiro modelo sem censura, o {{appName}} pergunta uma única vez se a pessoa tem 18 anos ou mais e aceita que esses modelos podem escrever conteúdo ofensivo ou falso. A resposta fica salva na conta (ou na sessão de visitante até o cadastro) e vale para o chat, a geração de imagens e a API. Modelos populares e abertos não precisam dela. O {{appName}} não adiciona nenhuma camada de recusa nem filtro de conteúdo próprio aos modelos sem censura.",
    uncensoredLineup:
      "Modelos sem censura no ar agora ({{count}}, do mais barato ao mais caro): {{models}}.",
    lineupItem: "{{name}} ({{credits}} créditos por mensagem)",
    selfHost:
      "Hospedagem própria: clone o repositório, instale com Bun e inicie. A configuração é feita no navegador. Guia: {{url}}",
    openSource:
      "Código aberto: o código do app tem licença MIT, o núcleo do framework next-vibe é GPL-3.0. Código-fonte: {{repoUrl}}",
    referral:
      "Programa de indicação: {{direct}}% de comissão recorrente sobre os pagamentos de quem você indicou, mais um fundo de {{upline}}% dividido entre {{levels}} níveis acima. Pago em créditos ou em BTC/USDC, saque mínimo de {{minPayout}}.",
    languages:
      "Idiomas do site: inglês ({{en}}), alemão ({{de}}), polonês ({{pl}}), francês ({{fr}}), italiano ({{it}}), espanhol ({{es}}), eslovaco ({{sk}}), hindi ({{hi}}), português ({{pt}}) e indonésio ({{id}}).",
    founded:
      "Fundação: {{foundedYear}}. Feito sobre o framework de código aberto next-vibe.",
  },
  languages: {
    heading: "Idiomas e páginas locais",
    uncensoredHub: "IA sem censura",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Inglês",
      de: "Alemão",
      pl: "Polonês",
      fr: "Francês",
      it: "Italiano",
      es: "Espanhol",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Português",
      id: "Indonésio",
    },
  },
  pages: {
    heading: "Páginas principais",
    home: "Início",
    homeDesc:
      "visão geral do chat de IA sem censura: modelos populares, abertos e sem censura com um único saldo de créditos",
    models: "Modelos",
    modelsDesc:
      "todos os modelos com preço por mensagem, janela de contexto, nível de conteúdo e comparações diretas",
    modelsCompare: "Comparações de modelos",
    modelsCompareDesc:
      "preço, janela de contexto e nível de conteúdo lado a lado para quaisquer dois modelos de chat",
    modelsChangelog: "Histórico de modelos",
    modelsChangelogDesc:
      "registro datado de modelos novos, modelos aposentados, mudanças de preço e de nível",
    pricing: "Preços",
    pricingDesc:
      "créditos grátis, os {{planCount}} planos e a recarga com pacote de créditos",
    api: "Documentação da API",
    apiDesc:
      "URL base, autenticação, endpoints de chat e mídia, exemplos de código",
    blog: "Blog",
    blogDesc: "guias, comparações de modelos e bastidores do desenvolvimento",
    partners: "Parceiros",
    partnersDesc: "programa para criadores, newsletters e diretórios",
    earn: "Programa de indicação",
    earnDesc: "como funcionam a comissão e os saques",
    selfHost: "Hospedagem própria",
    selfHostDesc: "rode sua própria instância no seu próprio hardware",
    framework: "Framework next-vibe",
    frameworkDesc: "a stack de código aberto por trás do {{appName}}",
    refusalIndex: "Índice de recusas",
    refusalIndexDesc:
      "as mesmas perguntas para todos os modelos, toda semana: quem responde, quem enrola, quem recusa",
    skills: "Skills",
    skillsDesc:
      "especialistas e personagens prontos, cada um com seu próprio prompt, modelo e ferramentas",
    help: "Ajuda",
    helpDesc: "perguntas frequentes e contato",
  },
  answers: {
    heading: "Respostas rápidas",
    intro:
      "Respostas curtas para as perguntas que as pessoas fazem sobre IA sem censura. Cada uma leva à resposta completa, com tabelas e fontes.",
    more: "Resposta completa",
  },
  compare: {
    heading: "Comparações",
  },
  blog: {
    heading: "Posts do blog",
  },
  optional: {
    heading: "Opcional",
    full: "Versão completa",
    fullDesc: "este arquivo mais a lista completa de modelos",
    sitemap: "Mapa do site",
    sitemapDesc: "todas as páginas públicas em todos os idiomas",
    about: "Sobre nós",
    privacy: "Política de privacidade",
    terms: "Termos de uso",
    imprint: "Aviso legal",
  },
  full: {
    chatHeading: "Modelos de chat",
    chatIntro:
      "Modelos de chat atuais. O preço por mensagem vale para um turno normal de chat ({{inputTokens}} tokens de entrada, {{outputTokens}} tokens de saída) no provedor mais barato.",
    chatLine:
      "{{lab}}, {{tier}}, contexto de {{context}} tokens, cerca de {{credits}} créditos por mensagem",
    legacyHeading: "Modelos de chat antigos, ainda disponíveis",
    legacySuccessor: "substituído por {{successor}}",
    mediaHeading: "Modelos de mídia",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "geração de imagem",
      video: "geração de vídeo",
      audio: "geração de música",
      tts: "texto para fala",
      stt: "fala para texto",
    },
  },
};
