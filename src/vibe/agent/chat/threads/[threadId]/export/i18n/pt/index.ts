import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Chat",
  tags: {
    export: "Exportar",
  },
  get: {
    title: "Exportar conversa",
    titleShort: "Exportar",
    description:
      "Baixe uma conversa em JSON (cada mensagem, cada chamada de ferramenta com o resultado, modelo e horário) e como transcrição legível em Markdown. Chaves e credenciais são removidas.",
    threadId: {
      label: "Conversa",
      description: "A conversa que você quer exportar",
    },
    rootFolderId: {
      label: "Pasta",
      description:
        "Pasta raiz da conversa. Conversas anônimas são exportadas deste navegador.",
    },
    response: {
      title: "Título",
      messageCount: "Mensagens",
      json: "Exportação JSON",
      jsonFilename: "Nome do arquivo JSON",
      markdown: "Transcrição em Markdown",
      markdownFilename: "Nome do arquivo Markdown",
    },
    errors: {
      validation: {
        title: "Solicitação inválida",
        description: "Confira o ID da conversa e tente de novo",
      },
      unauthorized: {
        title: "Faça login",
        description: "Entre na sua conta para exportar esta conversa",
      },
      forbidden: {
        title: "Sem acesso",
        description: "Você só pode exportar conversas que consegue ler",
      },
      notFound: {
        title: "Conversa não encontrada",
        description: "Esta conversa foi apagada ou nunca existiu",
      },
      network: {
        title: "Erro de rede",
        description: "A exportação não conseguiu falar com o servidor",
      },
      server: {
        title: "A exportação falhou",
        description: "Não deu para exportar a conversa. Tente de novo.",
      },
      unknown: {
        title: "Erro inesperado",
        description: "A exportação parou do nada. Tente de novo.",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve ou descarte suas alterações primeiro",
      },
      conflict: {
        title: "Conflito",
        description: "A conversa mudou durante a exportação. Tente de novo.",
      },
    },
    success: {
      title: "Exportação pronta",
      description: "Sua conversa está pronta para baixar",
    },
  },
  markdown: {
    untitled: "Conversa sem título",
    threadId: "ID da conversa",
    folder: "Pasta",
    created: "Criada em",
    updated: "Última atividade",
    exported: "Exportada em",
    messages: "Mensagens",
    model: "Modelo",
    toolCall: "Chamada de ferramenta",
    arguments: "Entrada",
    result: "Resultado",
    error: "Erro",
    roles: {
      user: "Você",
      assistant: "Assistente",
      system: "Sistema",
      tool: "Ferramenta",
      error: "Erro",
    },
    folders: {
      private: "Privada",
      shared: "Compartilhada",
      public: "Pública",
      incognito: "Anônima",
      background: "Segundo plano",
      remote: "Remota",
    },
  },
  widget: {
    intro:
      "O JSON tem tudo, inclusive chamadas de ferramentas e horários. O Markdown se lê como o chat.",
    downloadJson: "Baixar JSON",
    downloadMarkdown: "Baixar Markdown",
    messageCount: "{{count}} mensagens",
  },
  menu: {
    export: "Exportar",
    exportJson: "JSON (todos os dados)",
    exportMarkdown: "Markdown (legível)",
    sendToSupport: "Enviar para o suporte",
  },
  support: {
    dialogTitle: "Enviar esta conversa para o suporte",
    dialogDescription:
      '"{{title}}" está anexada. Conte o que deu errado ou envie do jeito que está.',
    preparing: "Anexando a conversa...",
  },
};
