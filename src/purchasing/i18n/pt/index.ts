import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  reverseChargeServices:
    "Autoliquidar o IVA alemão à taxa normal pelos serviços deste fornecedor",
  category: "Compras",
  orderAction: {
    backToOrder: "Voltar ao pedido",
    keepOrder: "Manter pedido",
    openOrder: "Abrir pedido",
    expected: "Previsto",
    total: "Total do pedido",
    notAvailable: "Indisponível para este pedido",
  },
  tags: {
    purchasing: "Compras",
    vendor: "Fornecedor",
    order: "Pedido de compra",
    receipt: "Recebimento",
    create: "Criar",
    list: "Listar",
    get: "Consultar",
    update: "Atualizar",
    deactivate: "Desativar",
    send: "Enviar",
    confirm: "Confirmar",
    receive: "Receber",
    cancel: "Cancelar",
    convertToBill: "Converter em conta a pagar",
    addLine: "Adicionar item",
    removeLine: "Remover item",
  },
  endpointCategories: {
    purchasing: "Compras",
    vendors: "Fornecedores",
    purchaseOrders: "Pedidos de compra",
    purchasingOrders: "Pedidos de compra",
    purchasingVendors: "Fornecedores",
  },
  enums: {
    poStatus: {
      draft: "Rascunho",
      sent: "Enviado",
      confirmed: "Confirmado",
      partiallyReceived: "Recebido em parte",
      received: "Recebido",
      billed: "Conta a pagar gerada",
      cancelled: "Cancelado",
    },
  },

  // Vendor create
  vendorCreate: {
    post: {
      title: "Cadastrar fornecedor",
      titleShort: "Cadastrar fornecedor",
      description: "Cadastre um fornecedor para sua empresa.",
      widget: {
        back: "Voltar",
        viewVendor: "Abrir cadastro do fornecedor",
        createAnother: "Cadastrar outro",
        subtitle:
          "Cadastre o fornecedor uma vez e selecione pelo nome nos pedidos de compra e nas contas a pagar.",
        cancel: "Cancelar",
        allVendors: "Todos os fornecedores",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira todos os campos e tente de novo",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para cadastrar fornecedores",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você precisa ter pelo menos o perfil de membro",
        },
        conflict: {
          title: "Código já cadastrado",
          description: "Já existe um fornecedor com esse código",
        },
        server: {
          title: "Erro no servidor",
          description:
            "Não foi possível cadastrar o fornecedor. Tente de novo.",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Empresa não encontrada",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Fornecedor cadastrado",
        description: "O cadastro do fornecedor foi concluído",
      },
      response: {
        id: "ID do fornecedor",
        name: "Nome",
        code: "Código",
        email: "E-mail",
        isActive: "Ativo",
        createdAt: "Data de criação",
      },
    },
    companyId: {
      label: "Empresa",
      description: "Empresa à qual o fornecedor está vinculado",
      placeholder: "UUID da empresa",
    },
    name: {
      label: "Nome do fornecedor",
      description: "Razão social do fornecedor",
      placeholder: "Acme GmbH",
    },
    code: {
      label: "Código",
      description: "Código interno curto (opcional)",
      placeholder: "ACM-001",
    },
    email: {
      label: "E-mail",
      description: "E-mail de contato do fornecedor",
      placeholder: "orders@acme.com",
    },
    phone: {
      label: "Telefone",
      description: "Telefone de contato do fornecedor",
      placeholder: "+49 30 12345678",
    },
    website: {
      label: "Site",
      description: "Site do fornecedor",
      placeholder: "https://acme.com",
    },
    vatNumber: {
      label: "Número de IVA",
      description: "Número de registro do fornecedor para fins de IVA",
      placeholder: "DE123456789",
    },
    taxId: {
      label: "Identificação fiscal",
      description: "Número de identificação fiscal do fornecedor",
      placeholder: "12345678",
    },
    addressLine1: {
      label: "Endereço, linha 1",
      description: "Rua e número",
      placeholder: "123 Main Street",
    },
    addressLine2: {
      label: "Endereço, linha 2",
      description: "Sala, andar ou outro complemento",
      placeholder: "2º andar",
    },
    city: { label: "Cidade", description: "Cidade", placeholder: "Berlim" },
    region: {
      label: "Região ou estado",
      description: "Região ou estado",
      placeholder: "Berlim",
    },
    postalCode: {
      label: "Código postal",
      description: "CEP ou código postal",
      placeholder: "10115",
    },
    country: {
      label: "País",
      description: "Código do país (ISO 3166-1 alpha-2)",
      placeholder: "DE",
    },
    defaultCurrency: {
      label: "Moeda padrão",
      description: "Moeda dos pedidos de compra para este fornecedor",
      placeholder: "EUR",
    },
    defaultPaymentTermsDays: {
      label: "Prazo de pagamento (dias)",
      description: "Prazo padrão de pagamento em dias",
      placeholder: "30",
    },
    notes: {
      label: "Observações",
      description: "Observações internas sobre este fornecedor",
      placeholder: "Fornecedor preferencial de eletrônicos",
    },
  },

  // Vendor list
  vendorList: {
    get: {
      title: "Fornecedores",
      titleShort: "Fornecedores",
      description: "Liste os fornecedores de uma empresa.",
      widget: {
        back: "Voltar",
        active: "Ativo",
        inactive: "Inativo",
        total: "no total",
        createVendor: "Novo fornecedor",
        empty: "Nenhum fornecedor cadastrado",
        vatLabel: "IVA",
        vatPrefix: "IVA:",
        paymentTerms: "Pagamento em {{days}} dias",
        paymentTermsPrefix: "Prazo de",
        paymentTermsSuffix: "d",
        loading: "Carregando…",
        subtitle:
          "Consulte os prazos e os contatos de quem fornece para sua empresa.",
        filterAll: "Todos",
        statusFilter: "Status do fornecedor",
        search: "Busque por nome, código, e-mail ou número de IVA",
        colVendor: "Fornecedor",
        colContact: "E-mail",
        colCurrency: "Moeda",
        colStatus: "Status",
        emptyHint:
          "Cadastre seus fornecedores para selecionar pelo nome ao criar pedidos de compra e contas a pagar.",
        noMatch: "Nenhum fornecedor corresponde a este filtro",
        clearFilters: "Limpar filtros",
        count: "{{shown}} de {{total}} fornecedores",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira os campos obrigatórios",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para listar fornecedores",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a esta empresa",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível listar os fornecedores",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Empresa não encontrada",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Fornecedores carregados",
        description: "A lista de fornecedores está disponível",
      },
      response: {
        id: "ID do fornecedor",
        name: "Nome",
        code: "Código",
        email: "E-mail",
        vatNumber: "IVA",
        defaultCurrency: "Moeda",
        defaultPaymentTermsDays: "Prazo de pagamento",
        isActive: "Ativo",
        createdAt: "Data de criação",
      },
    },
    companyId: {
      label: "Empresa",
      description: "Empresa cujos fornecedores você quer consultar",
    },
  },

  // Vendor get
  vendorGet: {
    get: {
      title: "Consultar fornecedor",
      titleShort: "Dados do fornecedor",
      description: "Consulte o cadastro completo de um fornecedor.",
      widget: {
        companyName: "Empresa",
        orderCount: "Pedidos de compra",
        receivingCount: "Aguardando recebimento",
        details: "Dados do fornecedor",
        related: "Ações do fornecedor",
        backToList: "Fornecedores",
        back: "Voltar",
        edit: "Editar fornecedor",
        createOrder: "Novo pedido de compra",
        viewOrders: "Ver pedidos",
        deactivate: "Desativar",
        select: "Selecionar fornecedor",
        paymentTerms: "Prazo de pagamento",
        dueOnReceipt: "Pagamento no recebimento",
        netDays: "Pagamento em {{days}} dias",
        address: "Endereço",
        deactivateTitle: "Desativar {{name}}?",
        deactivateMessage:
          "Você não poderá fazer novos pedidos a este fornecedor. Os pedidos de compra e as contas a pagar já registrados continuam valendo.",
        deactivateFailed: "Não foi possível desativar o fornecedor",
        loadFailed: "Não foi possível carregar os dados deste fornecedor",
        retry: "Tentar de novo",
        loading: "Carregando dados do fornecedor",
      },
      vendorId: {
        label: "ID do fornecedor",
        description: "Fornecedor a consultar",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do fornecedor inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para consultar fornecedores",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este fornecedor",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível carregar os dados do fornecedor",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Fornecedor não encontrado",
          description: "O fornecedor não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Fornecedor carregado",
        description: "Os dados do fornecedor estão disponíveis",
      },
      response: {
        id: "ID do fornecedor",
        companyId: "ID da empresa",
        name: "Nome",
        code: "Código",
        email: "E-mail",
        phone: "Telefone",
        website: "Site",
        vatNumber: "Número de IVA",
        taxId: "Identificação fiscal",
        addressLine1: "Endereço",
        addressLine2: "Endereço, linha 2",
        city: "Cidade",
        region: "Região",
        postalCode: "Código postal",
        country: "País",
        defaultCurrency: "Moeda",
        defaultPaymentTermsDays: "Prazo de pagamento (dias)",
        isActive: "Ativo",
        notes: "Observações",
        createdAt: "Data de criação",
        updatedAt: "Última atualização",
      },
    },
  },

  // Vendor update
  vendorUpdate: {
    patch: {
      title: "Atualizar fornecedor",
      titleShort: "Atualizar fornecedor",
      description: "Atualize o cadastro do fornecedor.",
      isActive: {
        label: "Ativo",
        description:
          "Você pode selecionar fornecedores ativos nos novos pedidos de compra.",
      },
      widget: {
        backToVendor: "Voltar ao fornecedor",
        viewVendor: "Ver fornecedor",
        sectionStatus: "Status",
        title: "Editar fornecedor",
        cancel: "Cancelar",
        save: "Salvar alterações",
        sectionCompany: "Dados da empresa e fiscais",
        sectionContact: "Contato",
        sectionAddress: "Endereço",
        sectionTerms: "Condições de compra",
      },
      vendorId: {
        label: "ID do fornecedor",
        description: "Fornecedor a atualizar",
      },
      name: {
        label: "Nome do fornecedor",
        description: "Razão social do fornecedor",
        placeholder: "Acme GmbH",
      },
      code: {
        label: "Código",
        description: "Código interno curto",
        placeholder: "ACM-001",
      },
      email: {
        label: "E-mail",
        description: "E-mail de contato do fornecedor",
        placeholder: "orders@acme.com",
      },
      phone: {
        label: "Telefone",
        description: "Telefone de contato do fornecedor",
        placeholder: "+49 30 12345678",
      },
      website: {
        label: "Site",
        description: "Site do fornecedor",
        placeholder: "https://acme.com",
      },
      vatNumber: {
        label: "Número de IVA",
        description: "Número de registro do fornecedor para fins de IVA",
        placeholder: "DE123456789",
      },
      taxId: {
        label: "Identificação fiscal",
        description: "Número de identificação fiscal",
        placeholder: "12345678",
      },
      addressLine1: {
        label: "Endereço, linha 1",
        description: "Rua e número",
        placeholder: "123 Main Street",
      },
      addressLine2: {
        label: "Endereço, linha 2",
        description: "Sala, andar ou outro complemento",
        placeholder: "2º andar",
      },
      city: { label: "Cidade", description: "Cidade", placeholder: "Berlim" },
      region: {
        label: "Região ou estado",
        description: "Região ou estado",
        placeholder: "Berlim",
      },
      postalCode: {
        label: "Código postal",
        description: "CEP ou código postal",
        placeholder: "10115",
      },
      country: {
        label: "País",
        description: "Código do país (ISO 3166-1 alpha-2)",
        placeholder: "DE",
      },
      defaultCurrency: {
        label: "Moeda padrão",
        description: "Moeda dos pedidos de compra para este fornecedor",
        placeholder: "EUR",
      },
      defaultPaymentTermsDays: {
        label: "Prazo de pagamento (dias)",
        description: "Prazo padrão de pagamento em dias",
        placeholder: "30",
      },
      notes: {
        label: "Observações",
        description: "Observações internas sobre este fornecedor",
        placeholder: "Fornecedor preferencial",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira os campos obrigatórios",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para atualizar fornecedores",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este fornecedor",
        },
        conflict: {
          title: "Conflito de código",
          description: "Outro fornecedor já usa esse código",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível atualizar o fornecedor",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Fornecedor não encontrado",
          description: "O fornecedor não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Fornecedor atualizado",
        description: "As alterações no cadastro foram salvas",
      },
      response: {
        id: "ID do fornecedor",
        name: "Nome",
        isActive: "Ativo",
        updatedAt: "Última atualização",
      },
    },
  },

  // Vendor deactivate
  vendorDeactivate: {
    post: {
      title: "Desativar fornecedor",
      titleShort: "Desativar",
      description:
        "Desative o fornecedor sem alterar os pedidos de compra já registrados.",
      vendorId: {
        label: "ID do fornecedor",
        description: "Fornecedor a desativar",
      },
      widget: {
        warning:
          "O fornecedor deixará de aparecer nas opções de novos pedidos de compra. Os pedidos, recebimentos e contas a pagar já registrados continuam valendo. Você pode reativar o cadastro em Editar fornecedor.",
        backToList: "Voltar à lista de fornecedores",
        backToVendor: "Voltar ao fornecedor",
        subtitle: "Bloqueie novos pedidos a este fornecedor.",
        cancel: "Cancelar",
        openVendor: "Abrir cadastro do fornecedor",
        alreadyInactive: "Este fornecedor já está inativo",
        reactivateHint:
          "Para voltar a comprar desse fornecedor, abra o cadastro, selecione Editar fornecedor e reative-o.",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do fornecedor inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para desativar fornecedores",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este fornecedor",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível desativar o fornecedor",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Fornecedor não encontrado",
          description: "O fornecedor não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Fornecedor desativado",
        description: "O fornecedor agora está inativo",
      },
      response: {
        id: "ID do fornecedor",
        isActive: "Ativo",
      },
    },
  },

  // PO create
  orderCreate: {
    post: {
      title: "Criar pedido de compra",
      titleShort: "Criar pedido",
      description: "Crie um rascunho de pedido de compra.",
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira todos os campos e tente de novo",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para criar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você precisa ter pelo menos o perfil de membro",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description:
            "Não foi possível criar o pedido de compra. Tente de novo.",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Fornecedor ou empresa não encontrados",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra criado",
        description: "O pedido de compra foi salvo como rascunho",
      },
      widget: {
        browseVendors: "Ver fornecedores",
        browseWarehouses: "Ver depósitos",
        viewOrder: "Abrir pedido de compra",
        backToList: "Voltar à lista",
        subtitle:
          "Escolha o fornecedor e o destino da mercadoria. Você adiciona os itens na próxima tela.",
        cancel: "Cancelar",
        nextStep:
          "O rascunho está pronto. Adicione os itens e depois marque o pedido como enviado.",
        sectionSupplier: "Fornecedor",
        sectionDelivery: "Entrega",
      },
      response: {
        id: "ID do pedido de compra",
        poNumber: "Número do pedido de compra",
        status: "Status",
        subtotal: "Subtotal",
        taxAmount: "Imposto",
        total: "Total",
        createdAt: "Data de criação",
      },
    },
    companyId: {
      label: "Empresa",
      description: "Empresa que emite o pedido de compra",
      placeholder: "UUID da empresa",
    },
    vendorId: {
      label: "Fornecedor",
      description: "Fornecedor a quem se destina o pedido de compra",
      placeholder: "UUID do fornecedor",
    },
    currency: {
      label: "Moeda",
      description: "Moeda do pedido de compra",
      placeholder: "EUR",
    },
    expectedDeliveryDate: {
      label: "Previsão de entrega",
      description: "Data prevista de entrega (opcional)",
      placeholder: "2024-03-01",
    },
    deliveryWarehouseId: {
      label: "Depósito de destino",
      description: "Depósito que receberá a mercadoria (opcional)",
      placeholder: "UUID do depósito",
    },
    notes: {
      label: "Observações",
      description: "Observações internas sobre o pedido de compra",
      placeholder: "Pedido urgente",
    },
    lines: {
      label: "Itens do pedido",
      description: "Produtos e quantidades a pedir",
    },
    lineDescription: {
      label: "Descrição",
      description: "Descrição do item",
      placeholder: "Cadeiras de escritório",
    },
    lineProductId: {
      label: "ID do produto",
      description: "Produto do catálogo (opcional)",
      placeholder: "UUID do produto",
    },
    lineQuantity: {
      label: "Quantidade",
      description: "Número de unidades",
      placeholder: "10",
    },
    lineUnitPrice: {
      label: "Preço unitário",
      description: "Preço por unidade",
      placeholder: "99.00",
    },
    lineTaxRate: {
      label: "Alíquota",
      description: "Alíquota em formato decimal (ex.: 0.19 = 19%)",
      placeholder: "0.19",
    },
    lineSortOrder: {
      label: "Ordem de exibição",
      description: "Posição do item na lista",
      placeholder: "0",
    },
  },

  // PO list
  orderList: {
    get: {
      title: "Pedidos de compra",
      titleShort: "Pedidos",
      description:
        "Liste os pedidos de compra de uma empresa. Você pode filtrar por status.",
      widget: {
        newOrder: "Novo pedido de compra",
        empty: "Nenhum pedido de compra encontrado.",
        statusAll: "Todos",
        orders: "pedidos de compra",
        order: "pedido de compra",
        colPoVendor: "Pedido de compra / fornecedor",
        colDate: "Data",
        colAmount: "Valor",
        colStatus: "Status",
        deliveryArrow: "→",
        overdue: "em atraso",
        readyToBill: "Recebido, pronto para gerar a conta a pagar",
        openAttentionOrder: "Abrir pedido {{reference}}",
        attentionCount: "Pedidos que precisam de atenção: {{count}}",
        actionNeeded: "pedidos de compra precisam de atenção",
        back: "Voltar",
        loading: "Carregando…",
      },
      companyId: {
        label: "Empresa",
        description: "Empresa cujos pedidos de compra você quer consultar",
      },
      status: {
        label: "Filtro por status",
        description: "Filtre pelo status do pedido de compra (opcional)",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira os campos obrigatórios",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para listar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a esta empresa",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível listar os pedidos de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Empresa não encontrada",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedidos de compra carregados",
        description: "A lista de pedidos de compra está disponível",
      },
      response: {
        id: "ID do pedido de compra",
        poNumber: "Número do pedido de compra",
        vendorId: "Fornecedor",
        vendorName: "Fornecedor",
        status: "Status",
        currency: "Moeda",
        total: "Total",
        expectedDeliveryDate: "Previsão de entrega",
        createdAt: "Data de criação",
      },
    },
  },

  // PO get
  orderGet: {
    get: {
      title: "Consultar pedido de compra",
      titleShort: "Detalhes do pedido",
      description:
        "Consulte o pedido de compra com todos os itens e o histórico de recebimentos.",
      widget: {
        precision:
          "O cálculo do total de cada item usa o preço unitário original do fornecedor, antes do arredondamento na tela.",
        back: "Voltar",
        send: "Marcar como enviado",
        confirm: "Marcar como confirmado",
        receive: "Registrar recebimento",
        convertToBill: "Converter em conta a pagar",
        viewBill: "Ver conta a pagar",
        addLine: "+ Adicionar item",
        cancel: "Cancelar pedido",
        edit: "Editar",
        select: "Selecionar pedido de compra",
        linesHeader: "Itens do pedido",
        receiptsHeader: "Histórico de recebimentos",
        noLines: "Nenhum item.",
        noReceipts: "Nenhum recebimento registrado.",
        colDescription: "Descrição",
        colQtyPrice: "Qtd. × preço",
        colLineTotal: "Total",
        delivery: "Previsão de entrega:",
        overdue: "(em atraso)",
        received: "recebidos",
        billCreated: "Este pedido de compra gerou uma conta a pagar.",
        vendorLabel: "Fornecedor:",
      },
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a consultar",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do pedido de compra inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para consultar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível carregar o pedido de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra carregado",
        description: "Os detalhes do pedido de compra estão disponíveis",
      },
      response: {
        id: "ID do pedido de compra",
        companyId: "ID da empresa",
        vendorId: "ID do fornecedor",
        poNumber: "Número do pedido de compra",
        status: "Status",
        currency: "Moeda",
        expectedDeliveryDate: "Previsão de entrega",
        deliveryWarehouseId: "Depósito de destino",
        notes: "Observações",
        subtotal: "Subtotal",
        taxAmount: "Imposto",
        total: "Total",
        billId: "ID da conta a pagar",
        confirmedAt: "Confirmado",
        receivedAt: "Recebido",
        createdAt: "Data de criação",
        updatedAt: "Última atualização",
        lines: "Itens",
        lineId: "ID do item",
        lineProductId: "ID do produto",
        lineDescription: "Descrição",
        lineQuantity: "Qtd.",
        lineUnitPrice: "Preço unitário",
        lineTaxRate: "Alíquota",
        lineTaxAmount: "Imposto",
        lineTotal: "Total",
        lineQuantityReceived: "Recebido",
        receipts: "Recebimentos",
        receiptId: "ID do recebimento",
        receiptReceivedAt: "Data do recebimento",
        receiptNotes: "Observações",
      },
    },
  },

  // PO update
  orderUpdate: {
    patch: {
      title: "Atualizar pedido de compra",
      titleShort: "Atualizar pedido",
      description:
        "Edite os dados e os itens de um pedido de compra em rascunho.",
      widget: {
        backToPO: "Voltar ao pedido de compra",
        title: "Editar pedido de compra",
        cancel: "Cancelar",
        save: "Salvar alterações",
        lockedTitle: "Só é possível editar rascunhos",
        lockedMessage:
          "Este pedido já foi enviado. Cancele-o e crie outro para mudar o fornecedor, a moeda ou a entrega.",
      },
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a atualizar",
      },
      vendorId: {
        label: "Fornecedor",
        description: "Troque o fornecedor (opcional)",
        placeholder: "UUID do fornecedor",
      },
      currency: {
        label: "Moeda",
        description: "Moeda do pedido de compra",
        placeholder: "EUR",
      },
      expectedDeliveryDate: {
        label: "Previsão de entrega",
        description: "Data prevista de entrega",
        placeholder: "2024-03-01",
      },
      deliveryWarehouseId: {
        label: "Depósito de destino",
        description: "Depósito que receberá a mercadoria",
        placeholder: "UUID do depósito",
      },
      notes: {
        label: "Observações",
        description: "Observações internas sobre o pedido de compra",
        placeholder: "Pedido urgente",
      },
      lines: {
        label: "Itens do pedido",
        description: "Substitua todos os itens (opcional)",
      },
      lineDescription: {
        label: "Descrição",
        description: "Descrição do item",
        placeholder: "Cadeiras de escritório",
      },
      lineProductId: {
        label: "ID do produto",
        description: "Produto do catálogo (opcional)",
        placeholder: "UUID do produto",
      },
      lineQuantity: {
        label: "Quantidade",
        description: "Número de unidades",
        placeholder: "10",
      },
      lineUnitPrice: {
        label: "Preço unitário",
        description: "Preço por unidade",
        placeholder: "99.00",
      },
      lineTaxRate: {
        label: "Alíquota",
        description: "Alíquota em formato decimal",
        placeholder: "0.19",
      },
      lineSortOrder: {
        label: "Ordem de exibição",
        description: "Posição do item na lista",
        placeholder: "0",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira os campos obrigatórios",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para atualizar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Pedido fora do status de rascunho",
          description: "Só é possível editar pedidos de compra em rascunho",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível atualizar o pedido de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra atualizado",
        description: "Pedido de compra atualizado",
      },
      response: {
        id: "ID do pedido de compra",
        status: "Status",
        subtotal: "Subtotal",
        taxAmount: "Imposto",
        total: "Total",
        updatedAt: "Última atualização",
      },
    },
  },

  // PO send
  orderSend: {
    post: {
      title: "Marcar pedido de compra como enviado",
      titleShort: "Marcar como enviado",
      description: "Registre o envio do pedido de compra.",
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a enviar",
      },
      widget: {
        back: "Voltar",
        consequence:
          "O pedido passa para Enviado. Confirme-o quando o fornecedor responder e registre o recebimento quando a mercadoria chegar.",
        blocked: "Só é possível marcar pedidos em rascunho como enviados.",
        noLines: "Adicione pelo menos um item antes de enviar o pedido.",
        backToPO: "Voltar ao pedido de compra",
        warning:
          "O pedido ficará com o status Enviado neste espaço de trabalho.",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do pedido de compra inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description:
            "Entre na sua conta para registrar o envio de pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Pedido fora do status de rascunho",
          description: "Só é possível enviar pedidos de compra em rascunho",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível registrar o envio do pedido de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra marcado como enviado",
        description: "O pedido de compra agora está com o status Enviado.",
      },
      response: {
        id: "ID do pedido de compra",
        status: "Status",
      },
    },
  },

  // PO confirm
  orderConfirm: {
    post: {
      title: "Confirmar pedido de compra",
      titleShort: "Confirmar pedido",
      description:
        "Registre a confirmação do pedido de compra pelo fornecedor.",
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a confirmar",
      },
      widget: {
        back: "Voltar",
        consequence:
          "O fornecedor aceitou o pedido. O recebimento fica em aberto até a chegada de toda a mercadoria.",
        blocked: "Só é possível confirmar pedidos já enviados.",
        backToPO: "Voltar ao pedido de compra",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do pedido de compra inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para confirmar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Status inválido",
          description: "Só é possível confirmar pedidos de compra já enviados",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível confirmar o pedido de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra confirmado",
        description: "O pedido de compra agora está com o status Confirmado",
      },
      response: {
        id: "ID do pedido de compra",
        status: "Status",
        confirmedAt: "Data da confirmação",
      },
    },
  },

  // PO receive
  orderReceive: {
    post: {
      title: "Registrar recebimento",
      titleShort: "Registrar recebimento",
      description:
        "Registre a chegada da mercadoria de um pedido de compra e gere as movimentações de estoque.",
      widget: {
        retry: "Tentar de novo",
        loading: "Carregando pedido…",
        remaining: "Faltam {{quantity}}",
        noOpenLines: "Você já recebeu todas as quantidades do pedido.",
        backToPO: "Voltar ao pedido de compra",
      },
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra vinculado ao recebimento",
      },
      warehouseId: {
        label: "Depósito",
        description: "Depósito que recebe a mercadoria (opcional)",
        placeholder: "UUID do depósito",
      },
      notes: {
        label: "Observações",
        description: "Observações sobre esta entrega",
        placeholder: "Comprovante de entrega nº 12345",
      },
      lines: {
        label: "Itens recebidos",
        description: "Quantidade recebida de cada item",
      },
      linePoLineId: {
        label: "ID do item",
        description: "Item do pedido de compra",
      },
      lineQuantityReceived: {
        label: "Quantidade recebida",
        description: "Quantidade recebida deste item",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira todos os campos e quantidades",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para registrar o recebimento",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Status inválido",
          description:
            "O pedido de compra precisa estar confirmado ou enviado para registrar o recebimento",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível registrar o recebimento",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "Pedido de compra ou item não encontrado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Mercadoria recebida",
        description: "Recebimento registrado e estoque atualizado",
      },
      response: {
        receiptId: "ID do recebimento",
        status: "Status do pedido de compra",
        receivedAt: "Data do recebimento",
      },
    },
  },

  // PO convert to bill
  orderConvertToBill: {
    post: {
      title: "Converter em conta a pagar",
      titleShort: "Converter em conta a pagar",
      description:
        "Gere uma conta a pagar para um pedido de compra recebido por completo. Aprove a conta para efetuar o lançamento contábil.",
      widget: {
        back: "Voltar",
        consequence:
          "Cria uma conta a pagar com as quantidades recebidas, ainda sem lançamento contábil. Revise e aprove em Contas a pagar.",
        blocked:
          "Só é possível converter pedidos recebidos por completo e sem conta a pagar.",
        viewBill: "Ver conta a pagar",
      },
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a converter",
      },
      errors: {
        validation: {
          title: "Confira a moeda e os totais do pedido",
          description:
            "A moeda da conta a pagar deve ser aceita e cada total deve corresponder aos itens do pedido.",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para criar contas a pagar",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Pedido indisponível para gerar conta a pagar",
          description:
            "Só é possível converter um pedido recebido por completo que ainda não tenha uma conta a pagar.",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível criar a conta a pagar",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Conta a pagar criada",
        description: "O pedido de compra gerou uma conta a pagar",
      },
      response: {
        billId: "ID da conta a pagar",
        billNumber: "Número da conta a pagar",
        poId: "ID do pedido de compra",
      },
    },
  },

  // PO line add
  orderLineAdd: {
    post: {
      widget: {
        productSearch: "Busque produtos por nome ou SKU",
        search: "Buscar",
        noProducts: "Nenhum produto corresponde à busca.",
        clearProduct: "Limpar seleção de produto",
        backToOrder: "Voltar ao pedido",
        lineAdded: "Item adicionado",
      },
      title: "Adicionar item",
      titleShort: "Adicionar item",
      description: "Adicione um item a um pedido de compra.",
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra ao qual o item será adicionado",
      },
      productId: {
        label: "Produto",
        description: "Produto do catálogo (opcional)",
        placeholder: "UUID do produto",
      },
      itemDescription: {
        label: "Descrição",
        description: "Descrição do item",
        placeholder: "Cadeiras de escritório",
      },
      quantity: {
        label: "Quantidade",
        description: "Número de unidades",
        placeholder: "10",
      },
      unitPrice: {
        label: "Preço unitário",
        description: "Preço por unidade",
        placeholder: "99.00",
      },
      taxRate: {
        label: "Alíquota",
        description: "Alíquota em formato decimal (ex.: 0.19 = 19%)",
        placeholder: "0.19",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira todos os campos e tente de novo",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para adicionar itens",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Pedido fora do status de rascunho",
          description: "Só é possível alterar pedidos de compra em rascunho",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível adicionar o item",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Item adicionado",
        description: "O item foi adicionado ao pedido de compra",
      },
      response: {
        lineId: "ID do item",
        subtotal: "Subtotal",
        taxAmount: "Imposto",
        total: "Total",
      },
    },
  },

  // PO line remove
  orderLineRemove: {
    post: {
      title: "Remover item",
      titleShort: "Remover item",
      description: "Remova um item de um pedido de compra.",
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra do qual o item será removido",
      },
      lineId: { label: "ID do item", description: "Item a remover" },
      widget: {
        updatedOrderTotals: "Totais atualizados do pedido",
        cancel: "Cancelar",
        verifying: "Conferindo o item selecionado…",
        unavailable:
          "Abra o rascunho do pedido de novo e escolha o item a remover.",
        backToOrder: "Voltar ao pedido de compra",
        warning:
          "O item será removido do pedido de compra de forma definitiva.",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "IDs inválidos",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para remover itens",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Pedido fora do status de rascunho",
          description: "Só é possível alterar pedidos de compra em rascunho",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível remover o item",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Pedido de compra ou item não encontrado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Item removido",
        description: "O item foi removido do pedido de compra",
      },
      response: {
        subtotal: "Subtotal",
        taxAmount: "Imposto",
        total: "Total",
      },
    },
  },

  // Purchasing Dashboard
  dashboard: {
    get: {
      title: "Visão geral de compras",
      titleShort: "Visão geral",
      description:
        "Acompanhe em tempo real os pedidos de compra e a atividade dos fornecedores da sua empresa.",
      widget: {
        openValue: "Valor dos pedidos em aberto",
        settledBills: "Contas pagas neste mês",
        deliveries: "Próximas entregas",
        order: "Pedido",
        supplier: "Fornecedor",
        expected: "Previsto",
        orderTotal: "Total do pedido",
        noDeliveries:
          "Nenhuma entrega pendente. Pedidos enviados e confirmados aparecem aqui até o recebimento da mercadoria.",
        overdue: "Entregas atrasadas",
        dueSeven: "Entrega nos próximos 7 dias",
        kpiDraft: "Rascunhos",
        kpiConfirmed: "Confirmado",
        kpiAwaitingReceipt: "Aguardando recebimento",
        kpiActiveVendors: "Fornecedores ativos",
        warningDueThisWeek:
          "Há uma entrega prevista para esta semana. Confira a data.",
        warningDueThisWeekPlural:
          "Há {{count}} pedidos de compra com entrega prevista para esta semana. Confira as datas.",
        navNewPo: "Novo pedido de compra",
        navAllPos: "Todos os pedidos de compra",
        navVendors: "Fornecedores",
        navNewVendor: "Novo fornecedor",
        loading: "Carregando…",
      },
      companyId: {
        label: "Empresa",
        description:
          "Empresa cujas estatísticas de compras você quer ver (opcional)",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Confira os campos obrigatórios",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para ver a visão geral de compras",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a esta empresa",
        },
        conflict: { title: "Conflito", description: "Conflito de dados" },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível carregar a visão geral de compras",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Não encontrado",
          description: "Empresa não encontrada",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Painel carregado",
        description: "A visão geral de compras está disponível",
      },
      response: {
        draftCount: "Pedidos de compra em rascunho",
        confirmedCount: "Pedidos de compra confirmados",
        awaitingReceiptCount: "Aguardando recebimento",
        activeVendorCount: "Fornecedores ativos",
        dueThisWeekCount: "Entregas previstas para esta semana",
      },
    },
  },

  // PO cancel
  orderCancel: {
    post: {
      title: "Cancelar pedido de compra",
      titleShort: "Cancelar pedido",
      description: "Cancele um pedido de compra em rascunho ou já enviado.",
      poId: {
        label: "ID do pedido de compra",
        description: "Pedido de compra a cancelar",
      },
      widget: {
        back: "Voltar",
        blocked: "Só é possível cancelar pedidos em rascunho ou já enviados.",
        warning:
          "O pedido será encerrado de vez. Depois disso, você não poderá registrar recebimentos nem gerar contas a pagar para ele.",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "ID do pedido de compra inválido",
        },
        unauthorized: {
          title: "Login necessário",
          description: "Entre na sua conta para cancelar pedidos de compra",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem acesso a este pedido de compra",
        },
        conflict: {
          title: "Não é possível cancelar",
          description:
            "Só é possível cancelar pedidos de compra em rascunho ou já enviados",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível cancelar o pedido de compra",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        network: {
          title: "Erro de conexão",
          description: "Confira sua conexão e tente de novo",
        },
        notFound: {
          title: "Pedido de compra não encontrado",
          description: "O pedido de compra não existe",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações que ainda não salvou",
        },
      },
      success: {
        title: "Pedido de compra cancelado",
        description: "Pedido de compra cancelado",
      },
      response: {
        id: "ID do pedido de compra",
        status: "Status",
      },
    },
  },
};
