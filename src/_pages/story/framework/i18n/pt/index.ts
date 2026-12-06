import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Framework IA sem censura: API, MCP, self-host | next-vibe",
    description:
      "Stack de IA sem censura para auto-hospedar: API compatível com OpenAI e Anthropic, servidor MCP nativo e um endpoint TypeScript para web, CLI, mobile e IA.",
    category: "Desenvolvedores",
    imageAlt: "unbottled.ai para desenvolvedores: API, MCP e self-hosting",
    keywords:
      "API de IA sem censura, API compatível com OpenAI, API compatível com Anthropic, API de modelo abliterado, API UncensoredLM, servidor MCP, IA self-hosted, next-vibe",
  },
  hero: {
    eyebrow: "Para desenvolvedores",
    title: "Um definition.ts.",
    titleAccent: "Todas as superfícies.",
    subtitle:
      "O next-vibe é o framework TypeScript open source por trás do {{appName}}. Chat de IA, contabilidade, PDV, estoque e CRM rodam nele. Um endpoint vira interface web, comando de CLI, ferramenta MCP e ferramenta de IA. Sem código de cola.",
    ctaFramework: "Ver o código-fonte",
    ctaKeys: "Usar a API",
    stats: {
      endpoints: "endpoints tipados no repositório",
      surfaces: "superfícies a partir de uma definição",
      languages: "idiomas integrados",
      models: "modelos de chat, uma chave de API",
    },
  },
  paths: {
    api: {
      label: "Chame a API",
      title: "Chame {{modelCount}} modelos com uma chave",
      body: "Seu código OpenAI ou Anthropic, nossa URL base. Modelos mainstream e sem censura numa chave só.",
      link: "Início rápido",
    },
    selfHost: {
      label: "Self-hosting",
      title: "Rode a plataforma inteira",
      body: "Chat, contabilidade, PDV, estoque, CRM. Clone, instale, rode.",
      link: "Instalar",
    },
    framework: {
      label: "Construa em cima",
      title: "Uma definição, todas as superfícies",
      body: "Escreva um endpoint uma vez. Ganhe interface web, comando de CLI, ferramenta MCP, ferramenta de IA e mais.",
      link: "Ver o padrão",
    },
  },
  modules: {
    eyebrow: "No repositório",
    title: "Produtos inteiros, mesmo padrão.",
    intro:
      "Contabilidade, faturamento, CRM e mensagens seguem o mesmo padrão do formulário de contato acima. Cada endpoint é um comando de CLI, uma ferramenta MCP e uma ferramenta de IA, a não ser que a definição desative. Abra qualquer pasta: definition, repository, route.",
    endpoints: "{{count}} endpoints",
    business: "Rode sua empresa nele",
    source: "Ver os módulos no GitHub",
    tryLine: "Mesmo padrão, comandos reais",
    items: {
      accounting: "Contabilidade de partidas dobradas",
      documents: "Faturas, contas a pagar, orçamentos",
      purchasing: "Compras",
      pos: "Ponto de venda",
      inventory: "Estoque",
      crm: "CRM e leads",
      newsletter: "Newsletter",
      messaging: "Caixa de entrada e mensagens",
    },
  },
  quickstart: {
    eyebrow: "Início rápido",
    title: "Primeira resposta em três passos.",
    intro:
      "A API fala OpenAI Chat Completions e Responses, e Anthropic Messages. Seu código roda aqui com três mudanças: a URL base, a chave e um ID de modelo de `GET /v1/models`.",
    step1: {
      title: "Assine um plano e crie uma chave",
      description:
        "A API vem com qualquer plano a partir de {{subPrice}} por mês. Depois abra Chaves de API, dê um nome à chave e copie. Ela só aparece uma vez.",
      ctaPlans: "Ver planos",
      ctaKeys: "Abrir chaves de API",
    },
    step2: {
      title: "Aponte seu cliente para nós",
      description:
        "Clientes OpenAI usam a primeira URL. Claude Code e os SDKs da Anthropic usam a segunda.",
      baseUrl: "URL base OpenAI",
      baseUrlNote:
        "Qualquer locale funciona no caminho. Ele só muda o idioma das mensagens de erro.",
      anthropicBaseUrl: "URL base Anthropic",
      anthropicNote:
        "Sem `/v1` no final: os clientes Anthropic adicionam `/v1/messages` sozinhos.",
    },
    step3: {
      title: "Envie uma requisição",
      description:
        "Coloque sua chave e rode. `{{model}}` é um ID de modelo. `GET /v1/models` lista todos os IDs que sua chave pode chamar.",
      response: "Exemplo de resposta",
    },
    agents: {
      title: "Agentes de código funcionam de cara",
      body: "Configurações testadas, é só copiar e colar:",
      link: "Configurações de agentes de código",
    },
    reference: "Referência completa da API",
  },
  pricing: {
    eyebrow: "Preços",
    title: "A API exige um plano. Você paga por chamada, em créditos.",
    intro:
      "Mesmas tarifas do app de chat. Sem taxa extra de API, sem cobrança por assento, um saldo só.",
    unlockTitle: "Dá acesso à API",
    unlockPlan: "Qualquer plano, a partir de {{subPrice}} por mês",
    unlockGrant:
      "Créditos concedidos pela nossa equipe, como créditos de tester",
    neverTitle: "Nunca dá acesso à API",
    never:
      "O plano grátis: cota mensal, bônus de cadastro e de newsletter, ganhos de indicação. Sem plano ou créditos concedidos, toda chamada `/v1` responde 402 `paid_plan_required`.",
    billTitle: "Como uma chamada é cobrada",
    bill: "Custo do provedor mais a nossa margem, em créditos. `GET /v1/models` lista os créditos de cada modelo por milhão de tokens de entrada e de saída. Toda resposta informa `usage.credits_charged`; streams também, com `stream_options.include_usage`.",
    topup:
      "Precisa de mais? Assinantes recarregam com pacotes de créditos a partir de {{packPrice}}. Créditos de pacote nunca expiram.",
    facts: {
      credit: "1 crédito = 1 centavo de dólar",
      rate: "Sem limite fixo de requisições (cobrança por requisição)",
      keys: "Até {{maxKeys}} chaves por conta",
      preflight: "Créditos insuficientes: 402 antes de qualquer execução",
    },
    modelsTitle: "Todo preço vem da própria API",
    modelsResponse: "Exemplo de resposta",
  },
  uncensored: {
    eyebrow: "Modelos sem censura",
    title: "Dois tipos de IA sem censura. Os dois na API.",
    intro:
      "A maior parte da IA sem censura é um modelo mainstream com as recusas cortadas ou removidas no treino. Rodamos esses e mais um treinado de outro jeito desde o início. Escolha a cada requisição pelo ID do modelo.",
    abliterated: {
      label: "Abliterados e fine-tunes",
      title: "Modelos mainstream que param de fugir da pergunta",
      body: "Recusas cortadas dos pesos ou removidas no treino. Mesmo conhecimento, respostas diretas.",
    },
    worldview: {
      label: "Realmente sem censura",
      title: "Um modelo com visão de mundo própria",
      body: "O {{model}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    },
    more: "+{{count}} outros",
    consent:
      "Confirme 18+ uma vez na página de chaves de API. Até lá, os modelos sem censura respondem 403 `uncensored_consent_required` e nada é cobrado.",
    allModels: "Todos os modelos sem censura",
    catalog: "Ver o catálogo de modelos",
  },
  mcp: {
    eyebrow: "MCP e CLI",
    title: "Seu agente já conhece seu app.",
    intro:
      "`bun i` grava a configuração MCP para Claude Code, Cursor, VS Code, OpenCode e Codex. Abra o repositório no seu agente e as ferramentas já estão lá.",
    points: {
      stdio: "MCP via stdio. Sem servidor extra, sem porta.",
      roles:
        "Mesmos papéis e validação da interface web. Os modelos só alcançam o que o seu papel permite.",
      connect:
        "Conecte a instalação à sua conta {{appName}} e os agentes dela rodam nos nossos modelos.",
      help: "Todo comando se documenta sozinho: `vibe <command> --help`.",
    },
    configNote:
      "A entrada `atlas` que o `bun i` grava, resumida. O arquivo real também tem um servidor `hermes` e usa o caminho do seu clone.",
  },
  selfHost: {
    eyebrow: "Self-hosting",
    title: "Rode tudo você mesmo.",
    intro:
      "A plataforma por trás do {{appName}} é open source. Baixe o instalador ou clone, instale e rode. Sem Docker, sem arquivos de configuração.",
    terminal: "Terminal",
    db: "Postgres embutido (PGlite) por padrão. Aponte `DATABASE_URL` para o seu próprio Postgres quando ele não der mais conta.",
    guide: "Guia de self-hosting",
    github: "Código no GitHub",
  },
  framework: {
    eyebrow: "O framework",
    title: "Acompanhe um endpoint.",
    intro:
      "O formulário de contato deste repositório, resumido mas real. Uma definição vira interface web, comando de CLI, ferramenta MCP, tela nativa, ferramenta de IA e cron job.",
    tabAdd: "Adicione o seu",
    call: {
      title: "Chame",
      cli: "CLI",
      mcp: "MCP",
      ai: "Ferramenta de IA",
      cron: "Cron",
    },
    becomes: "O formulário de contato vira",
    more: "Mais {{count}} superfícies",
    source: "Código completo no GitHub",
    live: "Ao vivo no fim da página",
    docs: "Documentação dos padrões no GitHub",
    deleteLine:
      "Um recurso é uma pasta. Apague, rode `vibe gen` e ele some de todas as superfícies de uma vez.",
    moreSurfaces: {
      webApi: "API REST",
      websocket: "Eventos WebSocket",
      adminPanel: "Painel de administração",
      vibeFrame: "Widget incorporável",
    },
    surfaces: {
      web: {
        title: "Interface web",
        body: "O formulário no fim desta página. Campos, validação e o alerta de sucesso vêm da definição.",
      },
      cli: {
        title: "Comando de CLI",
        body: "`vibe contact-form`, uma flag por campo, texto de ajuda incluído.",
      },
      mcp: {
        title: "Ferramenta MCP",
        body: "Agentes acessam via `vibe mcp` pela ferramenta `execute-tool`. Schema de entrada direto do Zod.",
      },
      ai: {
        title: "Ferramenta de IA",
        body: "Os modelos podem chamar. `requiresConfirmation` faz o usuário aprovar antes.",
      },
      native: {
        title: "Tela nativa",
        body: "O app Expo renderiza o mesmo widget com inputs nativos. Beta.",
      },
      cron: {
        title: "Cron job",
        body: "Qualquer endpoint roda em agendamento. Mesmo handler, sem segundo caminho de código.",
      },
    },
    maturity: {
      stable: {
        title: "Em produção",
        body: "O {{appName}} roda nesta base de código: web, CLI, MCP, ferramentas de IA, cron, tempo real, pagamentos.",
      },
      beta: {
        title: "Beta",
        body: "Telas React Native, sincronização entre instâncias e skills remotas funcionam, com arestas.",
      },
      churn: {
        title: "Espere mudanças",
        body: "Um time só, andando rápido. Ainda sem semver, e a documentação fica atrás do código. Fixe um commit ou faça um fork.",
      },
    },
  },
  faq: {
    title: "Perguntas de desenvolvedores",
    free: {
      q: "Existe um plano grátis da API?",
      a: "Não. A API é liberada com qualquer plano, a partir de {{subPrice}} por mês, ou com créditos concedidos pela nossa equipe. A cota grátis do chat não libera a API.",
    },
    sdks: {
      q: "Quais SDKs e ferramentas funcionam?",
      a: "Os SDKs oficiais da OpenAI e da Anthropic, qualquer biblioteca compatível com OpenAI e agentes de código como Claude Code, Codex CLI, OpenCode, Aider, Cline e Continue. Troque a URL base e a chave.",
    },
    uncensored: {
      q: "Posso chamar modelos sem censura pela API?",
      a: "Sim. Confirme uma vez na página de chaves de API que você tem 18 anos ou mais e chame como qualquer outro modelo. Modelos abliterados e o UncensoredLM usam os mesmos endpoints.",
    },
    media: {
      q: "Imagens, voz, vídeo e música também?",
      a: "Mesma chave. `/v1/images`, `/v1/audio`, `/v1/videos` e `/v1/music` seguem os formatos da OpenAI quando existem. A referência da API cobre todos os endpoints.",
    },
    limits: {
      q: "Quais são os limites de requisições?",
      a: "Sem limite fixo. O uso é cobrado por requisição dos seus créditos, com uma proteção generosa contra abuso (travas para picos altos e streams simultâneos). Respostas 429 dos provedores passam adiante com o header `Retry-After`. Planeja um volume muito alto? Use o formulário de contato abaixo.",
    },
    selfHost: {
      q: "Hospedar por conta própria é grátis?",
      a: "Sim. O código é open source: MIT para o app, GPL v3 para o framework. Use suas próprias chaves de provedor ou conecte a instalação à sua conta {{appName}} e pague pelo que usar.",
    },
  },
  contact: {
    eyebrow: "O endpoint, ao vivo",
    title: "Dúvidas ou vai construir algo grande?",
    description:
      "Configuração, integrações personalizadas, revisão de arquitetura. Quem responde é o time que construiu. Este formulário é o endpoint de contato da seção do framework.",
  },
  code: {
    copy: "Copiar",
    copied: "Copiado",
    wrap: "Quebrar linhas",
    anthropic: "Anthropic",
  },
};
