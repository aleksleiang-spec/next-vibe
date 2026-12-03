import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Usuários",
  tag: "Gestão de usuários",

  id: {
    roles: {
      post: {
        title: "Adicionar função ao usuário",
        description: "Atribua uma função a uma conta específica",
        container: {
          title: "Adicionar função",
          description:
            "Selecione a função que você quer atribuir a este usuário",
        },
        id: {
          label: "ID do usuário",
          description: "ID exclusivo do usuário que receberá a função",
          placeholder: "Digite o ID do usuário...",
        },
        role: {
          label: "Função",
          description: "Função que o usuário receberá",
          placeholder: "Selecione uma função...",
        },
        submit: {
          label: "Adicionar função",
        },
        response: {
          roleId: {
            content: "ID da atribuição",
          },
          userId: {
            content: "ID do usuário",
          },
          assignedRole: {
            content: "Função atribuída",
          },
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description:
              "Entre na sua conta para gerenciar as funções dos usuários",
          },
          validation: {
            title: "Falha na validação",
            description: "Informe um ID de usuário e uma função válidos",
          },
          forbidden: {
            title: "Acesso negado",
            description:
              "Só administradores podem gerenciar as funções dos usuários",
          },
          notFound: {
            title: "Usuário não encontrado",
            description:
              "Nenhum usuário corresponde ao identificador informado",
          },
          conflict: {
            title: "Função já atribuída",
            description: "Este usuário já tem essa função",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao servidor",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você vai perder as alterações que ainda não salvou",
          },
          server: {
            title: "Erro no servidor",
            description: "Um erro no servidor impediu a atribuição da função",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado ao adicionar a função",
          },
        },
        success: {
          title: "Função adicionada",
          description: "O usuário recebeu a função",
        },
      },
      delete: {
        title: "Remover função do usuário",
        description: "Revogue uma função de uma conta específica",
        container: {
          title: "Remover função",
          description: "Selecione a função que você quer remover deste usuário",
        },
        id: {
          label: "ID do usuário",
          description: "ID exclusivo do usuário que perderá a função",
          placeholder: "Digite o ID do usuário...",
        },
        role: {
          label: "Função",
          description: "Função a remover do usuário",
          placeholder: "Selecione uma função...",
        },
        submit: {
          label: "Remover função",
        },
        response: {
          success: {
            content: "Função removida",
          },
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description:
              "Entre na sua conta para gerenciar as funções dos usuários",
          },
          validation: {
            title: "Falha na validação",
            description: "Informe um ID de usuário e uma função válidos",
          },
          forbidden: {
            title: "Acesso negado",
            description:
              "Só administradores podem gerenciar as funções dos usuários",
          },
          notFound: {
            title: "Usuário não encontrado",
            description:
              "Nenhum usuário corresponde ao identificador informado",
          },
          conflict: {
            title: "Conflito de dados",
            description:
              "Há registros que dependem dessa função e impedem a remoção",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao servidor",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você vai perder as alterações que ainda não salvou",
          },
          server: {
            title: "Erro no servidor",
            description: "Um erro no servidor impediu a remoção da função",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado ao remover a função",
          },
        },
        success: {
          title: "Função removida",
          description: "O usuário deixou de ter essa função",
        },
      },
    },
    get: {
      title: "Consultar usuário",
      titleShort: "Detalhes do usuário",
      description: "Consulte o cadastro completo de um usuário",
      container: {
        title: "Detalhes do usuário",
        description: "Veja os detalhes do cadastro",
      },
      id: {
        label: "ID do usuário",
        description: "Identificador exclusivo do usuário",
        placeholder: "Digite o ID do usuário...",
      },
      response: {
        userProfile: {
          title: "Perfil do usuário",
          description: "Dados completos do perfil",
          basicInfo: {
            title: "Informações básicas",
            description: "Dados básicos da conta",
            id: {
              content: "ID do usuário",
            },
            email: {
              content: "Endereço de e-mail",
            },
            privateName: {
              content: "Nome privado",
            },
            publicName: {
              content: "Nome público",
            },
            firstName: {
              content: "Nome",
            },
            lastName: {
              content: "Sobrenome",
            },
            company: {
              content: "Empresa",
            },
          },
          contactDetails: {
            title: "Dados de contato",
            description: "Informações para entrar em contato com o usuário",
            phone: {
              content: "Telefone",
            },
            preferredContactMethod: {
              content: "Meio de contato preferido",
            },
            website: {
              content: "Site",
            },
          },
        },
        profileDetails: {
          title: "Detalhes do perfil",
          description: "Outras informações do perfil",
          imageUrl: {
            content: "Foto do perfil",
          },
          bio: {
            content: "Biografia",
          },
          jobTitle: {
            content: "Cargo",
          },
          leadId: {
            content: "ID do lead associado",
          },
        },
        accountStatus: {
          title: "Status da conta",
          description: "Situação da conta do usuário",
          isActive: {
            content: "Conta ativa",
          },
          emailVerified: {
            content: "E-mail verificado",
          },
          stripeCustomerId: {
            content: "ID de cliente no Stripe",
          },
          userRoles: {
            content: "Funções do usuário",
          },
        },
        timestamps: {
          title: "Datas",
          description: "Datas e horários de criação e atualização",
          createdAt: {
            content: "Criado em",
          },
          updatedAt: {
            content: "Atualizado em",
          },
        },
        referralInfo: {
          title: "Dados de indicação",
          description: "Rede de indicações e ganhos",
          referredByUserId: {
            content: "Indicado por (ID do usuário)",
          },
          referredByCode: {
            content: "Código de indicação usado",
          },
          totalReferrals: {
            content: "Usuários indicados",
          },
          totalEarnedCents: {
            content: "Ganhos totais (centavos)",
          },
          confirmedEarnedCents: {
            content: "Ganhos confirmados (centavos)",
          },
          pendingEarnedCents: {
            content: "Ganhos pendentes (centavos)",
          },
        },
        engagement: {
          title: "Créditos e atividade",
          description: "Saldo, gastos, ganhos e atividade",
          creditBalance: {
            content: "Saldo de créditos",
          },
          freeAllowance: {
            content: "Cota gratuita",
          },
          lifetimeCreditsSpent: {
            content: "Total gasto desde o cadastro",
          },
          favoritesCount: {
            content: "Favoritos",
          },
          customSkillsCount: {
            content: "Habilidades personalizadas",
          },
          newsletterConsent: {
            content: "Consentimento para receber a newsletter",
          },
          hasConfirmedNewsletter: {
            content: "Newsletter confirmada",
          },
          paymentsCount: {
            content: "Pagamentos",
          },
          creditEntriesCount: {
            content: "Lançamentos de créditos",
          },
          threadsCount: {
            content: "Conversas",
          },
        },
        leadId: {
          content: "ID do lead associado",
        },
        email: {
          content: "Endereço de e-mail",
        },
        privateName: {
          content: "Nome privado",
        },
        publicName: {
          content: "Nome público",
        },
        firstName: {
          content: "Nome",
        },
        lastName: {
          content: "Sobrenome",
        },
        company: {
          content: "Empresa",
        },
        phone: {
          content: "Telefone",
        },
        preferredContactMethod: {
          content: "Meio de contato preferido",
        },
        imageUrl: {
          content: "Foto do perfil",
        },
        bio: {
          content: "Biografia",
        },
        website: {
          content: "Site",
        },
        jobTitle: {
          content: "Cargo",
        },
        emailVerified: {
          content: "E-mail verificado",
        },
        isActive: {
          content: "Conta ativa",
        },
        stripeCustomerId: {
          content: "ID de cliente no Stripe",
        },
        userRoles: {
          content: "Funções do usuário",
        },
        createdAt: {
          content: "Criado em",
        },
        updatedAt: {
          content: "Atualizado em",
        },
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para ver os detalhes do usuário",
        },
        validation: {
          title: "Falha na validação",
          description: "O ID de usuário informado é inválido",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para ver este usuário",
        },
        notFound: {
          title: "Usuário não encontrado",
          description: "O usuário solicitado não consta no cadastro",
          detail: "Nenhum usuário com o ID {{userId}}.",
        },
        conflict: {
          title: "Conflito de dados",
          description: "Um conflito de dados impediu a consulta do usuário",
        },
        network: {
          title: "Erro de rede",
          description: "Não foi possível conectar ao servidor",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você vai perder as alterações que ainda não salvou",
        },
        server: {
          title: "Erro no servidor",
          description: "Um erro no servidor impediu a consulta do usuário",
          detail: "Não foi possível carregar este usuário: {{error}}",
        },
        unknown: {
          title: "Erro desconhecido",
          description:
            "Ocorreu um erro inesperado durante a consulta do usuário",
        },
      },
      success: {
        title: "Usuário encontrado",
        description: "Os dados do usuário estão disponíveis",
      },
    },
    put: {
      title: "Atualizar usuário",
      titleShort: "Atualizar usuário",
      description: "Atualize os dados da conta e do perfil",
      container: {
        title: "Atualizar usuário",
        description: "Altere os dados e as configurações do usuário",
      },
      id: {
        label: "ID do usuário",
        description: "ID exclusivo do usuário que você quer atualizar",
        placeholder: "Digite o ID do usuário...",
      },
      sections: {
        basicInfo: {
          title: "Informações básicas",
          description: "Atualize os dados básicos da conta",
        },
        contactInfo: {
          title: "Informações de contato",
          description: "Atualize os dados de contato",
        },
        profileDetails: {
          title: "Detalhes do perfil",
          description: "Atualize as demais informações do perfil",
        },
        adminSettings: {
          title: "Configurações administrativas",
          description: "Atualize as opções administrativas",
        },
      },
      email: {
        label: "Endereço de e-mail",
        description:
          "E-mail que o usuário usa para entrar na conta e receber mensagens",
        placeholder: "Digite o endereço de e-mail...",
      },
      privateName: {
        label: "Nome privado",
        description:
          "Nome civil completo do usuário (visível só para administradores)",
      },
      publicName: {
        label: "Nome público",
        description: "Nome que aparece para todos os usuários",
      },
      firstName: {
        label: "Nome",
        description: "Primeiro nome do usuário",
        placeholder: "Digite o nome...",
      },
      lastName: {
        label: "Sobrenome",
        description: "Sobrenome do usuário",
        placeholder: "Digite o sobrenome...",
      },
      company: {
        label: "Empresa",
        description: "Empresa ou organização do usuário",
        placeholder: "Digite o nome da empresa...",
      },
      phone: {
        label: "Telefone",
        description: "Telefone de contato do usuário",
        placeholder: "Digite o telefone...",
      },
      preferredContactMethod: {
        label: "Meio de contato preferido",
        description: "Por onde o usuário prefere receber contato",
      },
      bio: {
        label: "Biografia",
        description: "Breve apresentação do usuário",
        placeholder: "Digite a biografia...",
      },
      website: {
        label: "Site",
        description: "Site pessoal ou profissional do usuário",
        placeholder: "Digite a URL do site...",
      },
      jobTitle: {
        label: "Cargo",
        description: "Cargo ou função profissional do usuário",
        placeholder: "Digite o cargo...",
      },
      emailVerified: {
        label: "E-mail verificado",
        description: "Indica se o usuário verificou o e-mail",
      },
      isActive: {
        label: "Conta ativa",
        description: "Indica se a conta do usuário está ativa",
      },
      leadId: {
        label: "ID do lead",
        description: "Identificador do lead vinculado à conta",
        placeholder: "Digite o ID do lead...",
      },
      isBanned: {
        label: "Bloqueado",
        description:
          "Indica se o acesso do usuário à plataforma está bloqueado",
      },
      bannedReason: {
        label: "Motivo do bloqueio",
        description: "Motivo para bloquear o acesso do usuário",
      },
      response: {
        leadId: {
          content: "ID do lead associado",
        },
        email: {
          content: "Endereço de e-mail",
        },
        privateName: {
          content: "Nome privado",
        },
        publicName: {
          content: "Nome público",
        },
        firstName: {
          content: "Nome",
        },
        lastName: {
          content: "Sobrenome",
        },
        company: {
          content: "Empresa",
        },
        phone: {
          content: "Telefone",
        },
        preferredContactMethod: {
          content: "Meio de contato preferido",
        },
        imageUrl: {
          content: "Foto do perfil",
        },
        bio: {
          content: "Biografia",
        },
        website: {
          content: "Site",
        },
        jobTitle: {
          content: "Cargo",
        },
        emailVerified: {
          content: "E-mail verificado",
        },
        isActive: {
          content: "Conta ativa",
        },
        stripeCustomerId: {
          content: "ID de cliente no Stripe",
        },
        userRoles: {
          content: "Funções do usuário",
        },
        createdAt: {
          content: "Criado em",
        },
        updatedAt: {
          content: "Atualizado em",
        },
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para atualizar usuários",
        },
        validation: {
          title: "Falha na validação",
          description: "Confira os dados do formulário e tente de novo",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para atualizar este usuário",
        },
        notFound: {
          title: "Usuário não encontrado",
          description:
            "Não foi possível localizar o usuário para atualizar o cadastro",
          detail: "Nenhum usuário com o ID {{userId}}.",
        },
        conflict: {
          title: "Conflito na atualização",
          description:
            "Os dados do usuário entram em conflito com registros existentes",
        },
        server: {
          title: "Erro no servidor",
          description: "Um erro no servidor impediu a atualização do usuário",
          detail:
            "Não foi possível salvar as alterações deste usuário: {{error}}",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado ao atualizar o usuário",
        },
        network: {
          title: "Erro de rede",
          description: "Não foi possível conectar ao servidor",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você vai perder as alterações que ainda não salvou",
        },
      },
      success: {
        title: "Usuário atualizado",
        description: "As alterações no cadastro foram salvas",
      },
    },
    delete: {
      title: "Excluir usuário",
      titleShort: "Excluir usuário",
      description: "Exclua uma conta de usuário em definitivo",
      container: {
        title: "Excluir usuário",
        description: "Remova o usuário do sistema em definitivo",
      },
      id: {
        label: "ID do usuário",
        description: "ID exclusivo do usuário que você quer excluir",
        placeholder: "Digite o ID do usuário...",
        helpText: "Atenção: esta ação é irreversível",
      },
      submitButton: {
        label: "Excluir conta",
        loadingText: "Excluindo...",
      },
      response: {
        deletionResult: {
          title: "Resultado da exclusão",
          description: "Informa o resultado da exclusão",
          success: {
            content: "Exclusão concluída",
          },
          message: {
            content: "Mensagem sobre a exclusão",
          },
          deletedAt: {
            content: "Excluído em",
          },
        },
        success: {
          content: "Exclusão concluída",
        },
        message: {
          content: "Mensagem sobre a exclusão",
        },
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para excluir usuários",
        },
        validation: {
          title: "Falha na validação",
          description: "O ID informado para excluir o usuário é inválido",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para excluir usuários",
        },
        notFound: {
          title: "Usuário não encontrado",
          description: "Não foi possível localizar o usuário para exclusão",
          detail: "Nenhum usuário com o ID {{userId}}.",
        },
        server: {
          title: "Erro no servidor",
          description: "Um erro no servidor impediu a exclusão do usuário",
          detail: "Não foi possível excluir este usuário: {{error}}",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado ao excluir o usuário",
        },
        conflict: {
          title: "Conflito de dados",
          description:
            "Há registros vinculados a este usuário que impedem a exclusão",
        },
        network: {
          title: "Erro de rede",
          description: "Não foi possível conectar ao servidor",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você vai perder as alterações que ainda não salvou",
        },
      },
      success: {
        title: "Usuário excluído",
        description: "A exclusão do usuário foi concluída",
      },
    },
    widget: {
      recordAnswer: "Esta conta tem {{count}} créditos disponíveis.",
      recordTimeline: "Histórico da conta",
      userProfile: "Perfil do usuário",
      active: "Ativo",
      inactive: "Inativo",
      leadId: "ID do lead",
      viewLead: "Ver lead",
      created: "Cadastro em",
      lastUpdated: "Última atualização",
      relatedRecords: "Registros relacionados",
      relatedPayments: "Pagamentos",
      relatedThreadActivity: "Atividade nas conversas",
      confirmBan: "Bloquear o acesso de {{name}} à conta?",
      confirmUnban: "Restabelecer o acesso de {{name}} à conta?",
      editAccountNamed: "Editar {{name}}",
      saveAccount: "Salvar alterações",
      fullProfile: "Abrir perfil completo",
      referrals: "Indicações",
      subscription: "Assinatura",
      creditHistory: "Histórico de créditos",
      identifiers: "Dados técnicos",
      engagementTitle: "Créditos e atividade",
      balance: "Saldo de créditos",
      freeAllowance: "Cota de créditos gratuitos",
      lifetimeSpend: "Créditos gastos",
      earned: "Ganhos com indicações",
      earnedPending: "Pendentes:",
      referred: "Usuários indicados",
      favorites: "Favoritos",
      skills: "Habilidades",
      newsletter: "Newsletter",
      newsletterConfirmed: "Confirmada",
      newsletterConsent: "Autorizou o envio",
      newsletterNone: "Nenhuma",
      deleteUser: "Excluir usuário",
      userDeletedSuccessfully: "Usuário excluído",
      deletedAt: "Excluído em",
      dangerZone: "Zona de risco",
      deleteAccountHint: "Exclua em definitivo a conta de {{name}}.",
      cancelDeletion: "Cancelar",
      confirmDeletion: "Confirmar exclusão",
      confirmDeletionMessage:
        "A exclusão da conta é definitiva e não pode ser desfeita.",
      titleReferralCodes: "Ver códigos de indicação e estatísticas",
      titleSubscription: "Ver assinatura",
      copyLeadId: "Copiar ID do lead",
      noEarnings: "Ainda não há ganhos",
      earningUnitsUnavailable: "Detalhamento dos ganhos indisponível",
      titleCopyUserId: "Copiar ID do usuário",
      creditsAmount: "{{count}} créditos",
      freeAllowanceHint: "Cota gratuita de {{count}} créditos por mês",
      moreActions: "Mais",
      editAccount: "Editar conta",
      deleteAccount: "Excluir conta",
      deleteDialogTitle: "Excluir a conta de {{name}}?",
      accountTitle: "Conta",
      publicName: "Nome público",
      roles: "Funções",
      savedItems: "Itens salvos",
      savedItemsValue: "{{favorites}} favoritos, {{skills}} habilidades",
      userId: "ID do usuário",
      stripeCustomer: "Cliente no Stripe",
    },
    getCrm: {
      get: {
        title: "Consultar perfil do usuário no CRM",
        titleShort: "Perfil no CRM",
        description:
          "Consulte os dados de cobrança e o total de notas do usuário",
        fields: {
          userId: {
            label: "ID do usuário",
            description: "Usuário que você quer consultar",
            placeholder: "UUID do usuário",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "ID de usuário inválido",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para continuar",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem acesso aos dados deste usuário no CRM",
          },
          notFound: {
            title: "Registro não encontrado",
            description: "Usuário não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Ocorreu um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A solicitação falhou por um erro de rede",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Há alterações não salvas",
          },
          internal: {
            title: "Erro interno",
            description: "Erro no servidor. Tente de novo.",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
        },
        success: {
          title: "Perfil do CRM carregado",
          description: "Os dados do usuário no CRM estão disponíveis",
        },
        widget: {
          addNote: "Adicionar nota",
          viewNotes: "Ver notas",
        },
        response: {
          id: "ID do usuário",
          email: "E-mail",
          privateName: "Nome",
          companyBillingName: "Empresa ou nome para cobrança",
          vatNumber: "Número de registro do IVA",
          taxId: "Identificação fiscal",
          phone: "Telefone",
          addressLine1: "Endereço (linha 1)",
          addressLine2: "Endereço (linha 2)",
          city: "Cidade",
          region: "Região",
          postalCode: "CEP ou código postal",
          billingCountry: "País",
          defaultCurrency: "Moeda padrão",
          paymentTermsDays: "Prazo de pagamento (dias)",
          notesCount: "Total de notas",
        },
      },
      tag: "CRM",
    },
    notesCreate: {
      post: {
        title: "Criar nota sobre usuário",
        titleShort: "Criar nota",
        description:
          "Registre uma nota, ligação, e-mail, reunião ou tarefa sobre um usuário no CRM",
        fields: {
          userId: {
            label: "Usuário",
            description: "Usuário a quem a nota se refere",
            placeholder: "Selecione um usuário",
          },
          type: {
            label: "Tipo de atividade",
            description: "Tipo de interação que você quer registrar",
            placeholder: "Selecione o tipo",
          },
          content: {
            label: "Conteúdo",
            description: "Detalhes da atividade",
            placeholder: "Conte o que aconteceu...",
          },
          isPrivate: {
            label: "Privada",
            description: "Só você pode ver suas notas privadas",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "Confira os campos e tente de novo",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para continuar",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem acesso a este usuário",
          },
          notFound: {
            title: "Registro não encontrado",
            description: "Usuário não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Ocorreu um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A solicitação falhou por um erro de rede",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Há alterações não salvas",
          },
          internal: {
            title: "Erro interno",
            description: "Erro no servidor. Tente de novo.",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
        },
        success: {
          title: "Nota criada",
          description: "A nota foi salva",
        },
        widget: {
          created: "Nota criada",
          noteId: "ID da nota",
          backToNotes: "Voltar às notas",
        },
        response: {
          id: "ID da nota",
          userId: "ID do usuário",
          authorUserId: "ID do autor",
          type: "Tipo",
          content: "Conteúdo",
          isPrivate: "Privada",
          createdAt: "Criado em",
          updatedAt: "Atualizado em",
        },
      },
      tag: "CRM",
    },
    notesList: {
      get: {
        title: "Listar notas do usuário",
        titleShort: "Notas do usuário",
        description:
          "Liste as notas do usuário no CRM com filtros de tipo e visibilidade",
        fields: {
          userId: {
            label: "ID do usuário",
            description: "Usuário cujas notas você quer consultar",
            placeholder: "UUID do usuário",
          },
          type: {
            label: "Tipo",
            description: "Filtre as notas pelo tipo de atividade",
            placeholder: "Todos os tipos",
          },
          isPrivate: {
            label: "Só privadas",
            description: "Mostre apenas as suas notas privadas",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "Confira os filtros e tente de novo",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para continuar",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem acesso a estas notas",
          },
          notFound: {
            title: "Registro não encontrado",
            description: "Usuário não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Ocorreu um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A solicitação falhou por um erro de rede",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Há alterações não salvas",
          },
          internal: {
            title: "Erro interno",
            description: "Erro no servidor. Tente de novo.",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
        },
        success: {
          title: "Notas carregadas",
          description: "As notas estão disponíveis para consulta",
        },
        widget: {
          addNote: "Adicionar nota",
          total: "Total",
          empty: "Ainda não há notas",
          delete: "Excluir",
          private: "Privada",
          ago: "atrás",
        },
        response: {
          notes: "Notas",
          total: "Total",
          note: {
            id: "ID da nota",
            userId: "ID do usuário",
            authorUserId: "ID do autor",
            type: "Tipo",
            content: "Conteúdo",
            isPrivate: "Privada",
            createdAt: "Criado em",
            updatedAt: "Atualizado em",
          },
        },
      },
      tag: "CRM",
    },
    noteDelete: {
      post: {
        title: "Excluir nota de usuário",
        titleShort: "Excluir nota",
        description:
          "Exclua uma nota do CRM. Só o autor ou um administrador pode fazer isso.",
        fields: {
          noteId: {
            label: "ID da nota",
            description: "Nota que você quer excluir",
            placeholder: "UUID da nota",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "ID de nota inválido",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para continuar",
          },
          forbidden: {
            title: "Acesso negado",
            description:
              "Só o autor ou um administrador pode excluir esta nota",
          },
          notFound: {
            title: "Registro não encontrado",
            description: "Nota não encontrada",
          },
          conflict: {
            title: "Conflito",
            description: "Ocorreu um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A solicitação falhou por um erro de rede",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Há alterações não salvas",
          },
          internal: {
            title: "Erro interno",
            description: "Erro no servidor. Tente de novo.",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
        },
        success: {
          title: "Nota excluída",
          description: "A exclusão da nota é definitiva",
        },
        widget: {
          warning: "A exclusão desta nota é definitiva.",
          deleted: "Nota excluída.",
          backToNotes: "Voltar às notas",
        },
        response: {
          deleted: "Excluída",
        },
      },
      tag: "CRM",
    },
  },
};
