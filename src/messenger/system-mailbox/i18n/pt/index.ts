import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Caixa de e-mail da plataforma",
  tag: "Caixa de e-mail da plataforma",

  task: {
    description:
      "Prepare o relatório interno diário e envie pela caixa de e-mail da plataforma",
  },

  send: {
    title: "Enviar e-mail da plataforma",
    titleShort: "Enviar e-mail",
    description:
      "Envie um e-mail transacional pela caixa da plataforma e guarde uma cópia em Enviados",
    container: {
      title: "Enviar e-mail da plataforma",
      description:
        "Uma mensagem para um destinatário. A cópia fica em Enviados após a entrega.",
    },
    fields: {
      to: {
        label: "Destinatário",
        description: "Um único endereço de e-mail",
        placeholder: "name@example.com",
      },
      subject: {
        label: "Assunto",
        description: "Linha de assunto",
        placeholder: "Qual é o assunto?",
      },
      body: {
        label: "Mensagem",
        description: "Corpo em texto simples",
        placeholder: "Escreva a mensagem...",
      },
      html: {
        label: "Corpo em HTML",
        description: "Versão em HTML simples (opcional)",
        placeholder: "<p>HTML opcional</p>",
      },
    },
    response: {
      messageId: "ID da mensagem",
      from: "De",
      to: "Até",
      storedInSent: "Guardado em Enviados",
      sentFolder: "Pasta Enviados",
      sentLastHour: "Enviados na última hora",
      rateLimitPerHour: "Limite por hora",
    },
    widget: {
      submit: "Enviar e-mail",
      submitting: "Enviando...",
      sent: "E-mail enviado",
      filed: "Guardado em Enviados",
      notFiled: "Entregue, com falha ao guardar em Enviados",
      yes: "Sim",
      no: "Não",
    },
    success: {
      title: "E-mail enviado",
      description: "O servidor de e-mail recebeu a mensagem",
    },
  },

  inbox: {
    title: "Caixa de entrada da plataforma",
    titleShort: "Caixa de entrada da plataforma",
    description: "Liste as mensagens recentes da pasta INBOX da plataforma",
    container: {
      title: "Caixa de entrada da plataforma",
      description:
        "As mais recentes aparecem primeiro. Você pode ler sem marcar como lida.",
    },
    fields: {
      limit: {
        label: "Limite",
        description: "Número de mensagens a retornar (1-200)",
        placeholder: "20",
      },
      unreadOnly: {
        label: "Apenas não lidas",
        description: "Retorne apenas as mensagens não lidas",
      },
    },
    response: {
      address: "Caixa de e-mail",
      messages: {
        title: "Mensagens",
        uid: "UID",
        from: "De",
        subject: "Assunto",
        date: "Data",
        snippet: "Trecho",
        unread: "Não lida",
      },
    },
    widget: {
      submit: "Atualizar caixa de entrada",
      submitting: "Carregando...",
      empty: "Nenhuma mensagem",
      emptyDescription: "Nenhuma mensagem corresponde aos filtros.",
      unread: "Não lida",
      noSubject: "(sem assunto)",
      open: "Abertura",
    },
    success: {
      title: "Caixa de entrada carregada",
      description:
        "As mensagens da caixa de e-mail da plataforma foram carregadas",
    },
  },

  message: {
    title: "Ler e-mail da plataforma",
    titleShort: "Ler e-mail",
    description: "Consulte uma mensagem da pasta INBOX da plataforma pelo UID",
    container: {
      title: "Ler e-mail da plataforma",
      description:
        "Leia o texto completo de uma mensagem sem marcá-la como lida.",
    },
    fields: {
      uid: {
        label: "UID",
        description: "UID da mensagem na lista da caixa de entrada",
        placeholder: "42",
      },
    },
    response: {
      uid: "UID",
      from: "De",
      to: "Até",
      subject: "Assunto",
      date: "Data",
      messageId: "ID da mensagem",
      unread: "Não lida",
      bodyText: "Corpo da mensagem",
    },
    widget: {
      submit: "Ler mensagem",
      submitting: "Carregando...",
      unread: "Não lida",
      noSubject: "(sem assunto)",
    },
    success: {
      title: "Mensagem carregada",
      description: "A mensagem da caixa de e-mail da plataforma foi carregada",
    },
  },

  report: {
    title: "Relatório diário da plataforma",
    titleShort: "Relatório diário",
    description:
      "Prepare o relatório das últimas 24 horas da plataforma e envie pela caixa de e-mail da plataforma",
    container: {
      title: "Relatório diário da plataforma",
      description:
        "Cadastros, assinaturas, gasto de créditos, funil, incidentes em tarefas e erros. Em texto simples.",
    },
    fields: {
      to: {
        label: "Destinatário",
        description:
          "Deixe em branco para usar o endereço configurado para relatórios",
        placeholder: "name@example.com",
      },
      dryRun: {
        label: "Só visualizar",
        description: "Prepare o relatório sem enviá-lo",
      },
    },
    response: {
      subject: "Assunto",
      body: "Relatório",
      recipient: "Destinatário",
      sent: "Enviados",
      sections: "Seções incluídas",
      skippedSections: "Seções omitidas",
    },
    widget: {
      submit: "Enviar relatório",
      submitting: "Preparando...",
      sent: "Relatório enviado",
      preview: "Prévia",
    },
    success: {
      title: "Relatório pronto",
      description: "O relatório diário foi preparado",
    },
  },

  ops: {
    unreadCount: "Não lida",
    matchingCount: "Mensagens encontradas",
    uidValidity: {
      label: "Validade dos UIDs da caixa de entrada",
      description:
        "Copie o valor de validade dos UIDs na lista da caixa de entrada.",
    },
    body: {
      label: "Mensagem em Markdown",
      description:
        "Use títulos, listas e tabelas. O e-mail também inclui uma versão em texto simples.",
    },
    tagLinks: {
      label: "Marcar links de prospecção",
      description:
        "Adicione parâmetros UTM aos links de unbottled.ai. Deixe desativado para backlinks e artigos.",
    },
    utmCampaign: "Campanha UTM (opcional)",
    utmContent: "Conteúdo UTM (opcional)",
    markSeen: {
      title: "Marcar e-mail como lido",
      description:
        "Marque mensagens da caixa de entrada como lidas usando seus UIDs de IMAP.",
      uids: "UIDs das mensagens",
      uidDescription: "Copie cada UID da lista da caixa de entrada.",
      marked: "Marcadas como lidas",
      missing: "UIDs ausentes na caixa de entrada",
      none: "Nenhum",
      submit: "Marcar como lido",
      submitting: "Atualizando…",
      done: "Marcações de e-mail atualizadas",
      doneDescription:
        "Confira quais UIDs foram marcados e quais não foram encontrados.",
    },
    suppression: {
      title: "Importar regras de bloqueio de contato",
      description:
        "Adicione regras de endereço e domínio à lista compartilhada de bloqueio de contato.",
      digests: "Hashes das regras",
      digestDescription:
        "Informe os hashes SHA-256 das regras normalizadas, em minúsculas.",
      accepted: "Regras aceitas",
      added: "Novas regras adicionadas",
      submit: "Importar regras",
      importing: "Importando…",
      done: "Regras de bloqueio de contato importadas",
      doneDescription:
        "As regras aceitas valem para respostas da caixa de e-mail e envios em Markdown.",
    },
    reply: {
      title: "Responder e-mail",
      description:
        "Envie uma resposta em Markdown na conversa da mensagem selecionada na caixa de entrada.",
      submit: "Enviar resposta",
    },
    send: {
      title: "Enviar e-mail em Markdown",
      description:
        "Envie uma mensagem da caixa de e-mail da Thea para um destinatário.",
      recipient:
        "Deixe em branco para usar o endereço configurado para relatórios.",
    },
  },

  errors: {
    mailDeliveryFailed: "O servidor de e-mail não aceitou a mensagem.",
    mailConnectionFailed: "Não foi possível conectar à caixa de e-mail.",
    cannotReply:
      "Esta mensagem precisa de um Message-ID válido e de um endereço para resposta.",
    staleInbox:
      "Os IDs da caixa de entrada mudaram. Atualize a caixa de entrada e use os IDs atuais.",
    suppressionUnavailable:
      "A lista compartilhada de bloqueio de contato está indisponível.",
    suppressedRecipient: "O destinatário está na lista de bloqueio de contato.",
    unauthorized: {
      title: "Acesso não autorizado",
      description: "Autenticação obrigatória",
    },
    forbidden: {
      title: "Acesso negado",
      description:
        "Apenas administradores podem usar a caixa de e-mail da plataforma",
    },
    server: {
      title: "Erro no servidor",
      description: "A solicitação à caixa de e-mail da plataforma falhou",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu um erro desconhecido",
    },
    validation: {
      title: "Erro de validação",
      description: "Parâmetros da solicitação inválidos",
    },
    notConfigured:
      "A caixa de e-mail da plataforma ainda precisa de configuração. Defina THEA_MAIL_ADDRESS, THEA_MAIL_HOST e THEA_MAIL_PASSWORD.",
    invalidRecipient:
      "Informe um único endereço de e-mail válido como destinatário",
    noRecipient: "Informe um destinatário ou defina THEA_MAIL_REPORT_TO.",
    rateLimited:
      "Limite de envio por hora atingido ({{sent}} de {{limit}}). Tente novamente mais tarde.",
    smtpFailed: "O servidor de e-mail recusou a mensagem ({{error}})",
    imapFailed: "Não foi possível acessar a caixa de e-mail ({{error}})",
    messageNotFound: "Nenhuma mensagem com esse UID na caixa de entrada",
    reportFailed: "Não foi possível preparar o relatório ({{error}})",
  },
};
