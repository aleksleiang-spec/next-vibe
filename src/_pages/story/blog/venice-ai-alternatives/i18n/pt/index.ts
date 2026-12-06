import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao Venice AI: IA sem censura como a Venice",
    description:
      "Alternativas ao Venice AI comparadas em preço, privacidade, filtro e API: {{appName}}, NanoGPT, LM Studio, FreedomGPT e mais. Ache a sua IA sem censura.",
    category: "Comparativo",
    imageAlt: "Alternativas ao Venice AI comparadas lado a lado",
    keywords:
      "alternativas ao Venice AI, alternativa ao Venice AI, sites como Venice AI, alternativa ao Venice.ai, IA privada sem censura, alternativa de chat de IA sem censura, Venice AI vs NanoGPT, Venice AI vs FreedomGPT, IA sem censura com API, chat de IA privado, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparativo",
    readTime: "10 min de leitura",
    title: "Alternativas ao Venice AI: privadas, sem censura, comparadas",
    subtitle:
      "{{count}} alternativas e o {{appName}}, comparados pelo que as próprias páginas de preço, privacidade e filtro informam. Conferido em {{date}}.",
  },
  intro: {
    answer:
      "A melhor alternativa ao Venice AI depende do motivo da saída. NanoGPT para pagar por uso e ter uma lista enorme de modelos, LM Studio para privacidade total na sua própria máquina, {{appName}} para modelos sem censura, abertos e populares num só chat e num só saldo. Abaixo, as {{count}} comparadas em preço, privacidade, filtro e API.",
    lead: "A Venice fez fama com duas promessas: privacidade e zero censura. Cumpre boa parte das duas. Mas o plano grátis dá 10 prompts de texto por dia, o filtro adulto exige o Pro e a API não tem endpoint nativo da Anthropic.",
    p2: "Então aqui estão as alternativas, conferidas nas próprias páginas de preço, privacidade e filtro em {{date}}. Transparência total: compramos da Venice. Hoje o {{appName}} roteia {{veniceModels}} modelos pela Venice, {{veniceUncensored}} deles sem censura. Também dizemos onde a Venice ganha.",
  },
  criteria: {
    title: "O que comparar antes de trocar",
    intro: "Cinco perguntas decidem.",
    privacy:
      "Privacidade: onde ficam suas conversas, e alguém treina modelos com elas? No dispositivo, no servidor ou usadas para melhorar modelos.",
    models:
      "Modelos: quantos sem censura, de que tipo, e você ainda acessa Claude, GPT e Gemini no mesmo lugar?",
    filter:
      "Filtro: o que é permitido no plano grátis, o que exige plano pago, e existe verificação de idade?",
    price:
      "Preço: cota grátis, assinatura ou pagamento por uso. E o que acontece quando você bate no limite.",
    api: "API: dá para chamar os mesmos modelos por código, e em qual formato?",
  },
  table: {
    title: "Todos lado a lado",
  },
  us: {
    title: "{{appName}}: um chat, todo tipo de modelo",
    intro:
      "{{modelCount}} modelos num só chat e num só saldo. Você escolhe o nível de filtro a cada mensagem.",
    models:
      "Modelos: {{uncensored}} sem censura ao lado de {{mainstream}} populares e {{open}} abertos. Troque no meio da conversa. {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    venice:
      "Venice por dentro: {{veniceModels}} dos nossos modelos rodam pela Venice, incluindo {{veniceExamples}}. Os mesmos modelos, numa conta junto com o resto.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta. Chats privados são salvos só na sua conta.",
    price:
      "Preço: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma, {{maxCredits}} com a newsletter. Planos a partir de {{subPrice}} por mês. Pacotes de créditos complementam um plano ativo e nunca expiram.",
    api: "API: os mesmos modelos por endpoints compatíveis com OpenAI e Anthropic. Qualquer plano a partir de {{apiSubPrice}} por mês libera o acesso.",
    weak: "Onde somos mais fracos: o catálogo da Venice é maior, e nos modelos próprios a Venice sai mais barata por token, porque somamos uma margem de {{markup}}% ao que pagamos. Sem pagamento por requisição via x402 e sem camada de token como VVV ou DIEM: nossa API exige conta e uma compra.",
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
    ownLink: "Ver {{ownModel}}",
  },
  veniceApi: {
    title: "A API da Venice, conferida em {{veniceDate}}",
    intro: "O que os desenvolvedores recebem antes de procurar outra opção.",
    formats:
      "Formatos: chat compatível com OpenAI, com endpoint Responses. Sem API nativa Anthropic Messages: o próprio guia de Claude Code deles usa um proxy de tradução local.",
    payment:
      "Pagamento: uma chave de API exige conta, ou o x402 permite pagar por requisição a partir de uma carteira USDC, sem conta nenhuma.",
    models:
      "Modelos próprios: Venice Uncensored 1.2 e Venice Role Play Uncensored, fine-tunes da casa, ao lado de versões abliteradas de GLM, DeepSeek, Gemma e Qwen.",
    terms:
      "Termos: proibido revender acesso e proibido uso da API em cenários de alto risco.",
    us: "No {{appName}}, uma chave fala OpenAI chat completions, Responses e Anthropic Messages. O Claude Code conecta direto, modelos da Venice incluídos.",
    apiLink: "API de LLM sem censura: IDs de modelo, código e limites",
  },
  list: {
    title: "{{count}} IAs como o Venice AI, uma por uma",
    intro:
      "Segundo as próprias páginas, conferido em {{date}}. O que cada uma é, quais modelos tem, o que o filtro permite, o que acontece com suas conversas.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    privacy: "Privacidade:",
    price: "Preço:",
    priceValue: "Plano grátis: {{free}}. Pago: {{plans}}.",
    pro: "Ponto forte:",
    con: "Porém:",
    forWho: "Escolha se:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    visit: "Visitar {{name}}",
  },
  privacy: {
    title: "Privacidade: o maior trunfo da Venice",
    intro:
      "A maioria olha para a Venice por causa da privacidade. Veja como ela se compara.",
    us: "No {{appName}}, chats anônimos ficam no armazenamento local do seu navegador, não nos nossos servidores. Limpe os dados do navegador e eles somem.",
    transit:
      "Todo modelo hospedado ainda vê seu prompt. Venice, NanoGPT, nós: a mensagem precisa chegar ao servidor que roda o modelo. Só um executor local a mantém na sua máquina.",
    callout:
      "Histórico no dispositivo mantém suas conversas fora do servidor de uma empresa. Não as esconde do modelo que escreve as respostas.",
  },
  stay: {
    title: "Quando a Venice ainda é a escolha certa",
    intro: "Às vezes o original é o melhor negócio.",
    crypto:
      "Você tem VVV ou DIEM, ou quer pagar por requisição de API com uma carteira USDC sem criar conta. Ninguém mais nesta lista faz isso do mesmo jeito.",
    versusLink: "{{appName}} vs Venice: o confronto completo",
  },
  faq: {
    title: "Perguntas frequentes",
    like: {
      q: "Qual IA é parecida com o Venice AI?",
      a: "Qualquer serviço que ofereça modelos abertos sem censura e mantenha suas conversas privadas. NanoGPT e o modo anônimo do {{appName}} guardam o histórico no seu navegador, e os dois têm os modelos da Venice. FreedomGPT começa grátis e sem conta. LM Studio roda o mesmo tipo de modelo aberto na sua própria máquina.",
    },
    best: {
      q: "Qual é a melhor alternativa ao Venice AI?",
      a: "Depende do motivo da saída. Pagamento por uso e uma lista enorme de modelos: NanoGPT. Privacidade total: LM Studio na sua própria máquina. Um modelo direto ao ponto com visão de mundo própria: uncensored.ai. Modelos sem censura, abertos e populares mais mídia num só chat e num só saldo: {{appName}}.",
    },
    free: {
      q: "Existe uma alternativa grátis ao Venice AI?",
      a: "Sim. O plano grátis da própria Venice dá 10 prompts de texto e 15 de imagem por dia. O FreedomGPT começa grátis sem conta. O LM Studio é grátis no seu próprio hardware. O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com uma, {{maxCredits}} com a newsletter, modelos sem censura incluídos após uma confirmação única de 18+.",
    },
    private: {
      q: "Qual alternativa à Venice é a mais privada?",
      a: "Um executor local como o LM Studio: o modelo roda no seu dispositivo e os prompts nunca saem dele. Entre as opções hospedadas, NanoGPT e o modo anônimo do {{appName}} mantêm o histórico no seu navegador. Todo modelo hospedado ainda vê o prompt que responde.",
    },
    api: {
      q: "Qual alternativa tem uma API sem censura?",
      a: "NanoGPT, uncensored.ai, Gab AI, OpenRouter e {{appName}} oferecem APIs compatíveis com OpenAI. Para pesos abliterados só por API, OpenUncensored e NEAR AI Cloud vendem a preço de provedor. A cobertura varia muito: o OpenRouter não tem modelos abliterados, o NanoGPT tem dezenas. No {{appName}}, qualquer plano a partir de {{apiSubPrice}} por mês libera a API.",
    },
    same: {
      q: "Posso usar os modelos da Venice em outro lugar?",
      a: "Alguns. O {{appName}} roda {{veniceModels}} modelos pela Venice, incluindo {{veniceExamples}}, no mesmo chat que Claude, GPT e o resto. OpenRouter, NanoGPT e OpenUncensored também listam o Venice Uncensored.",
    },
    account: {
      q: "Preciso de conta para testar?",
      a: "No {{appName}}, não: o chat anônimo funciona sem conta. Uma conta grátis mantém as conversas entre dispositivos e aumenta a cota grátis para {{freeCredits}} créditos por mês.",
    },
    noGpuLink: "Rode um LLM sem censura online, sem precisar de GPU",
    apiLink: "API de LLM sem censura: IDs de modelo, código e limites",
    openRouterLink: "Alternativas ao OpenRouter sem censura, comparadas",
  },
  cta: {
    title: "Privado quando você quer. Sem censura quando precisa.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece no modo anônimo e escolha qualquer modelo.",
    start: "Começar um chat anônimo",
    models: "Comparar todos os modelos",
  },
};
