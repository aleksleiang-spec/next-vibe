import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modelos sem censura no OpenRouter e APIs | {{appName}}",
    description:
      "Quais modelos do OpenRouter são sem censura? 17 tunes de roleplay, 0 abliterados. Compare o OpenRouter com APIs abliteradas, NanoGPT, Venice e {{appName}}.",
    category: "Guia para devs",
    imageAlt:
      "Modelos sem censura no OpenRouter e alternativas de API abliterada",
    keywords:
      "modelos sem censura OpenRouter, alternativa ao OpenRouter sem censura, alternativa ao OpenRouter, alternativas ao OpenRouter, API de modelos abliterados, API de modelos abliterated, API de LLM sem censura, OpenUncensored, Refuseless, NEAR AI Cloud, UncensoredLLM.ai, abliteration.ai, Featherless, OpenRouter vs NanoGPT, sites como OpenRouter, gateway de API de LLM, API compatível com OpenAI, API compatível com Anthropic, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia para devs",
    readTime: "11 min de leitura",
    title:
      "Modelos sem censura no OpenRouter: o que há no OpenRouter e onde encontrar modelos abliterados",
    subtitle:
      "O OpenRouter lista 17 tunes de roleplay e 0 modelos abliterados. Compare {{count}} APIs sem censura e o {{appName}} em cobertura, formatos e taxas. Verificado em {{date}}.",
  },
  intro: {
    lead: "O OpenRouter traz 17 fine-tunes de roleplay ou sem censura entre 477 modelos (como Venice Uncensored, Hermes 4 405B e Magnum v4 72B), e nenhum modelo abliterado. Para chamar pesos abliterados como {{abliteratedSample}} ou um modelo de visão própria via API, você precisa de outro provedor.",
    p2: "Auditamos o catálogo público do OpenRouter junto a hosts de API sem censura, planos fixos de roleplay, gateways e apps com base na documentação e nos preços oficiais. Nós também roteamos {{openRouterModels}} dos nossos modelos pelo OpenRouter.",
  },
  summaryTable: {
    colOpenRouter: "OpenRouter (17 tunes, 0 abliterados)",
    colUs: "{{appName}} (abliterados e sem censura)",
    row1Left:
      "17 fine-tunes de roleplay ou sem censura entre 477 modelos: Venice Uncensored, Hermes 4 405B, Cydonia, Skyfall, Magnum v4 72B, Euryale, MythoMax.",
    row1Right:
      "{{abliteratedCount}} modelos abliterados ativos na API, incluindo {{abliteratedSample}}.",
    row2Left:
      "0 modelos abliterados. Modelos de ponta padrão mantêm os filtros de segurança do fabricante.",
    row2RightOwn:
      "{{ownModel}}: treinado com livros e documentos banidos da internet convencional, resultando em um modelo com opiniões políticas contrárias.",
    row2RightAlt:
      "{{apiUncensored}} modelos sem censura no ar via API, sem camada extra de recusa.",
    row3Left:
      "Só API (taxa de 5,5% na compra de créditos, sem margem sobre tokens). Formato OpenAI.",
    row3Right:
      "APIs OpenAI, Responses e Anthropic Messages mais chat no navegador no mesmo saldo. A API libera com qualquer plano a partir de {{apiSubPrice}}/mês.",
  },
  shelf: {
    title: "O que o OpenRouter oferece para trabalho sem censura",
    intro: "Pela lista pública de modelos e pelos termos, lidos em {{orDate}}.",
    tunes:
      "17 de 477 modelos batem com roleplay ou sem censura pelo nome ou pela descrição: Venice Uncensored (um ajuste do Dolphin Mistral 24B), Hermes 4 405B, Cydonia, Skyfall, Magnum v4 72B, Euryale, MythoMax e alguns modelos Aion RP.",
    abliterated:
      "Nenhum ID de modelo contém “abliterated” ou “uncensored”. As versões abliteradas de GLM 5.3, DeepSeek V4.1 Flash e Kimi K3.1 Pro que os roteadores sem censura vendem não estão lá.",
    rules:
      "Regras: 18+, triagem automática de CSAM e, fora isso, os termos de cada modelo. Modelos originais continuam recusando o que os fabricantes recusam.",
    callout:
      "Precisa de pesos abliterados? O OpenRouter é o roteador errado. Precisa de fine-tunes de roleplay? Ele tem uma prateleira decente.",
  },
  apis: {
    title: "Alternativas de API sem censura, uma a uma",
    intro:
      "Serviços focados em API que vendem pesos abliterados ou sem censura. Pelas páginas deles, lidas em {{marketDate}}.",
    visit: "Visitar {{name}}",
    openUncensored: {
      heading: "OpenUncensored: um roteador só de modelos sem censura",
      body: "58 modelos de texto, 20 de imagem e 3 de vídeo, quase todos abliterados, roteados para Venice, NanoGPT, Refuseless e outros. Sem comissão sobre o preço dos provedores, recargas a partir de $5 que nunca expiram e sem conta: sua chave de API é a conta. OpenAI, Responses e Anthropic Messages em uma única base URL.",
      catch:
        "A pegadinha: sem plano grátis, sem chat web (só um app desktop) e metadados das requisições guardados por até dois anos.",
    },
    refuseless: {
      heading: "Refuseless: as versões abliteradas mais baratas que achamos",
      body: "GLM 5.3, GLM 5.3 Flash, DeepSeek V4.1 Flash e Kimi K3.1 Pro abliterados com contexto de 1M. O DeepSeek V4.1 Flash abliterado sai por $0.12 de entrada e $0.45 de saída por milhão de tokens. Chat completions, Responses e Anthropic Messages, com Claude Code incluso.",
      catch:
        "A pegadinha: só API, exige e-mail verificado, e as páginas de preços, privacidade e termos bloquearam nosso leitor.",
    },
    nearAi: {
      heading: "NEAR AI Cloud: modelos abliterados em computação confidencial",
      body: "Atestação de hardware, para que nem a NEAR nem o host da nuvem consigam ler seus prompts, segundo eles. Dois modelos abliterados: Qwen 3.8 27B a $0.04 de entrada e $1.35 de saída por milhão de tokens, e DeepSeek V4.1 Flash 1017. Sem formulário de aprovação, sem verificação de identidade, pagamento por token.",
      catch:
        "A pegadinha: só formato OpenAI e uma prateleira sem censura minúscula.",
    },
    uncensoredLlmAi: {
      heading: "UncensoredLLM.ai: o maior catálogo sem censura",
      body: "332 modelos de chat mais 13 de imagem e vídeo, com um teste diário de recusas. Formatos OpenAI, Anthropic e Gemini em uma única chave pré-paga. Cartão ou cripto a partir de $3, e o saldo nunca expira.",
      catch:
        "A pegadinha: sem revenda nem API recobrada sem permissão por escrito. Os termos de privacidade não estavam publicados nas páginas que lemos.",
    },
    abliterationAi: {
      heading:
        "abliteration.ai: modelos abliterados próprios, privacidade por escrito",
      body: "Modelos abliterados próprios nos formatos OpenAI e Anthropic. Segundo eles, prompts e respostas são processados em memória, nunca armazenados por padrão e nunca usados para treino. Opção de região na UE, mais um gateway de políticas para suas próprias regras.",
      catch:
        "A pegadinha: mais caro que Refuseless ou NEAR AI para pesos parecidos, e os modelos base não são nomeados.",
    },
    flatRate: {
      heading:
        "Featherless, Infermatic, Arli AI: preço fixo para roleplay pesado",
      body: "O Featherless lista mais de 50.000 modelos do Hugging Face, 1.398 marcados como “abliterated”, com um plano Chat fixo de $25. O Infermatic vende ajustes de roleplay 70B selecionados a partir de $9 por mês. O Arli AI tem planos com tokens ilimitados a partir de $15, com fine-tunes sem restrições. Os três dizem não guardar logs de prompts.",
      catch:
        "A pegadinha: planos pessoais podem não servir para rodar apps, e você tem de 1 a 6 requisições paralelas.",
    },
    deepInfra: {
      heading: "DeepInfra: modelos originais baratos, nenhum sem censura",
      body: "Um dos mais baratos por token para modelos abertos originais: DeepSeek V4.1 Flash a $0.14 de entrada e $0.42 de saída por milhão de tokens, 200 requisições simultâneas por modelo. Diz que as entradas da API nunca são gravadas em disco.",
      catch:
        "A pegadinha: nenhum modelo sem censura ou de roleplay no catálogo.",
    },
  },
  gateways: {
    title: "Se você só precisa de um roteador",
    intro:
      "Gateways roteiam para os provedores que você configurar. Nenhum deles acrescenta modelos sem censura.",
    vercel:
      "Vercel AI Gateway: hospedado, preço de token do provedor sem margem, feito para o AI SDK.",
    selfHost:
      "LiteLLM ou Bifrost: open source, auto-hospedados, com suas próprias chaves de provedor, orçamentos e fallbacks.",
    control:
      "Portkey, Cloudflare AI Gateway, Helicone: guardrails, cache, logs de requisição e controle de gastos por cima.",
  },
  criteria: {
    title: "O que comparar antes de trocar",
    intro: "Seis perguntas decidem.",
    catalog:
      "Catálogo: quantos modelos, de quantos laboratórios, e os que você usa hoje estão lá?",
    uncensored:
      "Cobertura sem censura: quantos modelos com as recusas removidas, e de que tipo?",
    formats:
      "Formatos: só chat completions da OpenAI, ou também a Responses API e a Anthropic Messages API que os agentes de código usam?",
    billing:
      "Cobrança: preço de tabela mais taxa, margem ou assinatura? E o que acontece com saldo zero?",
    data: "Dados: os prompts são armazenados, registrados ou usados para treino, e isso é opcional?",
    chat: "Chat: quem nunca escreve código consegue usar os mesmos modelos no navegador?",
  },
  table: {
    title: "Todos eles, lado a lado",
  },
  us: {
    title: "{{appName}}: uma chave, todo tipo de modelo",
    intro:
      "{{modelCount}} modelos de chat atrás de uma chave, {{uncensored}} deles sem censura.",
    models:
      "Modelos: Claude, GPT, Gemini, Grok, DeepSeek, Kimi, GLM e Qwen ao lado de {{uncensored}} modelos sem censura. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    formats:
      "Formatos: chat completions da OpenAI, a OpenAI Responses API e a Anthropic Messages API. Aponte qualquer SDK ou agente de código para uma única base URL.",
    billing:
      "Cobrança: um saldo de créditos, com nossa margem de {{markup}}% sobre o que pagamos. Sua primeira compra libera as chaves de API, com planos a partir de {{apiSubPrice}} por mês.",
    chat: "Chat: os mesmos modelos em um chat web com pastas, ferramentas e geração de imagem, vídeo e música. Quem não programa no seu time também usa os modelos.",
    openRouter:
      "OpenRouter por dentro: {{openRouterModels}} dos nossos modelos passam pelo OpenRouter. Os mesmos modelos, em uma conta que também tem os sem censura.",
    weak: "Onde somos mais fracos: o OpenRouter não cobra margem sobre a inferência, só uma taxa de 5.5% na compra de créditos. Nós somamos {{markup}}% ao que pagamos. Ele deixa você usar suas próprias chaves de provedor, rotear só para endpoints com retenção zero de dados e escolher o provedor por requisição. Nada disso existe aqui. E os roteadores abliterados acima cobram menos que nós em todo modelo que temos em comum.",
    codeLabel:
      "Migrando um cliente do SDK da OpenAI: troque a base URL e a chave",
    docsLink: "Docs da API: endpoints, autenticação e limites",
    formatsLink: "API compatível com OpenAI e Anthropic, explicada",
    toolsLink: "Use uma chave no Claude Code, Codex CLI, Aider e outros",
  },
  models: {
    title: "{{apiUncensored}} modelos sem censura para chamar hoje",
    intro:
      "Todo modelo sem censura da API, com o id que você passa como model. Do mais barato ao mais caro.",
    colModel: "Modelo",
    colId: "ID na API",
    colContext: "Contexto",
    colPrice: "Por mensagem",
    footnote:
      "Preço de uma mensagem de referência, com nossa margem de {{markup}}% inclusa. O rótulo abaixo de cada nome mostra como o modelo foi feito.",
  },
  list: {
    title: "Apps com API sem censura, um a um",
    intro:
      "Pelas páginas deles, verificado em {{date}}. O que cada um é, como a API funciona, quais modelos tem e quanto custa.",
    heading: "{{number}}. {{name}}: {{kind}}",
    api: "API:",
    models: "Modelos:",
    price: "Preço:",
    priceValue: "Plano grátis: {{free}}. Pago: {{plans}}.",
    pro: "Ponto forte:",
    con: "A pegadinha:",
    forWho: "Escolha se:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    visit: "Visitar {{name}}",
  },
  stay: {
    title: "Quando o OpenRouter ainda é a escolha certa",
    intro: "Às vezes o original é a ferramenta melhor.",
    rare: "Você precisa de um modelo de nicho ou de um provedor específico que ninguém mais desta lista atende.",
    callout:
      "Muitos times usam dois: OpenRouter para a cauda longa e uma segunda chave para modelos sem censura e um chat que o time inteiro pode usar.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor alternativa ao OpenRouter?",
      a: "Depende do que falta no OpenRouter para você. Pesos abliterados a preço de provedor: OpenUncensored, Refuseless ou NEAR AI Cloud. O maior catálogo sem censura: UncensoredLLM.ai ou Featherless. Pagar por uso com cripto: NanoGPT. Os modelos próprios e os modos de privacidade da Venice: Venice. Local e grátis: Ollama. Modelos sem censura, abertos e mainstream mais mídia e um chat de time em uma chave: {{appName}}.",
    },
    cheaper: {
      q: "Existe uma alternativa mais barata ao OpenRouter?",
      a: "Compare o preço por modelo, não a taxa. O OpenRouter não cobra margem de inferência, o OpenUncensored não cobra comissão, e Refuseless e NEAR AI Cloud têm as versões abliteradas mais baratas que achamos. No {{appName}} você paga o que pagamos mais uma margem de {{markup}}%, e cada página de modelo mostra o preço por mensagem.",
    },
    uncensored: {
      q: "Qual alternativa ao OpenRouter tem modelos sem censura?",
      a: "OpenUncensored, Refuseless, NEAR AI Cloud, UncensoredLLM.ai, abliteration.ai, NanoGPT, Venice, uncensored.ai, Gab AI e {{appName}} oferecem modelos sem censura por API. O {{appName}} tem {{apiUncensored}} na API agora, abliterados e fine-tunes ao lado do {{ownModel}}.",
    },
    sdk: {
      q: "Posso manter meu código do SDK da OpenAI?",
      a: "Sim. Troque a base URL e a chave de API e mantenha o resto. Os IDs de modelo mudam de um gateway para outro, então troque esses também. Exemplo: {{example}}.",
    },
    anthropic: {
      q: "Funciona com SDKs da Anthropic e agentes de código?",
      a: "No {{appName}}, sim: a Anthropic Messages API roda ao lado dos formatos OpenAI, então o Claude Code e outros agentes se conectam com uma chave, modelos sem censura inclusos. OpenUncensored, Refuseless, NanoGPT e UncensoredLLM.ai também falam Anthropic Messages. A Venice não tem endpoint nativo e aponta o Claude Code para um proxy local.",
    },
    free: {
      q: "Existe alternativa grátis ao OpenRouter?",
      a: "O Ollama é grátis se o seu hardware aguentar o modelo. O próprio OpenRouter tem 11 modelos grátis com limites diários, e o Infermatic tem um plano web grátis. O {{appName}} dá créditos de chat grátis todo mês, e a API é liberada na sua primeira compra.",
    },
    apiLink: "API de LLM sem censura: IDs de modelo, código e limites",
    veniceLink: "Alternativas à Venice AI, comparadas",
    nanoGptLink: "Alternativas ao NanoGPT, comparadas",
    keysLink: "Gerenciar suas chaves de API",
  },
  cta: {
    title: "Uma chave. Todos os modelos. Menos recusas.",
    subtitle:
      "Teste os modelos no chat primeiro, {{guestCredits}} créditos grátis por mês, sem criar conta.",
    start: "Testar um modelo sem censura",
    docs: "Ler a documentação da API",
  },
};
