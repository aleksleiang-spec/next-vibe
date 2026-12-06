import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    voices: "Vozes",
    voiceClone: "Clonagem de voz",
  },

  list: {
    title: "Minhas Vozes",
    titleShort: "Minhas vozes",
    description:
      "Suas vozes clonadas. Cada uma lê qualquer texto com a voz do clipe de referência. Use o ID da voz como customVoiceId no texto para fala.",
    response: {
      consent: "Consentimento",
      voices: "Vozes",
      readAloudVoiceId: "Voz que lê as respostas do chat",
      creditsPer1000Characters: "Créditos a cada 1.000 caracteres",
    },
    success: {
      title: "Vozes carregadas",
      description: "Suas vozes salvas",
    },
  },

  upload: {
    title: "Clonar Voz",
    titleShort: "Clonar voz",
    description:
      "Salve uma voz a partir de um áudio de 5 a 90 segundos. Uma pessoa precisa confirmar o consentimento uma vez. Uma IA não pode fazer isso no lugar dela.",
    fields: {
      name: {
        label: "Nome da voz",
        description: "O nome que aparece nas suas listas de vozes.",
        placeholder: "Minha voz de narração",
      },
      fileUpload: {
        title: "Clipe de referência",
        description: "MP3, WAV, M4A, OGG, WebM ou FLAC, até 10 MB.",
      },
      files: {
        label: "Clipe de áudio",
        description:
          "Uma só pessoa falando com clareza, sem música. O ideal é entre 10 e 30 segundos.",
      },
      sampleSeconds: {
        label: "Duração do clipe (segundos)",
        description: "Medida no seu navegador antes do envio.",
      },
      transcript: {
        label: "O que é dito no clipe (opcional)",
        description:
          "As palavras exatas. Deixa o clone mais parecido com a voz real.",
        placeholder: "Digite as palavras faladas no clipe",
      },
      consent: {
        label: "Confirmo o consentimento de voz",
        description:
          "Obrigatório antes do primeiro envio: a voz é sua ou você tem permissão expressa de quem fala.",
      },
    },
    response: {
      id: "ID da voz",
      name: "Nome da voz",
    },
    success: {
      title: "Voz salva",
      description:
        "Escolha no estúdio de fala ou para ler as respostas do chat.",
    },
  },

  update: {
    title: "Editar Voz",
    titleShort: "Editar voz",
    description:
      "Renomeie uma das suas vozes ou escolha qual delas lê as respostas do chat em voz alta.",
    fields: {
      id: {
        label: "ID da voz",
        description: "A voz que você quer alterar.",
      },
      name: {
        label: "Nome da voz",
        description: "Novo nome da voz.",
      },
      readAloud: {
        label: "Ler as respostas do chat com esta voz",
        description: "Só uma voz pode ler as suas respostas do chat.",
      },
    },
    response: {
      message: "Resultado",
    },
    success: {
      title: "Voz atualizada",
      description: "Sua alteração foi salva.",
    },
    saved: "Voz atualizada.",
  },

  remove: {
    title: "Excluir Voz",
    titleShort: "Excluir voz",
    description:
      "Exclui a voz e o clipe de referência de vez. Os áudios que você já gerou continuam.",
    fields: {
      id: {
        label: "ID da voz",
        description: "A voz que você quer excluir.",
      },
    },
    response: {
      message: "Resultado",
    },
    success: {
      title: "Voz excluída",
      description: "A voz e o clipe foram apagados.",
    },
    deleted: "Voz excluída.",
  },

  block: {
    title: "Bloquear Voz",
    titleShort: "Bloquear voz",
    description:
      "Só para admins. Uma voz bloqueada não fala mais, e o dono vê o motivo.",
    fields: {
      id: {
        label: "ID da voz",
        description: "A voz a bloquear ou desbloquear.",
      },
      blocked: {
        label: "Bloqueada",
        description: "Ligado bloqueia a voz, desligado tira o bloqueio.",
      },
      reason: {
        label: "Motivo",
        description: "Aparece para o dono da voz.",
        placeholder: "Denunciada como imitação de outra pessoa",
      },
    },
    response: {
      message: "Resultado",
    },
    success: {
      title: "Bloqueio salvo",
      description: "O status de bloqueio foi atualizado.",
    },
    blockedDone: "Voz bloqueada.",
    unblockedDone: "Bloqueio removido.",
  },

  consent: {
    title: "Antes da sua primeira voz",
    text: "Esta voz é minha, ou a pessoa dona dela me deu permissão expressa para cloná-la. Não vou usá-la para me passar por alguém, enganar ou assediar ninguém. A unbottled.ai guarda esta confirmação com a data e hora, a minha conta e o meu endereço IP, e pode bloquear vozes usadas de forma indevida.",
    accept: "Eu confirmo",
  },

  errors: {
    validation: {
      title: "Confira os dados",
      description: "Alguns campos estão vazios ou inválidos.",
    },
    unauthorized: {
      title: "Entre para usar suas vozes",
      description: "A clonagem de voz exige uma conta.",
    },
    forbidden: {
      title: "Sem permissão",
      description: "Você não pode alterar esta voz.",
    },
    notFound: {
      title: "Voz não encontrada",
      description: "Ela foi excluída ou pertence a outra pessoa.",
    },
    server: {
      title: "Algo deu errado do nosso lado",
      description: "Tente de novo daqui a pouco.",
    },
    unknown: {
      title: "Erro inesperado",
      description: "Tente de novo daqui a pouco.",
    },
    network: {
      title: "Sem conexão",
      description: "Verifique sua conexão e tente de novo.",
    },
    conflict: {
      title: "Já existe",
      description: "Esta alteração entra em conflito com suas vozes salvas.",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações antes.",
    },
    consentRequired:
      "Confirme primeiro o consentimento de voz: a voz é sua ou você tem permissão de quem fala.",
    fileMissing: "Escolha um clipe de áudio.",
    fileTooLarge: "O clipe passa de 10 MB.",
    fileTooSmall: "O clipe é pequeno demais para conter uma voz.",
    unsupportedType:
      "Este tipo de arquivo não é aceito. Use MP3, WAV, M4A, OGG, WebM ou FLAC.",
    tooShort: "O clipe tem menos de {{seconds}} segundos.",
    tooLong: "O clipe tem mais de {{seconds}} segundos.",
    limitReached:
      "Você já tem {{max}} vozes, o máximo permitido. Exclua uma antes.",
    uploadFailed: "Não foi possível salvar o clipe. Tente de novo.",
    blocked: "Esta voz está bloqueada: {{reason}}",
    blockedNoReason: "Esta voz foi bloqueada por uso indevido.",
    sampleMissing: "O clipe de referência desta voz sumiu. Envie de novo.",
  },

  widget: {
    loading: "Carregando suas vozes",
    loadFailed: "Não foi possível carregar suas vozes.",
    retry: "Tentar de novo",
    back: "Voltar",
    signIn: "Entre para clonar uma voz",
    signInHint:
      "A clonagem de voz exige uma conta, assim toda voz tem um dono confirmado.",
    emptyTitle: "Nenhuma voz ainda",
    emptyHint:
      "Envie de 10 a 30 segundos de uma pessoa falando. Depois, qualquer texto pode ser lido com essa voz.",
    addVoice: "Adicionar voz",
    measuring: "Medindo o clipe",
    duration: "{{seconds}} s",
    durationUnknown: "Não deu para ler a duração. Use MP3 ou WAV.",
    save: "Salvar voz",
    saving: "Salvando",
    cancel: "Cancelar",
    price: "{{credits}} créditos a cada 1.000 caracteres",
    seconds: "Clipe de {{seconds}} s",
    created: "Adicionada em {{date}}",
    blockedBadge: "Bloqueada",
    readAloudBadge: "Lê as respostas do chat",
    useForReadAloud: "Ler respostas do chat",
    stopReadAloud: "Parar de ler respostas",
    delete: "Excluir",
    deleteTitle: "Excluir {{name}}?",
    deleteDescription:
      "A voz e o clipe de referência serão excluídos de vez. Os áudios que você já gerou continuam.",
    deleteConfirm: "Excluir voz",
    voiceId: "ID da voz: {{id}}",
    count: "{{count}} de {{max}} vozes",
    consentAccepted: "Consentimento confirmado em {{date}}",
  },

  picker: {
    label: "Suas vozes",
    none: "Nenhuma voz clonada",
    manage: "Gerenciar minhas vozes",
    hide: "Ocultar minhas vozes",
    hint: "Clone uma voz a partir de um clipe curto e escolha aqui.",
  },
};
