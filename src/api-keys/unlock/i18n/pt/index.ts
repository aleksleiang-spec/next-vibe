import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Acesso à API",
  enums: {
    unlockSource: {
      noCardPayment: "Sem pagamento com cartão",
      waitingPeriod: "Prazo de espera cumprido",
      verified: "Documento verificado",
      admin: "Conta de administrador",
      locked: "Limitado",
    },
    verificationStatus: {
      pending: "Aguardando análise",
      approved: "Aprovado",
      rejected: "Recusado",
    },
    verificationKind: {
      idCheck: "Verificação de documento",
      appeal: "Pedido de revisão",
    },
    unlockHold: {
      rejectedCheck: "Verificação recusada",
      awaitingCardPayment:
        "Após um reembolso: aguardando um novo pagamento com cartão",
    },
    documentType: {
      passport: "Passaporte",
      idCard: "RG ou carteira de identidade",
      drivingLicence: "Carteira de motorista",
    },
    rejectReason: {
      nameMismatch: "o nome não bate com o nome do pagamento com cartão",
      unreadable: "a foto está desfocada ou cortada e não dá para ler",
      notAnId:
        "o arquivo não é passaporte, identidade nem carteira de motorista",
      expired: "o documento está vencido",
      other: "não conseguimos confirmar os dados com essa foto",
    },
    decision: {
      approve: "Aprovar",
      reject: "Recusar",
    },
  },
  errors: {
    validation: {
      title: "Confira os dados",
      description: "Há campos vazios ou inválidos.",
    },
    unauthorized: {
      title: "Entre primeiro",
      description: "Entre na sua conta para ver ou liberar seu acesso à API.",
    },
    server: {
      title: "Deu erro do nosso lado",
      description: "Não conseguimos concluir. Tente de novo daqui a um minuto.",
    },
    unknown: {
      title: "Erro inesperado",
      description: "Algo deu errado. Tente de novo.",
    },
    network: {
      title: "Sem conexão",
      description: "Verifique sua conexão e tente de novo.",
    },
    forbidden: {
      title: "Não permitido",
      description: "Sua conta não pode fazer isso.",
    },
    notFound: {
      title: "Não encontrado",
      description: "Não encontramos esta conta ou esta verificação.",
    },
    conflict: {
      title: "Não é possível agora",
      description:
        "Isso conflita com o estado atual. Recarregue e tente de novo.",
    },
    unsaved: {
      title: "Alterações não salvas",
      description: "Envie ou descarte suas alterações primeiro.",
    },
  },
  status: {
    title: "Liberação da API",
    titleShort: "Liberar API",
    description:
      "Por que seu uso da API está limitado, quando ele é liberado e como liberar na hora com a verificação de documento.",
    response: {
      status: "Status da liberação",
    },
    success: {
      title: "Status carregado",
      description: "O status de liberação da sua API está atualizado.",
    },
    widget: {
      lockedTitle: "Seu uso da API está limitado por enquanto",
      why: "Cartões roubados são usados para torrar créditos de IA pela API, e cada chargeback ainda nos custa uma taxa. Por isso, créditos pagos com cartão liberam a API completa {{days}} dias depois do seu primeiro pagamento com cartão, ou na hora, assim que verificarmos seu documento.",
      meanwhile:
        "No chat, seus créditos funcionam normalmente. A API pode gastar até {{cap}} créditos por dia, o suficiente para testar sua integração.",
      usedToday: "Créditos usados na API hoje: {{spent}} de {{cap}}",
      resets: "O limite diário zera à meia-noite UTC.",
      trusted:
        "Mais {{credits}} créditos de pagamentos em cripto ou presentes, que a API pode usar sem limite.",
      unlocksAt: "Liberação automática em {{remaining}}, no dia {{date}}.",
      remainingDays: "{{count}} dias",
      remainingHours: "{{count}} hora(s)",
      whyNoId:
        "Cartões roubados são usados para torrar créditos de IA pela API, e cada chargeback ainda nos custa uma taxa. Por isso, créditos pagos com cartão liberam a API completa {{days}} dias depois do seu primeiro pagamento com cartão.",
      afterRefund:
        "Um pagamento desta conta foi reembolsado ou contestado. A API completa é liberada {{days}} dias depois do seu próximo pagamento com cartão. Pagamentos em cripto valem na API na hora.",
      rejectedHold:
        "Como sua verificação foi recusada, esta conta não é liberada sozinha. Você pode pedir que a gente revise essa decisão.",
      appealPending:
        "Pedido enviado em {{date}}. Uma pessoa da nossa equipe lê, geralmente em até um dia útil. Mandamos o resultado por e-mail.",
      appealRejected: "Analisamos seu pedido e não podemos liberar a API.",
      appealRejectedReason:
        "Analisamos seu pedido e não podemos liberar a API: {{reason}}.",
      appealHint:
        "Acha que erramos? Conte o porquê em poucas frases. Cada pedido é lido por uma pessoa da nossa equipe.",
      appealCta: "Pedir revisão",
      appealLater: "Você pode pedir outra revisão a partir de {{date}}.",
      idCheckSoon: "A verificação de documento chega em breve.",
      code: "Seu código para a selfie:",
      codeHow:
        "Escreva este código à mão num papel. Depois tire uma selfie segurando seu documento e o papel, com rosto, documento e código legíveis. Exemplo: um papel escrito {{example}} ao lado do seu passaporte.",
      codeExpires:
        "Válido até {{date}}. Depois disso você recebe um código novo.",
      pending:
        "Verificação enviada em {{date}}. Nossa assistente de IA Thea analisa, normalmente em até um dia útil. Enviamos o resultado por e-mail.",
      rejected: "Sua verificação de documento foi recusada: {{reason}}.",
      verifyCta: "Liberar agora com verificação de documento",
      unlockedTitle: "Acesso total à API",
      source: {
        noCardPayment:
          "Esta conta não tem pagamento com cartão, então não há nada para liberar.",
        waitingPeriod:
          "Liberado: seu primeiro pagamento com cartão tem mais de {{days}} dias.",
        verified: "Liberado pela sua verificação de documento aprovada.",
        appeal: "Liberado depois que analisamos seu pedido.",
        admin: "Conta de administrador: nunca tem limite.",
      },
      loading: "Carregando o status da sua API...",
    },
  },
  submit: {
    title: "Libere a API com a verificação de documento",
    titleShort: "Verificar documento",
    description:
      "Envie uma foto do seu passaporte, identidade ou carteira de motorista. Comparamos o nome com o do pagamento com cartão e liberamos a API.",
    intro:
      "Envie uma foto do seu passaporte, identidade ou carteira de motorista. Comparamos o nome com o do seu pagamento com cartão. Se bater, a API completa é liberada na hora.",
    privacy: {
      title: "O que acontece com a sua foto",
      aiReview:
        "Quem confere é a nossa assistente de IA Thea, não uma pessoa. Ela compara o nome com o seu pagamento com cartão e o seu rosto com a foto do documento, confere o código escrito à mão e decide automaticamente.",
      provider:
        "Para isso, as imagens vão para o nosso provedor de IA Anthropic (EUA). Nenhum serviço externo de verificação.",
      human: "Recusado? Peça aqui uma revisão e uma pessoa analisa a decisão.",
      noStorage:
        "A foto nunca fica salva no app nem no banco de dados. Ela fica só na nossa caixa de análise até a decisão.",
      deletion:
        "Apagamos as imagens assim que Thea decide, aprovado ou não. Guardamos a decisão, a data, o seu consentimento e uma impressão digital (hash) do arquivo.",
      redact:
        "Você pode cobrir o número do documento. Só precisamos ler seu nome e ver sua foto.",
      linkPrefix: "Todos os detalhes:",
      link: "Política de privacidade, verificação de identidade para a API",
    },
    fields: {
      documentType: {
        label: "Documento",
        description: "Qual documento aparece na foto.",
      },
      document: {
        label: "Foto do documento",
        description:
          "JPG, PNG, WebP, HEIC ou PDF, até 8 MB. O lado com seu nome e sua foto.",
        validation: {
          required: "Adicione uma foto do documento.",
          tooLarge: "O arquivo tem mais de 8 MB.",
        },
      },
      selfie: {
        label: "Selfie com documento e código",
        description:
          "Você, segurando o documento ao lado de um papel com seu código de uso único da página de chaves de API escrito à mão. JPG, PNG, WebP ou HEIC, até 8 MB.",
        validation: {
          required: "Adicione a selfie com documento e código.",
        },
      },
      consent: {
        label:
          "Concordo que a assistente de IA Thea analise a foto do meu documento e os dados dos meus pagamentos com cartão e decida automaticamente se libera meu acesso à API. Para isso, o provedor de IA Anthropic (EUA) trata as imagens. Posso pedir uma revisão feita por uma pessoa.",
        description:
          "Obrigatório (art. 6, n.º 1, alínea a, e art. 22, n.º 2, alínea c, do GDPR). Apagado logo após a decisão. Você pode revogar o consentimento a qualquer momento.",
        validation: {
          required:
            "Marque a caixa para que Thea possa analisar seu documento.",
        },
      },
      biometricConsent: {
        label:
          "Concordo que Thea compare meu rosto na selfie com a foto do meu documento. Isso pode ser considerado dado biométrico.",
        description:
          "Obrigatório, consentimento separado (art. 9, n.º 2, alínea a, do GDPR). A selfie é apagada logo após a decisão.",
        validation: {
          required:
            "Marque a caixa para que Thea possa comparar sua selfie com o documento.",
        },
      },
    },
    response: {
      verificationId: "Verificação",
      status: "Status",
    },
    backButton: "Voltar",
    submitButton: {
      label: "Enviar para análise",
      loading: "Enviando...",
    },
    success: {
      title: "Documento enviado",
      description:
        "Nossa assistente de IA analisa a verificação, normalmente em até um dia útil. Enviamos o resultado por e-mail.",
    },
    done: "Recebido. Nossa assistente de IA analisa, normalmente em até um dia útil, e enviamos o resultado por e-mail. Suas fotos são apagadas assim que ela decide.",
    errors: {
      alreadyUnlocked:
        "Seu acesso à API já está liberado. Não precisa verificar documento.",
      alreadyPending:
        "Você já enviou um documento. Espere o resultado antes de mandar outro.",
      badDocument:
        "Não conseguimos ler este arquivo. Envie JPG, PNG, WebP, HEIC ou PDF de até 8 MB.",
      badSelfie:
        "Não conseguimos ler a selfie. Envie JPG, PNG, WebP ou HEIC de até 8 MB.",
      mailFailed:
        "Não conseguimos encaminhar seu documento para análise. Nada foi guardado. Tente de novo em alguns minutos.",
      disabled:
        "A verificação de documento chega em breve. Até lá, a API é liberada ao fim do período de espera.",
      useAppeal:
        "Sua verificação foi recusada. Em vez de enviar outra, peça uma revisão.",
      selfieRequired:
        "Adicione a selfie com o documento e o código escrito à mão. Precisamos das duas fotos.",
      codeExpired:
        "Seu código expirou. Recarregue a página para receber um novo e tire a selfie de novo.",
    },
  },
  appeal: {
    title: "Peça a revisão da sua verificação",
    titleShort: "Pedir revisão",
    description:
      "Verificação recusada? Conte por que devemos olhar de novo. Uma pessoa da nossa equipe lê e manda o resultado por e-mail.",
    intro:
      "Conte por que devemos olhar de novo, por exemplo se o cartão é de alguém da sua casa. Uma pessoa da nossa equipe lê, geralmente em até um dia útil.",
    privacy: {
      decision:
        "Uma pessoa, o operador do serviço, lê o seu pedido e decide. Thea pode preparar a comparação; para isso, as imagens vão para o nosso provedor de IA Anthropic (EUA).",
      deletion:
        "Apagamos as fotos assim que a decisão é tomada. Guardamos a decisão, a data, o seu consentimento e uma impressão digital (hash) do arquivo.",
    },
    fields: {
      message: {
        label: "Sua mensagem",
        description: "De 10 a 1.000 caracteres. O que precisamos saber?",
        placeholder: "O cartão é da minha esposa, nós dividimos esta conta.",
        validation: {
          tooShort: "Escreva pelo menos 10 caracteres.",
          tooLong: "Use no máximo 1.000 caracteres.",
        },
      },
      documentType: {
        label: "Documento (opcional)",
        description: "Qual documento aparece na nova foto.",
      },
      document: {
        label: "Nova foto de um documento (opcional)",
        description:
          "JPG, PNG, WebP, HEIC ou PDF, até 8 MB. Só se uma foto nova ajudar.",
      },
      consent: {
        label:
          "Concordo que a unbottled.ai analise este documento e os dados dos meus pagamentos com cartão para o meu pedido de revisão. A decisão é tomada por uma pessoa; a assistente de IA Thea pode preparar a comparação, por isso o provedor de IA Anthropic (EUA) também trata as imagens.",
        description: "Obrigatório só se você anexar uma foto.",
      },
    },
    response: {
      verificationId: "Pedido de revisão",
      status: "Status",
    },
    backButton: "Voltar",
    submitButton: {
      label: "Enviar pedido",
      loading: "Enviando...",
    },
    success: {
      title: "Pedido enviado",
      description:
        "Uma pessoa da nossa equipe lê, geralmente em até um dia útil. Mandamos o resultado por e-mail.",
    },
    done: "Recebido. Uma pessoa da nossa equipe lê seu pedido, geralmente em até um dia útil, e manda o resultado por e-mail.",
    errors: {
      notRejected:
        "Só dá para pedir revisão depois de uma verificação recusada.",
      alreadyPending:
        "Você já tem um pedido aguardando. Espere o resultado antes de enviar outro.",
      cooldown: "Você pode pedir outra revisão a partir de {{date}}.",
      documentDisabled:
        "O envio de fotos ainda não está disponível. Mande sua mensagem sem foto.",
      documentTypeRequired: "Escolha qual documento aparece na foto.",
      mailFailed:
        "Não conseguimos encaminhar seu pedido. Nada foi guardado. Tente de novo em alguns minutos.",
    },
  },
  review: {
    list: {
      title: "Verificações para analisar",
      titleShort: "Verificações",
      description:
        "Verificações de quem pagou com cartão e quer a API completa antes do fim do prazo de espera. As imagens estão no e-mail de análise.",
      response: {
        pending: "Aguardando decisão",
      },
      success: {
        title: "Lista carregada",
        description: "Estas verificações aguardam decisão.",
      },
      widget: {
        empty: "Nenhuma verificação pendente.",
        submitted: "Enviado em {{date}}",
        selfie: "com selfie",
        sameDocument:
          "{{count}} outra(s) conta(s) enviaram exatamente este arquivo",
        approve: "Aprovar",
        reject: "Recusar",
        noDocument: "sem documento",
        message: "Mensagem: {{message}}",
        code: "código {{code}}",
      },
    },
    decide: {
      title: "Decidir uma verificação",
      titleShort: "Decidir",
      description:
        "Aprove ou recuse uma verificação. O e-mail de análise com as imagens é apagado logo em seguida.",
      fields: {
        verificationId: {
          label: "Verificação",
          description: "O id que aparece no assunto do e-mail de análise.",
        },
        decision: {
          label: "Decisão",
          description: "Aprovar libera a API na hora.",
        },
        rejectReason: {
          label: "Motivo (em caso de recusa)",
          description:
            "Obrigatório numa verificação, opcional num pedido de revisão. Aparece para o usuário no e-mail com o resultado.",
        },
      },
      response: {
        status: "Status",
        decidedAt: "Decidido em",
        documentDeleted: "E-mail de análise apagado",
      },
      backButton: "Voltar",
      submitButton: {
        label: "Salvar decisão",
        loading: "Salvando...",
      },
      success: {
        title: "Decisão salva",
        description: "O usuário recebe um e-mail com o resultado.",
      },
      widget: {
        deleted: "O e-mail de análise com as imagens foi apagado.",
        notDeleted:
          "Não foi possível apagar o e-mail de análise. Apague agora mesmo, manualmente, na caixa de entrada.",
      },
      errors: {
        reasonRequired: "Escolha um motivo para a recusa.",
        notPending: "Esta verificação não existe ou já foi decidida.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Seu acesso à API foi liberado",
      greeting: "Olá, {{name}},",
      body: "verificamos seu documento. Seu acesso à API está liberado: sem limite diário, seus créditos valem por completo na API.",
    },
    rejected: {
      subject: "Sua verificação de documento não foi aprovada",
      greeting: "Olá, {{name}},",
      body: "não conseguimos aprovar sua verificação de documento: {{reason}}.",
      next: "Na sua página de chaves de API você pode pedir que a gente revise essa decisão. Seus créditos continuam funcionando no chat, e a API mantém o limite diário.",
    },
    appealApproved: {
      subject: "Seu acesso à API está liberado",
      greeting: "Olá, {{name}},",
      body: "analisamos seu pedido. Seu acesso à API está liberado: sem limite diário, seus créditos valem por completo na API.",
    },
    appealRejected: {
      subject: "Seu pedido de revisão não foi aprovado",
      greeting: "Olá, {{name}},",
      body: "analisamos seu pedido e não podemos liberar seu acesso à API.",
      reason: "Motivo: {{reason}}.",
      next: "Você pode enviar outro pedido a partir de {{date}} na sua página de chaves de API. Seus créditos continuam funcionando no chat, e a API mantém o limite diário.",
    },
    deleted: "Apagamos a foto do seu documento depois desta decisão.",
    link: "Suas chaves de API: {{url}}",
  },
};
