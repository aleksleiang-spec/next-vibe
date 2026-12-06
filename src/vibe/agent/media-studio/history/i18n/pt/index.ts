import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    studio: "Estúdio de mídia",
    history: "Histórico",
  },
  get: {
    title: "Suas criações",
    titleShort: "Criações",
    description:
      "Veja imagens, vídeos, músicas, efeitos sonoros, narrações e transcrições que você criou no Estúdio, no chat ou pela API. As mais recentes aparecem primeiro.",
    fields: {
      kind: {
        label: "Tipo",
        description:
          "image, video, music, sound, speech ou transcribe. Deixe em branco para ver tudo.",
      },
      cursor: {
        label: "Cursor da página",
        description:
          "Deixe em branco para ver os resultados mais recentes. Para continuar, passe o nextCursor da página anterior.",
      },
    },
    response: {
      deletable: "Pode excluir",
      items: "Criações",
      id: "ID",
      kind: "Tipo",
      title: "Prompt",
      createdAt: "Criação",
      status: "Status",
      url: "Arquivo",
      transcript: "Transcrição",
      credits: "Créditos",
      model: "Modelo",
      settings: "Configurações",
      source: "Origem",
      threadId: "Conversa",
      rootFolderId: "Pasta",
      nextCursor: "Cursor da próxima página",
    },
    success: {
      title: "Histórico carregado",
      description: "Suas criações estão na lista.",
    },
    errors: {
      validation: {
        title: "Filtro inválido",
        description: "Confira o tipo e a página e tente de novo.",
      },
      unauthorized: {
        title: "Sessão não iniciada",
        description: "Entre para ver suas criações.",
      },
      forbidden: {
        title: "Sem acesso",
        description: "Você só pode ver suas próprias criações.",
      },
      notFound: {
        title: "Nada por aqui",
        description: "Nenhuma criação corresponde a esse filtro.",
      },
      server: {
        title: "Histórico indisponível",
        description:
          "Não foi possível carregar seu histórico. Tente de novo em instantes.",
      },
      network: {
        title: "Conexão perdida",
        description: "Confira sua conexão e tente de novo.",
      },
      unknown: {
        title: "Algo deu errado",
        description: "Não foi possível carregar seu histórico. Tente de novo.",
      },
      conflict: {
        title: "O histórico mudou",
        description: "Recarregue para ver os resultados mais recentes.",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve ou descarte suas alterações primeiro.",
      },
    },
  },
  delete: {
    title: "Excluir mídia",
    action: "Excluir",
    description: "Exclua de vez um dos seus itens do Estúdio de mídia.",
    confirmTitle: "Excluir este item?",
    confirmDescription:
      "Isso remove o item da sua biblioteca e apaga de vez qualquer arquivo que tenhamos armazenado para ele.",
    cancel: "Cancelar",
    deleted: "Mídia excluída",
    failed: "Não foi possível excluir este item. Tente de novo.",
    notFound: "Este item não existe ou você não tem acesso.",
    inProgress: "Aguarde o fim da geração para excluir este item.",
    invalid: "Use o ID e a origem do item retornados por media-history.",
    idHint: "ID do item no seu histórico de mídia.",
    sourceHint: "Onde você criou o item.",
    unavailable: "Mídia excluída ou indisponível",
  },
  widget: {
    title: "Suas criações",
    titles: {
      image: "Suas imagens",
      video: "Seus vídeos",
      music: "Suas faixas",
      sound: "Seus efeitos sonoros",
      speech: "Suas narrações",
      transcribe: "Suas transcrições",
    },
    count: "{{count}} no total",
    error: "Não foi possível carregar seu histórico.",
    retry: "Tentar de novo",
    loadMore: "Carregar mais",
    loadingMore: "Carregando",
    loadMoreFailed: "Não foi possível carregar mais resultados.",
    endOfList: "Você chegou ao fim da lista.",
    moreHint:
      "Exibindo {{shown}} de {{count}}. Cursor para resultados anteriores: {{cursor}}",
    emptyTitle: "Você ainda não criou nada",
    emptyHint: "Suas criações aparecem aqui, prontas para baixar.",
    emptyKindHint: "O primeiro resultado aparece aqui assim que ficar pronto.",
    runAgain: "Gerar de novo",
    editImage: "Editar esta imagem",
    upscaleImage: "Ampliar esta imagem",
    upscaled: "Ampliação {{title}}",
    download: "Baixar",
    copyPrompt: "Copiar prompt",
    copied: "Copiado",
    copyFailed: "Cópia bloqueada",
    openInChat: "Abrir no chat",
    continueInChat: "Continuar no chat",
    chatPrompt: "Olha o que eu criei: {{url}}\n\nPrompt: {{prompt}}",
    open: "Abrir no tamanho original",
    credits: "{{amount}} créditos",
    source: {
      studio: "Pelo Estúdio",
      chat: "Pelo chat",
      api: "Pela API",
    },
    status: {
      queued: "Na fila",
      running: "Gerando",
      saving: "Salvando arquivo",
      completed: "Concluído",
      failed: "Com falha",
    },
    pendingHint: "Vídeos e músicas podem levar alguns minutos.",
    kinds: {
      image: "Imagem",
      video: "Vídeo",
      music: "Música",
      sound: "Som",
      speech: "Narração",
      transcribe: "Transcrição",
    },
  },
};
