import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    video: "Vídeo",
    generation: "Geração",
    ai: "IA",
  },
  post: {
    title: "Gerar vídeo",
    titleShort: "Gerar vídeo",
    dynamicTitle: "Vídeo: {{prompt}}",
    description:
      "Gere um vídeo a partir de um prompt de texto. Use a ferramenta de modelos (modelType=video) para consultar todos os modelos e seus recursos: supportedDurations (durações em segundos), supportedAspectRatios (proporções) e supportedFrameImages (first_frame/last_frame indica suporte a vídeo a partir de imagem). Use frameReferences para orientar o vídeo. O papel 'first' fixa o quadro inicial. O papel 'last' fixa o quadro final e requer suporte a last_frame. Os dois exigem URLs de imagem. O papel 'reference' (ou sem papel) usa uma imagem, áudio ou vídeo como referência. Informe negativePrompt nos modelos compatíveis. Retorna videoUrl.",
    form: {
      title: "Geração de vídeo",
      description: "Digite um prompt para gerar um vídeo",
    },
    prompt: {
      label: "Prompt",
      description: "Descreva o vídeo que você quer gerar",
      placeholder:
        "Uma tomada cinematográfica de um lago nas montanhas ao pôr do sol...",
    },
    model: {
      label: "Modelo",
      description:
        "ID do modelo de vídeo. Deixe em branco para usar seu modelo padrão. Use a ferramenta de modelos (modelType=video) para consultar os modelos e seus recursos.",
    },
    duration: {
      label: "Duração",
      description: "Duração do clipe gerado",
      short: "Curta (~5 s)",
      medium: "Média (~10 s)",
      long: "Longa (~15 s)",
    },
    aspectRatio: {
      label: "Proporção",
      description: "Proporção do vídeo gerado",
    },
    resolution: {
      label: "Resolução",
      description: "Resolução do vídeo gerado",
    },
    frameReferences: {
      label: "Referências para o vídeo",
      description:
        "Arquivos de referência que orientam o vídeo. Cada entrada segue o formato { url, role }. O papel 'first' fixa o quadro inicial exato. O papel 'last' fixa o quadro final exato e requer suporte a last_frame. Os dois quadros exigem URLs de imagem. O papel 'reference' (ou sem papel) aceita um link de imagem, áudio ou vídeo. O tipo vem da URL: .mp4/.webm/.mov indica vídeo, arquivos de áudio indicam áudio e os demais são tratados como imagem. Quando necessário, uma imagem inicial ou de referência faz o servidor usar o modelo mais barato que aceita imagens.",
      placeholder: "https://example.com/first-frame.jpg",
    },
    negativePrompt: {
      label: "Prompt negativo",
      description:
        "O que excluir do vídeo. O prompt só é enviado aos modelos que aceitam negative_prompt ou negativePrompt.",
      placeholder: "desfocado, baixa qualidade, distorcido...",
    },

    download: "Baixar",
    generatingNote: "O vídeo pode levar de 1 a 3 minutos para ficar pronto",
    backButton: {
      label: "Voltar",
    },
    submitButton: {
      text: "Gerar vídeo",
      label: "Gerar vídeo",
      loadingText: "Gerando...",
    },
    response: {
      videoUrl: "URL do vídeo gerado",
      creditCost: "Créditos usados",
      durationSeconds: "Duração em segundos",
      jobId: "ID da tarefa assíncrona",
    },
    errors: {
      referenceNotImage:
        "O link em {{host}} abre uma página. Use o endereço direto da imagem (clique nela com o botão direito e copie o endereço) ou envie o arquivo.",
      referenceUnreachable:
        "O link da imagem em {{host}} não carrega (HTTP {{status}}). Confira o endereço ou envie o arquivo. Nenhum crédito foi cobrado.",
      modelDiscontinued:
        "O provedor desativou o modelo {{model}}. Escolha outro modelo de vídeo. Nenhum crédito foi cobrado.",
      referenceStagingFailed:
        "O provedor de vídeo não recebeu a imagem. Tente novamente ou escolha outro modelo. Nenhum crédito foi cobrado.",
      referenceUnavailable:
        "A imagem de entrada foi excluída ou está em uma conversa à qual você não tem acesso. Use uma imagem desta conversa ou envie o arquivo novamente.",
      validation_failed: {
        title: "Erro de validação",
        description: "Confira seu prompt e as configurações",
      },
      network_error: {
        title: "Erro de conexão",
        description: "Não foi possível conectar ao serviço de geração de vídeo",
      },
      unauthorized: {
        title: "Acesso não autorizado",
        description: "Entre na sua conta para gerar vídeos",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para usar este recurso",
      },
      not_found: {
        title: "Não encontrado",
        description: "O modelo solicitado não foi encontrado",
      },
      server_error: {
        title: "Erro no servidor",
        description: "Ocorreu um erro inesperado durante a geração do vídeo",
      },
      unknown_error: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro desconhecido",
      },
      unsaved_changes: {
        title: "Alterações não salvas",
        description: "Salve as alterações antes de gerar o vídeo",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito durante a geração do vídeo",
      },
      notAVideoModel: "Escolha um modelo que gere vídeos.",
      notConfigured:
        "{{label}} não está configurado. Adicione {{envKey}} ao seu arquivo .env. Obtenha sua chave em {{url}}",
      providerUnsupported: "{{label}} ainda não é compatível",
      modelUnavailable:
        "Este modelo está indisponível no momento. Escolha outro.",
      insufficientCredits:
        "Créditos insuficientes. Saldo de {{balance}}, mínimo de {{minimum}}.",
      balanceCheckFailed: "Não foi possível consultar seu saldo de créditos",
      unsupportedDuration:
        "O modelo {{model}} não aceita a duração {{duration}}. Durações aceitas: {{supported}}",
      unsupportedAspectRatio:
        "O modelo {{model}} não aceita a proporção {{aspectRatio}}. Proporções aceitas: {{supported}}",
      unsupportedResolution:
        "O modelo {{model}} não aceita a resolução {{resolution}}. Resoluções aceitas: {{supported}}",
      generationFailed: "Não foi possível gerar o vídeo ({{error}})",
      providerError: "Erro do provedor de vídeo ({{error}})",
      noVideoUrl: "O provedor não retornou a URL do vídeo",
      generationFailedUnknown:
        "A geração de vídeo falhou e o provedor não informou o motivo",
      providerErrorUnknown: "O provedor de vídeo falhou sem informar o erro",
      nonJsonResponse:
        "O provedor de vídeo retornou uma resposta fora do formato JSON (HTTP {{status}}): {{body}}",
      providerHttpError:
        "O provedor de vídeo retornou HTTP {{status}}: {{body}}",
      jobFailedStatus: "A tarefa de vídeo terminou com status {{status}}",
      requestAborted: "A geração do vídeo foi interrompida",
      requestTimedOut: "O tempo de espera pela geração do vídeo terminou",
      providerPolicyRefused:
        "O provedor de vídeo recusou o pedido de acordo com suas regras de conteúdo. Nenhum crédito foi cobrado.",
      providerPolicyRefusedTool:
        "O provedor de vídeo recusou o pedido de acordo com suas regras de conteúdo. Nenhum crédito foi cobrado. Explique o motivo da recusa. Antes de tentar de novo, espere a pessoa dizer o que quer mudar.",
      contentRejected:
        "O filtro de conteúdo do provedor recusou o pedido ({{error}}). Reformule o prompt ou escolha um modelo com menos restrições. Nenhum crédito foi cobrado.",
      providerOutage:
        "O provedor de vídeo está fora do ar ou sobrecarregado ({{error}}). Tente novamente em um minuto ou escolha outro modelo. Nenhum crédito foi cobrado.",
      consentRequired:
        "O provedor de vídeo exige confirmação de consentimento para usar rostos de pessoas reais ({{error}}). Use uma imagem sem rostos de pessoas reais ou escolha outro modelo. Nenhum crédito foi cobrado.",
      storageFailed:
        "O vídeo ficou pronto, mas não foi possível salvá-lo. Nenhum crédito foi cobrado. Tente novamente.",
      creditsFailed:
        "Não foi possível descontar os créditos da geração de vídeo",
      imageRequiredForModel:
        "O modelo {{model}} anima imagens. Adicione uma imagem inicial e tente gerar o vídeo novamente.",
      inputMediaRequired:
        "Este modelo precisa da URL de uma imagem. Cole o link da imagem que você quer animar.",
      imageInputUnsupported:
        "O modelo de vídeo {{model}} recusou a imagem. Talvez ele não gere vídeos a partir de imagens. Execute generate_video sem o parâmetro model para usar o modelo padrão, que anima imagens, ou remova a imagem.",
      noImageCapableModel:
        "Nenhum dos modelos de vídeo disponíveis aceita imagens de referência. Remova a imagem para gerar o vídeo apenas com o prompt.",
    },
    success: {
      title: "Vídeo gerado",
      description: "Seu vídeo está pronto",
    },
  },
};
