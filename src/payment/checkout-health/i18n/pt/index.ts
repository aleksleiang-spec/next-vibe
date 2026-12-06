import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Saúde do checkout",
    titleShort: "Saúde do checkout",
    description:
      "Avisa hi@ e thea@ quando checkouts são abertos mas ninguém paga: 5 ou mais em 12 horas sem nenhum pago, ou 24 horas sem um checkout pago. No máximo um e-mail a cada 12 horas.",
    tag: "Pagamentos",
    container: {
      title: "Saúde do checkout",
      description: "Checkouts iniciados e pagos, sem renovações",
    },
    fields: {
      dryRun: {
        label: "Simulação",
        description: "Mostra o que seria enviado, sem e-mail",
      },
    },
    response: {
      checkoutsStarted: "Checkouts iniciados (12 h)",
      checkoutsPaid: "Checkouts pagos (12 h)",
      hoursSinceLastPaid: "Horas desde o último checkout pago",
      alertDelivery: "Alerta",
    },
    errors: {
      unauthorized: {
        title: "Não autenticado",
        description: "Entre como admin para executar",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Só admins podem rodar a verificação de checkout",
      },
      server: {
        title: "Erro no servidor",
        description: "A verificação não conseguiu ler os pagamentos",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Algo deu errado",
      },
      validation: {
        title: "Entrada inválida",
        description: "Confira o valor da simulação",
      },
    },
    success: {
      title: "Checkout verificado",
      description: "Checkouts iniciados e pagos comparados",
    },
  },
  task: {
    name: "Saúde do checkout",
    description:
      "A cada 30 minutos: alerta quando os checkouts param de ser pagos",
  },
};
