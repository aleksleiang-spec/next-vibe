import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  common: {
    category: "Comparação",
    breadcrumb: "Plataformas de IA sem censura comparadas",
    backToBlog: "Voltar ao blog",
    backToHub: "Todas as plataformas de IA sem censura",
    updated: "Atualizado em {{date}}",
    versusImageAlt: "{{appName}} vs {{name}}: comparação lado a lado",
    kinds: {
      uncensoredChat: "App de chat sem censura",
      aggregator: "App multimodelo + API",
      router: "Roteador de API",
      roleplay: "Roleplay com personagens",
      frontend: "Frontend de roleplay (auto-hospedado)",
      companion: "App de companhia com IA",
      filteredChat: "Chat de personagens com filtro",
      local: "Executor de modelos locais",
    },
    period: {
      month: "{{plan}} {{price}}/mês",
      quarter: "{{plan}} {{price}}/3 meses",
      year: "{{plan}} {{price}}/ano",
      once: "{{plan}} {{price}} pagamento único",
    },
    free: {
      yes: "Sim",
      no: "Não",
      local: "Grátis no seu próprio hardware",
    },
    paid: {
      from: "A partir de {{price}}",
      payg: "Pague pelo uso",
      none: "Sem plano pago",
    },
    availability: {
      yes: "Sim",
      no: "Não",
      partial: "Limitado",
    },
    media: {
      image: "Imagens",
      video: "Vídeo",
      voice: "Voz",
      partial: "{{name}} (complementos)",
      none: "Só texto",
    },
    openSource: {
      yes: "Código aberto",
      yesSelfHost: "Código aberto, auto-hospedável",
      closedLocal: "App fechado, roda localmente",
      partial: "Só o antigo app de desktop",
      no: "Não",
    },
    sourceKinds: {
      home: "Página inicial de {{name}}",
      pricing: "Página de preços de {{name}}",
      features: "Página de recursos de {{name}}",
      models: "Lista de modelos de {{name}}",
      privacy: "Política de privacidade de {{name}}",
      terms: "Termos de serviço de {{name}}",
      guidelines: "Diretrizes da comunidade de {{name}}",
      api: "Documentação da API de {{name}}",
      docs: "Documentação de {{name}}",
      help: "Central de ajuda de {{name}}",
      repo: "Código-fonte de {{name}}",
      blog: "Post no blog de {{name}}",
      appStore: "Página de {{name}} na loja de apps",
      paper: "Artigo de pesquisa de {{name}}",
    },
    table: {
      platform: "Plataforma",
      kind: "Tipo",
      free: "Plano grátis",
      paid: "Pago",
      filter: "Filtro e consentimento",
      privacy: "Privacidade",
      api: "API",
      media: "Mídia",
      open: "Código aberto",
      usLink: "Ver planos",
      versusLink: "Comparação completa",
    },
    versus: {
      shortTitle: "A resposta curta",
      tableTitle: "{{appName}} vs {{name}}, lado a lado",
      tableIntro:
        "Dados de {{name}} tirados das próprias páginas, conferidos em {{date}}. Dados de {{appName}} lidos ao vivo da nossa configuração.",
      tableFootnote:
        "Os preços são de tabela, em USD, nas próprias páginas de {{name}}. Os nossos são os que você paga no checkout aqui. Planos mudam: confira as fontes abaixo antes de comprar.",
      colAspect: "",
      rows: {
        price: "Preço",
        free: "Plano grátis",
        models: "Modelos",
        filter: "Filtro e consentimento",
        privacy: "Privacidade",
        api: "API",
        media: "Imagens, vídeo, voz",
        open: "Código aberto",
        forWho: "Feito para",
      },
      priceCell: "{{plans}}. {{note}}",
      apiCell: "{{short}}. {{text}}",
      themTitle: "{{name}}: prós e contras sinceros",
      usTitle: "{{appName}}: prós e contras sinceros",
      wins: "Onde {{name}} ganha",
      short: "Onde {{name}} deixa a desejar",
      chooseTitle: "Qual escolher?",
      chooseThem: "Escolha {{name}} se",
      chooseUs: "Escolha {{appName}} se",
      faqTitle: "Perguntas frequentes",
      sourcesTitle: "Fontes",
      sourcesIntro:
        "Todo dado sobre {{name}} nesta página vem destas páginas, conferidas em {{date}}. Viu algo desatualizado? Avise e a gente corrige.",
      ourSources:
        "Nossos números vêm da mesma configuração que gera a sua cobrança. Confira aqui:",
      modelsLink: "Todos os modelos do {{appName}} com preços ao vivo",
      pricingLink: "Planos e pacotes de créditos",
      privacyLink: "Nossa política de privacidade",
      modelTitle: "{{model}} no {{appName}}",
      modelIntro:
        "O modelo próprio de {{name}} está no nosso seletor. A página dele mostra o preço ao vivo por mensagem, a janela de contexto e o ID da API.",
      modelPageLink: "{{model}}: preço, contexto e API",
      modelCompareLink: "{{model}} vs {{other}}: frente a frente",
      moreTitle: "Mais comparações",
      ctaSubtitle:
        "{{guestCredits}} créditos grátis por mês. Sem conta, sem cartão. Mainstream, aberto ou sem censura: você troca a cada mensagem.",
      ctaTry: "Começar um chat anônimo",
      ctaModels: "Ver todos os modelos",
      differTitle: "O que muda no {{appName}}",
      differ: {
        models:
          "Modelos mainstream, abliterados e realmente sem censura numa conta só: {{modelCount}} modelos de chat ({{currentCount}} atuais: {{mainstream}} mainstream, {{open}} abertos, {{uncensored}} sem censura), trocáveis a cada mensagem.",
        filter:
          "Quem define o nível de filtro é você, não a gente. Os modelos sem censura liberam depois de uma confirmação única de 18+, sem nenhuma camada de recusa nossa por cima.",
        api: "Os mesmos modelos numa API compatível com OpenAI e Anthropic, liberada por qualquer plano a partir de {{apiSubPrice}} por mês.",
        selfHost:
          "Código aberto (MIT para o app, GPL-3.0 para o núcleo do framework): hospede a plataforma inteira no seu próprio hardware.",
      },
    },
  },
  us: {
    kind: "Chat multimodelo: mainstream, aberto e sem censura",
    free: "Sim: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter",
    paid: "A partir de {{subPrice}}/mês",
    filterShort:
      "Você escolhe o nível em cada chat. Sem censura após uma confirmação única de 18+",
    privacyShort:
      "Chats anônimos ficam no seu navegador. Chats privados são salvos na sua conta",
    apiShort: "Sim, compatível com OpenAI e Anthropic (após uma compra)",
    mediaShort: "Imagens, vídeo, música, voz",
    openShort: "Código aberto, auto-hospedável",
    price:
      "Planos: {{planList}} por mês. Pacotes de créditos ({{packCredits}} créditos por {{packPrice}}) recarregam um plano ativo e nunca expiram. Pagamento: {{payment}}.",
    models:
      "{{modelCount}} modelos de chat de {{labCount}} laboratórios ({{currentCount}} atuais: {{mainstream}} mainstream, {{open}} abertos, {{uncensored}} sem censura). {{refusalsRemoved}} dos sem censura são modelos mainstream ou abertos com as recusas removidas. {{ownModel}} tem visão de mundo própria: treinado com livros e documentos banidos da internet mainstream.",
    filter:
      "Três níveis: mainstream, aberto, sem censura. Você escolhe o modelo a cada mensagem. Os modelos sem censura liberam após uma confirmação única de 18+. Nenhuma camada de recusa por cima. Os modelos mainstream mantêm os filtros do próprio fornecedor.",
    privacy:
      "Chats anônimos ficam no armazenamento local do seu navegador, não nos nossos servidores, e funcionam sem conta. Chats privados são salvos na sua conta. A mídia gerada fica nos nossos servidores. Toda mensagem passa por nós até o provedor do modelo que responde.",
    api: "API /v1 compatível com OpenAI e Anthropic para chat, imagens, vídeo e fala. Libera após qualquer plano (a partir de {{apiSubPrice}} por mês) ou uma compra de créditos. Contas grátis recebem HTTP 402.",
    media:
      "{{imageModels}} modelos de imagem, {{videoModels}} de vídeo, {{musicModels}} de música e {{voiceModels}} de voz no mesmo saldo de créditos, acessíveis de qualquer chat.",
    open: "A plataforma inteira é código aberto no GitHub. Hospede no seu próprio hardware.",
    forWho:
      "Quem quer modelos mainstream, abertos e sem censura, mais mídia, num chat só e num saldo só, e quer definir o filtro por conta própria.",
  },
  links: {
    hub: "Melhores plataformas de IA sem censura: comparação honesta",
    hubDesc:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT, modelos locais e mais: preços, filtros, privacidade e API, com fontes",
    versus: "{{appName}} vs {{name}}",
    sectionTitle: "Plataformas de IA sem censura comparadas",
    sectionIntro:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT e mais: preços, filtros e privacidade direto das próprias páginas.",
  },
  platforms: {
    venice: {
      what: "App de IA focado em privacidade, com um catálogo grande de modelos, fine-tunes sem censura próprios, geração de imagem, vídeo, voz e música, uma API compatível com OpenAI e uma camada de token cripto (VVV e DIEM).",
      pricingNote:
        "Grátis: 10 prompts de texto e 15 de imagem por dia, só modelos básicos. 100 créditos = $1. Pro Plus e Max incluem gasto de API. Vídeo, música e modelos de ponta custam créditos à parte. USDC vale para créditos, cripto para períodos Pro mais longos.",
      models:
        "O catálogo da API lista 145 modelos de texto, 52 de imagem, 160 de vídeo, 11 de voz e 19 de música. Sem censura: os fine-tunes próprios Venice Uncensored 1.2 e Venice Role Play Uncensored, mais versões abliteradas de GLM, DeepSeek, Gemma e Qwen.",
      filterShort: "Filtro adulto ligado por padrão, Pro pode desligar",
      filter:
        "O Mature Filter vem ligado por padrão. Usuários Pro podem desligá-lo nas preferências. Os termos exigem consentimento dos pais para quem tem de 13 a 17 anos e obrigam esses usuários a manter o filtro ligado.",
      privacyShort: "Histórico fica no seu dispositivo por padrão",
      privacy:
        "O Venice guarda o histórico de chat no seu dispositivo por padrão. Ele chama o próprio modo Private de baseado em confiança e, no modo Anonymized, avisa para você presumir que o provedor do modelo armazena seu conteúdo. Alguns modelos rodam em enclaves de hardware (via NEAR AI Cloud e Phala) ou com criptografia de ponta a ponta.",
      apiShort: "",
      api: "API compatível com OpenAI com endpoint Responses, cobrada por token em créditos em USD. Sem API Anthropic Messages nativa: o guia para Claude Code usa um proxy de tradução local. Com x402 você paga por requisição a partir de uma carteira USDC, sem conta.",
      forWho:
        "Usuários preocupados com privacidade que querem chat e mídia sem censura num app só, além de desenvolvedores e quem tem cripto.",
      pro1: "Fine-tunes sem censura próprios e versões abliteradas com preço de API baixo por token.",
      pro2: "Histórico fica no seu dispositivo por padrão.",
      con1: "O plano grátis é apertado: 10 prompts de texto por dia em modelos básicos.",
      con2: "Desligar o filtro adulto exige Pro. Vídeo, música e modelos premium consomem créditos.",
    },
    uncensoredAi: {
      what: "App de chat sem censura com um único modelo, fórum da comunidade e arquivos de documentos. Web, iOS e Android.",
      pricingNote:
        "Grátis: limite diário, 3 respostas por padrão. Os preços Pro ficam travados para sempre. Cartões, Cash App, Apple Pay e Bitcoin. Créditos de API são vendidos à parte: $0.05 por requisição, a partir de $5.",
      models:
        "Um modelo: UncensoredAI v1.2, contexto de 32K, treinado com livros e documentos banidos da internet mainstream. Suas opiniões políticas vão contra o mainstream.",
      filterShort: "Nenhum filtro descrito, 18+ nos termos",
      filter:
        "Se apresenta como plataforma de IA sem restrições. Os termos exigem 18 anos ou mais e proíbem conteúdo feito para prejudicar, assediar ou colocar outras pessoas em perigo.",
      privacyShort:
        "Nunca vendido, só o texto vai ao modelo, segundo as páginas",
      privacy:
        "As páginas dizem que seus dados nunca são vendidos, alugados ou trocados, e que as requisições à IA levam só o seu texto, nunca seu nome ou e-mail. Mensagens entre usuários têm criptografia de ponta a ponta. Nenhum prazo de retenção é publicado.",
      apiShort: "",
      api: "Corpo de requisição no estilo OpenAI num endpoint próprio, cobrado por requisição a $0.05. Streaming, ferramentas e o formato Anthropic não são documentados.",
      forWho:
        "Quem desconfia das narrativas mainstream e quer respostas diretas sobre temas polêmicos.",
      pro1: "O plano pago mais barato desta lista, com preço travado para sempre.",
      pro2: "Dados nunca vendidos, alugados ou trocados, segundo o próprio serviço.",
      con1: "Um modelo, contexto de 32K, sem geração de imagem, vídeo ou música.",
      con2: "O plano grátis dá 3 respostas por dia; voz, pastas e arquivos exigem Pro.",
    },
    nanoGpt: {
      what: "App web e API pré-pagos para modelos de texto, imagem, vídeo e áudio. Sem assinatura obrigatória, com plano opcional para modelos abertos.",
      pricingNote:
        "Primeiro depósito: $0.10 em cripto (Bitcoin, Monero e outras) ou $1 no cartão, depois $5 para depósitos com cartão. A web tem um modelo grátis. O PRO (custava $8 até maio de 2026) cobre 60M tokens de entrada por semana, com saída grátis nos modelos de texto open source incluídos. Claude, GPT, Gemini e Grok descontam do seu saldo.",
      models:
        "A API pública de modelos retornou 610 entradas, 54 delas fine-tunes abliterados, uncensored, Heretic, derestricted ou parecidos. Exemplos: GLM 5.3 Uncensored, DeepSeek V4.1 Flash Uncensored, Qwen 3.8 27B Uncensored e versões abliteradas do Kimi K3.1 Pro. Nenhum modelo próprio.",
      filterShort: "Sem proibição geral de NSFW, 18+",
      filter:
        "Você precisa ter pelo menos 18 anos e idade para firmar contrato onde mora. Os termos proíbem material de abuso sexual infantil e conteúdo íntimo ou sexualmente explícito não consensual de pessoas identificáveis, incluindo deepfakes. Os provedores podem aplicar restrições próprias.",
      privacyShort: "Histórico fica no seu navegador por padrão",
      privacy:
        "O histórico fica no seu navegador por padrão. A NanoGPT diz que não registra nem guarda prompts e respostas na inferência normal. O log da API é opcional, de 1 a 30 dias. O Private Mode envia as requisições para um enclave criptografado por 5% a mais. Em novembro de 2026 a NanoGPT revelou exposição de prompts em vários provedores upstream e cortou essas rotas.",
      apiShort: "",
      api: "OpenAI chat completions, Responses e Anthropic Messages numa chave só, além de imagens e vídeo. Pagamento por requisição sem conta via Lightning (L402). Os pagamentos x402 foram removidos em 2026-11-20.",
      forWho:
        "Quem paga pelo uso e desenvolvedores que querem todos os modelos, pagamento em cripto e nenhuma assinatura.",
      pro1: "Lista enorme de modelos, quase tudo a preço de tabela, entrada a partir de dez centavos.",
      pro2: "O modelo grátis da web dispensa conta. O histórico fica no seu navegador por padrão.",
      con1: "O plano grátis é um modelo só, na web.",
      con2: "A privacidade depende da rota de provedor que você escolhe.",
    },
    openRouter: {
      what: "API para desenvolvedores que liga uma chave a centenas de modelos de vários provedores, cobrada por token a partir de créditos pré-pagos.",
      pricingNote:
        "Sem assinatura e sem margem sobre a inferência: preço do provedor mais uma taxa de 5.5% em compras de crédito no cartão, 5% em cripto. Use suas próprias chaves de provedor de graça até $25,000 por mês. Modelos grátis: 50 requisições por dia, 1,000 depois de comprar $10 em créditos.",
      models:
        "477 modelos, 11 grátis. As opções sem censura são poucas: 17 batem com roleplay ou uncensored no nome ou na descrição, como Venice Uncensored (Dolphin Mistral 24B), Hermes 4 405B, Magnum e Euryale. Nenhum ID de modelo diz “abliterated” ou “uncensored”.",
      filterShort: "Valem as regras do provedor de cada modelo",
      filter:
        "Os termos exigem 18+. A OpenRouter verifica as entradas contra CSAM e malware conhecidos. Não há regra própria para conteúdo sexual: você segue os termos de cada modelo, então as recusas dependem do modelo e do provedor.",
      privacyShort: "Sem log de prompts por padrão, roteamento ZDR",
      privacy:
        "A OpenRouter diz que não registra prompts nem respostas a menos que você ative, e ativar o log dá 1% de desconto. Você pode bloquear provedores que treinam com seus dados e rotear só para endpoints com retenção zero de dados, por conta ou por requisição.",
      apiShort: "",
      api: "API OpenAI chat completions e Responses com streaming e ferramentas. Esse é o produto.",
      forWho:
        "Desenvolvedores que querem uma chave de API para muitos modelos, com fallback entre provedores.",
      pro1: "Catálogo enorme a preço de provedor, sem margem sobre a inferência.",
      pro2: "Roteamento com retenção zero de dados e chave própria grátis.",
      con1: "Poucos modelos sem censura, nenhum abliterado.",
      con2: "Sem foco em app de chat para o consumidor: a interface é por sua conta.",
    },
    freedomGpt: {
      what: "App de IA tudo-em-um na web, no iPhone e no Android: modelos mainstream ao lado de opções sem censura, com geração de imagem e vídeo. Também tem API e um antigo app de desktop open source para modelos offline.",
      pricingNote:
        "Comece sem cartão nem conta. O Pro inclui 2,200 créditos por mês. A FreedomGPT estima 10 créditos por resposta premium, 25 por imagem e 400 por um vídeo de 5 segundos. Novos cadastros via Google, Apple ou X ganham 100 créditos de bônus.",
      models:
        "Diz ter 400+ modelos numa assinatura: ChatGPT, Claude, Gemini, Grok, Kimi, GLM, DeepSeek, Qwen, Llama e mais. Promete opções sem censura, mas não cita nenhuma. A API usa por padrão um modelo chamado Liberty.",
      filterShort: "Só uso legal e ético",
      filter:
        "Os termos permitem o uso apenas para fins legais e éticos e não detalham mais nada. Nenhuma idade mínima é informada.",
      privacyShort: "Sem expectativa de privacidade, segundo a política",
      privacy:
        "A página inicial diz para não presumir anonimato nem retenção zero. A política de privacidade diz que a FreedomGPT pode coletar e guardar qualquer informação que você fornecer, que os usuários não têm expectativa de privacidade e que as mensagens vão aos provedores de IA só para gerar respostas. Nenhum prazo de retenção é publicado.",
      apiShort: "",
      api: "API em chat.freedomgpt.com/api/v1 com endpoints de chat, imagem, chamada telefônica e vídeo. As respostas voltam no formato próprio da FreedomGPT, não no schema da OpenAI. Nenhum preço por token publicado.",
      forWho:
        "Quem quer uma assinatura para muitos modelos, com opções sem censura.",
      pro1: "Começo grátis sem conta nem cartão.",
      pro2: "Imagens e vídeo no mesmo app.",
      con1: "Os modelos sem censura não têm nome, e os termos somam uma regra ética à lei.",
      con2: "O app de desktop open source não é atualizado desde junho de 2024.",
    },
    gabAi: {
      what: "Plataforma de IA multimodelo da Gab com 214 modelos, o modelo próprio Arya, modo agente, geração de imagem, vídeo e música e apps de desktop. Posicionamento abertamente cristão e de direita.",
      pricingNote:
        "Grátis: 250 créditos após verificar o e-mail. Os pacotes de créditos vão de $10 por 700 créditos até $250 por 31,250 e nunca expiram. Assentos empresariais custam $20 ou $99. O checkout passa pela Whop.",
      models:
        "214 modelos numa conta: GPT, Claude, Gemini, DeepSeek, Qwen, Kimi e mais. Arya é o modelo próprio da Gab, construído em torno de valores cristãos e princípios conservadores.",
      filterShort: "Sem censura no discurso, proíbe conteúdo sexual",
      filter:
        "Os termos exigem 18+ e proíbem conteúdo obsceno, sexualmente explícito ou pornográfico. Sistemas automáticos podem analisar o conteúdo para checar conformidade. Livre na política, não no conteúdo adulto.",
      privacyShort: "Chats guardados, usados para melhorar modelos",
      privacy:
        "A Gab guarda seus prompts, respostas e histórico pelo tempo que julgar necessário e cita a melhoria dos próprios modelos como finalidade. As requisições chegam aos provedores pelas contas da própria Gab; a política diz que isso não torna a requisição anônima.",
      apiShort: "",
      api: "Chat completions do SDK da OpenAI em gab.ai/v1, com exemplos nos formatos Responses e Anthropic Messages e um gateway para Claude Code. Exige o plano Plus.",
      forWho:
        "Usuários conservadores e cristãos que querem uma IA feita fora da Big Tech.",
      pro1: "Catálogo grande, modo agente e apps de desktop.",
      pro2: "Pacotes de créditos nunca expiram.",
      con1: "Proíbe conteúdo sexualmente explícito: nada de ajuda com ficção adulta.",
      con2: "Prompts guardados e usados para melhorar modelos.",
    },
    janitorAi: {
      what: "Site comunitário de personagens com milhões de bots criados por usuários, um modelo próprio grátis (JLLM) e a opção de plugar seu próprio modelo via proxy de API.",
      pricingNote:
        "A App Store dos EUA lista $12.99 por mês e $99 por ano para o janitor+. A central de ajuda fala em chats grátis ilimitados nos modelos padrão, com cerca de 9K tokens de contexto. O janitor+ dá 5× o contexto, respostas prioritárias e swipes mensais em modelos premium.",
      models:
        "JLLM, o modelo próprio grátis (modelo base não revelado). Ou qualquer modelo que você conecte via proxy: o guia oficial usa a OpenRouter.",
      filterShort: "Bots NSFW permitidos se marcados, 18+ autodeclarado",
      filter:
        "Só adultos, 18+ por autodeclaração. Os bots são marcados como Limited (sem conteúdo sexual) ou Limitless (NSFW permitido). O app mobile começa no Safe Mode até você ativar NSFW na web. Proibido: qualquer coisa sexual envolvendo menores, violência sexual, gore, zoofilia, discurso de ódio.",
      privacyShort: "Chats guardados, usados em pesquisa e desenvolvimento",
      privacy:
        "Os chats são guardados como conteúdo do usuário e a política cita pesquisa e desenvolvimento para melhorar seus sistemas de IA. Com um proxy, suas mensagens também vão para esse provedor, sob a política dele.",
      apiShort: "Traga sua própria chave",
      api: "Sem API para desenvolvedores. Ele consome APIs: você pode trazer sua própria chave via proxy.",
      forWho:
        "Quem faz roleplay e quer uma biblioteca enorme e grátis de personagens da comunidade.",
      pro1: "Chat grátis e ilimitado com milhões de bots da comunidade.",
      pro2: "Traga seu próprio modelo via proxy.",
      con1: "O contexto grátis é de uns 9K tokens: histórias longas esquecem as primeiras cenas.",
      con2: "Só texto: sem geração de imagem, vídeo ou voz.",
    },
    sillyTavern: {
      what: "Frontend de chat grátis e open source (AGPL-3.0) que você mesmo instala. Cartões de personagem, lorebooks, extensões. Não vem com modelo: você conecta um.",
      pricingNote:
        "O app é grátis para sempre. Você paga a API que conectar, ou nada se rodar um modelo localmente.",
      models:
        "O SillyTavern vem sem modelo. Ele conecta a backends locais como KoboldCpp, llama.cpp, Ollama e Oobabooga TextGeneration WebUI, e a APIs na nuvem como OpenAI, Anthropic e OpenRouter.",
      filterShort: "Nenhum próprio: quem decide é o modelo",
      filter:
        "Nenhum filtro próprio. Os limites são os que o modelo ou provedor conectado impõe.",
      privacyShort: "Chats guardados na sua máquina",
      privacy:
        "O SillyTavern guarda os chats na pasta de dados da instalação local. Se você conectar uma API na nuvem ou uma extensão, ela recebe os dados que você enviar, sob a política dela.",
      apiShort: "Conecta a APIs",
      api: "Um cliente, não um provedor. Ele conversa com a API que você configurar.",
      forWho:
        "Usuários avançados que topam uma curva de aprendizado íngreme em troca de controle total sobre prompts e personagens.",
      pro1: "Controle máximo: qualquer backend, qualquer prompt, extensões ricas.",
      pro2: "Grátis, open source, nada sai da sua máquina além do que você envia para uma API.",
      con1: "Você instala e mantém (Node.js 20 ou mais novo), fornece o modelo, e no iPhone não dá para instalar.",
      con2: "Curva de aprendizado íngreme, segundo o próprio projeto.",
    },
    characterAi: {
      what: "A maior plataforma mainstream de chat com personagens, 10M+ personagens em modelos próprios, com regras de conteúdo rígidas. Está aqui como o contraponto com filtro.",
      pricingNote:
        "Grátis: mensagens ilimitadas com anúncios. O c.ai lite reduz os anúncios e dá uma cota diária de chat premium. O c.ai+ tira os anúncios e dá chats premium ilimitados e todos os recursos de memória. Os preços variam por país.",
      models:
        "A Character.AI oferece estilos de chat próprios. PipSqueak 3 e ShortSqueak são grátis. DeepSqueak e LongSqueak são estilos premium. Não dá para conectar uma chave de modelo externo.",
      filterShort: "Com filtro, pornografia nunca terá suporte",
      filter:
        "Conteúdo pornográfico viola os termos e, nas palavras dela, nunca terá suporte, nem no futuro. Todo usuário passa por verificação de idade via Persona. Quem é verificado como menor de 18 só tem modo leitura, sem chat.",
      privacyShort: "Chats podem treinar modelos e direcionar anúncios",
      privacy:
        "A Character.AI pode usar o conteúdo dos chats para treinar seus modelos. A central de ajuda documenta um opt-out para novos chats de usuários no EEE e no Reino Unido.",
      apiShort: "",
      api: "Sem API pública para desenvolvedores.",
      forWho:
        "Chat de entretenimento seguro para o trabalho, com uma biblioteca gigante de personagens.",
      pro1: "Biblioteca enorme de personagens e mensagens grátis ilimitadas.",
      pro2: "Entrada barata com o lite, chamadas de voz com personagens.",
      con1: "Nada de conteúdo adulto, nunca. Cenas pesadas são suavizadas ou recusadas.",
      con2: "Chats podem ser usados para treino e anúncios. Sem escolha de modelo.",
    },
    kindroid: {
      what: "App de companhia com IA: um amigo ou parceiro persistente com memória longa, chamadas de voz e vídeo, selfies e chats em grupo.",
      pricingNote:
        "Prévia única de 50 mensagens, ou 15 em algumas regiões. Depois a conta fica só leitura. O teste separado de 3 dias exige forma de pagamento e renova se não for cancelado. Ultra e MAX são complementos mensais. Preços da App Store dos EUA.",
      models:
        "O Ember roda a prévia grátis e o teste. Quem paga pode escolher o Polaris e outros modelos internos, incluindo o Reverie. O Kindroid também tem modelos próprios de selfie.",
      filterShort: "Postura sem censura, linhas vermelhas por conta",
      filter:
        "Se diz realmente sem censura e não coloca filtro na IA em si, mas analisa as mensagens atrás de algumas linhas vermelhas, como automutilação iminente ou dano a terceiros. 18+: uma assinatura paga conta como verificação de idade, a Yoti é a alternativa.",
      privacyShort: "Criptografado em repouso, não de ponta a ponta",
      privacy:
        "Os chats são criptografados em repouso e em trânsito, não de ponta a ponta: os sistemas dele processam o conteúdo e sistemas automáticos de segurança o revisam. Diz que os dados nunca são vendidos.",
      apiShort: "API pessoal para seus companheiros",
      api: "Chaves de API pessoais para falar com seus próprios Kindroids, não uma API geral de modelos.",
      forWho:
        "Adultos que querem um companheiro de IA de longo prazo com voz, vídeo e fotos.",
      pro1: "Pacote completo de companhia: memória, selfies, voz e chamadas de vídeo ao vivo.",
      pro2: "Postura sem censura voltada a adultos.",
      con1: "Quando a prévia grátis acaba, continuar exige teste ou assinatura.",
      con2: "Os níveis de memória mais altos se somam: Ultra e MAX por cima do plano base.",
    },
    nomi: {
      what: "Companheiro de IA com memória de longo prazo, selfies, voz, chats em grupo e clipes de imagem para vídeo.",
      pricingNote:
        "Grátis: 50 mensagens por dia. O Standard libera mensagens ilimitadas e voz. Preços da App Store dos EUA. O antigo plano Launch foi uma oferta única da fase beta.",
      models:
        "Modelos de companhia próprios, incluindo Cambrian 6 e Solstice. Sem chaves de modelos externos.",
      filterShort: "Texto sem censura, filtro de nudez nas imagens",
      filter:
        "O site diz que as conversas não são limitadas por filtros de conteúdo arbitrários. As imagens têm filtro de nudez por causa das lojas de apps e dos processadores de pagamento. Menores de 18 não podem usar.",
      privacyShort: "Não vende dados. A exclusão da conta tem exceções.",
      privacy:
        "A Nomi diz que não vende nem aluga informações pessoais. Excluir a conta geralmente remove as informações pessoais em cerca de 28 dias. Treino, comunicações e arquivos legais têm exceções. Os dados de treino retidos deixam de estar ligados a você após a exclusão.",
      apiShort: "API pessoal para seus companheiros",
      api: "API REST para conversar com seus próprios Nomis, não uma API geral de modelos.",
      forWho:
        "Quem quer um companheiro emocional e de longo prazo que se lembra das coisas.",
      pro1: "Memória feita para relações longas.",
      pro2: "Plano grátis e postura clara de não vender dados.",
      con1: "Filtro de nudez nas imagens.",
      con2: "Voz exige assinatura. O plano grátis limita o chat a 50 mensagens por dia.",
    },
    crushOn: {
      what: "Site de chat NSFW com personagens, com um botão Unfiltered e acesso a modelos de terceiros medido em créditos.",
      pricingNote:
        "Grátis: chats ilimitados em modelos grátis com fila e 100 créditos mensais para modelos Pro, sem modelos Ultra. Os planos pagos vão de 2,000 a 125,000 créditos por mês, e a cobrança anual sai mais barata. Chat ilimitado com modelos Pro é um Chat Package separado.",
      models:
        "Modelos e limites de contexto dependem do plano. A lista pública de modelos da CrushOn.AI cita Claude Opus 4.7 e 5.5, Claude Sonnet 4.6 e GLM 5.1 a 5.3 como opções Ultra.",
      filterShort: "Botão Unfiltered após verificação de idade",
      filter:
        "Um botão Unfiltered libera texto adulto após verificação de idade: selfie ou documento via Didit, AgeGo, ou um pagamento de $0.99. As diretrizes ainda proíbem imagens sexuais explícitas, imagens realistas de pessoas reais, menores e personagens com idade aumentada artificialmente.",
      privacyShort: "Chats podem treinar os modelos",
      privacy:
        "A política diz que o conteúdo dos chats pode ser usado para treinar os modelos, sem ligação com usuários específicos. O site SFW dela afirma o contrário. Cookies são usados para anúncios de retargeting.",
      apiShort: "",
      api: "Sem API pública para desenvolvedores.",
      forWho: "Adultos que querem chat picante com personagens num app pronto.",
      pro1: "Roleplay adulto num app bem acabado, com entrada grátis.",
      pro2: "Verificação de idade que, segundo a CrushOn, nunca mostra sua foto ou documento a ela.",
      con1: "Seis planos de créditos até $199.99 por mês: custo difícil de prever.",
      con2: "Histórico grátis apagado após 7 dias de inatividade; chats podem treinar modelos.",
    },
    ollama: {
      what: "Ferramenta com licença MIT que roda modelos abertos no seu computador, com API local e um app de chat oficial para macOS e Windows. Também oferece modelos pagos na nuvem.",
      pricingNote:
        "Rodar modelos no seu próprio hardware é grátis e ilimitado. Os planos pagos cobrem só os modelos na nuvem.",
      models:
        "Qualquer modelo aberto da biblioteca, incluindo Dolphin 3 e uploads abliterados da comunidade, como Qwen 3.8 abliterated. Os uploads da comunidade não são verificados pela Ollama.",
      filterShort: "O do modelo que você carregar",
      filter:
        "A inferência local usa o modelo que você carrega. Versões da comunidade com abliteração tentam reduzir recusas. O serviço na nuvem tem termos próprios.",
      privacyShort: "Totalmente local, prompts nunca saem da sua máquina",
      privacy:
        "A Ollama diz que não vê prompts nem respostas quando você roda localmente, e você pode desativar os recursos de nuvem. A política de privacidade diz que prompts e respostas na nuvem são processados temporariamente e nunca usados para treino. Ela coleta metadados limitados.",
      apiShort: "",
      api: "Servidor compatível com OpenAI em localhost:11434, mais uma API na nuvem para os modelos hospedados.",
      forWho:
        "Desenvolvedores e usuários técnicos com uma máquina potente, muitas vezes junto com um frontend de chat.",
      pro1: "Privacidade total e custo zero por mensagem.",
      pro2: "Biblioteca enorme, API local compatível com OpenAI.",
      con1: "Seu hardware limita a qualidade: um modelo 70B é um download de 43 GB antes do contexto.",
      con2: "O app de chat oficial é para macOS e Windows. No Linux, use a CLI, a API ou outro frontend.",
    },
    lmStudio: {
      what: "App de desktop com interface caprichada para baixar e rodar modelos locais (GGUF e MLX), mais um servidor de API local.",
      pricingNote:
        "Modelos locais são grátis para uso pessoal e profissional. Bionic+ e Pro somam inferência na nuvem, busca na web e limites maiores de dispositivos. O plano grátis inclui transcrição de voz offline e LM Link para até cinco dispositivos.",
      models:
        "Rode modelos GGUF ou MLX locais do Hugging Face, incluindo Dolphin e variantes da comunidade com menos recusas. O catálogo na nuvem do LM Studio inclui Kimi K3.1 Pro, DeepSeek V4 Pro e GLM-5.3.",
      filterShort: "O do modelo que você carregar",
      filter:
        "Nenhum filtro próprio para modelos locais. Quem recusa é o modelo que você escolhe.",
      privacyShort: "Inferência local fica no seu dispositivo",
      privacy:
        "Modelos locais rodam no seu dispositivo. Os serviços hospedados prometem retenção zero de dados.",
      apiShort: "",
      api: "Servidor compatível com OpenAI em localhost:1234.",
      forWho:
        "Quem não é desenvolvedor e quer modelos locais sem linha de comando, num Mac com Apple Silicon, Windows ou Linux.",
      pro1: "O jeito mais fácil de rodar modelos sem censura localmente.",
      pro2: "Grátis, inclusive para uso comercial.",
      con1: "O app em si é de código fechado. Sem suporte a Macs Intel.",
      con2: "O mesmo teto de hardware de qualquer setup local.",
    },
  },
  hub: {
    meta: {
      title: "IA sem censura: {{appName}} vs NanoGPT (2026)",
      category: "Comparação",
      description:
        "IA sem censura comparada: {{appName}} vs NanoGPT em pagamento por uso contra planos, modelos abliterados, privacidade, API e mídia. Onde cada um vence.",
      imageAlt: "Plataformas de IA sem censura comparadas lado a lado",
      keywords:
        "melhor IA sem censura, plataformas de IA sem censura, chat de IA sem censura, IA sem censura, alternativa ao Venice AI, análise do Venice.ai, NanoGPT, alternativa ao Janitor AI, alternativa ao Character AI, FreedomGPT, Gab AI, uncensored.ai, Kindroid, Nomi, CrushOn AI, SillyTavern, Ollama sem censura, LM Studio sem censura, modelos abliterados, modelos abliterated, chat de IA NSFW, {{appName}}",
    },
    hero: {
      category: "Comparação",
      readTime: "14 min de leitura",
      title:
        "Melhores plataformas de IA sem censura 2026: a comparação honesta",
      subtitle:
        "{{count}} plataformas, mais a gente. Preços reais tirados das próprias páginas de preço, como cada uma filtra, o que acontece com seus chats e para quem cada uma foi feita. Todo dado tem fonte.",
    },
    intro: {
      lead: "A melhor plataforma de IA sem censura depende do que você quer fazer. Para muitos modelos sem censura e mainstream, mais mídia, num chat só: {{appName}}. Para chat com foco em privacidade: Venice ou NanoGPT. Para roleplay da comunidade: Janitor AI ou SillyTavern. Para um companheiro: Kindroid ou Nomi. Para privacidade total: um modelo local com Ollama ou LM Studio.",
      p2: "Todo site de IA sem censura diz ser o mais privado e o menos censurado. Metade deles ainda proíbe conteúdo adulto, e alguns treinam com seus chats. Por isso lemos preços, políticas e documentação oficiais. As últimas checagens foram em {{date}}. Cada card de plataforma traz a própria data e as fontes.",
      disclosure:
        "Transparência: o {{appName}} é uma das plataformas desta página, e compramos de várias das outras. Venice, uncensored.ai, NanoGPT, FreedomGPT, Gab AI e OpenRouter servem alguns dos nossos modelos pelas APIs delas. Dizemos onde, com números ao vivo. Sem notas, sem estrelinhas: fatos e fontes, quem julga é você.",
    },
    picks: {
      title: "Escolhas rápidas: a melhor IA sem censura para cada tarefa",
      intro: "Nenhuma plataforma ganha em tudo. Comece pelo que você precisa.",
      oneApp: {
        title: "Tudo num chat só: {{appName}}",
        body: "{{modelCount}} modelos, {{uncensored}} deles sem censura, ao lado de Claude, GPT e Gemini. Imagens, vídeo, música e voz no mesmo saldo. Você troca de modelo a cada mensagem.",
      },
      ownWorldview: {
        title:
          "Outra visão de mundo, não só menos recusas: o modelo da uncensored.ai",
        body: "A maioria dos modelos sem censura são modelos mainstream com as recusas removidas. A uncensored.ai vende um modelo com opiniões próprias. No {{appName}} ele roda como {{ownModel}}, ao lado de todo o resto.",
      },
      privacy: {
        title: "Histórico de chat local no navegador: Venice ou NanoGPT",
        body: "Os dois guardam o histórico no seu dispositivo por padrão. O modelo grátis da NanoGPT na web funciona sem conta. No {{appName}}, o histórico anônimo fica no seu navegador.",
      },
      roleplay: {
        title:
          "Roleplay com personagens da comunidade: Janitor AI ou SillyTavern",
        body: "Janitor AI para uma biblioteca enorme e grátis de bots. SillyTavern se você quer controle total e topa configurar tudo.",
      },
      companions: {
        title: "Um companheiro de IA de longo prazo: Kindroid ou Nomi",
        body: "Memória, selfies, chamadas de voz. O Kindroid não tem plano grátis contínuo; a Nomi tem, mas filtra nudez nas imagens.",
      },
      developers: {
        title: "API para modelos sem censura: NanoGPT, Venice ou OpenRouter",
        body: "NanoGPT e Venice têm muitos modelos sem censura com preço baixo por token. A OpenRouter tem o catálogo mais amplo, mas nenhum modelo abliterado.",
      },
      local: {
        title:
          "Privacidade total, custo zero por mensagem: Ollama ou LM Studio",
        body: "Rode modelos abliterados na sua própria máquina. Nada sai dela. Seu hardware define o teto de qualidade.",
      },
      filtered: {
        title: "Você quer o filtro: Character.AI",
        body: "Chat de personagens com filtro e verificação de idade. Contas de menores de 18 ficam no modo leitura, sem chat.",
      },
    },
    table: {
      title: "As {{count}} plataformas e o {{appName}}, lado a lado",
      intro:
        "No celular, role para o lado. Últimas checagens: {{date}}. Cada card de plataforma tem a própria data. Nossos dados vêm da nossa configuração ao vivo.",
      footnote:
        "Os preços são de tabela nos EUA. Para Kindroid, Nomi e janitor+, usamos a página na App Store dos EUA. Impostos, preços regionais e promoções variam. Limitado pode significar uma API pessoal, sua própria chave externa ou um complemento.",
    },
    kinds: {
      title: "Sem censura não é uma coisa só: quatro tipos de filtro",
      intro:
        "Antes de comparar plataformas, saiba o que o rótulo esconde. O modelo decide mais do que o app.",
      abliterated:
        "Abliterado: um modelo mainstream ou aberto com a direção de recusa removida dos pesos. Pesquisadores descobriram que a recusa fica numa única direção dentro do modelo; corte essa direção e o modelo para de dizer não. Mesmo conhecimento, mesma visão de mundo, sem rodeios.",
      finetuned:
        "Fine-tunes sem censura (Dolphin, Venice Uncensored): retreinados com dados que eliminam as recusas. Mesma ideia, outro método.",
      ownWorldview:
        "Visão de mundo própria: {{ownModel}} é treinado com livros e documentos banidos da internet mainstream. Ele não só para de recusar: defende posições que os modelos mainstream não vão te dar.",
      filtered:
        'Com filtro: modelos e apps mainstream como a Character.AI. Uma camada de segurança decide antes de você digitar. Na maioria das plataformas "sem censura", os modelos mainstream também mantêm os filtros do fornecedor.',
      tradeoff:
        "A troca: o próprio estudo sobre abliteração mediu uma queda de qualidade em todos os benchmarks, em parte recuperada com treino extra. Modelos sem censura costumam ser menores que os modelos de ponta. Use-os para o que o filtro bloqueia, não para o seu raciocínio mais difícil.",
      sourceName: "Abliteração",
    },
    platforms: {
      title: "Cada plataforma, em detalhe",
      intro:
        "O que cada plataforma oferece, quanto custa e o que filtra. Últimas checagens: {{date}}. Veja em cada card a própria data e as fontes.",
      price: "Preço: {{plans}}. {{note}}",
      models: "Modelos: {{text}}",
      filter: "Filtro e consentimento: {{text}}",
      privacy: "Privacidade: {{text}}",
      api: "API: {{short}}. {{text}}",
      media: "Mídia: {{text}}",
      open: "Código aberto: {{text}}",
      forWho: "Feito para: {{text}}",
      strengths: "Pontos fortes",
      limits: "Limites",
      sources: "Fontes, conferidas em {{date}}",
    },
    upstream:
      "O {{appName}} roda {{models}} modelos pela API de {{name}} ({{uncensored}} deles sem censura), incluindo {{examples}}. Mesmos modelos, nosso chat, nossa cobrança.",
    us: {
      title: "Onde o {{appName}} se encaixa, com sinceridade",
      intro:
        "Não somos um laboratório de modelos. Somos o chat que junta todo tipo de modelo num lugar só e deixa você escolher o filtro.",
      models:
        "{{modelCount}} modelos de chat de {{labCount}} laboratórios, {{currentCount}} deles atuais: {{mainstream}} mainstream, {{open}} abertos, {{uncensored}} sem censura. Você escolhe o modelo a cada mensagem, então uma conversa pode misturar Claude e um modelo abliterado.",
      upstream:
        "Nossos modelos sem censura vêm de provedores desta página. O Venice serve {{veniceModels}} dos nossos modelos, a NanoGPT {{nanoGptModels}}, a uncensored.ai {{uncensoredAiModels}}, a FreedomGPT {{freedomGptModels}}, a Gab AI {{gabAiModels}}. A gente agrega, não treina.",
      consent:
        "Os modelos sem censura liberam após uma confirmação única de 18+. Nenhuma camada de recusa por cima. Quem decide o que lê são as pessoas, não uma corporação.",
      privacy:
        "Chats anônimos ficam no seu navegador, não nos nossos servidores, e não exigem conta. Chats privados sincronizam com a sua conta. Toda mensagem ainda passa por nós até o provedor que responde.",
      pricing:
        "{{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter. Planos: {{planList}} por mês. Pacotes de créditos recarregam um plano ativo e nunca expiram. Pagamento: {{payment}}.",
      api: "API compatível com OpenAI e Anthropic para chat, imagens, vídeo e fala, após qualquer plano (a partir de {{apiSubPrice}}) ou uma compra de créditos.",
      media:
        "{{imageModels}} modelos de imagem, {{videoModels}} de vídeo, {{musicModels}} de música e {{voiceModels}} de voz no mesmo saldo.",
      open: "A plataforma inteira é código aberto. Hospede você mesmo se não quiser intermediário nenhum.",
      weakTitle: "Onde não somos a melhor escolha",
      weak1:
        "Preço por token: somamos {{markup}}% ao custo do provedor. Se você só quer os modelos de um provedor, ir direto ao Venice ou à NanoGPT sai mais barato.",
      weak2:
        "Biblioteca de personagens: Janitor AI e Character.AI têm milhões de bots da comunidade. A nossa é bem menor, mas você pode importar personagens por links do Character.AI e do Talkie.",
      weak3:
        "Recursos de companhia: sem selfies nem chamadas de vídeo ao vivo como no Kindroid ou na Nomi. Somos um espaço de chat, não um app de companhia.",
      weak4:
        "Privacidade total: um modelo local na sua máquina ganha de qualquer serviço hospedado, inclusive do nosso.",
      modelsLink: "Veja os {{modelCount}} modelos com preços ao vivo",
      pricingLink: "Planos e créditos grátis",
      guideLink: "Guia: cada modelo sem censura e no que ele é bom",
      apiLink: "API de LLM sem censura: todas as opções comparadas",
    },
    versus: {
      title: "Comparações frente a frente",
      intro:
        "As {{versusCount}} plataformas com que mais nos comparam, cada uma numa página própria com prós, contras e uma escolha clara.",
    },
    method: {
      title: "Como comparamos",
      intro: "Como checamos. Última revisão das fontes: {{date}}.",
      sources:
        "Só páginas oficiais: página de preços, termos, política de privacidade, central de ajuda, documentação da API ou lista de modelos de cada plataforma. Sites de review nunca foram fonte.",
      prices:
        "Os preços são de tabela em USD, como apareciam no dia. Quando um preço fica atrás de login, usamos a página oficial da plataforma na loja de apps e avisamos.",
      noScores:
        "Sem notas, sem avaliações, sem selo de vencedor. Tarefas diferentes pedem plataformas diferentes.",
      us: "Nossos próprios números (modelos, preços, créditos grátis) são lidos ao vivo da configuração que gera a sua cobrança, então não têm como divergir do que você paga.",
      bias: "Somos concorrentes e clientes de várias plataformas daqui. Dizemos onde roteamos para elas e listamos os casos em que você deveria escolher outra.",
      changes:
        "Planos e políticas mudam. Cada card traz as fontes: confira antes de comprar. Quando uma página não dizia algo, deixamos de fora em vez de chutar.",
      corrections:
        "Achou um preço desatualizado ou uma afirmação errada? Mande o link da fonte e a gente corrige.",
      correctionsLink: "Fale com a gente",
    },
    faq: {
      title: "Perguntas frequentes",
      best: {
        q: "Qual é a melhor IA sem censura?",
        a: "Depende da tarefa. Para muitos modelos mais mídia num chat só: {{appName}}. Para chat com foco em privacidade: Venice ou NanoGPT. Para roleplay da comunidade: Janitor AI ou SillyTavern. Para um companheiro: Kindroid ou Nomi. Para privacidade total: um modelo local com Ollama ou LM Studio.",
      },
      free: {
        q: "Existe IA sem censura grátis?",
        a: "Sim, com limites. O Venice dá 10 prompts de texto por dia, a uncensored.ai 3 respostas, o Janitor AI chat ilimitado no modelo próprio, a CrushOn 100 créditos por mês, o {{appName}} {{guestCredits}} créditos por mês sem conta. Modelos locais com Ollama ou LM Studio não custam nada por mensagem.",
      },
      private: {
        q: "Qual IA sem censura é a mais privada?",
        a: "A inferência local mantém o conteúdo do chat na sua máquina. Venice e NanoGPT guardam o histórico no seu dispositivo por padrão. O modelo grátis da NanoGPT na web funciona sem conta. No {{appName}}, o histórico anônimo fica no seu navegador. Serviços hospedados ainda enviam as requisições ao modelo que responde.",
      },
      difference: {
        q: "Qual a diferença entre modelos abliterados e sem censura?",
        a: "Modelos abliterados são modelos mainstream ou abertos com a direção de recusa cortada dos pesos: mesmo conhecimento, mesma visão de mundo, sem recusas. Fine-tunes como o Dolphin chegam lá retreinando. {{ownModel}} é outra coisa: treinado com livros e documentos banidos da internet mainstream, com opiniões próprias.",
      },
      veniceVs: {
        q: "O Venice AI é mesmo sem censura?",
        a: "Os modelos sem censura dele são, e o filtro adulto fica ligado por padrão até um assinante Pro desligar. Os modelos mainstream (Claude, GPT, Gemini) mantêm os filtros do próprio fornecedor, como em qualquer lugar.",
      },
      characterAi: {
        q: "Existe um Character.AI sem censura?",
        a: "Não da Character.AI: ela diz que conteúdo pornográfico nunca terá suporte. Alternativas com roleplay adulto: Janitor AI (bots Limitless), CrushOn (botão Unfiltered), Kindroid, SillyTavern com um modelo sem censura, ou o {{appName}} com modelos de roleplay sem censura.",
      },
      gabAi: {
        q: "O Gab AI é sem censura?",
        a: "Em política, cultura e fé, sim: o modelo próprio Arya foi feito para isso. Em conteúdo adulto, não: os termos proíbem conteúdo sexualmente explícito. O {{appName}} também roda o Arya, ao lado de modelos sem censura que permitem ficção adulta.",
      },
      uncensoredAi: {
        q: "Qual a diferença entre a uncensored.ai e outras IAs sem censura?",
        a: "A maioria das IAs sem censura é um modelo mainstream com as recusas removidas. O modelo da uncensored.ai é treinado com livros e documentos banidos da internet mainstream, então suas opiniões políticas vão contra o mainstream. No {{appName}} ele roda como {{ownModel}}.",
      },
      openRouter: {
        q: "A OpenRouter tem modelos sem censura?",
        a: "Alguns: 17 dos 477 modelos batem com roleplay ou uncensored, como Venice Uncensored, Hermes 4 405B e Magnum, e nenhum é abliterado. Para mais opções sem censura numa API só, NanoGPT, Venice e {{appName}} têm muito mais.",
      },
      local: {
        q: "Dá para rodar uma IA sem censura no meu próprio computador?",
        a: "Sim. Ollama ou LM Studio mais um modelo abliterado ou Dolphin. Um modelo 8B é um download de 5 GB e roda num notebook comum. Um modelo 70B precisa de mais de 40 GB de memória. A qualidade fica limitada pelo seu hardware.",
      },
      legal: {
        q: "É legal usar uma IA sem censura?",
        a: "Usar é legal na maioria dos países. O que você gera e publica continua sujeito à lei de onde você mora. Todas as plataformas daqui proíbem conteúdo envolvendo menores e a maioria proíbe imagens não consensuais de pessoas reais.",
      },
    },
    cta: {
      title: "Teste com os seus próprios prompts",
      subtitle:
        "{{guestCredits}} créditos grátis por mês, sem conta. Faça a pergunta que foi recusada em outro lugar e compare.",
      try: "Começar um chat anônimo",
      models: "Ver todos os modelos",
    },
  },
  versus: {
    venice: {
      meta: {
        title: "{{appName}} vs Venice AI: comparação honesta 2026",
        description:
          "{{appName}} vs Venice.ai: preços, modelos sem censura, filtro adulto, privacidade e API lado a lado. Compramos do Venice e dizemos onde cada um ganha.",
        keywords:
          "alternativa ao Venice AI, Venice.ai vs, análise do Venice AI, preço do Venice AI, Venice Pro, Venice sem censura, o Venice AI é sem censura, filtro adulto do Venice AI, API do Venice AI, VVV DIEM, chat de IA sem censura, {{appName}} vs Venice",
      },
      hero: {
        title: "{{appName}} vs Venice AI",
        subtitle:
          "Duas plataformas de IA sem censura, e uma compra da outra. Preços, filtros, privacidade e API, lado a lado.",
        readTime: "7 min de leitura",
      },
      intro: {
        lead: "O Venice é o nome mais conhecido em IA privada e sem censura. Muitos dos nossos modelos sem censura rodam na API do Venice. Então esta página não está aqui para detonar o Venice. É a resposta honesta a uma pergunta: você deve usar o Venice direto ou pelo {{appName}}?",
        p2: "Dados do Venice tirados das páginas de preços, privacidade e documentação dele, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes do Venice: {{veniceModels}} dos nossos modelos rodam pela API do Venice ({{veniceUncensored}} deles sem censura), incluindo {{veniceExamples}}. Mesmos modelos, outro app em volta.",
      verdict:
        "Escolha o Venice se você quer o catálogo completo, histórico só local e o menor preço por token nos modelos próprios dele, e não se importa de pagar o Pro para tirar o filtro adulto. Escolha o {{appName}} se você quer os modelos sem censura do Venice ao lado de Claude, GPT, o modelo da uncensored.ai e versões abliteradas de GLM e DeepSeek de outros provedores, num chat só, com os modelos sem censura liberados por uma confirmação única de 18+.",
      themPros: {
        a: "O catálogo da API lista 145 modelos de texto, 52 de imagem, 160 de vídeo, 11 de voz e 19 de música.",
        b: "O histórico fica no seu dispositivo por padrão. Boa proposta de privacidade.",
        c: "O jeito mais barato de chamar os modelos próprios do Venice: sem margem de intermediário, e x402 com pagamento por requisição a partir de uma carteira USDC, sem conta.",
      },
      themCons: {
        a: "Plano grátis: 10 prompts de texto por dia, só modelos básicos.",
        b: "O filtro adulto vem ligado por padrão. Para desligar, precisa do Pro.",
        c: "Sem API Anthropic Messages nativa: o guia para Claude Code usa um proxy de tradução local.",
      },
      usPros: {
        a: "Os modelos sem censura do Venice mais modelos sem censura da NanoGPT, uncensored.ai, FreedomGPT e Gab AI num só seletor de modelos.",
        b: "Nenhum filtro adulto para você pagar para tirar: uma confirmação única de 18+ libera todos os modelos sem censura, até no plano grátis.",
        c: "{{guestCredits}} créditos grátis por mês sem conta, e a plataforma inteira é código aberto.",
      },
      usCons: {
        a: "Nos modelos próprios do Venice saímos mais caros: nossa margem de {{markup}}% vem por cima do preço do Venice.",
        b: "Catálogo menor que o do Venice no geral.",
        c: "Guardamos chats privados para sincronizar. O histórico anônimo fica no seu navegador. O Venice mantém o histórico local por padrão e oferece backup criptografado nos planos pagos.",
      },
      chooseThem: {
        a: "Você quer o maior catálogo sem censura de um único provedor.",
        b: "Você tem VVV ou DIEM, ou quer pagar por requisição com uma carteira USDC.",
        c: "Você chama os modelos do Venice via API e cada centavo por token conta.",
      },
      chooseUs: {
        a: "Você quer modelos que o Venice não tem, como {{ownModel}}, no mesmo chat.",
        b: "Você quer IA sem censura sem pagar um plano só para tirar um filtro.",
        c: "Você quer software open source e auto-hospedável e um saldo só para chat, imagens, vídeo e música.",
      },
      both: "Usar os dois é normal. O Venice pelo catálogo, o {{appName}} quando você quer comparar a resposta do Venice com o modelo sem censura de outro provedor na mesma conversa.",
      switch: {
        title: "Vindo do Venice",
        body: "Nada a migrar nos modelos: o Venice Uncensored e os outros modelos do Venice estão no nosso seletor com os mesmos nomes. Comece um chat anônimo, escolha um modelo do Venice e continue de onde parou. Cole o contexto antigo na primeira mensagem se precisar.",
      },
      faq: {
        q1: {
          q: "O {{appName}} é a mesma coisa que o Venice?",
          a: "Não. Somos uma plataforma separada e open source. Alguns dos nossos modelos rodam na API do Venice, outros vêm da NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter e dos grandes laboratórios.",
        },
        q2: {
          q: "O Venice AI é grátis?",
          a: "Contas grátis têm 10 prompts de texto e 15 de imagem por dia nos modelos básicos. O Pro é o plano de entrada e deixa adultos desligarem o Mature Filter. Pro Plus e Max somam créditos para vídeo, música e chamadas de API.",
        },
        q3: {
          q: "O Venice é mais barato que o {{appName}}?",
          a: "Nos modelos próprios do Venice, sim: somamos {{markup}}% ao custo do provedor. Para misturar modelos de vários provedores num app só, você economiza assinaturas separadas.",
        },
        q4: {
          q: "Qual é mais privado, Venice ou {{appName}}?",
          a: "O Venice guarda o histórico no seu dispositivo por padrão, com backup criptografado nos planos pagos. O {{appName}} mantém o histórico anônimo no navegador e salva chats privados para sincronizar. Nos dois, as mensagens ainda vão ao modelo que responde.",
        },
      },
      cta: { title: "Teste os modelos do Venice ao lado de todo o resto" },
    },
    characterAi: {
      meta: {
        title: "Alternativa ao Character.AI sem censura: {{appName}}",
        description:
          "{{appName}} vs Character.AI: filtros, verificação de idade, modelos, privacidade e preço. Quando o Character.AI serve e quando vale ir sem censura.",
        keywords:
          "alternativa ao Character AI, alternativa ao Character AI sem censura, filtro do Character.AI, preço do c.ai+, Character AI NSFW, verificação de idade Character AI, character AI sem censura, roleplay com IA sem censura, {{appName}} vs Character.AI",
      },
      hero: {
        title: "{{appName}} vs Character.AI: a alternativa sem censura",
        subtitle:
          "A maior plataforma de chat com personagens contra uma aberta e sem censura. O que cada uma permite, quanto custa, para onde vão seus chats.",
        readTime: "7 min de leitura",
      },
      intro: {
        lead: "O Character.AI tem a maior biblioteca de personagens da internet e um filtro que não arreda pé. A própria central de ajuda diz que conteúdo pornográfico nunca terá suporte, nem no futuro. Se isso é inegociável para você, você precisa de outra plataforma, não de um jailbreak.",
        p2: "Dados do Character.AI tirados das páginas de assinatura, central de ajuda e privacidade, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Nenhuma relação comercial com a Character.AI. Você pode trazer um personagem: cole o link dele no Character.AI e o {{appName}} importa como skill.",
      verdict:
        "Escolha o Character.AI para diversão sem conteúdo adulto, com milhões de personagens prontos, grátis e ilimitado, ou para quem tem menos de 18. Escolha o {{appName}} se o filtro vive quebrando sua história: modelos de roleplay sem censura após uma confirmação única de 18+, escolha de modelo a cada mensagem e nenhum pixel de anúncio ou rastreador de terceiros.",
      themPros: {
        a: "Milhões de personagens da comunidade, prontos para conversar.",
        b: "Mensagens grátis ilimitadas, planos pagos baratos.",
        c: "Chamadas de voz com personagens.",
      },
      themCons: {
        a: "Nada de conteúdo adulto, nunca, e cenas pesadas são suavizadas.",
        b: "O conteúdo dos chats pode ser usado para treino. A central de ajuda documenta um opt-out para novos conteúdos no EEE e no Reino Unido.",
        c: "Só modelos próprios. Sem escolha, sem chave própria.",
      },
      usPros: {
        a: "{{uncensored}} modelos sem censura, vários feitos para roleplay. A cena vai para onde a história for.",
        b: "Escolha o modelo a cada mensagem: um modelo de roleplay sem censura para a cena, um modelo de ponta para planejar.",
        c: "Chats anônimos ficam no seu navegador. Nenhum pixel de anúncio ou rastreador de terceiros.",
      },
      usCons: {
        a: "Bem menos personagens prontos. Você importa ou escreve os seus.",
        b: "Créditos medidos em vez de mensagens grátis ilimitadas.",
        c: "Sem chamadas de voz com personagens.",
      },
      chooseThem: {
        a: "Você quer chat seguro para o trabalho com uma biblioteca gigante de personagens.",
        b: "Um leitor com menos de 18 só precisa do modo leitura.",
        c: "Você quer mensagens grátis ilimitadas e nunca pensar em custo.",
      },
      chooseUs: {
        a: "O filtro vive quebrando seu roleplay.",
        b: "Você quer escolher o modelo, não receber um pronto.",
        c: "Você quer um chat sem pixels de anúncio nem rastreadores de terceiros.",
      },
      both: "Muita gente mantém o Character.AI para conversas leves e traz para cá as histórias que pedem um modelo adulto, usando a importação para levar o personagem junto.",
      switch: {
        title: "Trazendo um personagem do Character.AI",
        body: "Copie o link do personagem no Character.AI, cole na importação de skills do {{appName}} e o nome, a saudação e a definição vêm junto quando o personagem os deixa públicos. Depois escolha um modelo de roleplay sem censura e continue a história.",
      },
      faq: {
        q1: {
          q: "O Character.AI permite NSFW?",
          a: "Não. A central de ajuda diz que conteúdo pornográfico viola os termos e nunca terá suporte, nem no futuro.",
        },
        q2: {
          q: "O Character.AI exige verificação de idade?",
          a: "Sim. Os usuários passam por verificação de idade com a Persona. Quem é verificado como menor de 18 só tem modo leitura, sem chat.",
        },
        q3: {
          q: "O {{appName}} é uma alternativa sem censura ao Character.AI?",
          a: "Para adultos, sim. Os modelos sem censura liberam após uma confirmação única de 18+, e vários são feitos para roleplay. Os modelos mainstream mantêm os filtros dos fornecedores, então escolha um sem censura para cenas adultas.",
        },
        q4: {
          q: "Posso importar meus personagens do Character.AI?",
          a: "Sim: cole o link do personagem na importação de skills. O que vem junto depende do que o criador deixou público no Character.AI.",
        },
      },
      cta: { title: "Continue a história sem censura" },
    },
    janitorAi: {
      meta: {
        title: "Alternativa ao Janitor AI: {{appName}} vs Janitor AI",
        description:
          "{{appName}} vs Janitor AI: JLLM contra {{modelCount}} modelos, contexto, regras NSFW, proxies, privacidade e preço. Prós e contras sinceros para roleplay.",
        keywords:
          "alternativa ao Janitor AI, Janitor AI vs, JanitorAI, preço do janitor+, JLLM, proxy Janitor AI, Janitor AI OpenRouter, limite de contexto Janitor AI, roleplay NSFW com IA, IA de roleplay sem censura, {{appName}} vs Janitor AI",
      },
      hero: {
        title: "{{appName}} vs Janitor AI",
        subtitle:
          "A maior comunidade grátis de roleplay contra um chat multimodelo sem censura. Modelos, memória, regras, preço.",
        readTime: "6 min de leitura",
      },
      intro: {
        lead: "O Janitor AI ganhou o roleplay com duas coisas: milhões de bots da comunidade e um modelo grátis. O porém aparece nas histórias longas. O contexto grátis fica em torno de 9K tokens, e os modelos melhores exigem configurar um proxy com sua própria chave.",
        p2: "Dados do Janitor AI tirados da página do janitor+, da central de ajuda e das políticas, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Nenhuma relação comercial com o Janitor AI. Formatos diferentes: o Janitor é uma biblioteca de personagens com um modelo grátis, nós somos uma biblioteca de modelos com personagens.",
      verdict:
        "Escolha o Janitor AI pela biblioteca de bots e pelo chat grátis ilimitado no JLLM. Escolha o {{appName}} se você quer modelos sem censura fortes, com contexto longo, prontos para usar, sem configurar proxy, e imagens, vídeo e voz no mesmo chat.",
      themPros: {
        a: "Milhões de bots da comunidade, com marcação Limitless para NSFW.",
        b: "Chat grátis ilimitado no modelo próprio.",
        c: "Traga seu próprio modelo via proxy, OpenRouter incluída.",
      },
      themCons: {
        a: "Cerca de 9K tokens de contexto grátis: campanhas longas esquecem.",
        b: "O janitor+ inclui uma cota mensal em modelos premium. Conectar seu próprio modelo exige chave de API e proxy.",
        c: "Só texto, e o app mobile começa no Safe Mode.",
      },
      usPros: {
        a: "{{modelCount}} modelos no seletor, {{uncensored}} sem censura, sem proxy nem chave para configurar.",
        b: "Modelos sem censura de contexto longo para campanhas que duram semanas.",
        c: "Imagens, vídeo, música e voz no mesmo chat e no mesmo saldo.",
      },
      usCons: {
        a: "Uma biblioteca de personagens minúscula perto da do Janitor.",
        b: "Sem plano grátis ilimitado: {{guestCredits}} créditos grátis por mês, depois um plano.",
        c: "Menos cara de comunidade: sem feed público de bots.",
      },
      chooseThem: {
        a: "Você quer navegar por milhares de bots prontos.",
        b: "Você quer chat grátis ilimitado e o modelo grátis basta.",
        c: "Você já usa sua própria chave via proxy e gosta disso.",
      },
      chooseUs: {
        a: "Histórias longas pedem contexto longo e um modelo sem censura forte.",
        b: "Você quer trocar de modelo no meio da cena sem mexer em configuração de proxy.",
        c: "Você quer imagens ou voz para seus personagens no mesmo lugar.",
      },
      both: "Combinação comum: descobrir personagens no Janitor AI e rodar as campanhas longas no {{appName}}.",
      switch: {
        title: "Vindo do Janitor AI",
        body: "Crie uma skill no {{appName}} com a personalidade, o cenário e a saudação do seu personagem e escolha um modelo de roleplay sem censura. Chats anônimos não exigem conta, então dá para testar uma cena antes de criar conta.",
      },
      faq: {
        q1: {
          q: "O Janitor AI é grátis?",
          a: "Sim: chats ilimitados no modelo próprio com cerca de 9K tokens de contexto. O janitor+ dá mais memória, velocidade e modelos.",
        },
        q2: {
          q: "O Janitor AI permite NSFW?",
          a: "Sim para adultos, em bots marcados como Limitless, na web. O app mobile começa no Safe Mode até você ativar NSFW nas configurações da web.",
        },
        q3: {
          q: "Preciso de proxy no {{appName}}?",
          a: "Não. Todos os modelos estão no seletor. Você paga créditos por mensagem, sem precisar de chave de API.",
        },
        q4: {
          q: "Qual tem memória melhor para roleplay longo?",
          a: "O Janitor AI informa cerca de 9K tokens de contexto grátis e cinco vezes mais com o janitor+. No {{appName}}, o contexto depende do modelo que você escolhe.",
        },
      },
      cta: { title: "Rode sua próxima campanha num modelo de contexto longo" },
    },
    nanoGpt: {
      meta: {
        title: "{{appName}} vs NanoGPT: comparação honesta 2026",
        description:
          "{{appName}} vs NanoGPT: pré-pago ou planos, modelos sem censura e abliterados, privacidade, API e mídia. Compramos da NanoGPT e dizemos onde ela ganha.",
        keywords:
          "alternativa à NanoGPT, NanoGPT vs, análise da nano-gpt, preço da NanoGPT, NanoGPT PRO, NanoGPT sem censura, API de modelos abliterados, API de modelos abliterated, IA pré-paga, API de IA sem censura, {{appName}} vs NanoGPT",
      },
      hero: {
        title: "{{appName}} vs NanoGPT",
        subtitle:
          "Duas plataformas multimodelo com modelos sem censura e API. Uma pré-paga, outra por planos. Uma vende para a outra.",
        readTime: "6 min de leitura",
      },
      intro: {
        lead: "A NanoGPT cobra pelo uso, com um modelo grátis que você testa sem criar conta. Vários dos nossos modelos sem censura rodam na API dela. Veja quando cada plataforma faz sentido.",
        p2: "Dados da NanoGPT tirados das páginas de preços, privacidade e termos e da lista pública de modelos, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes da NanoGPT: {{nanoGptModels}} dos nossos modelos rodam pela API da NanoGPT ({{nanoGptUncensored}} deles sem censura), incluindo {{nanoGptExamples}}.",
      verdict:
        "Escolha a NanoGPT por um catálogo amplo e acesso pré-pago, incluindo chamadas de API sem conta pagas via Lightning. Escolha o {{appName}} por uma seleção testada de vários provedores, créditos grátis todo mês, skills, memória e um chat open source que você pode hospedar.",
      themPros: {
        a: "610 modelos listados, 54 deles fine-tunes abliterados, uncensored ou parecidos.",
        b: "Sem assinatura obrigatória. Primeira recarga a partir de $0.10 em cripto, Monero incluída.",
        c: "Preço de tabela nos modelos com roteamento automático, mais barato que qualquer intermediário.",
      },
      themCons: {
        a: "O plano grátis é um modelo só, na web.",
        b: "A privacidade depende da rota do provedor. O Private Mode criptografado custa 5% a mais.",
        c: "Com um catálogo desse tamanho, os testes ficam por sua conta.",
      },
      usPros: {
        a: "Um seletor com curadoria: todo modelo marcado como mainstream, aberto ou sem censura, com página e preço ao vivo.",
        b: "{{guestCredits}} créditos grátis por mês, o bastante para testar modelos sem censura com seus próprios prompts.",
        c: "Skills, memória, pastas e um chat feito para trabalho longo, open source e auto-hospedável.",
      },
      usCons: {
        a: "Menos modelos que a NanoGPT.",
        b: "Somamos {{markup}}% ao custo do provedor, então o mesmo modelo custa mais aqui.",
        c: "Planos primeiro: pacotes de créditos recarregam um plano ativo.",
      },
      chooseThem: {
        a: "Você quer pagar pelo uso sem assinatura, ou chamadas de API sem conta pagas via Lightning.",
        b: "Você precisa de um modelo obscuro que só um catálogo enorme tem.",
        c: "Você desenvolve em cima da API e quer preço de tabela.",
      },
      chooseUs: {
        a: "Você quer uma lista curta e testada.",
        b: "Você quer créditos grátis todo mês e um chat caprichado com skills e memória.",
        c: "Você quer o modelo da uncensored.ai e os do Venice ao lado dos da NanoGPT na mesma conversa.",
      },
      both: "Desenvolvedores costumam usar a API da NanoGPT para jobs em lote e o {{appName}} como chat do dia a dia.",
      switch: {
        title: "Vindo da NanoGPT",
        body: "Os modelos servidos pela NanoGPT no nosso seletor, como {{nanoGptExamples}}, são os mesmos. Comece um chat anônimo, escolha um e compare as respostas com um modelo de outro provedor na mesma conversa.",
      },
      faq: {
        q1: {
          q: "A NanoGPT é mais barata que o {{appName}}?",
          a: "Por token, geralmente sim: a NanoGPT cobra preço de tabela e nós somamos {{markup}}%. A gente dá {{guestCredits}} créditos grátis por mês e um app para todos os provedores.",
        },
        q2: {
          q: "A NanoGPT exige conta?",
          a: "O modelo grátis da web funciona sem conta, e um saldo de convidado funciona com um token de login. Assinar exige login. A API aceita pagamentos Lightning (L402) sem conta; o x402 foi removido em 2026-11-20.",
        },
        q3: {
          q: "As duas têm API?",
          a: "Sim. A API da NanoGPT fala OpenAI chat completions, Responses e Anthropic Messages, com pagamentos Lightning sem conta. A nossa fala os mesmos três formatos e libera após um plano ou uma compra de créditos.",
        },
        q4: {
          q: "Qual tem mais modelos sem censura?",
          a: "A NanoGPT lista mais no total. O {{appName}} tem {{uncensored}}, escolhidos e testados, da NanoGPT, Venice, uncensored.ai, FreedomGPT e Gab AI.",
        },
      },
      cta: { title: "Compare os modelos da NanoGPT com os de todo mundo" },
    },
    freedomGpt: {
      meta: {
        title: "Alternativa ao FreedomGPT: {{appName}} vs FreedomGPT",
        description:
          "{{appName}} vs FreedomGPT: Liberty e opções sem censura, regras de conteúdo, privacidade, créditos, API e código aberto. Com fontes, dos dois lados.",
        keywords:
          "alternativa ao FreedomGPT, FreedomGPT vs, análise do FreedomGPT, preço do FreedomGPT, FreedomGPT Pro, modelo Liberty, FreedomGPT sem censura, IA sem censura, alternativa ao ChatGPT sem censura, {{appName}} vs FreedomGPT",
      },
      hero: {
        title: "{{appName}} vs FreedomGPT",
        subtitle:
          "Dois apps que colocam opções sem censura ao lado de ChatGPT, Claude e Gemini. Regras, privacidade, créditos, código aberto.",
        readTime: "6 min de leitura",
      },
      intro: {
        lead: "O FreedomGPT e o {{appName}} partem da mesma ideia: modelos mainstream e sem censura numa lista só. As diferenças estão nas regras, nos créditos e no que acontece com suas mensagens.",
        p2: "Dados do FreedomGPT tirados da página inicial, preços, política de privacidade, documentação e GitHub, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes do FreedomGPT: {{freedomGptExamples}} roda no {{appName}} pela API do próprio FreedomGPT.",
      verdict:
        "Escolha o FreedomGPT por um plano de $20 que cobre chat, imagens e vídeo, com começo grátis e sem conta. Escolha o {{appName}} se você quer modelos sem censura com nome, de vários provedores, nenhuma cláusula ética por cima da lei, preços publicados por modelo e uma plataforma open source em desenvolvimento ativo.",
      themPros: {
        a: "Grátis, sem cartão nem conta.",
        b: "Opções sem censura e o modelo Liberty ao lado de ChatGPT, Claude e Gemini.",
        c: "Geração de imagem e vídeo no mesmo plano.",
      },
      themCons: {
        a: "Os termos só permitem uso legal e ético, e os modelos sem censura não têm nome.",
        b: "A política diz que os usuários não têm expectativa de privacidade e não informa prazo de retenção.",
        c: "O app de desktop open source não é atualizado desde junho de 2024.",
      },
      usPros: {
        a: "{{uncensored}} modelos sem censura de cinco provedores, Liberty incluído.",
        b: "Todo modelo tem uma página pública com o preço ao vivo por mensagem.",
        c: "A plataforma inteira é open source e em desenvolvimento ativo. Hospede você mesmo.",
      },
      usCons: {
        a: "Sem plano fixo com tudo incluso: os créditos são medidos por modelo.",
        b: "Precisa de conta para memória e chats sincronizados.",
        c: "Nossa margem de {{markup}}% também vale para os modelos servidos pelo FreedomGPT.",
      },
      chooseThem: {
        a: "Você quer um plano simples de $20 para chat, imagens e vídeo.",
        b: "Você só precisa do Liberty e dos modelos mainstream.",
        c: "Você quer um app de desktop offline e a versão de 2024 te atende.",
      },
      chooseUs: {
        a: "Você quer mais opções sem censura: modelos do Venice, NanoGPT, uncensored.ai e Gab também.",
        b: "Você quer ver o preço por mensagem antes de enviar.",
        c: "Você quer software open source atual e auto-hospedável.",
      },
      both: "O Liberty do FreedomGPT está no nosso seletor, então você pode testá-lo contra outros modelos sem censura sem uma segunda assinatura.",
      switch: {
        title: "Vindo do FreedomGPT",
        body: "Escolha o Liberty no nosso seletor de modelos e siga em frente. Depois teste o mesmo prompt no {{ownModel}} ou num modelo abliterado e fique com o que responder melhor.",
      },
      faq: {
        q1: {
          q: "O FreedomGPT é mesmo sem censura?",
          a: "O FreedomGPT anuncia opções sem censura, mas não cita nenhum modelo, e os termos só permitem uso legal e ético. No {{appName}}, todo modelo sem censura tem nome, página própria e libera após uma confirmação única de 18+.",
        },
        q2: {
          q: "Quanto custa o FreedomGPT?",
          a: "Começar é grátis. O Pro inclui 2,200 créditos por mês; uma resposta premium custa cerca de 10, uma imagem cerca de 25 e um vídeo de 5 segundos cerca de 400.",
        },
        q3: {
          q: "O FreedomGPT é open source?",
          a: "O antigo app de desktop para modelos offline é open source (GPL-3.0) no GitHub, atualizado pela última vez em junho de 2024. O app na nuvem não é. O {{appName}} é open source por inteiro.",
        },
        q4: {
          q: "Posso usar o modelo Liberty do FreedomGPT no {{appName}}?",
          a: "Sim. Ele roda pela API do FreedomGPT e fica no nosso seletor ao lado dos outros modelos sem censura.",
        },
      },
      cta: {
        title: "Teste o Liberty contra todos os outros modelos sem censura",
      },
    },
    gabAi: {
      meta: {
        title: "Alternativa ao Gab AI: {{appName}} vs Gab AI",
        description:
          "{{appName}} vs Gab AI: Arya, 214 modelos, proibição de conteúdo sexual, privacidade, créditos e API. Compramos da Gab e dizemos quem ganha onde.",
        keywords:
          "alternativa ao Gab AI, Gab AI vs, análise do Gab AI, preço do Gab AI, Gab AI Plus, Arya AI, Gab Arya, o Gab AI é sem censura, Gab AI NSFW, API do Gab AI, chatbot de IA conservador, IA de direita, chat de IA sem censura, {{appName}} vs Gab AI",
      },
      hero: {
        title: "{{appName}} vs Gab AI",
        subtitle:
          "Dois apps multimodelo que se recusam a censurar política. Um deles também proíbe conteúdo adulto. Preços, regras, privacidade e API, lado a lado.",
        readTime: "7 min de leitura",
      },
      intro: {
        lead: "A Gab criou o Arya para quem cansou de chatbots que dão sermão sobre política, cultura e fé. A gente também roda o Arya, pela API da própria Gab. Então a pergunta real não é qual dos dois é sem censura. É quais regras você quer em volta do modelo.",
        p2: "Dados do Gab AI tirados da página inicial, página de preços, página da API, termos e política de privacidade, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes do Gab AI: {{gabAiExamples}} roda no {{appName}} pela API da própria Gab. Mesmo modelo, outro app e outras regras em volta.",
      verdict:
        "Escolha o Gab AI se você quer o Arya com o modo agente da Gab, apps de desktop e um catálogo de 214 modelos sob uma marca conservadora, e nunca precisa de conteúdo adulto. Escolha o {{appName}} se você quer o Arya ao lado de {{ownModel}} e versões abliteradas de GLM e DeepSeek num chat só, ficção adulta nos modelos sem censura que permitem e chats que podem ficar no seu navegador.",
      themPros: {
        a: "214 modelos numa conta, mais o Arya, modelo próprio para política, cultura e fé.",
        b: "Modo agente (Work), voz ao vivo, imagem, vídeo e música, apps para Mac, Windows, iPhone e Android.",
        c: "Pacotes de créditos comprados acumulam e não expiram.",
      },
      themCons: {
        a: "Os termos proíbem conteúdo obsceno, sexualmente explícito ou pornográfico, e sistemas automáticos podem analisar seu conteúdo.",
        b: "Prompts, respostas e histórico ficam nos servidores dela, e melhorar os modelos é uma finalidade declarada.",
        c: "Grátis significa 250 créditos únicos de cadastro após verificar o e-mail. A API exige Plus ou Plus Premium.",
      },
      usPros: {
        a: "{{uncensored}} modelos sem censura de vários provedores, Arya incluído, num só seletor de modelos.",
        b: "Nenhuma proibição geral de conteúdo adulto: uma confirmação única de 18+ libera todos os modelos sem censura.",
        c: "{{guestCredits}} créditos grátis por mês sem conta. Chats anônimos ficam no seu navegador.",
      },
      usCons: {
        a: "Sem modo agente nem app de desktop como o Work da Gab.",
        b: "Catálogo menor: {{modelCount}} modelos de chat contra os 214 da Gab.",
        c: "Nossa margem de {{markup}}% também vale para o Arya.",
      },
      chooseThem: {
        a: "Você quer o Arya com o modo agente e os apps de desktop da Gab.",
        b: "Você compartilha os valores da Gab e quer apoiar uma empresa de IA feita fora da Big Tech.",
        c: "Você nunca escreve ficção adulta e quer o maior catálogo numa conta só.",
      },
      chooseUs: {
        a: "Você quer comparar o Arya com {{ownModel}} e modelos abliterados na mesma conversa.",
        b: "Você escreve ficção adulta ou sombria e precisa de modelos que permitam isso.",
        c: "Você quer começar sem conta e manter chats anônimos no seu navegador.",
      },
      both: "O Arya está no nosso seletor, então você pode fazer a mesma pergunta ao Arya, ao {{ownModel}} e a um modelo abliterado e julgar as respostas você mesmo, sem uma segunda assinatura.",
      switch: {
        title: "Vindo do Gab AI",
        body: "Escolha o Arya no nosso seletor de modelos e siga em frente. Depois mande o mesmo prompt ao {{ownModel}}: os dois se recusam a fugir de política, mas foram construídos de formas diferentes, e as respostas mostram isso. Cole o contexto antigo na primeira mensagem se precisar.",
      },
      faq: {
        q1: {
          q: "O Gab AI é mesmo sem censura?",
          a: "Em política, cultura e fé, sim: é para isso que o Arya existe. Em conteúdo sexual, não. Os termos da Gab proíbem conteúdo obsceno, sexualmente explícito ou pornográfico e dizem que sistemas automáticos podem analisar seu conteúdo para checar conformidade.",
        },
        q2: {
          q: "Quanto custa o Gab AI?",
          a: "Contas grátis ganham 250 créditos de cadastro após verificar o e-mail. O Plus custa $20 por mês ou $200 por ano, com 2,000 créditos por mês. O Plus Premium custa $999 por ano, com 12,000 créditos. Os pacotes de créditos começam em $10 por 700 créditos.",
        },
        q3: {
          q: "Posso usar o Arya no {{appName}}?",
          a: "Sim. O Arya roda pela API da Gab e fica no nosso seletor ao lado do {{ownModel}} e dos outros modelos sem censura. As regras de conteúdo da própria Gab continuam valendo para as respostas do Arya.",
        },
        q4: {
          q: "O Gab AI guarda meus chats?",
          a: "Sim. A política de privacidade diz que ela guarda seus prompts, respostas e histórico de conversa, cita a melhoria dos modelos como finalidade e avisa que enviar requisições aos provedores de modelos não as torna anônimas. No {{appName}}, chats anônimos ficam no seu navegador.",
        },
      },
      cta: { title: "Teste o Arya contra todos os outros modelos sem censura" },
    },
    uncensoredAi: {
      meta: {
        title: "Alternativa à uncensored.ai: {{appName}} vs uncensored.ai",
        description:
          "{{appName}} vs uncensored.ai: o mesmo modelo UncensoredLM, outro app. Limites grátis, preço do Pro, API, privacidade e mídia lado a lado, com fontes.",
        keywords:
          "alternativa à uncensored.ai, uncensored.ai vs, análise da uncensored.ai, preço da uncensored.ai, uncensored.ai Pro, UncensoredLM, UncensoredAI v1.2, API da uncensored.ai, a uncensored.ai é grátis, chat de IA sem censura, {{appName}} vs uncensored.ai",
      },
      hero: {
        title: "{{appName}} vs uncensored.ai",
        subtitle:
          "Um modelo com visão de mundo própria, dois jeitos de usar. Limites grátis, preço, API e o que mais vem junto.",
        readTime: "6 min de leitura",
      },
      intro: {
        lead: "A uncensored.ai faz o modelo sem censura mais diferente que conhecemos: {{ownModel}}, treinado com livros e documentos banidos da internet mainstream, com opiniões políticas que vão contra o mainstream. A gente usa esse modelo pela API da própria uncensored.ai. Então esta página responde a uma pergunta: você deve usá-lo na uncensored.ai ou aqui?",
        p2: "Dados da uncensored.ai tirados das páginas de preços, API e sobre, conferidos em {{date}}. A política de privacidade e os termos não carregaram para nós naquele dia. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes da uncensored.ai: {{uncensoredAiExamples}} roda no {{appName}} pela API da uncensored.ai. Mesmo modelo, nosso chat, nossa cobrança.",
      verdict:
        "Escolha a uncensored.ai se você quer chats ilimitados com esse único modelo por um preço Pro fixo travado para sempre, além do fórum e do modo de voz. Escolha o {{appName}} se você quer o {{ownModel}} ao lado de outros {{modelCount}} modelos, para que uma conversa compare a opinião dele com Claude, GPT ou um modelo abliterado, com imagens, vídeo e música no mesmo saldo.",
      themPros: {
        a: "Preço fixo: o Pro custa $9.99 por mês ou $99.99 por ano, travado para sempre enquanto você mantiver a assinatura.",
        b: "Chats ilimitados com o modelo por esse preço, mais modo de voz, pastas e arquivos.",
        c: "As páginas dizem que seus dados nunca são vendidos, alugados ou trocados, e que o modelo recebe só o seu texto.",
      },
      themCons: {
        a: "O grátis é um limite diário, 3 respostas por padrão.",
        b: "Um modelo, 32,768 tokens de contexto, sem geração de imagem, vídeo ou música.",
        c: "Chamadas de API custam $0.05 cada e são compradas separadamente do Pro.",
      },
      usPros: {
        a: "{{ownModel}} mais outros {{modelCount}} modelos num chat só: compare a resposta dele com modelos mainstream e abliterados na mesma conversa.",
        b: "{{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter.",
        c: "Imagens, vídeo, música e voz no mesmo saldo, e a plataforma inteira é código aberto.",
      },
      usCons: {
        a: "Créditos medidos, não um plano fixo ilimitado: uso diário pesado desse único modelo sai mais caro aqui.",
        b: "Sem fórum da comunidade nem arquivos em volta do modelo.",
        c: "Nossa margem de {{markup}}% também vale para o modelo da uncensored.ai.",
      },
      chooseThem: {
        a: "Esse único modelo é tudo de que você precisa e você usa todo dia.",
        b: "Você quer um preço travado para sempre.",
        c: "Você quer o fórum e o modo de voz.",
      },
      chooseUs: {
        a: "Você quer comparar a opinião dele com modelos mainstream e abliterados.",
        b: "Você usa de vez em quando e não quer mais uma assinatura.",
        c: "Você também precisa de imagens, vídeo ou música.",
      },
      both: "Muita gente usa os dois: a uncensored.ai para chats diários ilimitados com o modelo, o {{appName}} quando quer colocar a resposta dele ao lado da de outro modelo na mesma conversa.",
      switch: {
        title: "Vindo da uncensored.ai",
        body: "Escolha o {{ownModel}} no nosso seletor de modelos e comece um chat anônimo. Nada a migrar. Cole o contexto antigo na primeira mensagem se precisar, depois faça a mesma pergunta a um modelo abliterado e veja onde os dois divergem.",
      },
      faq: {
        q1: {
          q: "O {{appName}} é a mesma coisa que a uncensored.ai?",
          a: "Não. Somos uma plataforma separada e open source. Rodamos o modelo da uncensored.ai pela API dela, ao lado de modelos do Venice, NanoGPT, FreedomGPT, Gab AI, OpenRouter e dos grandes laboratórios.",
        },
        q2: {
          q: "A uncensored.ai é grátis?",
          a: "Tem um plano grátis com limite diário, 3 respostas por padrão. O Pro custa $9.99 por mês ou $99.99 por ano e tira o limite. No {{appName}}, {{guestCredits}} créditos grátis por mês funcionam sem conta.",
        },
        q3: {
          q: "O que torna o modelo da uncensored.ai diferente?",
          a: "A maioria dos modelos sem censura são modelos mainstream com as recusas removidas: mesmo treino, mesma visão de mundo. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, então suas opiniões políticas vão contra o mainstream.",
        },
        q4: {
          q: "A uncensored.ai tem API?",
          a: "Sim: uma API num endpoint próprio com corpo de requisição no estilo OpenAI, $0.05 por requisição, créditos comprados à parte a partir de $5. No {{appName}}, o mesmo modelo pode ser chamado pela nossa API compatível com OpenAI e Anthropic após qualquer plano ou compra de créditos.",
        },
      },
      cta: {
        title: "Coloque as opiniões dele ao lado de todos os outros modelos",
      },
    },
    openRouter: {
      meta: {
        title: "Alternativa à OpenRouter para chat: {{appName}}",
        description:
          "{{appName}} vs OpenRouter: app de chat pronto contra roteador de API para devs. Modelos sem censura, taxas, privacidade e API, com fontes.",
        keywords:
          "alternativa à OpenRouter, OpenRouter vs, análise da OpenRouter, preço da OpenRouter, taxas da OpenRouter, OpenRouter sem censura, modelos sem censura OpenRouter, app de chat OpenRouter, modelos grátis OpenRouter, API compatível com OpenAI, API de LLM sem censura, {{appName}} vs OpenRouter",
      },
      hero: {
        title: "{{appName}} vs OpenRouter",
        subtitle:
          "Um roteador para desenvolvedores com 477 modelos contra um app de chat com modelos sem censura embutidos. Taxas, filtros, privacidade e API.",
        readTime: "6 min de leitura",
      },
      intro: {
        lead: "A OpenRouter é a resposta padrão para uma chave de API e centenas de modelos. A gente mesmo usa. Mas ela é um roteador para desenvolvedores, não um app de chat, e a prateleira sem censura dela é magra. Se você veio atrás de uma alternativa à OpenRouter para conversar, esta é a comparação honesta.",
        p2: "Dados da OpenRouter tirados do FAQ, do guia de logging de provedores, dos termos, da documentação da API e da lista pública de modelos, conferidos em {{date}}. Os nossos são lidos ao vivo da nossa configuração.",
      },
      relation:
        "Somos clientes da OpenRouter: {{openRouterModels}} dos nossos modelos rodam pela API da OpenRouter, incluindo {{openRouterExamples}}. A gente soma o chat, a mídia e os provedores sem censura que ela não tem.",
      verdict:
        "Escolha a OpenRouter se você é desenvolvedor e quer uma chave para 477 modelos a preço de provedor, com fallback, chave própria e roteamento com retenção zero de dados, e traz sua própria interface. Escolha o {{appName}} se você quer um chat pronto com {{uncensored}} modelos sem censura, incluindo {{ownModel}} e versões abliteradas que a OpenRouter não lista, mais imagens, vídeo e música, e uma API quando precisar.",
      themPros: {
        a: "477 modelos na lista pública, sem margem sobre a inferência.",
        b: "Sem assinatura. Modelos grátis com 50 requisições por dia, 1,000 depois de comprar $10 em créditos.",
        c: "Sem log de prompts por padrão, roteamento com retenção zero de dados e chave própria grátis até $25,000 por mês.",
      },
      themCons: {
        a: "Taxa de 5.5% em compras de crédito no cartão, 5% em cripto.",
        b: "Poucos modelos sem censura: 17 ajustes de roleplay ou uncensored como Venice Uncensored, Hermes 4 e Magnum, e nenhuma versão abliterada.",
        c: "Sem foco em chat para o consumidor: a interface é por sua conta.",
      },
      usPros: {
        a: "Um chat pronto no navegador: sem chave, sem configuração, {{guestCredits}} créditos grátis por mês sem conta.",
        b: "{{uncensored}} modelos sem censura do Venice, NanoGPT, uncensored.ai, FreedomGPT e Gab AI, liberados por uma confirmação única de 18+.",
        c: "API compatível com OpenAI e Anthropic para chat, imagens, vídeo e fala no mesmo saldo.",
      },
      usCons: {
        a: "Catálogo menor: {{modelCount}} modelos de chat contra os 477 da OpenRouter.",
        b: "Nossa margem de {{markup}}% sobre o custo do provedor fica acima da taxa de 5.5% da OpenRouter, e não temos chave própria nem roteamento com retenção zero de dados.",
        c: "Feito primeiro como chat: menos controles de roteamento que um roteador dedicado.",
      },
      chooseThem: {
        a: "Você está construindo um app e quer uma chave para centenas de modelos.",
        b: "Você precisa de fallback entre provedores e controles de roteamento.",
        c: "Cada centavo por token conta e você tem sua própria interface.",
      },
      chooseUs: {
        a: "Você quer conversar, não construir: abra a página e digite.",
        b: "Você quer modelos sem censura que a OpenRouter não lista, como {{ownModel}}.",
        c: "Você quer chat, imagens, vídeo e música num saldo só, com uma API de bônus.",
      },
      both: "Usar os dois é normal: a OpenRouter no seu código, o {{appName}} como o chat onde você testa modelos sem censura lado a lado antes de integrar um.",
      switch: {
        title: "Vindo da OpenRouter",
        body: "Num app de chat: comece um chat anônimo e escolha um modelo, sem chave. No código: nossa API é compatível com OpenAI, então você troca a base URL e a chave e confere o ID do modelo na página dele.",
      },
      faq: {
        q1: {
          q: "Existe uma alternativa à OpenRouter com modelos sem censura?",
          a: "Sim. O {{appName}} tem {{uncensored}} modelos sem censura do Venice, NanoGPT, uncensored.ai, FreedomGPT e Gab AI num chat e numa API. Opções só de API com pesos abliterados incluem OpenUncensored, Refuseless e NEAR AI Cloud. A própria OpenRouter não lista nenhum modelo abliterado.",
        },
        q2: {
          q: "A OpenRouter permite conteúdo NSFW?",
          a: "Os termos exigem 18+ e ela verifica as entradas contra CSAM conhecido. Não há regra própria para conteúdo sexual: valem os termos de cada modelo, então se uma requisição passa depende do modelo e do provedor.",
        },
        q3: {
          q: "Quanto a OpenRouter cobra?",
          a: "Sem margem sobre a inferência: preço do provedor por token, mais uma taxa de 5.5% em compras de crédito no cartão, 5% em cripto. Não há assinatura. Modelos grátis permitem 50 requisições por dia, 1,000 depois que você compra $10 em créditos.",
        },
        q4: {
          q: "Posso usar meu código da OpenRouter com o {{appName}}?",
          a: "Sim, se ele usa o formato OpenAI: aponte para a nossa base URL com sua chave do {{appName}} e use nossos IDs de modelo. A API libera após qualquer plano (a partir de {{apiSubPrice}} por mês) ou uma compra de créditos.",
        },
      },
      cta: { title: "Converse com os modelos que a OpenRouter não tem" },
    },
  },
};
