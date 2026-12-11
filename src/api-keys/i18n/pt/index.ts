import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Conta",

  widget: {
    adminOverview:
      "Gerencie as chaves da sua conta. Consulte a documentação da API para conectar um app.",
    loadFailed: "Não foi possível carregar suas chaves de API",
    retry: "Tentar novamente",
    revokeNamed: "Revogar {{name}}",
    revokeConfirm: "Os apps que usam esta chave perdem o acesso na hora.",
    cancel: "Cancelar",
    upgradeTitle:
      "Todos os planos incluem acesso à API, a partir de {{subPrice}} por mês",
    upgradeBody:
      "Qualquer plano permite criar chaves de API. Créditos grátis e de bônus, por si só, não dão acesso.",
    upgradeCta: "Escolher plano com API",
    createInactiveHint: "Escolha um plano para criar chaves.",
    docsLink: "Consultar a documentação da API",
    back: "Voltar",
    loading: "Carregando chaves de API…",
    intro:
      "Acesse {{modelCount}} modelos pelo seu código ou pelo seu agente de programação. Use os formatos da OpenAI e da Anthropic. O uso consome seus créditos pelo mesmo preço do chat.",
    baseUrlTitle: "URL base",
    baseUrlHint: "SDKs da OpenAI, Codex, OpenCode, Continue, Aider e Cline.",
    anthropicBaseUrlTitle: "URL base da Anthropic",
    anthropicBaseUrlHint:
      "Claude Code e SDKs da Anthropic. Use a mesma URL sem /v1. Essas ferramentas acrescentam /v1/messages.",
    setupTitle: "Conectar uma ferramenta",
    setupKeyFilled:
      "Sua chave nova já está em todos os blocos. Copie, cole e execute. Quando você fechar o aviso, os blocos voltam a mostrar o valor de exemplo.",
    setupKeyMissing:
      "Os blocos mostram {{placeholder}}. Ao criar uma chave, ela aparece ali automaticamente.",
    copy: "Copiar",
    copied: "Copiado",
    keysTitle: "Suas chaves",
    empty: "Você ainda não tem chaves de API",
    emptyHint: "Crie uma chave para começar a fazer chamadas à API.",
    nameLabel: "Nome da chave",
    namePlaceholder: "Ex.: Claude Code no notebook",
    create: "Criar chave",
    creating: "Criando…",
    createFailed: "Não foi possível criar a chave. Tente novamente.",
    newKeyTitle: "Copie sua chave agora",
    newKeyHint:
      "Esta é a única vez que você verá a chave completa. Guardamos apenas o hash. Se você perder a chave, crie outra.",
    dismiss: "Já guardei a chave",
    lastUsed: "Último uso",
    neverUsed: "Nunca usada",
    created: "Criada",
    revoke: "Revogar",
    revoking: "Revogando…",
    revokeFailed: "Não foi possível revogar a chave. Tente novamente.",
    maskedKey: "{{prefix}}…",
    meta: "{{lastUsed}} · Criada em {{created}}",
    uncensoredLabel: "Permitir modelos sem censura nas minhas chaves",
    uncensoredHint:
      "Tenho 18 anos ou mais e aceito que modelos sem censura podem produzir conteúdo ofensivo, falso, perigoso, ilegal ou malicioso. Sou responsável por como uso esse conteúdo. Sem essa autorização, IDs de modelos sem censura retornam HTTP 403.",
    uncensoredFailed: "Não foi possível salvar. Tente novamente.",
    spendCapped: "Neste mês: {{spent}} de {{limit}} créditos",
    spendUncapped: "Neste mês: {{spent}} créditos · sem limite mensal",
    spendTotal: "{{total}} créditos desde a criação",
    spendResets: "Reinicia em {{date}}",
    spendCapReached:
      "Limite atingido. As chamadas retornam HTTP 402 até {{date}}.",
    limitSet: "Definir limite",
    limitEdit: "Editar limite",
    limitLabel: "Limite mensal em créditos",
    limitPlaceholder: "Sem limite",
    limitSave: "Salvar",
    limitSaving: "Salvando…",
    limitRemove: "Remover limite",
    limitFailed: "Não foi possível salvar o limite. Tente novamente.",
    limitHint:
      "Ao atingir o limite, as chamadas retornam HTTP 402. A contagem zera no dia 1º de cada mês (UTC). O saldo da conta continua sendo o limite máximo.",
    limitMoney: "{{money}} pelo preço do pacote",
    limitNamed: "Limite de gastos de {{name}}",
    createLimitLabel: "Limite mensal (opcional)",
    capNote:
      "Dê a cada app sua própria chave com um limite mensal. Se o app entrar em loop, as chamadas param quando a chave atinge o limite, antes de esgotar seu saldo.",
    billingNote:
      "A API não tem um limite fixo de requisições e conta com proteção contra abuso. Cada requisição consome créditos do seu saldo. Se os créditos acabarem, a API retorna HTTP 402. Todos os endpoints aceitam streaming.",
  },

  codingTools: {
    blocks: {
      oneCommand: "Um comando",
      config: "Configuração permanente",
      run: "Como iniciar",
      fields: "Configurações",
      check: "Verificar a chave",
      request: "Primeira requisição",
    },
    tested: "Testado com {{name}} {{version}}",
    anyModel:
      "Troque {{model}} por qualquer ID de GET /v1/models, como {{examples}}.",
    tools: {
      codex: {
        hint: "Cole o comando para usar o Codex com unbottled.ai. Para salvar a configuração, acrescente o bloco a ~/.codex/config.toml e inicie o Codex com --profile unbottled.",
      },
      claudeCode: {
        hint: "Cole o comando para usar o Claude Code com unbottled.ai. Para salvar a configuração, adicione os mesmos valores ao bloco env de ~/.claude/settings.json junto com os existentes. Remova as linhas de modelo para usar nossos modelos Claude com os nomes que o Claude Code já reconhece.",
      },
      opencode: {
        hint: "Salve como opencode.json no projeto ou em ~/.config/opencode/opencode.json para aplicar a todos os projetos. Adicione qualquer ID de modelo ao mapa models.",
      },
      continue: {
        hint: "O comando executa a CLI do Continue. A extensão do IDE lê ~/.continue/config.yaml. Adicione a mesma entrada de modelo nesse arquivo.",
      },
      aider: {
        hint: "Use um comando só. O Aider exige openai/ antes do ID do modelo. Como de costume, informe os arquivos a editar depois do comando.",
      },
      cline: {
        hint: "Use dois comandos na CLI do Cline. Salve o provedor uma vez e depois execute cline.",
      },
      openaiCompatible: {
        hint: "Use qualquer ferramenta ou SDK com um campo de URL base. Para ferramentas no formato da OpenAI, use a URL com /v1. No formato da Anthropic, use a URL sem /v1. A chave e os modelos são os mesmos.",
      },
      curl: {
        hint: "Confira se a chave funciona, liste todos os IDs de modelos disponíveis e envie sua primeira requisição.",
      },
    },
  },

  list: {
    title: "Chaves de API",
    titleShort: "Chaves de API",
    description:
      "Crie e revogue chaves de API. Veja suas chaves, as URLs base e as configurações prontas para ferramentas de programação.",
    tag: "API",
    response: {
      baseUrl: "URL base",
      isPaid: "Plano pago",
      keys: "Chaves",
      spendResetsAt: "Reinício dos limites de gastos",
      apiUnlock: "Status de desbloqueio da API",
    },
    success: {
      title: "Chaves de API carregadas",
      description: "Suas chaves de API estão disponíveis",
    },
  },

  create: {
    title: "Criar chave de API",
    titleShort: "Nova chave",
    description:
      "Crie uma chave de API compatível com clientes da OpenAI e da Anthropic. A chave completa aparece uma única vez.",
    tag: "API",
    form: {
      name: "Nome da chave",
      namePlaceholder: "Para que você vai usar esta chave?",
      monthlySpendLimit: "Limite mensal de gastos (créditos)",
      monthlySpendLimitDescription:
        "Opcional. Ao gastar esse valor no mês atual (UTC), as chamadas da chave passam a retornar HTTP 402. Deixe em branco para usar sem limite mensal.",
      acceptProviderPolicies:
        "Vou seguir as políticas de uso do fornecedor de cada modelo e não vou usar os resultados para treinar modelos concorrentes.",
      acceptProviderPoliciesDescription:
        "Obrigatório, defina como true. Confirma que você segue as políticas de uso de cada fornecedor e não usa os resultados para treinar modelos concorrentes.",
      acceptProviderPoliciesRequired:
        "Aceite as políticas de uso dos fornecedores de modelos para criar uma chave.",
      providerPoliciesLink: "Ler os termos",
    },
    response: {
      key: "Chave de API (exibida uma vez)",
      id: "ID da chave",
      keyPrefix: "Prefixo da chave",
    },
    success: {
      title: "Chave criada",
      description: "Copie a chave agora. Ela aparece uma única vez.",
    },
    errors: {
      limit: "Você já tem {{max}} chaves ativas. Revogue uma primeiro.",
      paidRequired:
        "Qualquer compra dá acesso a chaves de API, a partir de {{subPrice}} por mês. Créditos concedidos pela nossa equipe também dão acesso. Ative em {{url}}.",
    },
  },

  revoke: {
    title: "Revogar chave de API",
    titleShort: "Revogar",
    description:
      "Desative uma chave de API de forma permanente. As chamadas com essa chave param de funcionar na hora.",
    tag: "API",
    response: {
      message:
        "Chave revogada. As chamadas com essa chave já pararam de funcionar.",
    },
    success: {
      title: "Chave revogada",
      description: "A chave de API não pode mais ser usada",
    },
    errors: {
      notFound: {
        detail: "Sua conta não tem uma chave ativa com esse ID.",
      },
    },
  },

  limit: {
    title: "Definir limite de gastos da chave de API",
    titleShort: "Limite de gastos",
    description:
      "Defina ou remova o limite mensal de créditos da chave. Ao atingir o limite, as chamadas retornam HTTP 402 até o dia 1º do mês seguinte (UTC).",
    tag: "API",
    form: {
      id: "ID da chave",
      idDescription: "Chave à qual o limite se aplica",
      monthlySpendLimit: "Limite mensal (créditos)",
      monthlySpendLimitDescription:
        "Créditos por mês em UTC. Envie null para remover o limite.",
    },
    response: {
      message: "Resultado",
      set: "Limite de gastos salvo.",
      cleared:
        "Limite mensal removido. A chave pode gastar até o saldo disponível.",
    },
    success: {
      title: "Limite de gastos salvo",
      description: "O limite mensal da chave foi atualizado",
    },
    errors: {
      notFound: {
        detail: "Sua conta não tem uma chave ativa com esse ID.",
      },
    },
  },

  errors: {
    validation: {
      title: "Erro de validação",
      description: "Solicitação inválida",
    },
    unauthorized: {
      title: "Acesso não autorizado",
      description: "Autenticação obrigatória",
    },
    server: {
      title: "Erro no servidor",
      description: "Erro interno do servidor",
      detail: "A solicitação da chave de API falhou ({{error}})",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu um erro desconhecido",
    },
    network: {
      title: "Erro de conexão",
      description: "Ocorreu um erro de rede",
    },
    forbidden: { title: "Acesso negado", description: "Acesso negado" },
    notFound: {
      title: "Não encontrado",
      description: "Chave de API não encontrada",
    },
    conflict: {
      title: "Conflito",
      description: "A solicitação entrou em conflito com o estado atual",
    },
  },
};
