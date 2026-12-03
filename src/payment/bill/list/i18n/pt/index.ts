import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  collection: { dueWeek: "Vencem nos próximos 7 dias" },
  tags: {
    payment: "pagamento",
    bill: "conta de fornecedor",
    ap: "contas a pagar",
  },
  get: {
    title: "Contas de fornecedores",
    titleShort: "Contas de fornecedores",
    description:
      "Busque contas a pagar pelo número da fatura, pelo nome do fornecedor ou pelo ID da conta. Filtre por empresa ou status.",
    errors: {
      validation: {
        title: "Erro de validação",
        description: "Confira os filtros",
      },
      unauthorized: {
        title: "Entre na sua conta",
        description: "Entre para ver as contas a pagar",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não faz parte desta empresa",
      },
      conflict: { title: "Conflito", description: "Conflito de dados" },
      server: {
        title: "Erro no servidor",
        description: "Não foi possível carregar as contas",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      network: { title: "Erro de rede", description: "Verifique a conexão" },
      notFound: {
        title: "Não encontrado",
        description: "Empresa não encontrada",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações pendentes",
      },
    },
    success: {
      title: "Contas carregadas",
      description: "Contas de fornecedores carregadas",
    },
    response: {
      totalCount: "Total",
      id: "ID",
      supplierName: "Fornecedor",
      billNumber: "Nº da fatura",
      billDate: "Data da fatura",
      dueDate: "Vencimento",
      currency: "Moeda",
      billTotal: "Valor",
      status: "Status",
      createdAt: "Data de criação",
    },
  },
  companyId: {
    label: "Empresa",
    description: "Filtrar por empresa",
    placeholder: "UUID da empresa",
  },
  search: {
    label: "Buscar documentos",
    description:
      "Busque contas a pagar pelo número da fatura, pelo nome do fornecedor ou pelo ID da conta. Filtre por empresa ou status.",
    placeholder: "Número da fatura ou fornecedor",
  },
  status: {
    label: "Status",
    description: "Filtrar pelo status da conta",
    placeholder: "Qualquer status",
  },
  page: { label: "Página", description: "Número da página" },
  pageSize: { label: "Por página", description: "Resultados por página" },
  enums: {
    billStatus: {
      DRAFT: "Rascunho",
      RECEIVED: "Recebida",
      APPROVED: "Aprovada",
      PAID: "Paga",
      DISPUTED: "Em contestação",
    },
  },
  widget: {
    incomingBills: "Faturas recebidas por e-mail",
    filters: "Filtros",
    pageCount: "Total de páginas",
    back: "Voltar",
    title: "Contas de fornecedores",
    newBill: "Registrar conta a pagar",
    loading: "Carregando contas…",
    empty: {
      title: "Nenhuma conta de fornecedor",
      hint: "Quando receber uma fatura de um fornecedor, registre a conta a pagar.",
      cta: "Registrar conta a pagar",
    },
    company: {
      select: "Selecionar empresa",
      selected: "Empresa selecionada",
    },
    due: "Vencimento",
    overdue: "Vencida",
    view: "Ver",
  },
};
