import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    soundEffects: "Efeitos sonoros",
    audio: "Áudio",
    generation: "Geração",
    ai: "IA",
  },
  post: {
    title: "Gerar efeito sonoro",
    titleShort: "Efeito sonoro",
    dynamicTitle: "Som: {{prompt}}",
    description:
      "Gera um efeito sonoro curto a partir de uma descrição em texto: passos, chuva, uma porta batendo, um clique de interface, uma explosão, ambiência. Não serve para música nem fala (use generate_music ou texto para fala). Informe durationSeconds (1-30, padrão 5) e, se quiser, model e loop. Retorna audioUrl, durationSeconds e creditCost.",
    form: {
      title: "Efeito sonoro",
      description: "Descreva o som e escolha a duração",
    },
    prompt: {
      label: "Descrição do som",
      description:
        "Como deve soar? Diga a fonte, o ambiente e o clima, por exemplo chuva forte num telhado de zinco, trovões ao longe.",
      placeholder:
        "Chuva forte num telhado de zinco, trovões rolando ao longe...",
    },
    model: {
      label: "Modelo",
      description:
        "ID do modelo de efeitos sonoros. Deixe em branco para usar ElevenLabs Sound Effects v2.",
    },
    durationSeconds: {
      label: "Duração em segundos",
      description:
        "Duração do clipe em segundos (1-30). Cada modelo tem seu próprio máximo; pedidos mais longos são cortados nesse limite.",
    },
    loop: {
      label: "Loop contínuo",
      description:
        "O clipe termina como começa, então pode repetir sem pausa. Só ElevenLabs.",
    },
    backButton: {
      label: "Voltar",
    },
    submitButton: {
      label: "Gerar som",
      loadingText: "Gerando...",
    },
    response: {
      audioUrl: "Arquivo de som",
      creditCost: "Créditos usados",
      generatedSeconds: "Duração em segundos",
    },
    errors: {
      validation_failed: {
        title: "Confira os dados",
        description: "Descreva o som e escolha uma duração de 1 a 30 segundos.",
      },
      network_error: {
        title: "Erro de rede",
        description: "Não foi possível acessar o serviço de efeitos sonoros.",
      },
      unauthorized: {
        title: "Faça login",
        description: "Entre na sua conta para gerar efeitos sonoros.",
      },
      forbidden: {
        title: "Não permitido",
        description: "Você não tem permissão para usar esta ferramenta.",
      },
      not_found: {
        title: "Modelo não encontrado",
        description: "Este modelo de efeitos sonoros não existe.",
      },
      server_error: {
        title: "Erro no servidor",
        description: "Algo deu errado ao gerar o som.",
      },
      unknown_error: {
        title: "Erro desconhecido",
        description: "Não foi possível gerar o som.",
      },
      unsaved_changes: {
        title: "Alterações não salvas",
        description: "Salve suas alterações primeiro.",
      },
      conflict: {
        title: "Conflito",
        description: "Outra solicitação alterou isto ao mesmo tempo.",
      },
      providerUnavailable:
        "{{model}} não está disponível neste servidor agora. Escolha outro modelo.",
      promptTooLong:
        "{{model}} aceita no máximo {{limit}} caracteres. Encurte a descrição.",
      generationFailed: "Não foi possível gerar o som: {{error}}",
      contentRejected:
        "O provedor recusou esta descrição. Reescreva e tente de novo.",
      noAudio: "O provedor não retornou áudio. Nada foi cobrado.",
    },
    success: {
      title: "Som pronto",
      description: "Seu efeito sonoro está pronto para ouvir e baixar.",
    },
  },
  widget: {
    perSecond: "{{amount}} créditos / s",
    seconds: "{{count}} s",
    range: "De {{min}} a {{max}} s",
    download: "Baixar",
    creating: "Gerando seu som...",
  },
  models: {
    names: {
      ELEVENLABS_SFX_V2: "ElevenLabs Sound Effects v2",
      SONILO_SFX_V1_1: "Sonilo Sound Effects v1.1",
      MMAUDIO_V2: "MMAudio V2",
    },
  },
};
