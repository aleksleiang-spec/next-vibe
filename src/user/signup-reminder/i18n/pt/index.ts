import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Usuários",

  post: {
    title: "Lembrete de cadastro",
    titleShort: "Lembrete de cadastro",
    description:
      "Envia um lembrete para quem começou a criar conta mas nunca confirmou o e-mail. O lembrete traz um novo código e um link válido por 24 horas.",
    tag: "Lembrete de cadastro",
    container: {
      title: "Lembrete de cadastro",
      description:
        "Cadastros pendentes com último e-mail enviado entre 40 minutos e 24 horas atrás, nunca confirmados",
    },
    fields: {
      batchSize: {
        label: "Tamanho do lote",
        description: "Máximo de lembretes por execução",
      },
      dryRun: {
        label: "Simulação",
        description: "Conta quem receberia o lembrete sem enviar",
      },
    },
    response: {
      candidates: "Cadastros não confirmados na janela",
      sent: "Lembretes enviados",
      skipped: "Ignorados",
      failed: "Com falha",
    },
    errors: {
      unauthorized: {
        title: "Não autorizado",
        description:
          "Você precisa ser administrador para enviar lembretes de cadastro",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Acesso proibido",
      },
      server: {
        title: "Erro no servidor",
        description: "Falha ao enviar lembretes de cadastro",
      },
      unknown: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro desconhecido",
      },
      validation: {
        title: "Erro de validação",
        description: "Configurações de lembrete inválidas",
      },
    },
    success: {
      title: "Lembretes processados",
      description: "Lembretes de cadastro processados",
    },
  },
  task: {
    name: "Lembrete de cadastro",
    description:
      "A cada 30 minutos: envia um lembrete para cadastros ainda não confirmados 40 minutos após o último e-mail",
  },
};
