import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    maintenance: "Manutenção",
  },
  post: {
    title: "Arquivos de chats excluídos",
    titleShort: "Limpeza de arquivos",
    description:
      "Encontra arquivos cujo chat não existe mais e os exclui. Sempre em chats marcados como excluídos; os não vinculados, só com pedido explícito.",
    container: {
      title: "Arquivos de chats excluídos",
      description: "Revise ou exclua os arquivos que sobraram",
    },
    fields: {
      dryRun: {
        label: "Simulação",
        description: "Contar arquivos órfãos sem excluir nada",
      },
      includeUntracked: {
        label: "Incluir não vinculados",
        description:
          "Excluir também arquivos da conta em pastas que nenhum chat, resultado do Studio ou tarefa da API referencia",
      },
      minAgeDays: {
        label: "Idade mínima (dias)",
        description:
          "Arquivos não vinculados precisam ter pelo menos essa idade",
      },
      maxNamespaces: {
        label: "Máx. de pastas por execução",
        description: "Parar de excluir depois desse número de pastas",
      },
    },
    response: {
      namespacesScanned: "Pastas verificadas",
      storedThreads: "Chats existentes",
      tombstonedOrphans: "Chats excluídos com arquivos",
      untrackedOrphans: "Pastas não vinculadas",
      skipped: "Pastas ignoradas",
      filesMatched: "Arquivos órfãos",
      bytesMatched: "Bytes órfãos",
      namespacesDeleted: "Pastas esvaziadas",
      filesDeleted: "Arquivos excluídos",
      bytesDeleted: "Bytes excluídos",
      failed: "Com falha",
      limitReached: "Limite atingido",
      scanComplete: "Verificação completa",
      executionTimeMs: "Duração (ms)",
    },
    success: {
      title: "Limpeza concluída",
      description: "A limpeza de arquivos terminou",
    },
  },
  errors: {
    failed: "A limpeza de arquivos falhou: {{error}}",
    server: {
      title: "Erro na limpeza",
      description: "A limpeza de arquivos falhou",
    },
  },
  task: {
    name: "Arquivos de chats excluídos",
    description:
      "Exclusão diária de arquivos de chats excluídos nesta instância",
  },
};
