/**
 * Contact API translations (Brazilian Portuguese)
 */

import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Fale com alguém do suporte",
  titleShort: "Fale com a gente",
  description:
    "Algo deu errado ou você só quer falar com alguém? Conte o que aconteceu à nossa equipe de suporte.",
  category: "Sistema",
  summary: "Processar mensagens do formulário de contato e acompanhar os leads",
  tags: {
    contactForm: "Formulário de contato",
    contactUs: "Fale com a gente",
    contactSubmission: "Envio de mensagem",
    helpSupport: "Ajuda e suporte",
  },

  form: {
    label: "Fale com a gente",
    description: "Envie uma mensagem à nossa equipe de suporte.",
    fields: {
      name: {
        label: "Seu nome",
        description:
          "Nome completo de quem preenche o formulário. Use pelo menos 2 caracteres.",
        placeholder: "John Doe",
      },
      email: {
        label: "E-mail (opcional)",
        description:
          "Informe seu e-mail se quiser receber uma resposta. Sem ele, não temos como responder.",
        placeholder: "john.doe@example.com",
      },
      company: {
        label: "Empresa",
        description:
          "Nome da empresa ou organização ligada à mensagem. Opcional.",
        placeholder: "Acme Corp",
      },
      subject: {
        label: "Assunto",
        description:
          "Escolha o assunto para encaminharmos a mensagem à equipe certa.",
        placeholder: "Dúvidas sobre os serviços",
      },
      message: {
        label: "Mensagem",
        description:
          "Escreva sua mensagem com pelo menos 10 caracteres. Explique o que você precisa.",
        placeholder: "Como podemos ajudar? Algumas frases bastam.",
      },
      priority: {
        label: "Prioridade",
        description:
          "Escolha o grau de urgência. Mensagens com prioridade alta ou urgente recebem resposta mais rápido.",
        placeholder: "Selecione a prioridade",
      },
      leadId: {
        label: "ID do lead",
        description:
          "ID interno para acompanhar o lead (preenchido automaticamente)",
        placeholder: "lead_123",
      },
      threadId: {
        label: "Conversa",
        description: "Conversa do chat anexada a esta solicitação (opcional)",
      },
      threadRootFolderId: {
        label: "Pasta da conversa",
        description: "Pasta raiz da conversa anexada",
      },
      threadExport: {
        label: "Exportação da conversa",
        description:
          "Exportação de uma conversa anônima, enviada pelo navegador onde ela está salva",
      },
      shareThread: {
        label: "Compartilhar esta conversa com o suporte",
        description:
          "Anexe o chat inteiro para a gente ver exatamente o que você viu.",
      },
    },
    submitButton: {
      label: "Enviar mensagem",
      loadingText: "Enviando…",
    },
  },

  subject: {
    helpSupport: "Ajuda e suporte",
    generalInquiry: "Dúvida geral",
    technicalSupport: "Suporte técnico",
    accountQuestion: "Dúvida sobre a conta",
    billingQuestion: "Dúvida sobre cobrança",
    salesInquiry: "Contato comercial",
    featureRequest: "Sugestão de recurso",
    bugReport: "Relato de erro",
    feedback: "Comentários",
    complaint: "Reclamação",
    partnership: "Parceria",
    other: "Outro",
  },

  priority: {
    low: "Baixa",
    medium: "Média",
    high: "Alta",
    urgent: "Urgente",
  },

  status: {
    new: "Novo",
    inProgress: "Em andamento",
    resolved: "Resolvido",
    closed: "Encerrado",
  },

  response: {
    label: "Resultado do envio",
    description: "Acompanhe o status da sua mensagem",
    success: "Sua mensagem chegou à equipe de suporte.",
    messageId: "ID para acompanhar a mensagem",
    status: "Status atual do contato",
  },

  examples: {
    requests: {
      general: {
        title: "Dúvida geral",
        description: "Exemplo de mensagem enviada pelo formulário de contato",
      },
    },
    responses: {
      success: {
        title: "Mensagem enviada",
        description:
          "Exemplo de resposta ao envio bem-sucedido de uma mensagem",
      },
    },
  },

  errors: {
    createFailed: {
      title: "Falha ao enviar a mensagem",
      description:
        "Não conseguimos enviar sua mensagem agora. Tente de novo mais tarde.",
    },
    repositoryCreateFailed: "Falha ao registrar o contato: {{error}}",
    repositoryCreateFailedForEmail: "Falha ao registrar o contato de {{email}}",
    repositoryCreateFailedWithDetails:
      "Falha ao registrar o contato: {{error}}. {{details}}",
    repositoryCreateDetails:
      "Não conseguimos enviar sua mensagem agora. Tente de novo mais tarde.",
    noContactReturned: "A criação do contato não retornou nenhum registro",
    validation: {
      messageEmpty: "Escreva uma mensagem antes de enviar.",
      title: "Erro de validação",
      description: "Confira os dados e tente de novo",
      nameMinLength: "O nome precisa ter pelo menos 2 caracteres",
      emailInvalid: "Informe um e-mail válido",
      emailRequired: "Informe seu e-mail para que a gente possa responder",
      subjectRequired: "Informe o assunto",
      messageMinLength: "A mensagem precisa ter pelo menos 10 caracteres",
      priorityInvalid: "Selecione uma prioridade válida",
      statusInvalid: "Status inválido",
    },
    network: {
      title: "Erro de rede",
      description: "Um erro de rede interrompeu a solicitação",
    },
    unauthorized: {
      title: "Acesso não autorizado",
      description: "Você não tem autorização para fazer isso",
    },
    forbidden: {
      title: "Acesso negado",
      description: "Esta ação é proibida",
    },
    notFound: {
      title: "Não encontrado",
      description: "Não encontramos o recurso solicitado",
    },
    serverError: {
      title: "Erro no servidor",
      description: "Ocorreu um erro interno no servidor",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu um erro desconhecido",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Você tem alterações pendentes",
    },
    conflict: {
      title: "Conflito",
      description: "Um conflito interrompeu a solicitação",
    },
    email_generation_failed: "Falha ao gerar o e-mail",
  },

  sms: {
    admin: {
      notification: "Novo contato: {name} ({email}), assunto: {subject}",
      phone: {
        missing:
          "Nenhum telefone de administrador configurado para avisos de contato",
      },
      send: {
        start: "Enviando SMS à equipe de administração sobre um novo contato",
        error: "Erro ao enviar SMS de novo contato à equipe de administração",
      },
    },
    confirmation: {
      message: "{name}, agradecemos a mensagem! Vamos responder em breve.",
      phone: {
        missing: "O usuário não tem telefone para receber o SMS de confirmação",
      },
      send: {
        start: "Enviando SMS de confirmação a quem enviou a mensagem",
        error: "Erro ao enviar SMS de confirmação do contato",
      },
    },
  },

  repository: {
    create: {
      start: "Iniciando o envio do formulário de contato",
      success: "Formulário de contato enviado",
      error: "Erro ao registrar o envio do formulário de contato",
    },
    lead: {
      conversion: {
        start: "Iniciando a conversão do lead associado ao contato",
        error: "Erro ao converter o lead associado ao contato",
      },
      provided: "Envio do formulário de contato inclui o ID do lead",
    },
    seed: {
      create: {
        start: "Iniciando a criação dos dados iniciais de contato",
        error: "Erro ao criar os dados iniciais de contato",
      },
    },
  },

  route: {
    sms: {
      admin: {
        failed:
          "Falha no SMS de aviso à equipe de administração sobre o novo contato",
      },
      confirmation: {
        failed: "Falha no SMS de confirmação do envio do formulário",
      },
    },
  },

  seeds: {
    dev: {
      start:
        "Carregando dados iniciais de contato no ambiente de desenvolvimento",
      submission: {
        created:
          "Registro de envio criado nos dados iniciais de desenvolvimento",
        failed:
          "Falha ao criar registro de envio nos dados iniciais de desenvolvimento",
        error:
          "Erro ao criar registro de envio nos dados iniciais de desenvolvimento",
      },
      complete:
        "Carga de dados iniciais de contato em desenvolvimento concluída",
      error: "Erro ao carregar dados iniciais de contato em desenvolvimento",
    },
    test: {
      start: "Carregando dados iniciais de contato no ambiente de teste",
      submission: {
        created: "Registro de envio criado nos dados iniciais de teste",
        failed: "Falha ao criar registro de envio nos dados iniciais de teste",
      },
      error: "Erro ao carregar dados iniciais de contato em teste",
    },
    prod: {
      start: "Carregando dados iniciais de contato no ambiente de produção",
      ready: "Ambiente de produção do formulário de contato pronto",
      error: "Erro ao carregar dados iniciais de contato em produção",
    },
  },

  threadAttachment: {
    privacy:
      "Só a Thea, nossa assistente de suporte, lê a conversa compartilhada, e só para achar o erro. Ela é apagada quando o seu caso for encerrado, no máximo depois de 30 dias.",
    errors: {
      invalidUpload: "Não deu para ler a conversa anexada.",
      tooLarge: "A conversa é grande demais para anexar.",
      saveFailed: "Não deu para anexar a conversa.",
      notFound:
        "Esta solicitação não tem conversa anexada, ou ela já foi apagada.",
      corrupt: "A conversa anexada está corrompida e não abre.",
      readFailed: "Não deu para carregar a conversa anexada.",
      cleanupFailed: "Falha ao apagar as conversas de suporte expiradas.",
    },
    get: {
      title: "Conversa de suporte",
      titleShort: "Conversa de suporte",
      description:
        "Abre a conversa que um usuário anexou a uma solicitação de contato: resumo, exportação JSON e transcrição legível.",
      contactId: {
        label: "ID da solicitação",
        description:
          "ID da solicitação de contato (aparece no e-mail de suporte)",
      },
      response: {
        attachmentId: "ID do anexo",
        threadId: "ID da conversa",
        rootFolderId: "Pasta",
        title: "Título",
        messageCount: "Mensagens",
        createdAt: "Anexada em",
        expiresAt: "Apagada em",
        json: "Exportação JSON",
        jsonFilename: "Nome do arquivo JSON",
        markdown: "Transcrição",
        markdownFilename: "Nome do arquivo Markdown",
      },
      success: {
        title: "Conversa carregada",
        description: "A conversa anexada está pronta para leitura",
      },
    },
    cleanup: {
      title: "Apagar conversas de suporte expiradas",
      titleShort: "Limpeza de conversas de suporte",
      description:
        "Apaga as conversas anexadas a solicitações de contato depois de 30 dias ou assim que a solicitação é resolvida ou encerrada.",
      dryRun: {
        label: "Simulação",
        description: "Só contar o que seria apagado",
      },
      deleted: "Apagadas",
      due: "Para apagar",
      success: {
        title: "Limpeza concluída",
        description: "As conversas de suporte expiradas foram apagadas",
      },
      taskName: "Limpeza de conversas de suporte",
      taskDescription:
        "Apaga as conversas anexadas a solicitações de suporte quando o caso é encerrado ou depois de 30 dias",
    },
    widget: {
      summary: "{{count}} mensagens · apagada em {{expires}}",
      downloadJson: "Baixar JSON",
      downloadMarkdown: "Baixar Markdown",
      open: "Abrir conversa",
    },
  },

  noEmail: {
    warning: {
      title: "Sem e-mail para resposta",
      description:
        "Sem seu e-mail, a gente recebe a mensagem, mas fica sem como responder. Tudo bem enviar assim?",
      addEmail: "Adicionar e-mail",
      sendAnyway: "Enviar mesmo assim",
    },
  },

  success: {
    title: "Mensagem enviada",
    description: "Sua mensagem chegou à equipe de suporte.",
  },

  aiPrompt: {
    confirmBeforeSend:
      "Sempre peça confirmação antes de enviar um formulário de contato em nome do usuário.",
    humanHelp:
      "Se o usuário parecer frustrado, chateado ou sem saber como seguir, ofereça ajuda de uma pessoa da equipe de suporte pelo formulário de contato.",
    emailFallback:
      "Se o usuário já entrou na conta, use o e-mail cadastrado. Não é preciso pedir de novo.",
  },

  email: {
    // Legacy keys for existing email template compatibility
    partner: {
      greeting: "Olá",
      thankYou: "Agradecemos seu contato!",
      message: "Mensagem",
      additionalInfo: "Recebemos sua mensagem e vamos responder em breve.",
      subject: "Mensagem enviada pelo formulário de contato",
    },
    company: {
      contactDetails: "Dados do contato",
      name: "Nome",
      email: "E-mail",
      company: "Empresa",
      contactSubject: "Assunto",
      viewDetails: "Ver no painel administrativo",
    },
    // User confirmation email
    user_confirmation: {
      title: "Recebemos sua mensagem!",
      subject: "Agradecemos seu contato com {{appName}}",
      previewText: "Recebemos sua mensagem e vamos responder em breve.",
      greeting: "Olá, {{name}}!",
      thankYou: "Agradecemos seu contato com {{appName}}!",
      confirmation:
        "Sua mensagem chegou. Alguém da equipe lê cada mensagem, e a gente responde assim que puder.",
      yourMessage: "Sua mensagem",
      subject_label: "Assunto",
      message_label: "Mensagem",
      whatHappensNext: "O que acontece agora?",
      step1: "Alguém da equipe lê sua mensagem",
      step2: "A gente responde assim que puder",
      step3: "Vamos buscar uma solução com você",
      needUrgentHelp: "Precisa de ajuda agora?",
      urgentHelpInfo:
        "Você encontra respostas para muitas dúvidas na nossa central de ajuda.",
      helpCenterButton: "Acessar a central de ajuda",
      signoff:
        "Agradecemos por escolher {{appName}}.\nEquipe de suporte de {{appName}}",
      footer: "Confirmação automática de {{appName}}",
    },
    // Admin notification email
    admin_notification: {
      reviewBeforeReply:
        "Leia a mensagem antes de responder. Para assuntos NSFW, reclamações sobre conteúdo ou pedidos de moderação, prepare um rascunho para Max.",
      title: "Nova mensagem pelo formulário de contato",
      subject: "Novo contato de {{name}} sobre {{subject}}",
      previewText: "Nova mensagem de {{name}} ({{email}})",
      message: "Chegou uma nova mensagem pelo formulário de contato.",
      contactDetails: "Dados do contato",
      name: "Nome",
      email: "E-mail",
      noEmail: "E-mail não informado",
      userId: "ID do usuário",
      guest: "Visitante",
      locale: "Idioma e região",
      page: "Página",
      pageUnavailable: "Página indisponível",
      company: "Empresa",
      subject_label: "Assunto",
      priority: "Prioridade",
      message_label: "Mensagem",
      submittedAt: "Enviado em",
      leadInfo: "Dados do lead",
      leadId: "ID do lead",
      status: "Status",
      actionRequired: "Ação necessária",
      actionInfo: "Leia a solicitação e responda assim que puder.",
      viewInAdmin: "Ver no painel administrativo",
      replyToContact: "Responder à mensagem",
      footer: "Notificação automática de {{appName}}",
      thread: {
        title: "Conversa anexada",
        summary: '"{{title}}", {{count}} mensagens',
        threadId: "ID da conversa",
        attachmentId: "ID do anexo",
        open: "Para abrir:",
        retention:
          "Apagada automaticamente em {{date}} ou quando este caso for encerrado.",
        failed:
          "O usuário compartilhou uma conversa, mas não deu para anexar: {{error}}",
      },
    },
  },

  error: {
    general: {
      internal_server_error: "Ocorreu um erro interno no servidor",
    },
  },

  emailTemplates: {
    contactForm: {
      meta: {
        name: "Confirmação de contato",
        description: "Enviada a quem preencheu o formulário de contato.",
        category: "contact",
      },
      preview: {
        name: {
          label: "Nome do remetente",
          description:
            "Nome completo de quem preencheu o formulário de contato",
        },
        email: {
          label: "E-mail do remetente",
          description: "Endereço de e-mail de quem preencheu o formulário",
        },
        company: {
          label: "Nome da empresa",
          description: "Nome da empresa do remetente, se informado",
        },
        subject: {
          label: "Assunto da mensagem",
          description: "Assunto informado na mensagem de contato",
        },
        priority: {
          label: "Nível de prioridade",
          description: "Grau de urgência da solicitação",
        },
        message: {
          label: "Corpo da mensagem",
          description: "Texto principal enviado pelo formulário de contato",
        },
        isForCompany: {
          label: "E-mail para a empresa",
          description:
            "Indica se o e-mail vai para a empresa (aviso à administração) ou para o remetente (confirmação)",
        },
        userId: {
          label: "ID do usuário",
          description: "ID do usuário para acompanhamento (opcional)",
        },
        leadId: {
          label: "ID do lead",
          description: "ID do lead para acompanhamento no CRM (opcional)",
        },
      },
    },
    adminContact: {
      meta: {
        name: "Aviso de novo contato à equipe de administração",
        description:
          "E-mail interno enviado à equipe de administração quando chega uma mensagem pelo formulário de contato",
        category: "admin",
      },
      preview: {
        name: {
          label: "Nome do remetente",
        },
        email: {
          label: "E-mail do remetente",
        },
        subject: {
          label: "Assunto da mensagem",
        },
        priority: {
          label: "Nível de prioridade",
        },
        message: {
          label: "Corpo da mensagem",
        },
        company: {
          label: "Nome da empresa",
        },
        userId: {
          label: "ID do usuário",
        },
        leadId: {
          label: "ID do lead",
        },
      },
    },
  },
};
