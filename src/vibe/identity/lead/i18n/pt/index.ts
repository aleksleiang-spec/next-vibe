import { regionalCountryNames } from "next-vibe/core/i18n/core/regions";

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Leads",
  tags: {
    leads: "Leads",
    batch: "Lote",
    campaigns: "Campanhas",
    management: "Gestão",
    create: "Criar",
    search: "Buscar",
    export: "Exportar",
    import: "Importar",
    csv: "CSV",
    jobs: "Tarefas",
    list: "Lista",
  },
  admin: {
    title: "Gestão de leads",
    tabs: {
      overview: "Painel de leads",
      stats: "Visão geral",
      stats_description: "Veja as estatísticas e os indicadores de leads",
      leads: "Leads",
      leads_description: "Consulte e gerencie todos os leads",
      emails: "Campanhas de e-mail",
      emails_description: "Gerencie campanhas e modelos de e-mail",
      abTesting: "Testes A/B",
      abTesting_description: "Configure as variantes dos testes A/B",
      campaignStarter: "Iniciar campanhas",
      campaignStarter_description: "Configure e inicie campanhas de leads",
    },
    import: {
      label: "Importar",
      description: "Importe leads de arquivos CSV",
    },
    emails: {
      preview: {
        error: "Não foi possível gerar a prévia do e-mail",
        live: "Prévia em tempo real",
        actions: {
          title: "Prévia do e-mail",
          description: "Veja como o e-mail vai chegar aos destinatários",
        },
      },
      preview_title: "Prévia do e-mail",
      testEmail: {
        button: "Enviar e-mail de teste",
      },
      from: "Remetente",
      recipient: "Destinatário",
      subject: "Assunto",
      email_preview: "Prévia do e-mail",
      stage_of: "de",
      stages: "etapas",
      journey: "Sequência de e-mails",
      back: "Voltar",
      previous: "Anterior",
      next: "Próximo",
    },
  },
  auth: {
    public: {
      validCookie: "Cookie com lead válido",
      invalidCookie: "Cookie com lead inválido",
      created: "Lead anônimo criado",
      error: "Erro na autenticação do lead anônimo",
    },
    authenticated: {
      primaryFound: "Lead principal do usuário encontrado",
      noPrimary: "Usuário sem lead principal",
      error: "Erro na autenticação do lead associado à conta",
    },
    link: {
      alreadyExists: "Esses leads já estão vinculados",
      created: "Vínculo entre leads criado",
      error: "Erro ao vincular leads",
    },
    validate: {
      error: "Erro ao validar o lead",
    },
    getOrCreate: {
      invalid: "ID do lead inválido",
      error: "Erro ao buscar ou criar o lead",
    },
    create: {
      existingFound: "Lead anônimo existente encontrado",
      success: "Lead criado",
      error: "Erro ao criar o lead",
    },
    createForUser: {
      success: "Lead criado para o usuário",
      error: "Erro ao criar o lead para o usuário",
    },
    cookie: {
      set: "Cookie do lead definido",
      error: "Erro ao definir o cookie do lead",
    },
    getUserLeads: {
      error: "Erro ao buscar os leads do usuário",
    },
    linkLeads: {
      sameId: "Não dá para vincular um lead a ele mesmo",
      alreadyExists: "Esses leads já estão vinculados",
      created: "Leads vinculados",
      error: "Erro ao vincular leads",
    },
    getLinkedLeads: {
      error: "Erro ao buscar os leads vinculados",
    },
    getAllLinkedLeads: {
      error: "Erro ao buscar todos os leads vinculados",
    },
  },
  errors: {
    cannotLinkLeadToItself: "Não dá para vincular um lead a ele mesmo",
    linkFailed: "Não foi possível vincular os leads",
  },
  filters: {
    search: {
      label: "Buscar",
      description: "Busque leads por e-mail ou nome da empresa",
      placeholder: "Digite o e-mail ou o nome da empresa...",
    },
    status: {
      label: "Status",
      description: "Filtre pelo status do lead",
      placeholder: "Todos os status",
    },
    currentCampaignStage: {
      label: "Etapa da campanha",
      description: "Filtre pela etapa da campanha de e-mail",
      placeholder: "Todas as etapas",
    },
    source: {
      label: "Origem",
      description: "Filtre pela origem do lead",
      placeholder: "Todas as origens",
    },
    country: {
      label: "Região do site",
      description: "Filtre pela região que o visitante escolheu no site",
      placeholder: "Todas as regiões",
    },
    language: {
      label: "Idioma",
      description: "Filtre por idioma",
      placeholder: "Todos os idiomas",
    },
    sortBy: {
      label: "Ordenar por",
      description: "Escolha por qual campo ordenar",
      placeholder: "Campo de ordenação",
    },
    sortOrder: {
      label: "Ordem",
      description: "Escolha a ordem crescente ou decrescente",
      placeholder: "Ordem",
    },
    statusFilters: {
      title: "Filtros de status e campanha",
      description: "Filtre pelo status, pela etapa da campanha e pela origem",
    },
    locationFilters: {
      title: "Filtros de localização",
      description: "Filtre por país e idioma",
    },
    sortingOptions: {
      title: "Opções de ordenação",
      description: "Defina a ordem dos resultados",
    },
  },
  batch: {
    category: "Leads",
    tags: {
      leads: "Leads",
      batch: "Lote",
    },

    patch: {
      title: "Atualização em lote",
      description: "Atualize em lote os leads que correspondem aos filtros",
      form: {
        title: "Configuração da atualização em lote",
        description: "Defina os parâmetros da atualização em lote",
      },
      search: {
        label: "Buscar",
        description: "Busque leads por e-mail ou nome da empresa",
        placeholder: "Digite o e-mail ou o nome da empresa",
      },
      status: {
        label: "Filtro de status",
        description: "Filtre os leads pelo status atual",
      },
      currentCampaignStage: {
        label: "Filtro por etapa da campanha",
        description: "Filtre os leads pela etapa atual da campanha",
      },
      source: {
        label: "Filtro de origem",
        description: "Filtre os leads pela origem",
      },
      scope: {
        label: "Escopo da operação",
        description: "Defina quais páginas a operação em lote abrange",
      },
      dryRun: {
        label: "Simulação",
        description: "Confira as alterações antes de aplicá-las",
      },
      maxRecords: {
        label: "Limite de registros",
        description: "Número máximo de registros a processar",
      },
      updates: {
        title: "Campos a atualizar",
        description: "Escolha quais campos atualizar",
        status: {
          label: "Novo status",
          description: "Defina o novo status dos leads",
        },
        currentCampaignStage: {
          label: "Nova etapa da campanha",
          description: "Defina a nova etapa da campanha",
        },
        source: {
          label: "Nova origem",
          description: "Defina a nova origem dos leads",
        },
        notes: {
          label: "Observações",
          description: "Adicione ou edite as observações do lead",
        },
      },
      response: {
        title: "Resultado da atualização",
        description: "Dados do resultado da atualização em lote",
        success: "Sucesso",
        totalMatched: "Total que corresponde aos filtros",
        totalProcessed: "Total processado",
        totalUpdated: "Total atualizado",
        preview: "Prévia",
        errors: "Erros",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para executar operações em lote",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros inválidos para atualizar em lote",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor durante a atualização em lote",
        },
        unknown: {
          title: "Erro desconhecido",
          description:
            "Ocorreu um erro desconhecido durante a atualização em lote",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a atualização em lote",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para executar operações em lote",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso da atualização em lote não encontrado",
        },
        conflict: {
          title: "Conflito",
          description:
            "Houve um conflito de dados durante a atualização em lote",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes na atualização em lote",
        },
      },
      success: {
        title: "Atualização concluída",
        description: "A atualização em lote foi concluída",
      },
    },
    delete: {
      title: "Exclusão em lote",
      description: "Exclua em lote os leads que correspondem aos filtros",
      form: {
        title: "Configuração da exclusão em lote",
        description: "Defina os parâmetros da exclusão em lote",
      },
      search: {
        label: "Buscar",
        description: "Busque leads por e-mail ou nome da empresa",
      },
      status: {
        label: "Filtro de status",
        description: "Filtre os leads pelo status atual",
      },
      confirmDelete: {
        label: "Confirmar exclusão",
        description: "Confirme que quer excluir os leads selecionados",
      },
      dryRun: {
        label: "Simulação",
        description: "Confira quais registros seriam excluídos",
      },
      maxRecords: {
        label: "Limite de registros",
        description: "Número máximo de registros a excluir",
      },
      response: {
        title: "Resultado da exclusão",
        description: "Dados do resultado da exclusão em lote",
        success: "Sucesso",
        totalMatched: "Total que corresponde aos filtros",
        totalProcessed: "Total processado",
        totalDeleted: "Total excluído",
        preview: "Prévia",
        errors: "Erros",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para excluir registros em lote",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros inválidos para excluir em lote",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor durante a exclusão em lote",
        },
        unknown: {
          title: "Erro desconhecido",
          description:
            "Ocorreu um erro desconhecido durante a exclusão em lote",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a exclusão em lote",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para excluir registros em lote",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso da exclusão em lote não encontrado",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a exclusão em lote",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes na exclusão em lote",
        },
      },
      success: {
        title: "Exclusão concluída",
        description: "A exclusão em lote foi concluída",
      },
    },
    widget: {
      update: {
        headerTitle: "Atualizar leads em lote",
        emptyStateTitle: "Atualizar leads em lote",
        emptyStateDescription:
          "Atualize um campo de vários leads de uma vez com base nos filtros. Use",
        emptyStateDescriptionStrong: "Simulação",
        emptyStateDescriptionSuffix:
          "para conferir quais leads vão mudar antes de aplicar a atualização.",
        emptyStateTip1:
          "Defina os filtros e clique em Enviar para simular a atualização",
        emptyStateTip2: "Desmarque Simulação para aplicar as alterações",
        highVolumeTitle:
          "Lote grande com {{count}} leads que correspondem aos filtros",
        highVolumeDescription:
          "Esta operação afeta muitos registros. Confira a prévia com atenção antes de desativar a simulação e aplicar as alterações.",
        partialBatchTitle: "Lote processado em parte",
        partialBatchDescription:
          "O sistema processou {{processed}} de {{matched}} leads que correspondem aos filtros. Aumente o limite de registros ou execute a operação de novo.",
        successTitle: "Operação em lote concluída",
        failureTitle: "A operação em lote falhou",
        statMatched: "Encontrados",
        statProcessed: "Processados",
        statUpdated: "Atualizados",
        btnRunAgain: "Executar de novo",
        btnViewAllAffected: "Ver todos os leads afetados",
        btnViewInList: "Ver na lista",
        dryRunPreviewTitle:
          "Prévia da simulação ({{count}} leads seriam afetados)",
        leadFallback: "Lead {{number}}",
        errorsTitle: "{{count}} erro(s)",
        errorRow: "Lead {{leadId}}: {{error}}",
        sectionFilter: "Filtros aplicados",
        sectionUpdates: "Campos a atualizar",
        sectionSettings: "Configurações da operação",
        activeFiltersLabel: "Filtros da lista já preenchidos",
        filterSearch: "Buscar",
        submitButton: "Aplicar alterações",
        submitButtonLoading: "Aplicando...",
      },
      delete: {
        headerTitle: "Excluir leads em lote",
        warningTitle: "Atenção: {{count}} lead será excluído de vez",
        warningTitlePlural: "Atenção: {{count}} leads serão excluídos de vez",
        warningDescription:
          "A exclusão é irreversível e remove todos os dados dos leads que correspondem aos filtros. Desative a simulação e confirme para continuar.",
        successTitle: "Exclusão concluída",
        failureTitle: "A exclusão falhou",
        statMatched: "Encontrados",
        statDeleted: "Excluídos",
        btnRunAgain: "Executar de novo",
        btnViewRemainingLeads: "Ver leads restantes",
        previewTitle: "{{count}} leads serão excluídos de vez",
        leadFallback: "Lead {{number}}",
        errorRow: "Lead {{leadId}}: {{error}}",
        sectionFilter: "Filtros aplicados",
        sectionSettings: "Configurações da exclusão",
        activeFiltersLabel: "Filtros da lista já preenchidos",
        filterSearch: "Buscar",
        submitButton: "Excluir leads",
        submitButtonLoading: "Excluindo...",
      },
    },
    enums: {
      batchOperationScope: {
        currentPage: "Página atual",
        allPages: "Todas as páginas",
      },
      leadStatus: {
        new: "Novo",
        pending: "Pendente",
        campaignRunning: "Campanha em andamento",
        websiteUser: "Usuário do site",
        newsletterSubscriber: "Inscrito na newsletter",
        inContact: "Em contato",
        signedUp: "Conta criada",
        subscriptionConfirmed: "Assinatura confirmada",
        unsubscribed: "Inscrição cancelada",
        bounced: "E-mail devolvido",
        invalid: "Inválido",
      },
      emailCampaignStage: {
        notStarted: "Não iniciada",
        initial: "Primeiro contato",
        followup1: "E-mail de acompanhamento 1",
        followup2: "E-mail de acompanhamento 2",
        followup3: "E-mail de acompanhamento 3",
        nurture: "Relacionamento",
        reactivation: "Reativação",
      },
      leadSource: {
        website: "Site",
        socialMedia: "Redes sociais",
        emailCampaign: "Campanha de e-mail",
        referral: "Indicação",
        csvImport: "Importação de CSV",
      },
    },
    email: {
      admin: {
        batchUpdate: {
          title: "Atualização em lote concluída",
          subject: "Resultados da atualização em lote",
          preview: "{{totalProcessed}} leads processados",
          message:
            "A atualização em lote terminou. O sistema processou {{totalProcessed}} leads.",
          operationSummary: "Resumo da operação",
          totalMatched: "Total que corresponde aos filtros",
          totalProcessed: "Total processado",
          totalUpdated: "Total atualizado",
          errors: "Erros",
          dryRunNote: "A simulação terminou sem alterar os registros.",
          viewLeads: "Ver leads atualizados",
          error: {
            noData: "Sem dados de atualização em lote",
          },
        },
        batchDelete: {
          title: "Exclusão em lote concluída",
          subject: "Resultados da exclusão em lote",
          preview:
            "{{totalProcessed}} leads processados na operação de exclusão",
          message:
            "A exclusão em lote terminou. O sistema processou {{totalProcessed}} leads.",
          operationSummary: "Resumo da operação",
          totalMatched: "Total que corresponde aos filtros",
          totalProcessed: "Total processado",
          totalDeleted: "Total excluído",
          errors: "Erros",
          dryRunNote: "A simulação terminou sem excluir registros.",
          viewLeads: "Ver leads",
          error: {
            noData: "Sem dados de exclusão em lote",
          },
        },
      },
      error: {
        general: {
          internal_server_error: "Erro interno do servidor",
        },
      },
    },
  },
  campaigns: {
    category: "Gestão de campanhas",
    tags: {
      campaigns: "Campanhas",
      management: "Gestão",
    },
    campaignStarter: {
      category: "Gestão de campanhas",
      tag: "Iniciar campanhas",
      task: {
        description:
          "Inicie campanhas para novos leads mudando o status deles para PENDING",
      },
      errors: {
        server: {
          title: "Erro no servidor",
          description: "Erro ao processar a solicitação de início de campanhas",
        },
        invalidTransition:
          "Essa mudança de status não permite iniciar a campanha",
        unauthorized: {
          title: "Autenticação necessária",
          description: "Autenticação necessária",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Acesso negado",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros da solicitação inválidos",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso não encontrado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados",
        },
      },
      post: {
        title: "Iniciar campanhas",
        description: "Inicie campanhas para novos leads",
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          forbidden: { title: "Acesso negado", description: "Acesso negado" },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro ao iniciar campanhas",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        fields: {
          timezone: {
            label: "Fuso horário",
            description: "Fuso horário do navegador para converter os horários",
          },
          dryRun: {
            label: "Simulação",
            description: "Execute sem aplicar alterações",
          },
          force: {
            label: "Forçar execução",
            description: "Ignore as restrições de dias e horários",
          },
        },
        response: {
          leadsProcessed: "Leads processados",
          leadsStarted: "Leads com campanha iniciada",
          leadsSkipped: "Leads ignorados",
          executionTimeMs: "Tempo de execução (ms)",
          errors: "Erros",
          quotaDetails: "Detalhes dos limites",
        },
        success: {
          title: "Tarefa de início de campanhas concluída",
          description: "A tarefa de início de campanhas terminou",
        },
      },
      get: {
        title: "Consultar configuração de início de campanhas",
        description: "Consulte a configuração de início de campanhas",
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          forbidden: { title: "Acesso negado", description: "Acesso negado" },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        fields: {
          timezone: {
            label: "Fuso horário",
            description: "Fuso horário do navegador para converter os horários",
          },
        },
        response: {
          dryRun: "Modo de simulação",
          minAgeHours: "Idade mínima do lead (horas)",
          enabledDays: "Dias ativos",
          enabledHours: "Horários ativos",
          localeConfig: "Configuração por idioma e região",
          leadsPerWeek: "Leads por semana",
          schedule: "Agendamento",
          enabled: "Ativo",
          priority: "Prioridade",
          timeout: "Tempo limite",
          retries: "Novas tentativas",
          retryDelay: "Intervalo entre tentativas",
        },
        success: {
          title: "Configuração carregada",
          description: "A configuração de início de campanhas foi carregada",
        },
      },
      put: {
        title: "Configuração de início de campanhas",
        description: "Atualize a configuração de início de campanhas",
        dryRun: {
          label: "Modo de simulação",
          description: "Ative o modo de simulação para testar",
        },
        minAgeHours: {
          label: "Idade mínima do lead (horas)",
          description:
            "Tempo mínimo em horas desde a criação do lead para poder processá-lo",
        },
        enabledDays: {
          label: "Dias ativos",
          description: "Dias da semana em que as campanhas podem rodar",
          monday: "Segunda-feira",
          tuesday: "Terça-feira",
          wednesday: "Quarta-feira",
          thursday: "Quinta-feira",
          friday: "Sexta-feira",
          saturday: "Sábado",
          sunday: "Domingo",
        },
        enabledHours: {
          label: "Horários ativos",
          description: "Horários em que as campanhas podem rodar",
          start: {
            label: "Hora de início",
            description: "Hora do dia em que as campanhas começam (0-23)",
          },
          end: {
            label: "Hora de término",
            description: "Hora do dia em que as campanhas terminam (0-23)",
          },
        },
        localeConfig: {
          label: "Configuração por idioma e região",
          description:
            "Leads por semana, dias e horários ativos para cada idioma e região",
        },
        leadsPerWeek: {
          label: "Leads por semana",
          description: "Número máximo de leads a processar por semana",
        },
        schedule: {
          label: "Agendamento",
          description: "Agendamento da execução das campanhas",
        },
        enabled: {
          label: "Ativo",
          description: "Ative ou desative a tarefa de início de campanhas",
        },
        priority: {
          label: "Prioridade",
          description: "Nível de prioridade para executar as campanhas",
        },
        timeout: {
          label: "Tempo limite",
          description: "Tempo limite em milissegundos",
        },
        retries: {
          label: "Novas tentativas",
          description: "Número de novas tentativas",
        },
        retryDelay: {
          label: "Intervalo entre tentativas",
          description: "Intervalo entre novas tentativas em milissegundos",
        },
        success: {
          title: "Configuração salva",
          description: "A configuração de início de campanhas foi salva",
        },
      },
      priority: {
        critical: "Crítica",
        high: "Alta",
        medium: "Média",
        low: "Baixa",
        background: "Segundo plano",
        filter: {
          all: "Todas as prioridades",
          highAndAbove: "Alta ou superior",
          mediumAndAbove: "Média ou superior",
        },
      },
      widget: {
        title: "Iniciar campanhas",
        titleSaved: "Configuração salva",
        description:
          "Inicie campanhas para novos leads que já podem receber contato.",
        saving: "Salvando...",
        save: "Salvar configurações",
        addLocale: "+ Adicionar idioma e região",
        guidanceTitle: "Configurar o início de campanhas",
        guidanceDescription:
          "Defina o agendamento, os dias e horários ativos, as metas semanais de leads e as configurações da tarefa cron.",
        runButton: "Iniciar campanhas",
        running: "Executando...",
        done: "Concluído",
        perRunBudget:
          "~{{perRunBudget}} leads por execução · {{totalRunsPerWeek}} execuções por semana",
        perRunBudgetFractional:
          "{{exactBudget}} por execução · {{totalRunsPerWeek}} execuções por semana (a fração se acumula entre execuções)",
        perRunBudgetZeroHint:
          "Aumente o limite semanal de leads ou reduza a frequência de execução",
        sections: {
          general: "Geral",
          generalDescription:
            "Ative o início de campanhas e o modo de simulação.",
          schedule: "Agendamento",
          scheduleDescription:
            "Escolha quando as campanhas podem rodar. Defina o agendamento cron, os dias e os horários ativos.",
          hoursTimezoneNote:
            "Os horários seguem o fuso do seu navegador ({{offset}}). O servidor os armazena em UTC.",
          quotas: "Limites",
          quotasDescription:
            "Defina quantos leads processar por semana para cada idioma e região.",
          advanced: "Avançado",
          advancedDescription:
            "Configure a execução da tarefa, incluindo prioridade, tempo limite e novas tentativas.",
        },
        days: {
          mon: "Seg",
          tue: "Ter",
          wed: "Qua",
          thu: "Qui",
          fri: "Sex",
          sat: "Sáb",
          sun: "Dom",
        },
      },
    },
    emailCampaigns: {
      category: "Gestão de campanhas",
      tag: "Campanhas de e-mail",
      task: {
        description:
          "Envie campanhas automáticas por e-mail conforme a etapa do lead e a programação",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Autenticação necessária",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Acesso negado",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros da solicitação inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso não encontrado",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
      },
      post: {
        title: "Campanhas de e-mail",
        description: "Processe campanhas de e-mail para leads",
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          forbidden: { title: "Acesso negado", description: "Acesso negado" },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        fields: {
          batchSize: {
            label: "Tamanho do lote",
            description: "Número de leads a processar por lote",
          },
          maxEmailsPerRun: {
            label: "Limite de e-mails por execução",
            description: "Número máximo de e-mails a enviar por execução",
          },
          dryRun: {
            label: "Simulação",
            description: "Execute sem enviar e-mails",
          },
        },
        response: {
          emailsScheduled: "E-mails agendados",
          emailsSent: "E-mails enviados",
          emailsFailed: "E-mails com falha no envio",
          leadsProcessed: "Leads processados",
        },
        success: {
          title: "Sucesso",
          description: "Operação concluída",
        },
      },
      get: {
        title: "Consultar configuração das campanhas de e-mail",
        description:
          "Consulte a configuração da tarefa de campanhas de e-mail em segundo plano",
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          forbidden: { title: "Acesso negado", description: "Acesso negado" },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        response: {
          enabled: "Ativo",
          dryRun: "Modo de simulação",
          batchSize: "Tamanho do lote",
          maxEmailsPerRun: "Limite de e-mails por execução",
          schedule: "Agendamento",
          priority: "Prioridade",
          timeout: "Tempo limite",
          retries: "Novas tentativas",
          retryDelay: "Intervalo entre tentativas",
        },
        success: {
          title: "Configuração carregada",
          description: "A configuração das campanhas de e-mail foi carregada",
        },
      },
      put: {
        title: "Configuração das campanhas de e-mail",
        description:
          "Atualize a configuração da tarefa de campanhas de e-mail em segundo plano",
        enabled: {
          label: "Ativo",
          description:
            "Ative ou desative a tarefa de campanhas de e-mail em segundo plano",
        },
        dryRun: {
          label: "Modo de simulação",
          description: "Processe os e-mails sem enviá-los",
        },
        batchSize: {
          label: "Tamanho do lote",
          description: "Número de leads a processar por lote (1–100)",
        },
        maxEmailsPerRun: {
          label: "Limite de e-mails por execução",
          description:
            "Número máximo de e-mails a enviar por execução em segundo plano (1–1000)",
        },
        schedule: {
          label: "Agendamento",
          description:
            "Expressão cron que define quando rodar as campanhas de e-mail",
        },
        priority: {
          label: "Prioridade",
          description: "Nível de prioridade para executar a tarefa",
        },
        timeout: {
          label: "Tempo limite (ms)",
          description: "Tempo máximo de execução em milissegundos",
        },
        retries: {
          label: "Novas tentativas",
          description: "Número de novas tentativas em caso de falha",
        },
        retryDelay: {
          label: "Intervalo entre tentativas (ms)",
          description: "Intervalo entre novas tentativas em milissegundos",
        },
        success: {
          title: "Configuração salva",
          description: "A configuração das campanhas de e-mail foi salva",
        },
      },
      priority: {
        critical: "Crítica",
        high: "Alta",
        medium: "Média",
        low: "Baixa",
        background: "Segundo plano",
      },
      widget: {
        title: "Configuração das campanhas de e-mail",
        titleSaved: "Configuração salva",
        saving: "Salvando...",
        save: "Salvar configurações",
        guidanceTitle: "Configurar a tarefa de campanhas de e-mail",
        guidanceDescription:
          "Ative ou desative a tarefa cron das campanhas de e-mail e defina os horários, o tamanho do lote e as opções de execução.",
        runButton: "Executar agora",
        running: "Executando...",
        done: "Concluído",
        sections: {
          general: "Geral",
          generalDescription:
            "Ative a tarefa de campanhas de e-mail e o modo de simulação.",
          schedule: "Agendamento",
          scheduleDescription: "Defina no cron quando enviar os e-mails.",
          processing: "Processamento",
          processingDescription:
            "Defina quantos leads e e-mails processar a cada execução.",
          advanced: "Avançado",
          advancedDescription:
            "Configure a execução da tarefa, incluindo prioridade, tempo limite e novas tentativas.",
        },
      },
    },
    emails: {
      common: {
        logoPart1: "Próximo",
        logoPart2: "Vibe",
      },
      email: {
        template: {
          tagline: "Crie produtos melhores em menos tempo",
        },
      },
      emailJourneys: {
        components: {
          footer: {
            copyright: "© 2024 {{appName}}. Todos os direitos reservados.",
            helpText:
              "Se tiver alguma dúvida, escreva para {{config.emails.support}}",
            unsubscribeText: "Quer deixar de receber estes e-mails?",
            unsubscribeLink: "Cancelar inscrição",
          },
          socialProof: {
            quotePrefix: "201C",
            quoteSuffix: "201D",
            attribution: "Nome do cliente, empresa",
          },
        },
      },
      journeys: {
        emailJourneys: {
          components: {
            defaults: {
              signatureName: "Uma pessoa que também usa o unbottled.ai",
              previewLeadId: "preview-lead-id",
              previewEmail: "preview@example.com",
              previewBusinessName: "Acme Corp",
              previewContactName: "Usuário de teste",
              previewPhone: "+1234567890",
              previewCampaignId: "preview-campaign-id",
            },
            footer: {
              unsubscribeText:
                "Você recebe estes e-mails porque aceitou recebê-los.",
              unsubscribeLink: "Cancelar inscrição",
            },
            journeyInfo: {
              uncensoredConvert: {
                name: "Fã da IA sem censura",
                description:
                  "Uma pessoa que se empolgou com o unbottled.ai e conta como o descobriu",
                longDescription:
                  "Relato pessoal sobre como alguém descobriu o produto, com aviso claro sobre o vínculo de afiliado",
                characteristics: {
                  tone: "Tom informal, de quem divide um segredo",
                  story: "Relato pessoal verdadeiro",
                  transparency: "Aviso claro sobre o vínculo de afiliado",
                  angle: "Enfoque na liberdade de usar IA sem censura",
                  energy: "Entusiasmo de quem recomenda o que usa",
                },
              },
              sideHustle: {
                name: "Renda extra",
                description:
                  "Um afiliado que mostra como usa o produto de verdade",
                longDescription:
                  "Um afiliado que deixa claro o vínculo e compartilha exemplos reais de uso toda semana",
                characteristics: {
                  disclosure:
                    "Aviso completo sobre o vínculo de afiliado logo de início",
                  updates: "Novos exemplos de uso toda semana",
                  income: "Relato sobre renda passiva",
                  proof: "Resultados na prática",
                  energy: "Relato franco sobre ganhar renda extra",
                },
              },
              quietRecommendation: {
                name: "Indicação discreta",
                description:
                  "Um profissional indica uma ferramenta que já testou",
                longDescription:
                  "Um profissional indica, sem alarde, uma ferramenta que testou por semanas",
                characteristics: {
                  signal: "Curto e direto ao ponto",
                  specifics: "Exemplos concretos",
                  testing: "Relato de três semanas de testes",
                  comparison: "Comparação franca com o ChatGPT",
                  affiliate: "Menção breve ao vínculo de afiliado",
                },
              },
              signupNurture: {
                name: "Primeiros passos após criar conta",
                description: "Sequência para quem acabou de criar uma conta",
                longDescription:
                  "E-mails de boas-vindas com os primeiros passos na plataforma",
              },
              retention: {
                name: "Retenção",
                description: "Convide assinantes a explorar mais recursos",
                longDescription:
                  "E-mails que mostram o que os assinantes ativos podem fazer com os recursos da plataforma",
              },
              winback: {
                name: "Reconquista",
                description:
                  "Convide quem parou de usar ou cancelou a assinatura a voltar",
                longDescription:
                  "Campanha para trazer de volta quem deixou de usar a plataforma ou cancelou a assinatura",
              },
              newsletterMay2026: {
                name: "Newsletter de maio de 2026",
                description:
                  "Edição especial sobre Cortex, Dreamer, Autopilot e geração de mídia",
                longDescription:
                  "Edição de maio de 2026 para quem criou conta, com explicações sobre falhas e os destaques dos novos recursos",
              },
              newsletterNov2026: {
                name: "Newsletter de novembro de 2026",
                description:
                  "Edição especial para trazer usuários de volta, com um companheiro do seu lado, filtro à sua escolha e um modelo padrão mais barato",
                longDescription:
                  "Edição de novembro de 2026 para quem aceitou receber a newsletter, com foco na proposta de ter um companheiro do seu lado e no modelo padrão mais barato",
              },
            },
          },
        },
      },
      services: {
        scheduler: {
          cancelledBySystem: "O sistema cancelou a operação",
        },
        abTesting: {
          invalidWeights: "A soma dos pesos das variantes deve ser de 100%",
          negativeWeight: "O peso da variante deve ser maior que zero",
        },
        post: {
          title: "Serviços",
          description: "Endpoint de serviços",
          form: {
            title: "Configuração dos serviços",
            description: "Defina os parâmetros dos serviços",
          },
          response: {
            title: "Resposta",
            description: "Dados da resposta dos serviços",
          },
          errors: {
            unauthorized: {
              title: "Autenticação necessária",
              description: "Autenticação necessária",
            },
            validation: {
              title: "Erro de validação",
              description: "Parâmetros da solicitação inválidos",
            },
            server: {
              title: "Erro no servidor",
              description: "Erro interno do servidor",
            },
            unknown: {
              title: "Erro desconhecido",
              description: "Ocorreu um erro desconhecido",
            },
            network: {
              title: "Erro de rede",
              description: "A conexão falhou",
            },
            forbidden: {
              title: "Acesso negado",
              description: "Acesso negado",
            },
            notFound: {
              title: "Não encontrado",
              description: "Recurso não encontrado",
            },
            conflict: {
              title: "Conflito",
              description: "Houve um conflito de dados",
            },
          },
          success: {
            title: "Sucesso",
            description: "Operação concluída",
          },
        },
      },
      testMail: {
        category: "Leads",
        tags: {
          campaigns: "Campanhas",
          leads: "Leads",
        },
        post: {
          title: "E-mail de teste",
          description:
            "Envie um e-mail de teste com dados personalizados do lead",
          form: {
            title: "Configuração do e-mail de teste",
            description: "Defina os parâmetros do teste e os dados do lead",
          },
          campaignType: {
            label: "Tipo de campanha",
            description: "Tipo de campanha de e-mail",
            placeholder: "Informe o tipo de campanha",
          },
          emailJourneyVariant: {
            label: "Variante da sequência de e-mails",
            description: "Variante do teste A/B da sequência de e-mails",
            placeholder: "Escolha a variante da sequência",
          },
          emailCampaignStage: {
            label: "Etapa da campanha de e-mail",
            description: "Etapa atual da campanha de e-mail",
            placeholder: "Escolha a etapa da campanha",
          },
          testEmail: {
            label: "Endereço de e-mail de teste",
            description:
              "Endereço para o qual você quer enviar o e-mail de teste",
            placeholder: "test@example.com",
          },
          leadData: {
            title: "Dados do lead",
            description: "Dados do lead que entram no modelo de e-mail",
            businessName: {
              label: "Nome da empresa",
              description: "Nome da empresa",
              placeholder: "Acme Corporation",
            },
            contactName: {
              label: "Nome do contato",
              description: "Nome da pessoa de contato",
              placeholder: "John Doe",
            },
            website: {
              label: "Site",
              description: "URL do site da empresa",
              placeholder: "https://example.com",
            },
            country: {
              label: "País",
              description: "Código do país",
              placeholder: "GLOBAL",
            },
            language: {
              label: "Idioma",
              description: "Código do idioma de preferência",
              placeholder: "en",
            },
            status: {
              label: "Status",
              description: "Status do lead",
              placeholder: "NEW",
            },
            source: {
              label: "Origem",
              description: "Origem do lead",
              placeholder: "WEBSITE",
            },
            notes: {
              label: "Observações",
              description: "Observações adicionais sobre o lead",
              placeholder: "Digite outras observações",
            },
          },
          response: {
            title: "Resultado do e-mail de teste",
            description: "Resultado do envio do e-mail de teste",
            success: {
              content: "Sucesso",
            },
            messageId: {
              content: "ID da mensagem",
            },
            testEmail: {
              content: "E-mail de teste",
            },
            subject: {
              content: "Assunto do e-mail",
            },
            sentAt: {
              content: "Data de envio",
            },
          },
          errors: {
            unauthorized: {
              title: "Autenticação necessária",
              description: "Autenticação necessária",
            },
            validation: {
              title: "Erro de validação",
              description: "Parâmetros da solicitação inválidos",
            },
            server: {
              title: "Erro no servidor",
              description: "Erro interno do servidor",
            },
            unknown: {
              title: "Erro desconhecido",
              description: "Ocorreu um erro desconhecido",
            },
            network: {
              title: "Erro de rede",
              description: "A conexão falhou",
            },
            forbidden: {
              title: "Acesso negado",
              description: "Acesso negado",
            },
            notFound: {
              title: "Não encontrado",
              description: "Recurso não encontrado",
            },
            unsavedChanges: {
              title: "Alterações não salvas",
              description: "Há alterações não salvas",
            },
            conflict: {
              title: "Conflito",
              description: "Houve um conflito de dados",
            },
            templateNotFound: {
              title: "Modelo não encontrado",
              description:
                "Nenhum modelo de e-mail corresponde aos parâmetros informados",
            },
            sendingFailed: {
              title: "Falha no envio",
              description: "Não foi possível enviar o e-mail de teste",
            },
          },
          success: {
            title: "Sucesso",
            description: "E-mail de teste enviado",
          },
          selectionCriteria: "Critérios de seleção de SMTP",
          widget: {
            title: "Enviar e-mail de teste",
            send: "Enviar e-mail de teste",
            sending: "Enviando...",
            successMessage: "E-mail de teste enviado",
            sentTo: "Enviado para: ",
            subject: "Assunto: ",
            sentAt: "Enviado em: ",
            campaignConfig: "Configuração da campanha",
            sendAnother: "Enviar outro",
          },
        },
      },
    },
  },
  create: {
    category: "Leads",
    tags: {
      leads: "Leads",
      create: "Criar",
    },

    enums: {
      leadSource: {
        website: "Site",
        socialMedia: "Redes sociais",
        emailCampaign: "Campanha de e-mail",
        referral: "Indicação",
        csvImport: "Importação de CSV",
      },
    },
    widget: {
      headerLeadCreated: "Lead criado",
      headerCreateLead: "Criar lead",
      subheaderFillDetails: "Preencha os dados abaixo",
      fallbackLeadName: "Lead",
      buttonCopyId: "Copiar ID",
      buttonViewLead: "Ver lead",
      buttonEditLead: "Editar lead",
      buttonBackToList: "Voltar à lista",
    },
    post: {
      title: "Criar lead",
      description: "Crie um lead no sistema",
      backButton: {
        label: "Voltar aos leads",
      },
      submitButton: {
        label: "Criar lead",
        loadingText: "Criando lead...",
      },
      form: {
        title: "Formulário de novo lead",
        description: "Preencha os dados para criar um lead",
      },
      contactInfo: {
        title: "Dados de contato",
        description: "Dados do contato principal do lead",
      },
      email: {
        label: "Endereço de e-mail",
        description: "Endereço de e-mail principal para contato",
        placeholder: "john@example.com",
      },
      businessName: {
        label: "Nome da empresa",
        description: "Nome da empresa ou do negócio",
        placeholder: "Example Corp",
      },
      phone: {
        label: "Número de telefone",
        description: "Telefone de contato com código do país",
        placeholder: "+1234567890",
      },
      website: {
        label: "Site",
        description: "URL do site da empresa",
        placeholder: "https://example.com",
      },
      locationPreferences: {
        title: "Localização e preferências",
        description: "Localização e idioma de preferência",
      },
      country: {
        label: "País",
        description: "Localização da empresa ou mercado-alvo",
        placeholder: "Escolha um país",
      },
      language: {
        label: "Idioma",
        description: "Idioma de preferência para contato",
        placeholder: "Escolha um idioma",
      },
      leadDetails: {
        title: "Detalhes do lead",
        description: "Outras informações sobre o lead",
      },
      source: {
        label: "Origem do lead",
        description: "Como o lead chegou até você",
        placeholder: "Escolha a origem",
      },
      notes: {
        label: "Observações",
        description: "Observações ou comentários adicionais",
        placeholder: "Digite outras informações...",
      },
      response: {
        title: "Lead criado",
        description: "Dados do lead que você acabou de criar",
        summary: {
          title: "Resumo do lead",
          id: "ID do lead",
          businessName: "Nome da empresa",
          email: "Endereço de e-mail",
          status: "Status do lead",
        },
        contactDetails: {
          title: "Dados de contato",
          phone: "Número de telefone",
          website: "URL do site",
          country: "País",
          language: "Idioma",
        },
        trackingInfo: {
          title: "Dados de rastreamento",
          source: "Origem do lead",
          emailsSent: "Total de e-mails",
          currentCampaignStage: "Etapa da campanha",
        },
        metadata: {
          title: "Metadados",
          notes: "Observações",
          createdAt: "Data de criação",
          updatedAt: "Última atualização",
        },
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para criar leads",
        },
        validation: {
          title: "Erro de validação",
          description: "Os dados do lead são inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor ao criar o lead",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido ao criar o lead",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a criação do lead",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para criar leads",
        },
        notFound: {
          title: "Não encontrado",
          description: "Recurso necessário para criar o lead não encontrado",
        },
        conflict: {
          title: "Conflito",
          description: "O lead já existe ou houve um conflito de dados",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes no formulário do lead",
        },
      },
      success: {
        title: "Lead criado",
        description: "Lead criado",
      },
    },
    email: {
      welcome: {
        subject: "Boas-vindas a {{companyName}}",
        title: "{{businessName}}, boas-vindas a {{companyName}}!",
        preview: "Veja como começar.",
        greeting:
          "{{businessName}}, boas-vindas a {{companyName}}! Que bom ter você aqui.",
        defaultName: "Olá",
        introduction:
          "Valeu pelo interesse. Seus dados chegaram e alguém da nossa equipe vai ler.",
        nextSteps: {
          title: "E agora?",
          step1Number: "1.",
          step1:
            "Comece a conversar já, sem configurar nada nem cadastrar cartão.",
          step2Number: "2.",
          step2:
            "Ficou com alguma dúvida? Responda a este e-mail. Alguém da equipe vai ler.",
          step3Number: "3.",
          step3: "Respondemos assim que possível.",
        },
        cta: {
          getStarted: "Começar a conversar",
        },
        support:
          "Tem alguma dúvida? Responda a este e-mail ou escreva para {{supportEmail}}",
        error: {
          noEmail: "Informe um endereço de e-mail para enviar as boas-vindas",
        },
      },
      admin: {
        newLead: {
          subject: "Novo lead: {{businessName}}",
          title: "Novo lead cadastrado",
          preview: "Entre em contato com o novo lead de {{businessName}}",
          message:
            "Chegou um novo lead de {{businessName}}. Confira os dados para dar seguimento.",
          leadDetails: "Detalhes do lead",
          businessName: "Nome da empresa",
          email: "E-mail",
          phone: "Telefone",
          website: "Site",
          source: "Origem",
          status: "Status",
          notes: "Observações",
          notProvided: "Não informado",
          viewLead: "Ver detalhes do lead",
          viewAllLeads: "Ver todos os leads",
          error: {
            noData:
              "Informe os dados do lead para enviar a notificação à equipe",
          },
          defaultName: "Novo lead",
        },
      },
      error: {
        general: {
          internal_server_error: "Erro interno do servidor",
        },
      },
    },
  },
  export: {
    category: "Leads",
    tags: {
      leads: "Leads",
      export: "Exportar",
    },

    get: {
      title: "Exportar leads",
      description: "Exporte os dados de leads para um arquivo",
      form: {
        title: "Configuração da exportação",
        description: "Defina os parâmetros e filtros para exportar os leads",
      },
      format: {
        label: "Formato de exportação",
        description: "Formato do arquivo de exportação",
      },
      status: {
        label: "Status do lead",
        description: "Filtre pelo status do lead",
      },
      country: {
        label: "País",
        description: "Filtre por país",
        placeholder: "Escolha o país",
      },
      language: {
        label: "Idioma",
        description: "Filtre por idioma",
        placeholder: "Escolha o idioma",
      },
      source: {
        label: "Origem do lead",
        description: "Filtre pela origem do lead",
        placeholder: "Escolha a origem",
      },
      search: {
        label: "Buscar",
        description: "Busque leads por texto",
        placeholder: "Buscar leads...",
      },
      dateFrom: {
        label: "Data de início",
        description: "Exporte leads criados a partir desta data",
      },
      dateTo: {
        label: "Data de término",
        description: "Exporte leads criados até esta data",
      },
      includeMetadata: {
        label: "Incluir metadados",
        description: "Inclua as datas e horas de criação e atualização",
      },
      includeEngagementData: {
        label: "Incluir dados de interações",
        description:
          "Inclua informações de rastreamento de e-mails e campanhas",
      },
      response: {
        title: "Arquivo de exportação",
        description: "Arquivo gerado com os dados dos leads",
        fileName: "Nome do arquivo",
        fileContent: "Conteúdo do arquivo (Base64)",
        mimeType: "Tipo MIME",
        totalRecords: "Total de registros",
        exportedAt: "Data da exportação",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para exportar leads",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros ou filtros de exportação inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor durante a exportação",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido durante a exportação",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a exportação",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para exportar leads",
        },
        notFound: {
          title: "Sem dados",
          description: "Nenhum lead corresponde aos filtros de exportação",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a exportação",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes no formulário de exportação",
        },
      },
      success: {
        title: "Exportação concluída",
        description: "A exportação dos leads terminou",
      },
    },
    widget: {
      exportLeads: "Exportar leads",
      import: "Importar",
      viewList: "Ver lista",
      importLeadsTitle: "Importar leads",
      viewLeadsListTitle: "Ver lista de leads",
      copyCsvTitle: "Copiar conteúdo do CSV para a área de transferência",
      generatingExport: "Gerando arquivo de exportação…",
      generatingExportHint:
        "Se houver muitos registros, isso pode levar um tempo",
      exportReady: "Exportação pronta",
      fileReadyToDownload: "Seu arquivo já está pronto para baixar",
      records: "Registros",
      format: "Formato",
      fileSize: "Tamanho do arquivo",
      copied: "Copiado!",
      copy: "Copiar",
      download: "Baixar",
      exportedAt: "Exportado em:",
      nextSteps: "Próximos passos:",
      viewLeads: "Ver leads",
      importLeads: "Importar leads",
      configureExport: "Configurar exportação",
      configureExportHint:
        "Escolha o formato e os filtros abaixo. Depois, clique em Exportar para gerar o arquivo",
      formatLabel: "Formato",
      formatHint: "Escolha CSV ou Excel (XLSX)",
      statusFilter: "Filtro de status",
      statusFilterHint: "Exporte só os leads com o status selecionado",
      dateRange: "Período",
      dateRangeHint: "Limite a exportação a um período específico",
      metadataEngagement: "Metadados e interações",
      metadataEngagementHint:
        "Inclua colunas extras para analisar os dados em mais detalhe",
      viewLeadsList: "Ver lista de leads",
      excelSpreadsheet: "Planilha do Excel",
      csvFile: "Arquivo CSV",
    },
    enums: {
      exportFormat: {
        csv: "CSV",
        xlsx: "Excel",
      },
      leadStatus: {
        new: "Novo",
        pending: "Pendente",
        campaignRunning: "Campanha em andamento",
        websiteUser: "Usuário do site",
        newsletterSubscriber: "Inscrito na newsletter",
        inContact: "Em contato",
        signedUp: "Conta criada",
        subscriptionConfirmed: "Assinatura confirmada",
        unsubscribed: "Inscrição cancelada",
        bounced: "E-mail devolvido",
        invalid: "Inválido",
      },
      leadSource: {
        website: "Site",
        socialMedia: "Redes sociais",
        emailCampaign: "Campanha de e-mail",
        referral: "Indicação",
        csvImport: "Importação de CSV",
      },
    },
    headers: {
      email: "E-mail",
      businessName: "Nome da empresa",
      contactName: "Nome do contato",
      phone: "Telefone",
      country: "País",
      language: "Idioma",
      status: "Status",
      source: "Origem",
      website: "Site",
      notes: "Observações",
      campaignStage: "Etapa da campanha",
      emailsSent: "E-mails enviados",
      emailsOpened: "E-mails abertos",
      emailsClicked: "Cliques em e-mails",
      lastEmailSent: "Último e-mail enviado",
      lastEngagement: "Última interação",
      unsubscribedAt: "Data de cancelamento da inscrição",
      createdAt: "Data de criação",
      updatedAt: "Data de atualização",
      lastEngagementAt: "Última interação",
      metadata: "Metadados",
      ipAddress: "Endereço IP",
      userAgent: "Agente do usuário",
      deviceType: "Tipo de dispositivo",
      browser: "Navegador",
      os: "Sistema operacional",
      referralCode: "Código de indicação",
    },
  },
  import: {
    tags: {
      import: "Importar",
      leads: "Leads",
      csv: "CSV",
    },

    category: "Importação de dados",
    post: {
      title: "Importar leads",
      description: "Importe leads de um arquivo CSV",
      form: {
        title: "Configuração da importação",
        description: "Defina os parâmetros para importar os leads",
      },
      file: {
        label: "Arquivo CSV",
        description: "Conteúdo do arquivo CSV codificado em Base64",
        placeholder: "Cole o conteúdo do CSV codificado em Base64",
        helpText: "Envie um arquivo CSV com os dados dos leads",
      },
      fileName: {
        label: "Nome do arquivo",
        description: "Nome do arquivo CSV",
        placeholder: "leads.csv",
        helpText: "Dê um nome que identifique o conteúdo do arquivo",
      },
      skipDuplicates: {
        label: "Ignorar duplicados",
        description: "Ignore leads com endereços de e-mail duplicados",
        helpText: "Ative para pular automaticamente os e-mails que já existem",
      },
      updateExisting: {
        label: "Atualizar leads existentes",
        description: "Atualize os leads existentes com os novos dados",
        helpText: "Ative para atualizar os leads que já existem",
      },
      defaultCountry: {
        label: "País padrão",
        description:
          "País que será usado quando o lead não tiver um país informado",
        helpText: "Escolha o código do país padrão",
      },
      defaultLanguage: {
        label: "Idioma padrão",
        description:
          "Idioma que será usado quando o lead não tiver um idioma informado",
        helpText: "Escolha o código do idioma padrão",
      },
      defaultStatus: {
        label: "Status padrão",
        description: "Status inicial dos leads importados",
        helpText: "Escolha o status inicial dos novos leads",
      },
      defaultCampaignStage: {
        label: "Etapa padrão da campanha",
        description:
          "Etapa inicial da campanha de e-mail para os leads importados",
        helpText: "Escolha a etapa inicial da campanha",
      },
      defaultSource: {
        label: "Origem padrão",
        description: "Origem atribuída por padrão aos leads importados",
        helpText: "Escolha a origem do lead para rastreamento",
      },
      useChunkedProcessing: {
        label: "Processar em blocos",
        description: "Processe importações grandes em blocos em segundo plano",
        helpText: "Ative para arquivos com mais de 1000 linhas",
      },
      batchSize: {
        label: "Tamanho do lote",
        description: "Número de linhas a processar por lote",
        helpText: "Recomendação: 2000 linhas por lote",
      },
      response: {
        batchId: "ID do lote",
        totalRows: "Total de linhas",
        successfulImports: "Importações concluídas",
        failedImports: "Importações com falha",
        duplicateEmails: "E-mails duplicados",
        errors: "Erros de importação",
        summary: "Resumo da importação",
        isChunkedProcessing: "Processamento em blocos ativo",
        jobId: "ID da tarefa em segundo plano",
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Parâmetros de importação ou formato CSV inválidos",
        },
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para importar leads",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para importar leads",
        },
        notFound: {
          title: "Não encontrado",
          description: "Arquivo CSV inválido ou não encontrado",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a importação",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor durante a importação",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido durante a importação",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a importação",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes no formulário de importação",
        },
      },
      success: {
        title: "Importação iniciada",
        description: "A importação de leads começou",
      },
      widget: {
        headerTitle: "Importar leads de um CSV",
        exportTemplateButton: "Exportar modelo",
        importGuideTitle: "Guia de importação",
        importGuideSubtitle: "Envie um arquivo CSV com as seguintes colunas:",
        importGuideNote:
          "Só {{email}} é obrigatório. Para as demais colunas, o sistema usa os valores padrão definidos abaixo quando você não as preencher.",
        fileRequirementsTitle: "Requisitos do arquivo",
        fileRequirementFormat:
          "Formato CSV, com valores separados por vírgula e codificação UTF-8",
        fileRequirementHeader:
          "A primeira linha deve conter os nomes das colunas",
        fileRequirementSize:
          "O tamanho máximo recomendado é de 50 MB por envio",
        fileRequirementChunked:
          "Para arquivos com mais de cerca de 5 mil linhas, ative {{chunkedProcessing}} para evitar que o tempo de processamento se esgote",
        chunkedProcessingLabel: "Processamento em blocos",
        downloadTemplateLink: "Baixar modelo de CSV",
        loadingText: "Importando leads…",
        backgroundProcessingTitle: "Processamento em segundo plano",
        backgroundProcessingNote:
          "A importação entrou na fila com o ID {{jobId}}. O sistema está processando {{totalRows}} linhas em segundo plano.",
        checkJobStatusButton: "Acompanhar tarefa",
        stopJobButton: "Interromper tarefa",
        retryFailedButton: "Repetir importações com falha",
        statTotalRows: "Total de linhas",
        statImported: "Importados",
        statDuplicates: "Duplicados",
        statFailed: "Com falha",
        viewImportedLeadsButton: "Ver leads importados",
        retryFailedWithCountButton: "Repetir importações com falha ({{count}})",
        summaryTitle: "Resumo",
        summaryNewLeads: "Novos leads",
        summaryUpdated: "Atualizados",
        summarySkipped: "Ignorados",
        successRateLabel: "Taxa de sucesso",
        importErrorsTitle: "{{count}} erros de importação",
        errorRowLabel: "Linha {{row}}",
        findLeadButton: "Encontrar lead",
      },
    },
    process: {
      tag: "Processamento de importação",
      post: {
        title: "Processar tarefas de importação",
        titleShort: "Processar importação",
        description: "Processe as tarefas pendentes de importação de CSV",
        container: {
          title: "Configuração do processamento de importações",
          description: "Defina os parâmetros de processamento das importações",
        },
        fields: {
          maxJobsPerRun: {
            label: "Limite de tarefas por execução",
            description: "Número máximo de tarefas a processar por execução",
          },
          maxRetriesPerJob: {
            label: "Limite de novas tentativas por tarefa",
            description: "Número máximo de novas tentativas por tarefa",
          },
          dryRun: {
            label: "Simulação",
            description: "Execute sem aplicar alterações",
          },
          selfTaskId: {
            label: "ID da própria tarefa",
            description:
              "ID interno que a tarefa usa para se remover após o processamento",
          },
        },
        response: {
          jobsProcessed: "Tarefas processadas",
          totalRowsProcessed: "Total de linhas processadas",
          successfulImports: "Importações concluídas",
          failedImports: "Importações com falha",
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Acesso negado",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro ao processar as importações",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
        },
        success: {
          title: "Processamento das importações concluído",
          description: "O processamento das tarefas de importação terminou",
        },
      },
    },
    widget: {
      header: {
        title: "Tarefas de importação",
        newImport: "Nova importação",
      },
      filter: {
        all: "Todos",
        completed: "Concluído",
        failed: "Com falha",
        pending: "Pendente",
        running: "Em andamento",
      },
      loading: "Carregando tarefas de importação…",
      empty: {
        title: "Nenhuma tarefa de importação encontrada",
        withFilter: "Experimente outro filtro ou inicie uma nova importação.",
        withoutFilter: "Inicie sua primeira importação para acompanhá-la aqui.",
        newImport: "Nova importação",
      },
    },
    jobs: {
      jobId: {
        category: "Importação de dados",
        tags: {
          leads: "Leads",
          management: "Gestão",
        },

        get: {
          title: "Consultar tarefa de importação",
          description: "Consulte os detalhes de uma tarefa de importação",
          actions: {
            retry: "Tentar de novo",
            stop: "Interromper",
            viewLeads: "Ver leads",
          },
          jobId: {
            label: "ID da tarefa",
            description: "Identificador único da tarefa de importação",
          },
          form: {
            title: "Status da tarefa de importação",
            description: "Status e andamento da tarefa de importação",
          },
          response: {
            title: "Dados da tarefa",
            description: "Detalhes atuais da tarefa de importação",
            info: {
              title: "Dados da tarefa",
              description: "Dados básicos da tarefa",
            },
            id: {
              content: "ID da tarefa",
            },
            fileName: {
              content: "Nome do arquivo",
            },
            status: {
              content: "Status da tarefa",
            },
            progress: {
              title: "Andamento da importação",
              description: "Andamento e estatísticas da importação",
            },
            totalRows: {
              content: "Total de linhas",
            },
            processedRows: {
              content: "Linhas processadas",
            },
            successfulImports: {
              content: "Importações concluídas",
            },
            failedImports: {
              content: "Importações com falha",
            },
            duplicateEmails: {
              content: "E-mails duplicados",
            },
            configuration: {
              title: "Configuração da tarefa",
              description: "Configurações atuais da tarefa",
            },
            currentBatchStart: {
              content: "Linha inicial do lote atual",
            },
            batchSize: {
              content: "Tamanho do lote",
            },
            retryCount: {
              content: "Número de novas tentativas",
            },
            maxRetries: {
              content: "Limite de novas tentativas",
            },
            error: {
              content: "Mensagem de erro",
            },
            timestamps: {
              title: "Datas e horários da tarefa",
              description: "Datas e horários de cada etapa da tarefa",
            },
            createdAt: {
              content: "Data de criação",
            },
            updatedAt: {
              content: "Data de atualização",
            },
            startedAt: {
              content: "Início",
            },
            completedAt: {
              content: "Conclusão",
            },
          },
          errors: {
            validation: {
              title: "Erro de validação",
              description: "O ID da tarefa é inválido",
            },
            unauthorized: {
              title: "Autenticação necessária",
              description: "Entre na sua conta para consultar as tarefas",
            },
            forbidden: {
              title: "Acesso negado",
              description: "Você não tem permissão para consultar esta tarefa",
            },
            notFound: {
              title: "Tarefa não encontrada",
              description: "Nenhuma tarefa de importação com o ID informado",
            },
            server: {
              title: "Erro no servidor",
              description: "Erro ao consultar a tarefa",
            },
            unknown: {
              title: "Erro desconhecido",
              description: "Ocorreu um erro inesperado",
            },
            network: {
              title: "Erro de rede",
              description: "Não foi possível conectar ao servidor",
            },
            unsavedChanges: {
              title: "Alterações não salvas",
              description: "Você tem alterações não salvas",
            },
            conflict: {
              title: "Conflito",
              description: "Houve um conflito ao consultar a tarefa",
            },
          },
          success: {
            title: "Sucesso",
            description: "A tarefa de importação foi carregada",
          },
        },
        patch: {
          title: "Atualizar tarefa de importação",
          description: "Atualize as configurações da tarefa de importação",
          jobId: {
            label: "ID da tarefa",
            description: "Identificador único da tarefa de importação",
          },
          form: {
            title: "Atualizar configurações da tarefa",
            description: "Altere a configuração da tarefa de importação",
          },
          settings: {
            title: "Configurações da tarefa",
            description: "Configurações da tarefa de importação",
          },
          batchSize: {
            label: "Tamanho do lote",
            description: "Número de linhas a processar em cada lote",
            placeholder: "100",
          },
          maxRetries: {
            label: "Limite de novas tentativas",
            description:
              "Número máximo de novas tentativas para as linhas com falha",
            placeholder: "3",
          },
          response: {
            title: "Dados atualizados da tarefa",
            description: "Detalhes atualizados da tarefa de importação",
            info: {
              title: "Dados da tarefa",
              description: "Dados básicos da tarefa",
            },
            id: {
              content: "ID da tarefa",
            },
            fileName: {
              content: "Nome do arquivo",
            },
            status: {
              content: "Status da tarefa",
            },
            progress: {
              title: "Andamento da importação",
              description: "Andamento e estatísticas da importação",
            },
            totalRows: {
              content: "Total de linhas",
            },
            processedRows: {
              content: "Linhas processadas",
            },
            successfulImports: {
              content: "Importações concluídas",
            },
            failedImports: {
              content: "Importações com falha",
            },
            duplicateEmails: {
              content: "E-mails duplicados",
            },
            configuration: {
              title: "Configuração da tarefa",
              description: "Configurações atuais da tarefa",
            },
            currentBatchStart: {
              content: "Linha inicial do lote atual",
            },
            batchSize: {
              content: "Tamanho do lote",
            },
            retryCount: {
              content: "Número de novas tentativas",
            },
            maxRetries: {
              content: "Limite de novas tentativas",
            },
            error: {
              content: "Mensagem de erro",
            },
            timestamps: {
              title: "Datas e horários da tarefa",
              description: "Datas e horários de cada etapa da tarefa",
            },
            createdAt: {
              content: "Data de criação",
            },
            updatedAt: {
              content: "Data de atualização",
            },
            startedAt: {
              content: "Início",
            },
            completedAt: {
              content: "Conclusão",
            },
          },
          errors: {
            validation: {
              title: "Erro de validação",
              description: "Os dados informados são inválidos",
            },
            unauthorized: {
              title: "Autenticação necessária",
              description: "Entre na sua conta para atualizar tarefas",
            },
            forbidden: {
              title: "Acesso negado",
              description: "Você não tem permissão para atualizar esta tarefa",
            },
            notFound: {
              title: "Tarefa não encontrada",
              description: "Nenhuma tarefa de importação com o ID informado",
            },
            server: {
              title: "Erro no servidor",
              description: "Erro ao atualizar a tarefa",
            },
            unknown: {
              title: "Erro desconhecido",
              description: "Ocorreu um erro inesperado",
            },
            network: {
              title: "Erro de rede",
              description: "Não foi possível conectar ao servidor",
            },
            unsavedChanges: {
              title: "Alterações não salvas",
              description: "Você tem alterações não salvas",
            },
            conflict: {
              title: "Conflito na atualização",
              description: "Outro usuário alterou a tarefa",
            },
          },
          success: {
            title: "Sucesso",
            description: "A tarefa de importação foi atualizada",
          },
        },
        delete: {
          title: "Excluir tarefa de importação",
          description: "Exclua uma tarefa de importação",
          jobId: {
            label: "ID da tarefa",
            description:
              "Identificador único da tarefa de importação que você quer excluir",
          },
          form: {
            title: "Excluir tarefa de importação",
            description: "Confirme a exclusão da tarefa de importação",
          },
          response: {
            title: "Resultado da exclusão",
            description: "Resultado da operação de exclusão",
            success: {
              content: "Status da operação",
            },
            message: {
              content: "Mensagem sobre a exclusão",
            },
          },
          errors: {
            validation: {
              title: "Erro de validação",
              description: "O ID da tarefa é inválido",
            },
            unauthorized: {
              title: "Autenticação necessária",
              description: "Entre na sua conta para excluir tarefas",
            },
            forbidden: {
              title: "Acesso negado",
              description: "Você não tem permissão para excluir esta tarefa",
            },
            notFound: {
              title: "Tarefa não encontrada",
              description: "Nenhuma tarefa de importação com o ID informado",
            },
            server: {
              title: "Erro no servidor",
              description: "Erro ao excluir a tarefa",
            },
            unknown: {
              title: "Erro desconhecido",
              description: "Ocorreu um erro inesperado",
            },
            network: {
              title: "Erro de rede",
              description: "Não foi possível conectar ao servidor",
            },
            unsavedChanges: {
              title: "Alterações não salvas",
              description: "Você tem alterações não salvas",
            },
            conflict: {
              title: "Conflito na exclusão",
              description:
                "Aguarde a tarefa sair do processamento para excluí-la",
            },
          },
          success: {
            title: "Sucesso",
            description: "A tarefa de importação foi excluída",
          },
        },
        retry: {
          category: "Importação de dados",
          tags: {
            leads: "Leads",
            management: "Gestão",
          },

          post: {
            title: "Repetir tarefa de importação",
            description: "Repita uma tarefa de importação que falhou",
            jobId: {
              label: "ID da tarefa",
              description:
                "Identificador único da tarefa de importação que você quer repetir",
            },
            form: {
              title: "Repetir tarefa de importação",
              description: "Repita a tarefa de importação que falhou",
            },
            response: {
              title: "Resultado da nova tentativa",
              description: "Resultado da operação de nova tentativa",
              success: {
                content: "Status da operação",
              },
              message: {
                content: "Mensagem sobre a nova tentativa",
              },
            },
            errors: {
              validation: {
                title: "Erro de validação",
                description: "O ID da tarefa é inválido",
              },
              unauthorized: {
                title: "Autenticação necessária",
                description: "Entre na sua conta para repetir tarefas",
              },
              forbidden: {
                title: "Acesso negado",
                description: "Você não tem permissão para repetir esta tarefa",
              },
              notFound: {
                title: "Tarefa não encontrada",
                description: "Nenhuma tarefa de importação com o ID informado",
              },
              server: {
                title: "Erro no servidor",
                description: "Erro ao repetir a tarefa",
              },
              unknown: {
                title: "Erro desconhecido",
                description: "Ocorreu um erro inesperado",
              },
              network: {
                title: "Erro de rede",
                description: "Não foi possível conectar ao servidor",
              },
              unsavedChanges: {
                title: "Alterações não salvas",
                description: "Você tem alterações não salvas",
              },
              conflict: {
                title: "Conflito na nova tentativa",
                description:
                  "Aguarde a tarefa sair do processamento para repeti-la",
              },
            },
            success: {
              title: "Sucesso",
              description: "A tarefa de importação foi executada de novo",
            },
          },
          widget: {
            title: "Repetir tarefa de importação",
            successMessage: "Nova tentativa iniciada",
          },
        },
        stop: {
          category: "Importação de dados",
          tags: {
            leads: "Leads",
            management: "Gestão",
          },

          post: {
            title: "Interromper tarefa de importação",
            description: "Interrompa uma tarefa de importação em andamento",
            jobId: {
              label: "ID da tarefa",
              description:
                "Identificador único da tarefa de importação que você quer interromper",
            },
            form: {
              title: "Interromper tarefa de importação",
              description: "Interrompa a tarefa de importação em andamento",
            },
            response: {
              title: "Resultado da interrupção",
              description: "Resultado da operação de interrupção",
              success: {
                content: "Status da operação",
              },
              message: {
                content: "Mensagem sobre a interrupção",
              },
            },
            errors: {
              validation: {
                title: "Erro de validação",
                description: "O ID da tarefa é inválido",
              },
              unauthorized: {
                title: "Autenticação necessária",
                description: "Entre na sua conta para interromper tarefas",
              },
              forbidden: {
                title: "Acesso negado",
                description:
                  "Você não tem permissão para interromper esta tarefa",
              },
              notFound: {
                title: "Tarefa não encontrada",
                description: "Nenhuma tarefa de importação com o ID informado",
              },
              server: {
                title: "Erro no servidor",
                description: "Erro ao interromper a tarefa",
              },
              unknown: {
                title: "Erro desconhecido",
                description: "Ocorreu um erro inesperado",
              },
              network: {
                title: "Erro de rede",
                description: "Não foi possível conectar ao servidor",
              },
              unsavedChanges: {
                title: "Alterações não salvas",
                description: "Você tem alterações não salvas",
              },
              conflict: {
                title: "Conflito na interrupção",
                description:
                  "Só dá para interromper uma tarefa em processamento",
              },
            },
            success: {
              title: "Sucesso",
              description: "A tarefa de importação foi interrompida",
            },
          },
          widget: {
            title: "Interromper tarefa de importação",
            successMessage: "Tarefa interrompida",
          },
        },
        widget: {
          status: {
            title: "Status da tarefa de importação",
            loadingJobStatus: "Carregando status da tarefa…",
            totalRows: "Total de linhas",
            processed: "Processados",
            imported: "Importados",
            failed: "Com falha",
            duplicates: "Duplicados",
            progress: "Andamento",
            configurationTitle: "Configuração",
            batchSize: "Tamanho do lote",
            batchStart: "Início do lote",
            retries: "Novas tentativas",
            timestampsTitle: "Datas e horários",
            created: "Criado",
            started: "Iniciado",
            completed: "Concluído",
            jobStatus: {
              enums: {
                csvImportJobStatus: {
                  pending: "Pendente",
                  processing: "Processamento",
                  completed: "Concluído",
                  failed: "Com falha",
                },
              },
            },
          },
          retry: {
            title: "Repetir tarefa de importação",
            loadingRetrying: "Repetindo a tarefa…",
            successMessage: "Nova tentativa da tarefa concluída",
            failureMessage: "Repetir importações com falha",
            viewJobStatus: "Ver status da tarefa",
            viewLeads: "Ver leads",
          },
          stop: {
            title: "Interromper tarefa de importação",
            loadingStopping: "Interrompendo a tarefa…",
            successMessage: "Tarefa interrompida",
            failureMessage: "Falha ao interromper",
            viewLeads: "Ver leads",
            startNewImport: "Iniciar nova importação",
          },
        },
      },
    },
    status: {
      category: "Importação de dados",
      tags: {
        import: "Importar",
        jobs: "Tarefas",
        list: "Lista",
      },

      get: {
        title: "Status das tarefas de importação",
        description: "Liste e acompanhe as tarefas de importação de CSV",
        form: {
          title: "Filtros de tarefas",
          description:
            "Filtre as tarefas de importação por status e defina a paginação",
        },
        filters: {
          title: "Filtros",
          description: "Opções de filtro para as tarefas de importação",
        },
        status: {
          label: "Status da tarefa",
          description: "Filtre pelo status da tarefa",
          placeholder: "Escolha o status",
        },
        limit: {
          label: "Resultados por página",
          description: "Número de tarefas a retornar",
          placeholder: "50",
        },
        offset: {
          label: "Deslocamento da paginação",
          description: "Número de tarefas a pular",
          placeholder: "0",
        },
        response: {
          title: "Tarefas de importação",
          description: "Lista de tarefas de importação com o status atual",
          items: {
            title: "Lista de tarefas",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "Parâmetros de filtro inválidos",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description:
              "Entre na sua conta para consultar as tarefas de importação",
          },
          forbidden: {
            title: "Acesso negado",
            description:
              "Você não tem permissão para acessar as tarefas de importação",
          },
          notFound: {
            title: "Não encontrado",
            description: "Nenhuma tarefa de importação encontrada",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor ao buscar as tarefas",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou ao buscar as tarefas",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Há alterações não salvas",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
        },
        success: {
          title: "Tarefas carregadas",
          description: "A lista de tarefas de importação foi carregada",
        },
      },
      widget: {
        status: {
          pending: "Pendente",
          running: "Em andamento",
          completed: "Concluído",
          failed: "Com falha",
          stopped: "Interrompido",
        },
        filter: {
          all: "Todos",
          pending: "Pendente",
          running: "Em andamento",
          completed: "Concluído",
          failed: "Com falha",
        },
        progress: {
          rows: "linhas",
        },
        job: {
          total: "Total:",
          processed: "Processadas:",
          ok: "OK:",
          fail: "Falhas:",
          created: "Criação:",
          done: "Conclusão:",
        },
        header: {
          title: "Tarefas de importação",
          newImport: "Nova importação",
        },
        loading: "Carregando tarefas de importação…",
        empty: {
          title: "Nenhuma tarefa de importação encontrada",
          withFilter: "Experimente outro filtro ou inicie uma nova importação.",
          withoutFilter:
            "Inicie sua primeira importação para acompanhá-la aqui.",
          newImport: "Nova importação",
        },
      },
    },
    csv: {
      post: {
        title: "Importar dados de um CSV",
        description:
          "Importe dados de arquivos CSV com processamento e validação",
        form: {
          title: "Configuração da importação de CSV",
          description: "Defina como importar os dados do CSV",
        },
        fileSection: {
          title: "Envio de arquivo",
          description:
            "Escolha o arquivo CSV e informe o tipo de dado a importar",
        },
        file: {
          label: "Arquivo CSV",
          description: "Escolha um arquivo CSV para enviar (máx. 10 MB)",
          placeholder: "Escolher arquivo CSV...",
          helpText:
            "Use um CSV com valores separados por vírgula e os nomes das colunas na primeira linha.",
        },
        fileName: {
          label: "Nome do arquivo",
          description: "Nome para identificar esta importação",
          placeholder: "Ex.: importação de leads de janeiro de 2024",
        },
        domain: {
          label: "Tipo de dado para importar",
          description: "Que tipo de dado você vai importar?",
          placeholder: "Escolha o tipo de dado...",
        },
        processingSection: {
          title: "Opções de processamento",
          description: "Defina como processar os dados",
        },
        skipDuplicates: {
          label: "Ignorar duplicados",
          description: "Ignore registros com endereços de e-mail duplicados",
          helpText: "Ative para evitar importar o mesmo contato duas vezes",
        },
        updateExisting: {
          label: "Atualizar leads existentes",
          description:
            "Atualize os registros existentes com os novos dados do CSV",
          helpText: "Desmarque para manter os registros existentes como estão",
        },
        useChunkedProcessing: {
          label: "Processamento em segundo plano",
          description: "Processe arquivos grandes em segundo plano",
          helpText: "Recomendado para arquivos com mais de 500 registros",
        },
        batchSize: {
          label: "Tamanho do lote",
          description: "Número de registros a processar por vez",
          placeholder: "100",
          helpText:
            "Lotes menores dão mais estabilidade. Lotes maiores terminam mais rápido",
        },
        defaultsSection: {
          title: "Valores padrão (opcional)",
          description:
            "Defina valores para preencher os campos ausentes nos registros",
        },
        defaultCountry: {
          label: "País padrão",
          description: "País para registros sem localização",
          placeholder: "Escolha o país...",
        },
        defaultLanguage: {
          label: "Idioma padrão",
          description: "Idioma para registros sem preferência de idioma",
          placeholder: "Escolha o idioma...",
        },
        response: {
          title: "Resultados da importação",
          description: "Resumo da importação de CSV",
          basicResults: {
            title: "Resultados principais",
            description: "Números principais da importação",
          },
          batchId: {
            label: "ID do lote",
          },
          totalRows: {
            label: "Total de linhas",
          },
          isChunkedProcessing: {
            label: "Processamento em segundo plano",
          },
          jobId: {
            label: "ID da tarefa",
          },
          statistics: {
            title: "Estatísticas da importação",
            description: "Detalhamento dos resultados da importação",
          },
          successfulImports: {
            label: "Importações concluídas",
          },
          failedImports: {
            label: "Importações com falha",
          },
          duplicateEmails: {
            label: "E-mails duplicados",
          },
          processingTimeMs: {
            label: "Tempo de processamento (ms)",
          },
          summary: {
            title: "Resumo da importação",
            description: "Visão geral dos resultados da importação",
          },
          newRecords: {
            label: "Novos registros",
          },
          updatedRecords: {
            label: "Registros atualizados",
          },
          skippedDuplicates: {
            label: "Duplicados ignorados",
          },
          errors: {
            title: "Detalhes dos erros",
            row: {
              label: "Linha",
            },
            email: {
              label: "E-mail",
            },
            error: {
              label: "Erro",
            },
          },
          nextSteps: {
            title: "Próximos passos",
            item: {
              label: "Próximo passo",
            },
          },
        },
        errors: {
          validation: {
            title: "Dados de importação inválidos",
            description: "Confira o arquivo CSV e as configurações",
            emptyFile: "O arquivo CSV precisa ter conteúdo",
            emptyFileName: "Dê um nome à importação",
            invalidDomain: "Escolha um tipo de dado válido para importar",
            invalidBatchSize: "O tamanho do lote deve ficar entre 10 e 1000",
            fileTooLarge:
              "O arquivo passa do limite de 10 MB. Considere processá-lo em segundo plano.",
          },
          unauthorized: {
            title: "Acesso negado",
            description: "Você não tem permissão para importar dados",
          },
          fileTooLarge: {
            title: "Arquivo grande demais",
            description: "O arquivo selecionado passa do limite de 10 MB",
          },
          server: {
            title: "Falha na importação",
            description:
              "Ocorreu um erro ao processar a importação. Tente de novo.",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão caiu durante a importação",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem permissão para fazer esta importação",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso da importação não encontrado",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
          conflict: {
            title: "Conflito de dados",
            description: "Houve um conflito com dados já existentes",
          },
        },
        success: {
          title: "Importação concluída",
          description: "Os dados do CSV foram importados",
        },
      },
    },
    enum: {
      status: {
        pending: {
          label: "Pendente",
          description: "A tarefa aguarda processamento",
        },
        processing: {
          label: "Processamento",
          description: "O sistema está processando a tarefa",
        },
        completed: {
          label: "Concluído",
          description: "A tarefa terminou",
        },
        failed: {
          label: "Com falha",
          description: "A tarefa encontrou um erro",
        },
        cancelled: {
          label: "Cancelado",
          description: "O usuário cancelou a tarefa",
        },
        paused: {
          label: "Pausado",
          description: "O processamento da tarefa está em pausa",
        },
      },
      domain: {
        leads: {
          label: "Leads",
          description: "Clientes em potencial e contatos comerciais",
        },
        contacts: {
          label: "Contatos",
          description: "Dados gerais de contato e agenda de endereços",
        },
        businessData: {
          label: "Dados de empresas",
          description: "Informações e perfis de empresas",
        },
        emails: {
          label: "Listas de e-mail",
          description: "Listas e campanhas de marketing por e-mail",
        },
        users: {
          label: "Usuários",
          description: "Usuários do sistema e dados das contas",
        },
        templates: {
          label: "Modelos",
          description: "Modelos e conteúdo de e-mail",
        },
      },
      format: {
        csv: {
          label: "Arquivo CSV",
          description: "Valores separados por vírgula (formato mais comum)",
        },
        xlsx: {
          label: "Arquivo do Excel",
          description: "Planilha do Microsoft Excel",
        },
        json: {
          label: "Arquivo JSON",
          description: "Dados no formato JavaScript Object Notation",
        },
        tsv: {
          label: "Arquivo TSV",
          description: "Valores separados por tabulação",
        },
      },
      processing: {
        immediate: {
          label: "Processar agora",
          description: "Processe o arquivo imediatamente (opção mais rápida)",
        },
        background: {
          label: "Segundo plano",
          description: "Processe em segundo plano (para arquivos grandes)",
        },
        scheduled: {
          label: "Agendar para depois",
          description: "Agende o processamento para um horário específico",
        },
      },
      errorType: {
        validation: {
          label: "Erro de validação",
          description: "Os dados não seguem o formato ou as regras exigidas",
        },
        duplicate: {
          label: "Dados duplicados",
          description: "O registro já existe no sistema",
        },
        format: {
          label: "Erro de formato",
          description:
            "O formato do arquivo é inválido ou o arquivo está corrompido",
        },
        processing: {
          label: "Erro de processamento",
          description: "Ocorreu um erro ao processar os dados",
        },
        system: {
          label: "Erro do sistema",
          description: "Erro interno do sistema",
        },
      },
      batchSize: {
        small: {
          label: "Pequeno (50)",
          description: "Para testes e importações pequenas",
        },
        medium: {
          label: "Médio (100)",
          description: "Recomendado para a maioria das importações",
        },
        large: {
          label: "Grande (250)",
          description: "Para arquivos grandes com dados simples",
        },
        xlarge: {
          label: "Muito grande (500)",
          description: "Para arquivos muito grandes (usuários avançados)",
        },
      },
    },
    nextSteps: {
      reviewErrors: "Confira os detalhes dos erros para entender o que falhou",
      checkDuplicates: "Considere ajustar as opções para registros duplicados",
      reviewLeads: "Confira os leads importados na área de gestão de leads",
      startCampaign:
        "Considere iniciar uma campanha de e-mail com os novos leads",
      reviewContacts: "Confira os contatos importados na seção Contatos",
      organizeContacts: "Organize seus contatos com grupos ou etiquetas",
      reviewImported: "Confira os dados importados na seção correspondente",
      monitorProgress: "Acompanhe o andamento no histórico de tarefas",
      checkJobsList:
        "Consulte a lista de tarefas para ver os detalhes do andamento",
    },
    errors: {
      cancel: {
        server: "Não foi possível cancelar a tarefa de importação",
      },
      retry: {
        server: "Não foi possível repetir a tarefa de importação",
      },
      delete: {
        server: "Não foi possível excluir a tarefa de importação",
      },
      status: {
        server: "Não foi possível consultar o status da tarefa",
      },
    },
    error: {
      default: "Ocorreu um erro",
    },
    enums: {
      csvImportJobStatus: {
        pending: "Pendente",
        processing: "Processamento",
        completed: "Concluído",
        failed: "Com falha",
      },
      csvImportJobAction: {
        retry: "Tentar de novo",
        delete: "Excluir",
        stop: "Interromper",
      },
      importMode: {
        createOnly: "Só criar",
        updateOnly: "Só atualizar",
        createOrUpdate: "Criar ou atualizar",
        skipDuplicates: "Ignorar duplicados",
      },
      importFormat: {
        csv: "CSV",
        tsv: "TSV",
        json: "JSON",
      },
      importProcessingType: {
        immediate: "Imediato",
        chunked: "Em blocos",
        scheduled: "Agendado",
      },
      importErrorType: {
        validationError: "Erro de validação",
        duplicateEmail: "E-mail duplicado",
        invalidFormat: "Formato inválido",
        missingRequiredField: "Campo obrigatório ausente",
        processingError: "Erro de processamento",
        systemError: "Erro do sistema",
      },
      batchProcessingStatus: {
        pending: "Pendente",
        processing: "Processamento",
        completed: "Concluído",
        failed: "Com falha",
        retrying: "Tentando de novo",
      },
      importPriority: {
        low: "Baixa",
        normal: "Normal",
        high: "Alta",
        urgent: "Urgente",
      },
      importSource: {
        webUpload: "Envio pelo site",
        apiUpload: "Envio pela API",
        scheduledImport: "Importação agendada",
        bulkOperation: "Operação em lote",
      },
      csvDelimiter: {
        comma: "Vírgula",
        semicolon: "Ponto e vírgula",
        tab: "Tabulação",
        pipe: "Barra vertical",
      },
      importValidationLevel: {
        strict: "Rigorosa",
        moderate: "Moderada",
        lenient: "Flexível",
      },
      importNotificationType: {
        email: "E-mail",
        inApp: "No app",
        webhook: "Webhook",
        none: "Nenhum",
      },
      leadStatus: {
        new: "Novo",
        pending: "Pendente",
        campaignRunning: "Campanha em andamento",
        websiteUser: "Usuário do site",
        newsletterSubscriber: "Inscrito na newsletter",
        inContact: "Em contato",
        signedUp: "Conta criada",
        subscriptionConfirmed: "Assinatura confirmada",
        unsubscribed: "Inscrição cancelada",
        bounced: "E-mail devolvido",
        invalid: "Inválido",
      },
      emailCampaignStage: {
        notStarted: "Não iniciada",
        initial: "Primeiro contato",
        followup1: "E-mail de acompanhamento 1",
        followup2: "E-mail de acompanhamento 2",
        followup3: "E-mail de acompanhamento 3",
        nurture: "Relacionamento",
        reactivation: "Reativação",
      },
      leadSource: {
        website: "Site",
        socialMedia: "Redes sociais",
        emailCampaign: "Campanha de e-mail",
        referral: "Indicação",
        csvImport: "Importação de CSV",
      },
    },
  },
  lead: {
    id: {
      category: "Leads",
      tags: {
        leads: "Leads",
        management: "Gestão",
      },

      get: {
        title: "Consultar detalhes do lead",
        description: "Consulte os dados de um lead específico",
        backButton: {
          label: "Voltar aos leads",
        },
        editButton: {
          label: "Editar lead",
        },
        deleteButton: {
          label: "Excluir lead",
        },
        id: {
          label: "ID do lead",
          description: "Identificador único do lead",
        },
        form: {
          title: "Solicitação de detalhes do lead",
          description:
            "Parâmetros da solicitação para consultar os dados do lead",
        },
        response: {
          title: "Dados do lead",
          description: "Dados completos e histórico do lead",
          basicInfo: {
            title: "Informações básicas",
            description: "Identificação e status do lead",
          },
          id: {
            content: "ID do lead",
          },
          email: {
            content: "Endereço de e-mail",
          },
          businessName: {
            content: "Nome da empresa",
          },
          contactName: {
            content: "Nome do contato",
          },
          status: {
            content: "Status do lead",
          },
          contactDetails: {
            title: "Dados de contato",
            description: "Dados de contato e preferências",
          },
          phone: {
            content: "Número de telefone",
          },
          website: {
            content: "URL do site",
          },
          country: {
            content: "País",
          },
          language: {
            content: "Idioma",
          },
          campaignTracking: {
            title: "Rastreamento da campanha",
            description: "Dados da campanha de e-mail e do rastreamento",
          },
          source: {
            content: "Origem do lead",
          },
          currentCampaignStage: {
            content: "Etapa atual da campanha",
          },
          emailJourneyVariant: {
            content: "Variante da sequência de e-mails",
          },
          emailsSent: {
            content: "E-mails enviados",
          },
          lastEmailSentAt: {
            content: "Último e-mail enviado",
          },
          engagement: {
            title: "Métricas de interação",
            description: "Dados de interações com e-mails",
          },
          emailsOpened: {
            content: "E-mails abertos",
          },
          emailsClicked: {
            content: "Cliques em e-mails",
          },
          lastEngagementAt: {
            content: "Última interação",
          },
          unsubscribedAt: {
            content: "Data de cancelamento da inscrição",
          },
          conversion: {
            title: "Rastreamento de conversão",
            description: "Acompanhe a conversão do lead e suas etapas",
          },
          convertedUserId: {
            content: "ID da conta criada na conversão",
          },
          convertedAt: {
            content: "Data da conversão",
          },
          signedUpAt: {
            content: "Data de criação da conta",
          },
          subscriptionConfirmedAt: {
            content: "Data de confirmação da assinatura",
          },
          metadata: {
            title: "Informações adicionais",
            description: "Observações e metadados",
            content: "Metadados",
          },
          notes: {
            content: "Observações",
          },
          createdAt: {
            content: "Data de criação",
          },
          updatedAt: {
            content: "Data de atualização",
          },
          identity: {
            title: "Dispositivo e identidade",
            description: "Dados do dispositivo e da identidade de rastreamento",
          },
          ipAddress: {
            content: "Endereço IP",
          },
          userAgent: {
            content: "Agente do usuário",
          },
          deviceType: {
            content: "Tipo de dispositivo",
          },
          browser: {
            content: "Navegador",
          },
          os: {
            content: "Sistema operacional",
          },
          referralCode: {
            content: "Código de indicação",
          },
          lifecycle: {
            title: "Histórico do lead",
            description: "Outras datas e horários do histórico do lead",
          },
          bouncedAt: {
            content: "Data da devolução do e-mail",
          },
          invalidAt: {
            content: "Data da invalidação",
          },
          campaignStartedAt: {
            content: "Data de início da campanha",
          },
          linkedLeads: {
            title: "Leads vinculados",
            description: "Leads identificados como a mesma pessoa",
            linkedLeadId: {
              content: "ID do lead vinculado",
            },
            linkReason: {
              content: "Motivo do vínculo",
            },
            linkedAt: {
              content: "Data do vínculo",
            },
            email: {
              content: "E-mail",
            },
            businessName: {
              content: "Nome da empresa",
            },
            status: {
              content: "Status",
            },
            ipAddress: {
              content: "Endereço IP",
            },
            userAgent: {
              content: "Agente do usuário",
            },
            createdAt: {
              content: "Data de criação",
            },
          },
          linkedUsers: {
            title: "Contas vinculadas",
            description: "Contas de usuário associadas a este lead",
            userId: {
              content: "ID do usuário",
            },
            linkReason: {
              content: "Motivo do vínculo",
            },
            linkedAt: {
              content: "Data do vínculo",
            },
            email: {
              content: "E-mail",
            },
            publicName: {
              content: "Nome de exibição",
            },
          },
          referralHistory: {
            title: "Histórico de indicações",
            description:
              "Códigos de indicação que este lead acessou antes de criar a conta",
            code: {
              content: "Código de indicação",
            },
            ownerUserId: {
              content: "Dono do código",
            },
            clickedAt: {
              content: "Data do clique",
            },
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "O ID do lead é inválido",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para consultar os dados do lead",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem permissão para consultar este lead",
          },
          notFound: {
            title: "Lead não encontrado",
            description: "Nenhum lead com o ID informado",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro ao consultar os detalhes do lead",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao servidor",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
          conflict: {
            title: "Conflito de dados",
            description: "Os dados do lead foram alterados",
          },
        },
        success: {
          title: "Sucesso",
          description: "Os detalhes do lead foram carregados",
        },
      },
      patch: {
        title: "Atualizar lead",
        description: "Atualize os dados e o status do lead",
        backButton: {
          label: "Voltar ao lead",
        },
        deleteButton: {
          label: "Excluir lead",
        },
        submitButton: {
          label: "Atualizar lead",
          loadingText: "Atualizando lead...",
        },
        id: {
          label: "ID do lead",
          description: "Identificador único do lead que você quer atualizar",
        },
        form: {
          title: "Atualizar lead",
          description: "Altere os dados do lead",
        },
        updates: {
          title: "Alterações no lead",
          description: "Campos a atualizar",
        },
        basicInfo: {
          title: "Informações básicas",
          description: "Atualize os dados básicos do lead",
        },
        email: {
          label: "Endereço de e-mail",
          description: "Endereço de e-mail do lead",
          placeholder: "email@example.com",
        },
        businessName: {
          label: "Nome da empresa",
          description: "Nome da empresa",
          placeholder: "Acme Corporation",
        },
        contactName: {
          label: "Nome do contato",
          description: "Pessoa de contato principal",
          placeholder: "John Doe",
        },
        status: {
          label: "Status do lead",
          description: "Status atual do lead",
          placeholder: "Escolha o status",
        },
        contactDetails: {
          title: "Dados de contato",
          description: "Atualize os dados de contato",
        },
        phone: {
          label: "Número de telefone",
          description: "Telefone de contato",
          placeholder: "+1234567890",
        },
        website: {
          label: "Site",
          description: "URL do site da empresa",
          placeholder: "https://example.com",
        },
        country: {
          label: "País",
          description: "País da empresa",
          placeholder: "Escolha o país",
        },
        language: {
          label: "Idioma",
          description: "Idioma de preferência",
          placeholder: "Escolha o idioma",
        },
        campaignManagement: {
          title: "Gestão de campanhas",
          description: "Gerencie as configurações da campanha",
        },
        source: {
          label: "Origem do lead",
          description: "Origem do lead",
          placeholder: "Escolha a origem",
        },
        currentCampaignStage: {
          label: "Etapa da campanha",
          description: "Etapa atual da campanha de e-mail",
          placeholder: "Escolha a etapa",
        },
        additionalDetails: {
          title: "Detalhes adicionais",
          description: "Observações e metadados",
        },
        notes: {
          label: "Observações",
          description: "Observações internas sobre o lead",
          placeholder: "Adicione observações aqui",
        },
        metadata: {
          label: "Metadados",
          description: "Metadados adicionais (JSON)",
          placeholder: '{"key": "value"}',
        },
        convertedUserId: {
          label: "ID da conta criada na conversão",
          description: "ID da conta de usuário criada na conversão",
          placeholder: "ID do usuário",
        },
        subscriptionConfirmedAt: {
          label: "Data de confirmação da assinatura",
          description: "Data em que a assinatura foi confirmada",
          placeholder: "Escolha a data",
        },
        response: {
          title: "Lead atualizado",
          description: "Dados atualizados do lead",
          basicInfo: {
            title: "Informações básicas",
            description: "Dados básicos do lead após a atualização",
          },
          id: {
            content: "ID do lead",
          },
          email: {
            content: "Endereço de e-mail",
          },
          businessName: {
            content: "Nome da empresa",
          },
          contactName: {
            content: "Nome do contato",
          },
          status: {
            content: "Status do lead",
          },
          contactDetails: {
            title: "Dados de contato",
            description: "Dados de contato atualizados",
          },
          phone: {
            content: "Número de telefone",
          },
          website: {
            content: "URL do site",
          },
          country: {
            content: "País",
          },
          language: {
            content: "Idioma",
          },
          campaignTracking: {
            title: "Rastreamento da campanha",
            description: "Dados atualizados da campanha",
          },
          source: {
            content: "Origem do lead",
          },
          currentCampaignStage: {
            content: "Etapa atual da campanha",
          },
          emailJourneyVariant: {
            content: "Variante da sequência de e-mails",
          },
          emailsSent: {
            content: "E-mails enviados",
          },
          lastEmailSentAt: {
            content: "Último e-mail enviado",
          },
          engagement: {
            title: "Métricas de interação",
            description: "Dados de interações com e-mails",
          },
          emailsOpened: {
            content: "E-mails abertos",
          },
          emailsClicked: {
            content: "Cliques em e-mails",
          },
          lastEngagementAt: {
            content: "Última interação",
          },
          unsubscribedAt: {
            content: "Data de cancelamento da inscrição",
          },
          conversion: {
            title: "Rastreamento de conversão",
            description: "Acompanhamento das etapas da conversão",
          },
          convertedUserId: {
            content: "ID da conta criada na conversão",
          },
          convertedAt: {
            content: "Data da conversão",
          },
          signedUpAt: {
            content: "Data de criação da conta",
          },
          subscriptionConfirmedAt: {
            content: "Data de confirmação da assinatura",
          },
          metadata: {
            title: "Informações adicionais",
            description: "Observações e metadados",
            content: "Metadados",
          },
          notes: {
            content: "Observações",
          },
          createdAt: {
            content: "Data de criação",
          },
          updatedAt: {
            content: "Data de atualização",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "Os dados informados são inválidos",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para atualizar leads",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem permissão para atualizar este lead",
          },
          notFound: {
            title: "Lead não encontrado",
            description: "Nenhum lead com o ID informado",
          },
          conflict: {
            title: "Conflito na atualização",
            description: "Outro usuário alterou o lead",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro ao atualizar o lead",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao servidor",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        success: {
          title: "Sucesso",
          description: "O lead foi atualizado",
        },
      },
      post: {
        title: "[id]",
        description: "Endpoint [id]",
        form: {
          title: "Configuração de [id]",
          description: "Defina os parâmetros de [id]",
        },
        response: {
          title: "Resposta",
          description: "Dados da resposta de [id]",
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Acesso negado",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
        },
        success: {
          title: "Sucesso",
          description: "Operação concluída",
        },
      },
      enums: {
        leadStatus: {
          new: "Novo",
          pending: "Pendente",
          campaignRunning: "Campanha em andamento",
          websiteUser: "Usuário do site",
          newsletterSubscriber: "Inscrito na newsletter",
          inContact: "Em contato",
          signedUp: "Conta criada",
          subscriptionConfirmed: "Assinatura confirmada",
          unsubscribed: "Inscrição cancelada",
          bounced: "E-mail devolvido",
          invalid: "Inválido",
        },
        leadSource: {
          website: "Site",
          referral: "Indicação",
          socialMedia: "Redes sociais",
          emailCampaign: "Campanha de e-mail",
          csvImport: "Importação de CSV",
          api: "API",
          manual: "Manual",
          other: "Outro",
        },
        emailCampaignStage: {
          notStarted: "Não iniciada",
          initial: "Primeiro contato",
          followup1: "E-mail de acompanhamento 1",
          followup2: "E-mail de acompanhamento 2",
          followup3: "E-mail de acompanhamento 3",
          nurture: "Relacionamento",
          reactivation: "Reativação",
        },
        emailJourneyVariant: {
          uncensoredConvert: "Fã da IA sem censura",
          sideHustle: "Renda extra",
          quietRecommendation: "Indicação discreta",
        },
      },
      widget: {
        loading: "Carregando lead...",
        notFound: "Lead não encontrado.",
        back: "Voltar",
        leadFallbackTitle: "Lead",
        edit: "Editar",
        delete: "Excluir",
        converted: "Convertido",
        quickActions: "Ações rápidas",
        editLead: "Editar lead",
        sendTestEmail: "Enviar e-mail de teste",
        viewInSearch: "Ver na busca",
        userProfile: "Perfil do usuário",
        userDetail: "Detalhes do usuário",
        creditHistory: "Histórico de créditos",
        campaignFunnel: "Funil da campanha",
        sourceLabel: "Origem:",
        lastEmailLabel: "Último e-mail:",
        campaignPerformance: "Desempenho da campanha",
        emailsSent: "E-mails enviados",
        opened: "Abertos",
        clicked: "Com cliques",
        openRate: "Taxa de abertura",
        clickRate: "Taxa de cliques",
        clickToOpenRate: "Taxa de cliques por abertura",
        contactDetails: "Dados de contato",
        country: "País",
        language: "Idioma",
        engagement: "Interações",
        emailsOpened: "E-mails abertos",
        emailsClicked: "Cliques em e-mails",
        lastEngagement: "Última interação",
        unsubscribed: "Inscrição cancelada",
        conversion: "Conversão",
        signedUp: "Conta criada",
        convertedAt: "Data da conversão",
        subscriptionConfirmed: "Assinatura confirmada",
        convertedUserId: "ID da conta criada na conversão",
        activeSubscriberSince: "Assinatura ativa desde",
        viewUserProfile: "Ver perfil do usuário",
        viewUserDetail: "Ver detalhes do usuário",
        notesAndMetadata: "Observações e metadados",
        notes: "Observações",
        metadata: "Metadados",
        created: "Criado",
        lastUpdated: "Última atualização",
        daysOld: "dias desde a criação",
        lastEngaged: "Última interação",
        ago: "atrás",
        variant: "Variante:",
        copyEmail: "e-mail",
        copyId: "ID",
        copyPhone: "telefone",
        copyUserId: "ID do usuário",
        stageNotStarted: "Não iniciada",
        stageInitial: "Inicial",
        stageFollowup1: "E-mail de acompanhamento 1",
        stageFollowup2: "E-mail de acompanhamento 2",
        stageFollowup3: "E-mail de acompanhamento 3",
        stageNurture: "Relacionamento",
        stageReactivation: "Reativação",
        tabOverview: "Visão geral",
        tabDetails: "Detalhes",
        tabIdentity: "Identidade",
        tabBasic: "Dados básicos",
        tabCampaign: "Campanha",
        tabAdvanced: "Avançado",
        deviceIdentity: "Dispositivo e identidade",
        ipAddress: "Endereço IP",
        userAgent: "Agente do usuário",
        deviceType: "Tipo de dispositivo",
        browser: "Navegador",
        os: "Sistema operacional",
        referralCode: "Código de indicação",
        lifecycleTimestamps: "Histórico do lead",
        bouncedAt: "Data da devolução do e-mail",
        invalidAt: "Data da invalidação",
        campaignStartedAt: "Data de início da campanha",
        linkedLeadsSection: "Leads vinculados",
        linkedLeadsEmpty: "Nenhum lead vinculado",
        linkedUsersSection: "Contas vinculadas",
        linkedUsersEmpty: "Nenhuma conta vinculada",
        linkReason: "Motivo do vínculo:",
        linkedAt: "Vinculado em:",
        copyIp: "IP",
        copyLinkedLeadId: "ID do lead",
        copyUserId2: "ID do usuário",
      },
      delete: {
        title: "Excluir lead",
        description: "Exclua um lead do sistema",
        container: {
          title: "Excluir lead",
          description: "Quer mesmo excluir este lead de vez?",
        },
        backButton: {
          label: "Voltar ao lead",
        },
        submitButton: {
          label: "Excluir lead",
          loadingText: "Excluindo lead...",
        },
        actions: {
          delete: "Excluir lead",
          deleting: "Excluindo lead...",
        },
        id: {
          label: "ID do lead",
          description: "Identificador único do lead que você quer excluir",
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "O ID do lead é inválido",
          },
          unauthorized: {
            title: "Autenticação necessária",
            description: "Entre na sua conta para excluir leads",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Você não tem permissão para excluir este lead",
          },
          notFound: {
            title: "Lead não encontrado",
            description: "Nenhum lead com o ID informado",
          },
          conflict: {
            title: "Conflito na exclusão",
            description:
              "Outros registros dependem deste lead, por isso ele não pode ser excluído",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro ao excluir o lead",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao servidor",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        success: {
          title: "Lead excluído",
          description: "O lead foi excluído",
        },
      },
    },
  },
  list: {
    category: "Leads",
    tags: {
      leads: "Leads",
      management: "Gestão",
    },

    get: {
      title: "Listar leads",
      description: "Consulte uma lista de leads com filtros e paginação",
      createButton: {
        label: "Criar lead",
      },
      form: {
        title: "Filtros da lista de leads",
        description: "Defina os filtros da lista de leads",
      },
      actions: {
        refresh: "Atualizar",
        refreshing: "Atualizando...",
      },
      page: {
        label: "Número da página",
        description: "Número da página de resultados",
        placeholder: "Digite o número da página",
      },
      limit: {
        label: "Resultados por página",
        description: "Número de resultados por página",
        placeholder: "Informe o limite",
      },
      status: {
        label: "Status do lead",
        description: "Filtre pelo status do lead",
        placeholder: "Escolha o status",
      },
      currentCampaignStage: {
        label: "Etapa da campanha",
        description: "Filtre pela etapa atual da campanha",
        placeholder: "Escolha a etapa da campanha",
      },
      source: {
        label: "Origem do lead",
        description: "Filtre pela origem do lead",
        placeholder: "Escolha a origem",
      },
      country: {
        label: "País",
        description: "Filtre por país",
        placeholder: "Escolha os países",
      },
      language: {
        label: "Idioma",
        description: "Filtre por idioma",
        placeholder: "Escolha os idiomas",
      },
      search: {
        label: "Buscar",
        description: "Busque leads por nome, e-mail ou empresa",
        placeholder: "Digite o termo de busca",
      },
      searchPagination: {
        title: "Busca e paginação",
        description: "Controles de busca e paginação",
      },
      statusFilters: {
        title: "Filtros de status e campanha",
        description: "Filtre pelo status, pela etapa da campanha e pela origem",
      },
      locationFilters: {
        title: "Filtros de localização",
        description: "Filtre por país e idioma",
      },
      sortingOptions: {
        title: "Opções de ordenação",
        description: "Defina como ordenar os resultados",
      },
      sortBy: {
        label: "Ordenar por",
        description: "Campo usado para ordenar os resultados",
        placeholder: "Escolha o campo de ordenação",
      },
      sortOrder: {
        label: "Ordem",
        description: "Ordem dos resultados",
        placeholder: "Escolha a ordem dos resultados",
      },
      response: {
        title: "Resultado da listagem de leads",
        description: "Lista paginada de leads com metadados",
        leads: {
          title: "Detalhes do lead",
          description: "Dados de cada lead",
          id: "ID do lead",
          email: "Endereço de e-mail",
          businessName: "Nome da empresa",
          contactName: "Nome do contato",
          phone: "Número de telefone",
          website: "Site",
          country: "País",
          language: "Idioma",
          status: "Status",
          source: "Origem",
          notes: "Observações",
          convertedUserId: "ID da conta criada na conversão",
          convertedAt: "Data da conversão",
          signedUpAt: "Data de criação da conta",
          subscriptionConfirmedAt: "Data de confirmação da assinatura",
          currentCampaignStage: "Etapa atual da campanha",
          emailsSent: "E-mails enviados",
          lastEmailSentAt: "Data do último envio de e-mail",
          unsubscribedAt: "Data de cancelamento da inscrição",
          emailsOpened: "E-mails abertos",
          emailsClicked: "Cliques em e-mails",
          lastEngagementAt: "Data da última interação",
          metadata: "Metadados",
          createdAt: "Data de criação",
          updatedAt: "Data de atualização",
        },
        total: "Total de leads",
        page: "Página atual",
        limit: "Tamanho da página",
        totalPages: "Total de páginas",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para listar leads",
        },
        validation: {
          title: "Erro de validação",
          description: "Parâmetros de filtro inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor ao buscar os leads",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido ao buscar os leads",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a busca de leads",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para acessar a lista de leads",
        },
        notFound: {
          title: "Não encontrado",
          description: "Nenhum lead encontrado",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a busca de leads",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes na lista de leads",
        },
      },
      success: {
        title: "Sucesso",
        description: "A lista de leads foi carregada",
      },
      emptySearch: "Nenhum lead corresponde aos filtros",
      emptyState: "Ainda não há leads",
    },
    widget: {
      converted: "Convertido",
      emailsSent: "{{count}} e-mails enviados",
      openRate: "{{percent}}% de abertura",
      clicks: "{{count}} cliques",
      stats: "Estatísticas",
      graphs: "Gráficos",
      search: "Buscar",
      export: "Exportar",
      import: "Importar",
      batch: "Lote",
      refresh: "Atualizar",
      view: "Ver",
      edit: "Editar",
      delete: "Excluir",
      allSources: "Todas as origens",
      clearSearch: "Limpar busca",
      clearStatusFilter: "Limpar filtro de status",
      clearSourceFilter: "Limpar filtro de origem",
      addLead: "Adicionar lead",
      importCsv: "Importar CSV",
      pagination: "Página {{page}} de {{totalPages}} · {{total}} leads",
      tabAll: "Todos",
      tabNew: "Novo",
      tabCampaign: "Campanha",
      tabConfirmed: "Confirmado",
      tabUnsubscribed: "Inscrição cancelada",
      tabBounced: "E-mail devolvido",
      sortNewest: "Mais recentes primeiro",
      sortOldest: "Mais antigos primeiro",
      sortEmailsSentHigh: "Mais e-mails enviados primeiro",
      sortEmailsSentLow: "Menos e-mails enviados primeiro",
      sortBusinessNameAZ: "Nome da empresa (A-Z)",
      sortBusinessNameZA: "Nome da empresa (Z-A)",
      linkedCount: "{{count}} vinculados",
      hasLinkedUser: "Usuário",
      referralCode: "Código de indicação",
    },
  },
  search: {
    category: "Gestão de leads",
    tags: {
      leads: "Leads",
      search: "Buscar",
    },
    get: {
      title: "Buscar leads",
      description: "Busque leads com filtros e paginação",
      form: {
        title: "Formulário de busca de leads",
        description: "Defina os critérios para encontrar leads",
      },
      search: {
        label: "Termo de busca",
        description: "Busque leads por e-mail, nome da empresa ou observações",
        placeholder: "Digite o termo de busca...",
      },
      status: {
        label: "Filtro de status",
        description: "Filtre os leads pelo status",
      },
      limit: {
        label: "Limite de resultados",
        description: "Número máximo de resultados a retornar (1-100)",
      },
      offset: {
        label: "Deslocamento dos resultados",
        description: "Número de resultados a pular na paginação",
      },
      response: {
        title: "Resultados da busca",
        description: "Resultados paginados com os dados dos leads",
        leads: {
          title: "Leads",
          item: "Lead",
        },
        total: "Total de resultados",
        hasMore: "Há mais resultados",
      },
      errors: {
        unauthorized: {
          title: "Autenticação necessária",
          description: "Entre na sua conta para buscar leads",
        },
        validation: {
          title: "Erro de validação",
          description: "Os parâmetros de busca são inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Erro interno do servidor durante a busca de leads",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido durante a busca de leads",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão falhou durante a busca de leads",
        },
        forbidden: {
          title: "Acesso negado",
          description: "Você não tem permissão para buscar leads",
        },
        notFound: {
          title: "Sem resultados",
          description: "Nenhum lead corresponde aos critérios de busca",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Há alterações pendentes no formulário de busca",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a busca de leads",
        },
      },
      success: {
        title: "Busca concluída",
        description: "A busca de leads terminou",
      },
    },
    widget: {
      title: "Buscar leads",
      filterLabel: "Filtro:",
      clearFilter: "Limpar",
      noResultsTitle: "Nenhum resultado encontrado",
      noResultsSubtitle: "Busque por e-mail, nome da empresa ou telefone",
      createLead: "Criar lead",
      noLeadsMatchFilter: "Nenhum lead corresponde aos filtros selecionados.",
      clearFilters: "Limpar filtros",
      loadMore: "Carregar mais",
      openRateSuffix: "% de abertura",
      noEmails: "sem e-mails",
      converted: "Convertido",
      emailsSentSuffix: "enviados",
      copyEmailTitle: "Copiar e-mail",
      editLeadTitle: "Editar lead",
      deleteLeadTitle: "Excluir lead",
      statusNew: "Novo",
      statusPending: "Pendente",
      statusCampaign: "Campanha",
      statusWebUser: "Usuário do site",
      statusNewsletter: "Newsletter",
      statusInContact: "Em contato",
      statusSignedUp: "Conta criada",
      statusSubscribed: "Assinante",
      statusUnsub: "Inscrição cancelada",
      statusBounced: "E-mail devolvido",
      statusInvalid: "Inválido",
    },
  },
  stats: {
    title: "Estatísticas de leads",
    description: "Estatísticas, indicadores e histórico dos leads",
    category: "Gestão de leads",
    tags: {
      leads: "Leads",
      statistics: "Estatísticas",
      analytics: "Análises",
    },
    container: {
      title: "Filtros de estatísticas",
      description:
        "Defina os filtros e as opções de visualização das estatísticas de leads",
    },
    refresh: "Atualizar",
    sections: {
      timeFilters: "Unidade de tempo e intervalo de datas",
      comparison: "Configurações da comparação",
      leadFilters: "Filtros de leads",
      engagement: "Filtros de interação",
      conversion: "Filtros de conversão",
      dataCompleteness: "Preenchimento dos dados",
      additional: "Filtros adicionais",
      searchSort: "Busca e ordenação",
    },
    timePeriod: {
      label: "Unidade de tempo",
      description: "Escolha como agrupar as estatísticas no tempo",
      hour: "Hora",
      day: "Dia",
      week: "Semana",
      month: "Mês",
      quarter: "Trimestre",
      year: "Ano",
    },
    dateRangePreset: {
      label: "Intervalo predefinido",
      description: "Escolha um intervalo de datas predefinido",
    },
    dateRange: {
      today: "Hoje",
      yesterday: "Ontem",
      last7Days: "Últimos 7 dias",
      last30Days: "Últimos 30 dias",
      last90Days: "Últimos 90 dias",
      thisWeek: "Esta semana",
      lastWeek: "Semana passada",
      thisMonth: "Este mês",
      lastMonth: "Mês passado",
      thisQuarter: "Este trimestre",
      lastQuarter: "Trimestre passado",
      thisYear: "Este ano",
      lastYear: "Ano passado",
      custom: "Intervalo personalizado",
    },
    dateFrom: {
      label: "Data de início",
      description: "Data inicial das estatísticas",
    },
    dateTo: {
      label: "Data de término",
      description: "Data final das estatísticas",
    },
    chartType: {
      label: "Tipo de gráfico",
      description: "Escolha como mostrar os dados no gráfico",
      line: "Gráfico de linhas",
      bar: "Gráfico de barras",
      area: "Gráfico de área",
      pie: "Gráfico de pizza",
      donut: "Gráfico de rosca",
    },
    includeComparison: {
      label: "Incluir comparação",
      description: "Compare com um período anterior",
    },
    comparisonPeriod: {
      label: "Período de comparação",
      description: "Escolha com qual período comparar",
    },
    status: {
      label: "Status do lead",
      description: "Filtre pelo status do lead",
    },
    source: {
      label: "Origem do lead",
      description: "Filtre pela origem do lead",
    },
    country: {
      ...regionalCountryNames("pt"),
      label: "País",
      description: "Filtre por país",
      all: "Todos os países",
      de: "Alemanha",
      pl: "Polônia",
      fr: "França",
      global: "Global",
    },
    language: {
      it: "Italiano",
      es: "Espanhol",
      sk: "Eslovaco",
      label: "Idioma",
      description: "Filtre pelo idioma de preferência",
      all: "Todos os idiomas",
      en: "Inglês",
      de: "Alemão",
      pl: "Polonês",
      fr: "Francês",
    },
    campaignStage: {
      label: "Etapa da campanha",
      description: "Filtre pela etapa da campanha de e-mail",
    },
    hasEngagement: {
      label: "Tem interações",
      description: "Filtre os leads que interagiram com algum e-mail",
    },
    minEmailsOpened: {
      label: "Mínimo de e-mails abertos",
      description: "Número mínimo de e-mails abertos",
    },
    minEmailsClicked: {
      label: "Mínimo de e-mails com cliques",
      description: "Número mínimo de e-mails em que houve cliques",
    },
    isConverted: {
      label: "Houve conversão",
      description: "Filtre os leads convertidos",
    },
    hasSignedUp: {
      label: "Criou conta",
      description: "Filtre os leads que criaram conta",
    },
    hasConfirmedSubscription: {
      label: "Confirmou a assinatura",
      description: "Filtre os leads com assinatura confirmada",
    },
    hasBusinessName: {
      label: "Tem nome da empresa",
      description: "Filtre os leads com nome da empresa",
    },
    hasContactName: {
      label: "Tem nome do contato",
      description: "Filtre os leads com nome de contato",
    },
    hasPhone: {
      label: "Tem telefone",
      description: "Filtre os leads com número de telefone",
    },
    hasWebsite: {
      label: "Tem site",
      description: "Filtre os leads com site",
    },
    hasNotes: {
      label: "Tem observações",
      description: "Filtre os leads com observações",
    },
    sortBy: {
      label: "Ordenar por",
      description: "Campo usado para ordenar os resultados",
    },
    sortOrder: {
      label: "Ordem",
      description: "Ordem crescente ou decrescente",
    },
    limit: {
      label: "Limite de resultados",
      description: "Número máximo de resultados",
    },
    hasUserId: {
      label: "Tem ID de usuário",
      description: "Filtre os leads associados a um ID de usuário",
    },
    emailVerified: {
      label: "E-mail verificado",
      description: "Filtre pela situação da verificação do e-mail",
    },
    journeyVariant: {
      label: "Variante da sequência",
      description: "Filtre pela variante da sequência de e-mails",
    },
    minEmailsSent: {
      label: "Mínimo de e-mails enviados",
      description: "Número mínimo de e-mails enviados ao lead",
    },
    createdAfter: {
      label: "Criado após",
      description: "Filtre os leads criados depois desta data",
    },
    createdBefore: {
      label: "Criado antes de",
      description: "Filtre os leads criados antes desta data",
    },
    updatedAfter: {
      label: "Atualizado após",
      description: "Filtre os leads atualizados depois desta data",
    },
    updatedBefore: {
      label: "Atualizado antes de",
      description: "Filtre os leads atualizados antes desta data",
    },
    search: {
      label: "Buscar",
      description: "Busque leads por e-mail, nome ou nome da empresa",
      placeholder: "Buscar leads...",
    },
    engagementLevel: {
      high: "Muitas interações",
      medium: "Interação moderada",
      low: "Poucas interações",
      none: "Sem interações",
    },
    response: {
      overview: "Visão geral",
      emailPerformance: "Desempenho dos e-mails",
      conversionRates: "Taxas de conversão",
      activityTimeline: "Linha do tempo de atividades",
      campaignDistribution: "Distribuição por campanha",
      geographicDistribution: "Distribuição por região e origem",
      dataQuality: "Qualidade dos dados",
      performanceMetrics: "Métricas de desempenho",
      engagementLevels: "Níveis de interação",
      conversionFunnel: "Funil de conversão",
      totalLeads: "Total de leads",
      newLeads: "Novos leads",
      activeLeads: "Leads ativos",
      inactiveLeads: "Leads inativos",
      leadsByStatus: "Leads por status",
      leadsBySource: "Leads por origem",
      leadsByCountry: "Leads por país",
      leadsByLanguage: "Leads por idioma",
      websiteUserLeads: "Usuários do site",
      newsletterSubscriberLeads: "Inscritos na newsletter",
      convertedLeads: "Leads convertidos",
      consultationBookedLeads: "Consultas agendadas",
      signedUpLeads: "Leads com conta criada",
      subscriptionConfirmedLeads: "Assinatura confirmada",
      unsubscribedLeads: "Leads que cancelaram a inscrição",
      bounces: "E-mail devolvido",
      qualifiedLeads: "Leads qualificados",
      nonQualifiedLeads: "Leads não qualificados",
      nurturingLeads: "Leads na etapa de relacionamento",
      engagedLeads: "Leads que interagiram",
      leadsWithEmailEngagement: "Com interações por e-mail",
      leadsWithoutEmailEngagement: "Sem interações por e-mail",
      averageEmailEngagementScore: "Pontuação média de interações por e-mail",
      totalEmailEngagements: "Total de interações por e-mail",
      signupRate: "Taxa de criação de conta",
      subscriptionConfirmationRate: "Taxa de confirmação de assinatura",
      dataCompletenessRate: "Preenchimento dos dados",
      leadsWithBusinessName: "Com nome da empresa",
      leadsWithContactName: "Com nome do contato",
      leadsWithPhone: "Com telefone",
      leadsWithWebsite: "Com site",
      leadsWithNotes: "Com observações",
      averageBusinessDataCompleteness:
        "Preenchimento médio dos dados da empresa",
      leadsByCampaignStage: "Leads por etapa da campanha",
      leadsInActiveCampaigns: "Em campanhas ativas",
      leadsNotInCampaigns: "Fora de campanhas",
      recentLeads: "Leads recentes",
      topLeadsByEngagement: "Leads com mais interações",
      mostActiveLeads: "Leads mais ativos",
      recentConversions: "Conversões recentes",
      recentSignups: "Contas criadas recentemente",
      timeSeriesData: "Dados da série temporal",
      comparisonData: "Dados da comparação",
      averageTimeToConversion: "Tempo médio até a conversão",
      averageTimeToConsultation: "Tempo médio até a consulta",
      averageTimeToSignup: "Tempo médio até criar conta",
      topPerformingCampaigns: "Campanhas com melhor desempenho",
      topPerformingSources: "Origens com melhor desempenho",
      topPerformingCountries: "Países com melhor desempenho",
      conversionRate: "Taxa de conversão",
      consultationBookingRate: "Taxa de agendamento de consultas",
      averageOpenRate: "Taxa média de abertura",
      averageClickRate: "Taxa média de cliques",
      campaignRunningLeads: "Em campanhas em andamento",
      bouncedLeads: "Leads com e-mail devolvido",
      invalidLeads: "Leads inválidos",
      totalEmailsSent: "Total de e-mails enviados",
      totalEmailsOpened: "Total de e-mails abertos",
      totalEmailsClicked: "Total de e-mails com cliques",
      averageEmailsPerLead: "Média de e-mails por lead",
      leadVelocity: "Ritmo de entrada de leads",
      leadsCreatedToday: "Leads criados hoje",
      leadsCreatedThisWeek: "Leads criados nesta semana",
      leadsCreatedThisMonth: "Leads criados neste mês",
      leadsUpdatedToday: "Leads atualizados hoje",
      leadsUpdatedThisWeek: "Leads atualizados nesta semana",
      leadsUpdatedThisMonth: "Leads atualizados neste mês",
      leadsByJourneyVariant: "Leads por variante da sequência",
      historicalData: "Dados históricos",
      groupedStats: "Estatísticas agrupadas",
      recentActivity: "Atividade recente",
      metadata: "Dados do relatório",
      generatedAt: "Data de geração",
      dataRange: "Período dos dados",
      data: "Dados estatísticos",
      campaignName: "Campanha",
      leadsGenerated: "Leads",
      openRate: "Taxa de abertura",
      clickRate: "Taxa de cliques",
      source: "Origem",
      qualityScore: "Pontuação de qualidade",
      activityType: "Atividade",
      email: "E-mail",
      businessName: "Empresa",
      timestamp: "Hora",
      status: "Status",
    },
    errors: {
      unauthorized: {
        title: "Autenticação necessária",
        description: "Entre na sua conta para ver as estatísticas de leads",
      },
      validation: {
        title: "Erro de validação",
        description: "Parâmetros inválidos na solicitação de estatísticas",
      },
      server: {
        title: "Erro no servidor",
        description:
          "Erro interno do servidor ao buscar as estatísticas de leads",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado ao buscar as estatísticas",
      },
      network: {
        title: "Erro de rede",
        description: "A conexão falhou durante a busca das estatísticas",
      },
      forbidden: {
        title: "Acesso negado",
        description:
          "Você não tem permissão para acessar as estatísticas de leads",
      },
      notFound: {
        title: "Sem dados",
        description:
          "Nenhum dado estatístico corresponde aos critérios informados",
      },
      conflict: {
        title: "Conflito",
        description: "Houve um conflito de dados ao gerar as estatísticas",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Há alterações pendentes nos filtros de estatísticas",
      },
    },
    success: {
      title: "Estatísticas geradas",
      description: "As estatísticas de leads foram carregadas",
    },
    widget: {
      title: "Estatísticas de leads",
      refresh: "Atualizar",
      viewAllLeads: "Ver todos os leads",
      searchLeads: "Buscar leads",
      export: "Exportar",
      import: "Importar",
      batchUpdate: "Atualização em lote",
      totalLeads: "Total de leads",
      activeLeads: "Leads ativos",
      converted: "Convertido",
      conversionRate: "Taxa de conversão",
      openRate: "Taxa de abertura",
      clickRate: "Taxa de cliques",
      unsubscribeRate: "Taxa de cancelamento de inscrição",
      newThisMonth: "Novos (30 dias)",
      newLeadsTimeline: "Novos leads ao longo do tempo",
      today: "Hoje",
      thisWeek: "Esta semana",
      thisMonth: "Este mês",
      conversionFunnel: "Funil de conversão",
      funnelTotalLeads: "Total de leads",
      funnelCampaignRunning: "Campanha em andamento",
      funnelSignedUp: "Conta criada",
      funnelSubscriptionConfirmed: "Assinatura confirmada",
      byStatus: "Por status",
      clickToFilter: "(clique para filtrar)",
      bySource: "Por origem",
      byCountry: "Por país",
      byCampaignStage: "Por etapa da campanha",
      topPerformingCampaigns: "Campanhas com melhor desempenho",
      topSources: "Principais origens",
      viewAll: "Ver tudo",
      recentActivity: "Atividade recente",
      filters: "Filtros",
      applyFilters: "Aplicar filtros",
      openRateSuffix: "% de abertura",
      conversionRateSuffix: "% de conversão",
      emDash: "–",
      dateSeparator: "–",
    },
    enums: {
      sortOrder: {
        asc: "Crescente",
        desc: "Decrescente",
      },
      leadSortField: {
        email: "E-mail",
        businessName: "Nome da empresa",
        createdAt: "Data de criação",
        updatedAt: "Data de atualização",
        lastEngagementAt: "Última interação",
      },
      leadStatusFilter: {
        all: "Todos",
        new: "Novo",
        pending: "Pendente",
        campaignRunning: "Campanha em andamento",
        websiteUser: "Usuário do site",
        newsletterSubscriber: "Inscrito na newsletter",
        inContact: "Em contato",
        signedUp: "Conta criada",
        subscriptionConfirmed: "Assinatura confirmada",
        unsubscribed: "Inscrição cancelada",
        bounced: "E-mail devolvido",
        invalid: "Inválido",
      },
      emailCampaignStageFilter: {
        all: "Todos",
        notStarted: "Não iniciada",
        initial: "Primeiro contato",
        followup1: "E-mail de acompanhamento 1",
        followup2: "E-mail de acompanhamento 2",
        followup3: "E-mail de acompanhamento 3",
        nurture: "Relacionamento",
        reactivation: "Reativação",
      },
      leadSourceFilter: {
        all: "Todos",
        website: "Site",
        socialMedia: "Redes sociais",
        emailCampaign: "Campanha de e-mail",
        referral: "Indicação",
        csvImport: "Importação de CSV",
      },
    },
  },
  tracking: {
    engagement: {
      category: "Rastreamento de leads",
      tags: {
        tracking: "Rastreamento",
        engagement: "Interações",
      },
      post: {
        title: "Registrar interação do lead",
        description: "Registre uma nova interação de um lead",
        form: {
          title: "Formulário de interação do lead",
          description: "Registre os detalhes da interação do lead",
        },
        leadId: {
          label: "ID do lead",
          description: "Identificador único do lead",
          placeholder: "Informe o ID do lead",
          helpText: "UUID do lead cuja interação você quer registrar",
        },
        engagementType: {
          label: "Tipo de interação",
          description: "Tipo de evento de interação",
          placeholder: "Escolha o tipo de interação",
          helpText: "Categoria da interação ou do evento",
        },
        campaignId: {
          label: "ID da campanha",
          description: "Identificador da campanha associada",
          placeholder: "Informe o ID da campanha",
          helpText:
            "Se a interação fizer parte de uma campanha, você pode informá-la aqui",
        },
        metadata: {
          label: "Metadados",
          description: "Metadados adicionais da interação",
          placeholder: "Informe os metadados em JSON",
          helpText: "Dados personalizados sobre esta interação",
        },
        userId: {
          label: "ID do usuário",
          description: "Identificador do usuário associado",
          placeholder: "Informe o ID do usuário",
          helpText:
            "Se o lead tiver um usuário associado, você pode informar o ID aqui",
        },
        response: {
          id: "ID da interação",
          leadId: "ID do lead",
          engagementType: "Tipo de interação",
          campaignId: "ID da campanha",
          metadata: "Metadados",
          timestamp: "Data e hora",
          ipAddress: "Endereço IP",
          userAgent: "Agente do usuário",
          createdAt: "Data de criação",
          leadCreated: "Lead criado",
          relationshipEstablished: "Vínculo estabelecido",
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Acesso negado",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        success: {
          title: "Interação registrada",
          description: "A interação do lead foi registrada",
        },
      },
      get: {
        title: "Rastrear clique do lead",
        description:
          "Registre o clique do lead e redirecione para a URL de destino",
        form: {
          title: "Parâmetros de rastreamento de cliques",
          description: "Parâmetros para registrar o clique e redirecionar",
        },
        id: {
          label: "ID do lead",
          description: "Identificador único do lead",
          placeholder: "Informe o ID do lead",
          helpText: "UUID do lead cujo clique você quer registrar",
        },
        stage: {
          label: "Etapa da campanha",
          description: "Etapa da campanha de e-mail",
          placeholder: "Escolha a etapa da campanha",
          helpText:
            "Se o clique fizer parte de uma etapa da campanha, você pode informá-la aqui",
        },
        source: {
          label: "Origem do lead",
          description: "Origem do lead",
          placeholder: "Escolha a origem do lead",
          helpText: "De onde veio o lead",
        },
        url: {
          label: "URL de destino",
          description: "URL para abrir depois de registrar o clique",
          placeholder: "Informe a URL de destino",
          helpText: "Endereço para o qual o clique será redirecionado",
        },
        ref: {
          label: "ID de referência",
          description: "Identificador de referência para rastreamento",
          placeholder: "Informe o ID de referência",
          helpText: "ID opcional para dar mais contexto ao rastreamento",
        },
        response: {
          success: "Sucesso",
          redirectUrl: "URL de redirecionamento",
          leadId: "ID do lead",
          campaignId: "ID da campanha",
          engagementRecorded: "Interação registrada",
          leadStatusUpdated: "Status do lead atualizado",
          isLoggedIn: "Sessão iniciada",
        },
        errors: {
          unauthorized: {
            title: "Autenticação necessária",
            description: "Autenticação necessária",
          },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros da solicitação inválidos",
          },
          server: {
            title: "Erro no servidor",
            description: "Erro interno do servidor",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro desconhecido",
          },
          forbidden: {
            title: "Acesso negado",
            description: "Acesso negado",
          },
          notFound: {
            title: "Não encontrado",
            description: "Recurso não encontrado",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
          network: {
            title: "Erro de rede",
            description: "A conexão falhou",
          },
          unsavedChanges: {
            title: "Alterações não salvas",
            description: "Você tem alterações não salvas",
          },
        },
        success: {
          title: "Clique registrado",
          description: "O clique do lead foi registrado",
        },
      },
      widget: {
        post: {
          headerTitle: "Registrar interação",
          viewStatsTitle: "Ver estatísticas de leads",
          statsButton: "Estatísticas",
          loading: "Registrando interação…",
          successTitle: "Interação registrada",
          successSubtitle: "registrado",
          event: "Evento",
          labels: {
            engagementId: "ID da interação",
            type: "Tipo",
            leadId: "ID do lead",
            campaignId: "ID da campanha",
            ipAddress: "Endereço IP",
            recordedAt: "Data do registro",
            leadCreated: "Lead criado",
            leadCreatedYes: "Sim (novo lead)",
            leadCreatedNo: "Não (lead existente)",
            relationshipEst: "Vínculo estabelecido",
            relationshipYes: "Sim",
            relationshipNo: "Não",
            metadata: "Metadados",
          },
          nextSteps: "Próximos passos:",
          viewLeadButton: "Ver lead",
          leadStatsButton: "Estatísticas de leads",
          emptyTitle: "Registrar uma interação",
          emptyDescription:
            "Preencha e envie o formulário abaixo para registrar uma nova interação de um lead",
          viewLeadStatsButton: "Ver estatísticas de leads",
        },
        get: {
          headerTitle: "Rastreamento de cliques",
          viewStatsTitle: "Ver estatísticas de leads",
          statsButton: "Estatísticas",
          loading: "Registrando o clique…",
          successTitle: "Clique registrado",
          successSubtitle:
            "A interação ficou registrada e a URL de redirecionamento está pronta",
          failTitle: "Falha no rastreamento",
          failSubtitle: "Não foi possível registrar o clique",
          labels: {
            engagementLabel: "Interações",
            recorded: "Registrado",
            notRecorded: "Sem registro",
            leadStatusLabel: "Status do lead",
            updated: "Atualizados",
            unchanged: "Sem alterações",
            userLabel: "Usuário",
            loggedIn: "Sessão iniciada",
            anonymous: "Anônimo",
            leadId: "ID do lead",
            campaignId: "ID da campanha",
            redirectUrl: "URL de redirecionamento",
          },
          nextSteps: "Próximos passos:",
          openUrlButton: "Abrir URL",
          viewLeadButton: "Ver lead",
          leadStatsButton: "Estatísticas de leads",
          emptyTitle: "Registrar um clique",
          emptyDescription:
            "Informe os parâmetros abaixo para registrar um clique e obter a URL de redirecionamento",
          viewLeadStatsButton: "Ver estatísticas de leads",
        },
      },
      enums: {
        engagementLevel: {
          high: "Alta",
          medium: "Média",
          low: "Baixa",
          none: "Nenhum",
        },
      },
      error: {
        default: "Erro ao processar a interação",
      },
    },
    pixel: {
      category: "Endpoint da API",
      tags: {
        pixel: "Pixel",
      },
      // Add endpoint-specific translations here
    },
    existing: {
      found: "Dados de rastreamento do lead já existem",
    },
    component: {
      initialized: "O componente de rastreamento de leads foi iniciado",
    },
    error: "Erro no rastreamento do lead",
    errors: {
      default: "Ocorreu um erro",
      missingId: "ID de rastreamento ausente",
      invalidUrl: "URL inválida",
    },
    data: {
      captured: "Dados de rastreamento do lead coletados",
      capture: {
        error: "Erro ao coletar os dados de rastreamento do lead",
      },
      retrieve: {
        error: "Erro ao consultar os dados de rastreamento do lead",
      },
      loaded: {
        signup: "Dados de rastreamento do lead carregados ao criar conta",
      },
      load: {
        error: {
          noncritical:
            "Erro ao carregar os dados de rastreamento do lead (falha não crítica)",
        },
      },
      stored: "Dados de rastreamento do lead salvos",
      store: {
        error: "Erro ao salvar os dados de rastreamento do lead",
      },
      cleared: "Dados de rastreamento do lead apagados",
      clear: {
        error: "Erro ao apagar os dados de rastreamento do lead",
      },
      format: {
        error: "Erro ao formatar os dados de rastreamento",
      },
    },
    params: {
      validate: {
        error: "Erro ao validar os parâmetros de rastreamento",
      },
    },
  },
  enums: {
    engagementTypes: {
      emailOpen: "E-mail aberto",
      emailClick: "Clique no e-mail",
      websiteVisit: "Visita ao site",
      formSubmit: "Envio de formulário",
      leadAttribution: "Atribuição da origem do lead",
      creditWall: "Créditos esgotados",
      consentDeclined: "Confirmação de idade (18+) recusada",
      checkoutOpened: "Tela de pagamento aberta",
      formBlocked: "Envio de formulário bloqueado",
      consentShown: "Pedido de confirmação 18+ exibido",
      consentAccepted: "Consentimento 18+ dado",
      consentSendBlocked: "Envio bloqueado: falta o consentimento 18+",
    },
    leadStatus: {
      new: "Novo",
      pending: "Pendente",
      campaignRunning: "Campanha em andamento",
      websiteUser: "Usuário do site",
      newsletterSubscriber: "Inscrito na newsletter",
      inContact: "Em contato",
      signedUp: "Conta criada",
      subscriptionConfirmed: "Assinatura confirmada",
      unsubscribed: "Inscrição cancelada",
      bounced: "E-mail devolvido",
      invalid: "Inválido",
    },
    emailCampaignStage: {
      notStarted: "Não iniciada",
      initial: "Primeiro contato",
      followup1: "E-mail de acompanhamento 1",
      followup2: "E-mail de acompanhamento 2",
      followup3: "E-mail de acompanhamento 3",
      nurture: "Relacionamento",
      reactivation: "Reativação",
    },
    emailStatus: {
      pending: "Pendente",
      sent: "Enviado",
      delivered: "Entregue",
      opened: "Abertos",
      clicked: "Com cliques",
      bounced: "E-mail devolvido",
      failed: "Com falha",
      unsubscribed: "Inscrição cancelada",
    },
    emailJourneyVariant: {
      uncensoredConvert: "Fã da IA sem censura",
      sideHustle: "Renda extra",
      quietRecommendation: "Indicação discreta",
      signupNurture: "Primeiros passos após criar conta",
      retention: "Retenção",
      winback: "Reconquista",
      newsletterMay2026: "Newsletter de maio de 2026",
      newsletterNov2026: "Newsletter de novembro de 2026",
    },
    emailJourneyVariantFilter: {
      all: "Todos",
      uncensoredConvert: "Fã da IA sem censura",
      sideHustle: "Renda extra",
      quietRecommendation: "Indicação discreta",
      signupNurture: "Primeiros passos após criar conta",
      retention: "Retenção",
      winback: "Reconquista",
      newsletterMay2026: "Newsletter de maio de 2026",
      newsletterNov2026: "Newsletter de novembro de 2026",
    },
    sortOrder: {
      asc: "Crescente",
      desc: "Decrescente",
    },
    leadSortField: {
      email: "E-mail",
      businessName: "Nome da empresa",
      createdAt: "Data de criação",
      updatedAt: "Data de atualização",
      lastEngagementAt: "Última interação",
    },
    exportFormat: {
      csv: "CSV",
      xlsx: "Excel",
    },
    mimeType: {
      csv: "text/csv",
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
    activityType: {
      leadCreated: "Lead criado",
      leadUpdated: "Lead atualizado",
      emailSent: "E-mail enviado",
      emailOpened: "E-mail aberto",
      emailClicked: "Clique no e-mail",
      leadConverted: "Lead convertido",
      leadUnsubscribed: "Lead cancelou a inscrição",
    },
    userAssociation: {
      withUser: "Com usuário vinculado",
      withLead: "Com lead vinculado",
      standalone: "Sem vínculo com usuário ou lead",
      withBoth: "Com usuário e lead vinculados",
    },
    deviceType: {
      desktop: "Computador",
      mobile: "Celular",
      tablet: "Tablet",
      bot: "Bot",
      unknown: "Desconhecido",
    },
    leadSource: {
      website: "Site",
      socialMedia: "Redes sociais",
      emailCampaign: "Campanha de e-mail",
      referral: "Indicação",
      csvImport: "Importação de CSV",
    },
    leadStatusFilter: {
      all: "Todos",
      new: "Novo",
      pending: "Pendente",
      campaignRunning: "Campanha em andamento",
      websiteUser: "Usuário do site",
      newsletterSubscriber: "Inscrito na newsletter",
      inContact: "Em contato",
      signedUp: "Conta criada",
      subscriptionConfirmed: "Assinatura confirmada",
      unsubscribed: "Inscrição cancelada",
      bounced: "E-mail devolvido",
      invalid: "Inválido",
    },
    emailCampaignStageFilter: {
      all: "Todos",
      notStarted: "Não iniciada",
      initial: "Primeiro contato",
      followup1: "E-mail de acompanhamento 1",
      followup2: "E-mail de acompanhamento 2",
      followup3: "E-mail de acompanhamento 3",
      nurture: "Relacionamento",
      reactivation: "Reativação",
    },
    leadSourceFilter: {
      all: "Todos",
      website: "Site",
      socialMedia: "Redes sociais",
      emailCampaign: "Campanha de e-mail",
      referral: "Indicação",
      csvImport: "Importação de CSV",
    },
    batchOperationScope: {
      currentPage: "Página atual",
      allPages: "Todas as páginas",
    },
    country: {
      ...regionalCountryNames("pt"),
      de: "Alemanha",
      pl: "Polônia",
      fr: "França",
      global: "Global",
    },
    language: {
      it: "Italiano",
      es: "Espanhol",
      sk: "Eslovaco",
      de: "Alemão",
      pl: "Polonês",
      fr: "Francês",
      en: "Inglês",
    },
    emailProvider: {
      resend: "Resend",
      sendgrid: "SendGrid",
      mailgun: "Mailgun",
      ses: "Amazon SES",
      smtp: "SMTP",
      mailjet: "Mailjet",
      postmark: "Postmark",
      other: "Outro",
    },
  },
  error: {
    general: {
      internal_server_error: "Erro interno do servidor",
      not_found: "Não encontrado",
      unauthorized: "Autenticação necessária",
      forbidden: "Acesso negado",
      bad_request: "Solicitação inválida",
      validation_error: "Erro de validação",
    },
  },
  leadsErrors: {
    batch: {
      update: {
        error: {
          validation: {
            title: "Solicitação de atualização em lote inválida",
          },
          server: {
            title: "Erro no servidor ao atualizar leads em lote",
          },
          default: "Erro ao atualizar leads em lote",
        },
      },
    },
    leads: {
      get: {
        error: {
          server: {
            title: "Erro no servidor ao buscar os leads",
            detail: "Erro no servidor ao buscar os leads: {{error}}",
          },
          not_found: {
            title: "Nenhum lead encontrado",
          },
        },
      },
      post: {
        error: {
          duplicate: {
            title: "Já existe um lead com este e-mail",
          },
          server: {
            title: "Erro no servidor ao criar o lead",
          },
        },
      },
      patch: {
        error: {
          invalidStatusTransition:
            "O status deste lead não pode mudar de {{current}} para {{next}}.",
          not_found: {
            title: "Lead não encontrado",
          },
          server: {
            title: "Erro no servidor ao atualizar o lead",
          },
        },
      },
    },
    leadsUnsubscribe: {
      post: {
        success: {
          description: "Inscrição cancelada",
        },
        error: {
          validation: {
            title: "Solicitação de cancelamento de inscrição inválida",
          },
          server: {
            title: "Erro no servidor ao cancelar a inscrição",
          },
        },
      },
    },
    leadsEngagement: {
      post: {
        error: {
          validation: {
            title: "Dados de interação inválidos",
          },
          server: {
            title: "Erro no servidor ao registrar a interação",
          },
        },
      },
    },
    leadsExport: {
      get: {
        error: {
          server: {
            title: "Erro no servidor ao exportar os leads",
          },
        },
      },
    },
    campaigns: {
      common: {
        error: {
          server: {
            title: "Erro no servidor ao processar a campanha",
          },
        },
      },
    },
  },
  countries: {
    ...regionalCountryNames("pt"),
    global: "Global",
    de: "Alemanha",
    pl: "Polônia",
    fr: "França",
    us: "Estados Unidos",
  },
  languages: {
    it: "Italiano",
    es: "Espanhol",
    sk: "Eslovaco",
    hi: "Hindi",
    pt: "Português",
    id: "Indonésio",
    en: "Inglês",
    de: "Alemão",
    pl: "Polonês",
    fr: "Francês",
  },
};
