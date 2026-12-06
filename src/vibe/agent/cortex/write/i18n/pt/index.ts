import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  post: {
    title: "Gravar arquivo",
    titleShort: "Gravar arquivo",
    description: "Informe o caminho e o conteúdo para salvar o arquivo.",
    dynamicTitle: "Arquivo salvo em {{path}}",
    status: {
      loading: "Gravando…",
      done: "Salvo",
    },
    tags: {
      cortex: "Cortex",
    },
    fields: {
      path: {
        label: "Caminho",
        description:
          "Onde salvar o arquivo. Use a pasta raiz do seu idioma (/dokumente/ para DE ou /dokumenty/ para PL, por exemplo). Exemplo de caminho: /documents/notes/ideas.md. Troque % ou _ por hifens.",
      },
      content: {
        label: "Conteúdo",
        description: "Conteúdo a gravar em Markdown",
      },
      createParents: {
        label: "Criar pastas",
        description: "Crie as pastas que faltam no caminho",
      },
    },
    submitButton: {
      label: "Salvar",
      loadingText: "Salvando…",
    },
    response: {
      path: { content: "Caminho" },
      size: { text: "Tamanho" },
      created: { text: "Arquivo novo" },
      updated: { text: "Atualizado" },
      updatedAt: { content: "Atualizado em" },
      content: { content: "Conteúdo" },
    },
    errors: {
      invalidFilePath:
        "Use um caminho curto com pastas nomeadas. Evite pontos repetidos e caracteres de controle.",
      pathWildcards: "Troque qualquer % no caminho do arquivo por hífen.",
      pathNeedsFileName:
        "Acrescente um nome de arquivo ao caminho da pasta, como notes.md.",
      validation: {
        title: "Dados inválidos",
        description: "Confira o caminho e o conteúdo",
      },
      network: {
        title: "Sem conexão",
        description: "Não foi possível acessar o servidor",
      },
      unauthorized: {
        title: "Entre na sua conta",
        description: "Entre na sua conta primeiro",
      },
      forbidden: {
        title: "Somente leitura",
        description: "Este caminho é somente para leitura",
      },
      notFound: {
        title: "Pasta não encontrada",
        description: "A pasta que conteria o arquivo não existe",
      },
      server: { title: "Erro no servidor", description: "Algo deu errado" },
      unknown: { title: "Erro", description: "Algo deu errado" },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve ou descarte suas alterações primeiro",
      },
      conflict: {
        title: "Já existe",
        description: "O caminho já está em uso",
      },
    },
    success: {
      title: "Salvo",
      description: "Arquivo salvo",
    },
  },
};
