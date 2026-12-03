import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  get: {
    title: "Resumo da assinatura",
    titleShort: "Painel",
    description: "Veja os dados da sua assinatura",
    errors: {
      unauthorized: {
        title: "Login necessário",
        description: "Entre para ver sua assinatura",
      },
      validation: {
        title: "Dados inválidos",
        description: "Parâmetros inválidos",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para ver estes dados",
      },
      server: {
        title: "Erro no servidor",
        description: "Não foi possível carregar os dados da assinatura",
        detail: "Não foi possível carregar sua assinatura: {{error}}",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      conflict: { title: "Conflito", description: "Conflito nos dados" },
      network: {
        title: "Erro de conexão",
        description: "Confira sua conexão com a internet",
      },
      notFound: {
        title: "Não encontrado",
        description: "Nenhuma assinatura encontrada",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Você tem alterações não salvas",
      },
    },
    success: {
      title: "Dados carregados",
      description: "Os dados da assinatura estão disponíveis",
    },
    response: {
      activeCount: "Ativas",
      cancelingCount: "Com cancelamento agendado",
      trialCount: "Em teste",
      totalCount: "Total",
    },
  },
  widget: {
    answer: "Assinaturas ativas: {{active}} de {{total}}.",
    platformScope: "Assinaturas atuais em toda a plataforma",
    selfScope: "Assinaturas atuais da sua conta",
    loading: "Carregando assinaturas",
    renewalDiagnostics: "Renovações e falhas no pagamento",
    actions: "Ações rápidas",
    mySubscription: "Minha assinatura",
    manage: "Gerenciar",
    refresh: "Atualizar",
    noData: "Nenhum dado de assinatura disponível",
  },
};
