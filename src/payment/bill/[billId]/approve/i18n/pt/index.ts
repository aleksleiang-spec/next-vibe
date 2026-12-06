import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  receiveBill: "Marcar conta como recebida",
  supplierDocument: {
    confirmMissing: "Confirmar que não há documento do fornecedor disponível",
    confirmSeparate: "Confirmar que esta é uma cobrança separada",
    missingHelp:
      "Confira o comprovante bancário. A aprovação registra o valor bruto como custo, sem IVA dedutível.",
    required:
      "Vincule o documento do fornecedor ou confirme que ele não está disponível. A aprovação só com base no banco exige o valor bruto verificado e sem lançamento de IVA.",
    possibleDuplicate:
      "Há um rascunho bancário ou documento do fornecedor com dados semelhantes. Vincule o documento ou confirme que esta é uma cobrança separada.",
  },
  reverseCharge: {
    automatic:
      "Este fornecedor está configurado para autoliquidação alemã a 19%. Confira a data e, se aplicável, a base em EUR.",
    eurBase: "Base tributável em EUR à taxa de câmbio do § 16, n.º 6 UStG",
    taxDate:
      "Data de apuramento do IVA ao abrigo do § 13b, se diferente da data da fatura",
    review:
      "Verifique o país do fornecedor. Se houver imposto na fatura, indique a base tributável e a taxa confirmadas.",
    title: "Inversão do sujeito passivo (opcional)",
    base: "Base tributável na moeda da conta",
    rate: "Alíquota de IVA (%)",
    help: "Para contas recebidas sob o regime alemão de pequena empresa, informe os dois valores somente após confirmar que a inversão do sujeito passivo se aplica. O valor é contabilizado como custo e IVA a recolher.",
    invalid:
      "Informe uma base e uma alíquota confirmadas para uma conta recebida sob o regime alemão de pequena empresa.",
    cost: "IVA não dedutível por inversão do sujeito passivo",
  },
  tags: { payment: "pagamento", bill: "conta", ap: "contas-a-pagar" },
  enums: {
    billStatus: {
      DRAFT: "Rascunho",
      RECEIVED: "Recebida",
      APPROVED: "Aprovada",
      PAID: "Paga",
      DISPUTED: "Contestada",
    },
  },
  post: {
    title: "Revisar status da conta",
    titleShort: "Revisar status da conta",
    description:
      "Atualiza o status de uma conta de fornecedor em rascunho ou recebida.",
    billId: {
      label: "ID da conta",
      description: "Conta que você quer aprovar",
    },
    errors: {
      existingPosting:
        "Concilie o lançamento existente desta conta antes de aprová-la.",
      lineTotalsReview:
        "As linhas divergem dos totais líquido, de IVA ou bruto registrados. Revise o documento original do fornecedor antes de aprovar.",
      billLines:
        "Adicione linhas com total positivo e use contas de despesa ativas desta empresa.",
      posting:
        "Confira os totais da conta, a moeda da empresa, o período contábil e as contas de lançamento.",
      validation: {
        title: "Erro de validação",
        description: "ID da conta inválido",
      },
      unauthorized: {
        title: "Login necessário",
        description: "Entre na sua conta para aprovar contas a pagar",
      },
      forbidden: {
        title: "Acesso negado",
        description: "É necessário ter perfil de contador ou administrador",
      },
      conflict: {
        title: "Já aprovada",
        description: "Esta conta já foi aprovada ou paga",
      },
      server: {
        title: "Erro no servidor",
        description: "Não foi possível aprovar a conta",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      network: {
        title: "Erro de conexão",
        description: "Verifique sua conexão",
      },
      notFound: {
        title: "Conta não encontrada",
        description: "Esta conta não existe",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações que ainda não foram salvas",
      },
    },
    success: {
      title: "Conta aprovada",
      description: "O status da conta foi atualizado com sucesso",
    },
    response: {
      status: "Novo status",
      journalEntryId: "ID do lançamento contábil",
    },
    widget: {
      back: "Voltar",
      submit: "Confirmar mudança de status",
      confirmTitle: "Aprovar esta conta?",
      confirmDescription:
        "Um rascunho passa para Recebida. Aprovar uma conta recebida gera um lançamento contábil.",
      confirmButton: "Sim, aprovar",
      cancelButton: "Cancelar",
      approved: "Status da conta atualizado",
    },
  },
};
