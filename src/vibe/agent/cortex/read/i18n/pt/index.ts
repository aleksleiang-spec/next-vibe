import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  get: {
    title: "Ler arquivo",
    titleShort: "Ler arquivo",
    description:
      "Abra qualquer arquivo: suas notas, conversas, memórias, skills ou tarefas.",
    dynamicTitle: "Ler {{path}}",
    status: {
      loading: "Lendo...",
      done: "Carregado",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Caminho",
        description:
          "Qual arquivo abrir. Use a raiz do seu idioma (ex.: /erinnerungen/ para DE, /wspomnienia/ para PL). Exemplo: /documents/notes/ideas.md",
      },
      startLine: {
        label: "Linha inicial",
        description: "Comece a leitura nesta linha. A primeira linha é a 1.",
      },
      maxLines: {
        label: "Máximo de linhas",
        description: "Mostrar apenas essa quantidade de linhas",
      },
      download: {
        label: "Baixar",
        description: "Entrega o próprio arquivo em vez de exibi-lo",
      },
    },
    submitButton: {
      label: "Ler",
      loadingText: "Lendo...",
    },
    download: {
      label: "Baixar o arquivo",
    },
    emptyFile: "Este arquivo está vazio.",
    response: {
      path: { content: "Caminho" },
      content: { content: "Conteúdo" },
      size: { text: "Tamanho" },
      truncated: { text: "Truncado" },
      readonly: { text: "Somente leitura" },
      nodeType: { text: "Tipo" },
      updatedAt: { content: "Atualizado" },
      downloadUrl: { content: "Link para baixar" },
    },
    errors: {
      validation: {
        title: "Entrada inválida",
        description: "Confira o caminho",
      },
      network: {
        title: "Sem conexão",
        description: "Não foi possível conectar ao servidor",
      },
      unauthorized: {
        title: "Não conectado",
        description: "Entre na sua conta primeiro",
      },
      forbidden: {
        title: "Sem acesso",
        description: "Você não pode ler este arquivo",
      },
      notFound: {
        title: "Não encontrado",
        description: "Nada neste caminho",
      },
      server: { title: "Erro no servidor", description: "Algo falhou" },
      unknown: { title: "Erro", description: "Algo deu errado" },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve ou descarte primeiro",
      },
      conflict: { title: "Conflito", description: "Versão incompatível" },
    },
    success: {
      title: "Pronto",
      description: "Arquivo carregado",
    },
  },
};
