import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    credits: "créditos",
    admin: "admin",
  },
  enums: {
    revokeReason: {
      fraudRefund: "Compra fraudulenta reembolsada",
      chargeback: "Chargeback",
      duplicateGrant: "Crédito em duplicidade",
      correction: "Correção",
    },
  },
  post: {
    title: "Estornar créditos",
    titleShort: "Estornar créditos",
    description:
      "Retire créditos de uma conta: tudo o que sobrou em um pacote ou um valor descontado primeiro dos pacotes mais novos. O saldo nunca fica abaixo de 0. Todo estorno vai para o extrato e para o log de auditoria.",
    fields: {
      userId: {
        label: "ID da conta",
        description: "A conta de onde os créditos saem",
        placeholder: "123e4567-e89b-12d3-a456-426614174000",
      },
      packId: {
        label: "ID do pacote",
        description:
          "Estorna tudo o que sobrou neste pacote. Deixe em branco para estornar um valor.",
        placeholder: "4f00f796-dcdd-40ce-a8da-623322c78696",
      },
      amount: {
        label: "Valor",
        description:
          "Quantos créditos retirar, começando pelos pacotes mais novos. Deixe em branco se informar um ID de pacote.",
        placeholder: "500",
      },
      reason: {
        label: "Motivo",
        description: "Fica registrado no lançamento e no log de auditoria",
      },
      note: {
        label: "Observação",
        description:
          "Contexto opcional para a auditoria, como o ID do reembolso ou do chamado",
        placeholder: "Reembolso Whop r_123",
      },
    },
    response: {
      revokedCredits: "Estornados",
      requestedCredits: "Solicitados",
      unrecoveredCredits: "Já gastos",
      balanceAfter: "Saldo depois",
      packs: "Pacotes zerados",
      packId: "Pacote",
      revoked: "Estornados",
      remaining: "Restam no pacote",
      message: "Resultado",
    },
    widget: {
      hint: "Com um ID de pacote, só aquele pacote é zerado; com um valor, o desconto começa pelos mais novos. Ganhos de indicação só mudam se você informar o pacote deles.",
      submit: "Estornar créditos",
      back: "Voltar",
      done: "{{revoked}} de {{requested}} créditos estornados. Saldo agora: {{balance}}.",
      partial:
        "{{unrecovered}} créditos já tinham sido gastos e não puderam ser retirados.",
      nothing: "Nada para estornar: os pacotes já estão vazios.",
    },
  },
  errors: {
    validation: {
      title: "Dados inválidos",
      description: "Confira o ID da conta, o ID do pacote e o valor",
    },
    unauthorized: {
      title: "Sem login",
      description: "Entre como admin para estornar créditos",
    },
    forbidden: {
      title: "Só para admins",
      description: "Apenas admins podem estornar créditos",
    },
    notFound: {
      title: "Não encontrado",
      description: "A conta ou o pacote não existe",
    },
    conflict: {
      title: "Conflito",
      description: "O saldo acabou de mudar. Tente de novo.",
    },
    server: {
      title: "Erro no servidor",
      description: "Não foi possível estornar os créditos",
    },
    network: {
      title: "Erro de rede",
      description: "A requisição não chegou ao servidor",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Algo deu errado de forma inesperada",
    },
    unsavedChanges: {
      title: "Alterações não salvas",
      description: "Salve ou descarte suas alterações primeiro",
    },
    chooseOne: "Informe um ID de pacote ou um valor, não os dois",
    userNotFound: "A conta {{userId}} não existe",
    packNotFound: "O pacote {{packId}} não pertence a esta conta",
    noActor: "Não há um admin logado por trás deste estorno",
  },
  success: {
    title: "Créditos estornados",
    description: "Extrato e saldo atualizados",
  },
};
