import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  checkedAt: "Verificado em {{time}} (UTC)",
  checkedAtLocal: "Verificado em {{time}}",
  title: "Resumo de hoje",
  preview: "O resumo fica indisponível na prévia de uma função.",
  loading: "Carregando o resumo…",
  refreshing: "Atualizando…",
  unavailable: "O resumo está temporariamente indisponível.",
  retry: "Tentar de novo",
  operations: {
    title: "Status do sistema",
    scope: "Esta instância",
    briefing:
      "Confira os erros em aberto e as tarefas agendadas que falharam na última execução.",
    errorAlert: "Tipos de erro em aberto",
    taskAlert: "Tarefas agendadas com falha",
    reviewErrors: "Verificar erros",
    reviewTasks: "Verificar tarefas",
    clear: "Não há erros em aberto nem tarefas agendadas com falha.",
    partial: "Alguns resultados estão indisponíveis.",
  },
  account: {
    title: "Resumo da sua conta",
    unread: "Notificações não lidas",
    latestUnread: "Notificações não lidas mais recentes",
    showingLatest: "Exibindo as {{shown}} mais recentes de {{total}}",
    notification: "Notificação da conta",
    clear: "Você não tem notificações não lidas.",
    open: "Abrir notificações",
  },
};
