import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Monitor de tarefas",
  tags: {
    taskWatchdog: "task-watchdog",
    vibeSense: "vibe-sense",
    budget: "orçamento",
  },
  enums: {
    incidentType: {
      all: "Todos os incidentes",
      timeout: "Tempo limite excedido",
      loop: "Loop",
      budget: "Orçamento",
      transientRetryExhausted: "Tentativas esgotadas",
      watchdogCancel: "Cancelamento pelo monitor",
      humanActionRequired: "Requer intervenção humana",
    },
    budgetScope: {
      task: "Por execução da tarefa",
      day: "Por dia (todas as tarefas)",
      goal: "Por meta, por dia",
    },
    spendKind: {
      model: "Turno do modelo",
      tool: "Chamada de ferramenta",
    },
    healthMetric: {
      started: "Tarefas iniciadas",
      completed: "Tarefas concluídas",
      failed: "Tarefas com falha",
      watchdogCancelled: "Tarefas canceladas pelo monitor",
      avgDuration: "Duração média (segundos)",
      p95Duration: "Duração no percentil 95 (segundos)",
      creditSpend: "Créditos consumidos pelas tarefas",
      incidents: "Incidentes",
    },
  },
  sweep: {
    post: {
      title: "Verificação do monitor de tarefas",
      titleShort: "Verificar tarefas",
      description:
        "A cada minuto, detecta tarefas em segundo plano que travaram, entraram em loop ou perderam o processo. Encerra essas tarefas, registra os motivos e abre incidentes.",
      container: {
        title: "Resultado da verificação",
        description: "O que o monitor encontrou e fez nesta verificação",
      },
      response: {
        checked: "Tarefas em execução verificadas",
        cancelled: "Canceladas (acima do limite)",
        orphaned: "Execuções órfãs recuperadas",
        loops: "Tarefas em loop desativadas",
        incidents: "Incidentes abertos",
      },
    },
    task: {
      description:
        "Encerra tarefas que passam do tempo, entram em loop ou perdem o processo. Cada encerramento abre um incidente.",
    },
  },
  health: {
    get: {
      title: "Estado das tarefas",
      titleShort: "Estado das tarefas",
      description:
        "Veja as tarefas em execução, o tempo decorrido, os turnos, o consumo, as falhas recentes e os incidentes abertos. Você pode cancelar tarefas por aqui.",
      response: {
        running: "Tarefas em execução",
        failures: "Falhas recentes",
        incidents: "Incidentes abertos",
        daySpent: "Créditos consumidos hoje",
        dayCap: "Limite diário",
      },
      widget: {
        title: "Estado das tarefas",
        subtitle: "O monitor acompanha cada execução e encerra as que travam.",
        refresh: "Atualizar",
        loading: "Carregando o estado das tarefas…",
        spendToday: "As tarefas consumiram {{spent}} de {{cap}} créditos hoje",
        running: {
          title: "Em execução agora",
          empty: "Nenhuma tarefa em execução.",
        },
        failures: {
          title: "Falhas recentes",
          empty: "Nenhuma falha nas últimas 24 horas.",
        },
        incidents: {
          title: "Incidentes abertos",
          empty: "Nenhum incidente aberto.",
        },
        age: "Tempo decorrido",
        turns: "Turnos",
        toolCalls: "Chamadas de ferramentas",
        spend: "Consumo",
        goal: "Meta {{goal}}",
        limit: "limite de {{limit}}",
        lastError: "Último erro",
        noError: "Nenhum erro registrado",
        cancel: "Cancelar",
        cancelling: "Cancelando…",
        resolve: "Resolver",
        credits: "{{amount}} cr",
      },
    },
  },
  cancel: {
    post: {
      title: "Cancelar tarefa",
      titleShort: "Cancelar tarefa",
      description:
        "Encerre uma tarefa em execução e seu loop de IA, com registro do cancelamento, ou marque um incidente como resolvido.",
      fields: {
        taskId: {
          label: "ID da tarefa",
          description: "Tarefa em execução a encerrar",
          placeholder: "ID da tarefa",
        },
        incidentId: {
          label: "ID do incidente",
          description: "Incidente a marcar como resolvido",
        },
      },
      response: {
        cancelled: "Tarefa cancelada",
        resolved: "Incidente resolvido",
      },
    },
  },
  budgetCaps: {
    get: {
      title: "Limites de créditos das tarefas",
      titleShort: "Limites de créditos",
      description:
        "Limites de créditos que encerram tarefas em segundo plano. Valem por execução, por dia e por meta.",
      response: {
        rows: "Limites",
        daySpent: "Créditos consumidos hoje",
      },
      widget: {
        title: "Limites de créditos das tarefas",
        subtitle:
          "Ao atingir o limite, a tarefa termina de forma controlada. O teto diário vale para todas as execuções sem supervisão.",
        refresh: "Atualizar",
        add: "Definir limite",
        loading: "Carregando limites…",
        empty: {
          title: "Nenhum limite definido",
          hint: "Valem os limites padrão: {{perTask}} créditos por execução, {{perDay}} por dia e {{perGoal}} por meta.",
          cta: "Definir o primeiro limite",
        },
        spentToday: "{{spent}} créditos consumidos hoje",
        enabled: "Ativo",
        disabled: "Desativado",
        credits: "{{amount}} créditos",
        none: "nenhum",
      },
    },
    post: {
      title: "Definir limite de créditos da tarefa",
      titleShort: "Definir limite",
      description:
        "Crie ou atualize um limite de créditos. Há um limite por escopo e chave. Nas tarefas, a chave * define o limite padrão.",
      fields: {
        scope: {
          label: "Escopo",
          description: "A que o limite se aplica",
        },
        key: {
          label: "Chave",
          description:
            "Tarefa: ID da tarefa ou *. Dia: global. Meta: nome da meta ou * (tag goal:<name> na tarefa)",
          placeholder: "*",
        },
        maxCredits: {
          label: "Máximo de créditos",
          description:
            "Ao atingir ou ultrapassar este valor, a tarefa para. Use 0 para bloquear a tarefa.",
        },
        enabled: {
          label: "Ativo",
          description:
            "Quando desativado, o registro é mantido, mas seu limite fica suspenso",
        },
        note: {
          label: "Observação",
          description: "Motivo do limite",
          placeholder: "Agentes de pesquisa noturna",
        },
      },
      response: {
        id: "ID do limite",
      },
      widget: {
        back: "Voltar",
        hint: "O limite encerra a tarefa assim que o consumo o atinge. O teto diário sempre se aplica.",
      },
    },
  },
  dataSources: {
    fields: {
      resolution: {
        label: "Resolução",
        description: "Duração de cada intervalo",
      },
      range: { label: "Período", description: "Período a consultar" },
      lookback: {
        label: "Dados anteriores ao período",
        description: "Barras extras antes do início do período",
      },
      meta: { label: "Metadados", description: "Metadados de execução do nó" },
      metric: {
        label: "Métrica",
        description:
          "Tarefas iniciadas, concluídas, com falha ou canceladas pelo monitor, duração, consumo de créditos ou incidentes",
      },
      incidentType: {
        label: "Tipo de incidente",
        description:
          "Só vale para a métrica de incidentes. Inclui todos os tipos por padrão",
      },
    },
    taskHealth: {
      post: {
        title: "Estado das tarefas",
        titleShort: "Estado das tarefas",
        description:
          "Execuções de tarefas em segundo plano, duração, consumo de créditos e incidentes do monitor por intervalo",
        fields: {
          result: {
            label: "Valor",
            description: "Valor da métrica por intervalo",
          },
        },
      },
    },
  },
  errors: {
    validation: {
      title: "Dados inválidos",
      description: "Confira os campos destacados",
    },
    unauthorized: {
      title: "Sessão não iniciada",
      description: "Entre como administrador",
    },
    forbidden: {
      title: "Apenas administradores",
      description:
        "É preciso ter o papel de administrador para usar as ferramentas do monitor de tarefas",
    },
    notFound: {
      title: "Não encontrado",
      description: "A tarefa ou o incidente não existe",
    },
    conflict: {
      title: "Conflito",
      description: "O registro mudou. Recarregue e tente de novo",
    },
    server: {
      title: "Erro no servidor",
      description: "Não foi possível concluir a solicitação",
    },
    network: {
      title: "Erro de rede",
      description: "A solicitação não chegou ao servidor",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu uma falha inesperada",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações primeiro",
    },
    nothingToDo:
      "Informe o ID de uma tarefa para cancelar ou o ID de um incidente para resolver",
    taskNotRunning: "A tarefa {{taskId}} não está em execução",
    incidentNotFound: "O incidente {{incidentId}} não existe",
    invalidCap:
      "O limite precisa de um valor igual ou maior que zero e de uma chave",
  },
  success: {
    title: "Concluído",
    description: "Salvo",
  },
};
