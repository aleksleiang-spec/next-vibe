import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Manutenção",
  },
  post: {
    title: "Limpeza de mídia anônima e de visitantes",
    titleShort: "Retenção de mídia",
    description:
      "Exclui após quatro meses as mídias de conversas anônimas e de ferramentas usadas como visitante. O prazo também vale para arquivos gerados no modo anônimo com a conta conectada.",
    container: {
      title: "Limpeza de mídia anônima e de visitantes",
      description: "Confira o que entra na limpeza programada",
    },
    fields: {
      batchSize: {
        label: "Máximo de exclusões",
        description:
          "Limite de arquivos excluídos por execução. Os demais ficam para a próxima.",
      },
      dryRun: {
        label: "Simulação",
        description: "Conte os arquivos elegíveis e seus bytes sem excluí-los",
      },
    },
    response: {
      cutoff: "Data limite",
      namespacesScanned: "Espaços de nomes verificados",
      storedThreadNamespaces: "Conversas salvas ignoradas",
      filesScanned: "Arquivos verificados",
      eligibleFiles: "Arquivos elegíveis",
      eligibleBytes: "Bytes elegíveis",
      filesDeleted: "Arquivos excluídos",
      bytesDeleted: "Bytes excluídos",
      skippedTooNew: "Preservados por estarem no prazo de retenção",
      skippedUserOwned: "Preservados por pertencerem a uma conta",
      skippedUnowned: "Preservados por não terem proprietário",
      skippedAccountLead:
        "Preservados por estarem no Studio e vinculados a uma conta",
      deferred: "Adiados para a próxima execução",
      failed: "Com falha",
      rowsDeleted: "Registros excluídos do Studio",
      scanComplete: "Verificação concluída",
      executionTimeMs: "Tempo de execução (ms)",
    },
    success: {
      title: "Limpeza concluída",
      description: "Verificação do prazo de retenção concluída",
    },
  },
  errors: {
    scheduledOnly: "Só a tarefa agendada em produção pode excluir arquivos.",
    failed: "Falha na limpeza de mídia: {{error}}",
    server: {
      title: "Erro na limpeza",
      description: "Falha na limpeza de mídia",
    },
  },
  task: {
    name: "Limpeza de mídia anônima e de visitantes",
    description:
      "Exclui diariamente mídias de conversas anônimas e de ferramentas usadas como visitante cujo prazo de retenção terminou.",
  },
};
