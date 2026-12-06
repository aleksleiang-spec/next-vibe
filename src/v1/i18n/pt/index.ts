import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  promptCache: {
    label: "Cache de prompt",
    description:
      "Armazene o prefixo compartilhado do prompt em cache e, se quiser, defina por quanto tempo ele fica lá.",
  },
  category: "IA",

  tags: {
    api: "API compatível com OpenAI",
  },

  openai: {
    missingKey:
      "Faltou a chave de API. Envie como 'Authorization: Bearer <key>' ou 'x-api-key: <key>'. Crie uma chave em Configurações > Chaves de API.",
    invalidKey:
      "Chave de API inválida ou revogada. Confira a chave ou crie outra em Configurações > Chaves de API.",
    authUnavailable:
      "Não foi possível verificar sua chave de API agora. A chave não foi rejeitada. Tente de novo em {{seconds}} s.",
    modelNotFound:
      "O modelo '{{model}}' não existe ou não está disponível para você. Liste seus modelos com GET /v1/models.",
    paidRequired:
      "Para usar a API, faça uma compra a partir de {{subPrice}} por mês ou use créditos concedidos pela nossa equipe. Veja as opções em {{url}}.",
    imagesUnsupportedByModel:
      "Este modelo não aceita imagens. Escolha um modelo que aceite imagens como entrada ou remova a imagem.",
    toolsUnsupportedByModel:
      "Este modelo não aceita chamadas de ferramenta. Escolha um modelo que aceite ferramentas ou remova 'tools'.",
    badToolArguments:
      "Os argumentos da chamada à ferramenta '{{name}}' não são JSON válido.",
    toolChoiceUnknown:
      "tool_choice indica '{{name}}', que não está em 'tools'.",
    toolMessageNeedsId:
      "A mensagem de ferramenta {{param}} precisa de um tool_call_id.",
    nUnsupported: "O único valor aceito é n=1.",
    badImageUrl:
      "image_url deve ser uma URL http(s) ou uma URL data: em base64.",
    insufficientCredits:
      "Créditos insuficientes. Esta chamada precisa de cerca de {{cost}} e seu saldo é {{balance}}. Adicione créditos para continuar.",
    rateLimited:
      "Esta chave fez muitas solicitações em pouco tempo. Tente de novo em {{seconds}} s.",
    tooManyStreams:
      "Esta chave tem muitas transmissões simultâneas abertas (limite de {{limit}}). Feche uma transmissão ativa ou tente de novo em {{seconds}} s.",
    apiUnlockRequired:
      "Créditos pagos com cartão liberam o uso ilimitado da API {{days}} dias depois do primeiro pagamento com cartão (em {{unlocksAt}} UTC), ou na hora com uma verificação de documento. Até lá, a API cobra no máximo {{cap}} créditos por dia, e os de hoje já acabaram (zeram em {{resetsAt}} UTC). O chat no app não tem limite. Libere agora em {{url}}.",
    apiUnlockRequiredNoId:
      "Créditos pagos com cartão liberam o uso ilimitado da API {{days}} dias depois do primeiro pagamento com cartão (em {{unlocksAt}} UTC). Até lá, a API cobra até {{cap}} créditos por dia, e os de hoje acabaram (renovam {{resetsAt}} UTC). O chat no app não tem limite. Detalhes em {{url}}.",
    apiUnlockRejected:
      "O uso da API nesta conta está limitado a {{cap}} créditos por dia porque a verificação de documento foi recusada. Os de hoje acabaram (renovam {{resetsAt}} UTC). O chat no app não tem limite. Peça uma revisão em {{url}}.",
    apiUnlockAfterRefund:
      "Um pagamento com cartão desta conta foi reembolsado ou contestado, então a API cobra até {{cap}} créditos por dia até {{days}} dias depois do próximo pagamento com cartão. Os de hoje acabaram (renovam {{resetsAt}} UTC). O chat no app não tem limite. Detalhes em {{url}}.",
    keySpendLimitReached:
      "Esta chave atingiu o limite mensal de {{limit}} créditos (consumo: {{spent}}). Ela volta a funcionar em {{resetsAt}}. Você também pode aumentar o limite em {{url}}.",
    upstreamRateLimited:
      "O provedor do modelo está limitando solicitações temporariamente: {{error}}",
    upstreamFailed: "Falha no provedor do modelo: {{error}}",
    balanceCheckFailed:
      "Não foi possível verificar seu saldo de créditos. Nenhuma operação foi executada. Tente de novo.",
  },

  models: {
    get: {
      title: "Modelos compatíveis com OpenAI",
      titleShort: "Modelos v1",
      description:
        "Liste os modelos disponíveis para sua chave de API no formato de lista da OpenAI. Autentique-se com Authorization: Bearer <key>.",
      response: { object: "Tipo de objeto" },
      success: {
        title: "Modelos listados",
        description: "Modelos disponíveis para esta chave de API",
      },
    },
  },

  completions: {
    post: {
      title: "Respostas de chat compatíveis com OpenAI",
      titleShort: "Chat completions v1",
      description:
        "Chame qualquer modelo no formato Chat Completions da OpenAI. A cobrança usa seus créditos e os preços do chat. Aceita stream: true.",
      fields: {
        model: {
          label: "Modelo",
          description: "ID do modelo retornado por GET /v1/models",
        },
        messages: {
          label: "Mensagens",
          description: "Array de mensagens da OpenAI (system, user, assistant)",
        },
        stream: {
          label: "Transmissão",
          description: "Envie a resposta por eventos enviados pelo servidor",
        },
        streamOptions: {
          label: "Opções de transmissão",
          description:
            "{ include_usage: true } adiciona um bloco final com os dados de uso",
        },
        maxTokens: {
          label: "Máximo de tokens",
          description: "Limite de tokens gerados",
        },
        maxCompletionTokens: {
          label: "Máximo de tokens na resposta",
          description: "Equivale a max_tokens e tem prioridade sobre ele",
        },
        temperature: {
          label: "Temperatura",
          description: "Temperatura de amostragem, de 0 a 2",
        },
        topP: {
          label: "Top P",
          description: "Amostragem por núcleo, de 0 a 1",
        },
        stop: {
          label: "Parada",
          description: "Uma sequência de parada ou uma lista de sequências",
        },
        n: {
          label: "Opções de resposta",
          description: "O único valor aceito é 1",
        },
        tools: {
          label: "Ferramentas",
          description:
            "Ferramentas de função da OpenAI que o modelo pode chamar: [{type:'function', function:{name, description, parameters}}]",
        },
        toolChoice: {
          label: "Escolha da ferramenta",
          description:
            "none, auto, required ou {type:'function', function:{name}}",
        },
        parallelToolCalls: {
          label: "Chamadas de ferramenta em paralelo",
          description: "Aceito por compatibilidade. O modelo decide.",
        },
      },
      response: { object: "Tipo de objeto" },
      success: {
        title: "Resposta criada",
        description: "O modelo respondeu",
      },
    },
  },

  responses: {
    previousResponseUnsupported:
      "As respostas não ficam armazenadas, por isso previous_response_id não é aceito. Envie toda a conversa em 'input' com store: false (o Codex CLI já faz isso por padrão).",
    badInputItem:
      "Não é possível usar {{param}}. As imagens precisam ser URLs http(s) ou URLs data: em base64. Itens de ferramenta precisam de um call_id.",
    post: {
      title: "API Responses da OpenAI",
      titleShort: "Responses v1",
      description:
        "Chame qualquer modelo no formato OpenAI Responses, usado pelo Codex CLI. A API não guarda o estado da conversa. Envie a conversa completa em input. Aceita transmissão, ferramentas function, custom e local_shell e itens de raciocínio.",
      fields: {
        model: {
          label: "Modelo",
          description: "ID do modelo retornado por GET /v1/models",
        },
        input: {
          label: "Entrada",
          description:
            "Uma string ou a conversa em itens de Responses (message, function_call, function_call_output, reasoning, ...)",
        },
        instructions: {
          label: "Instruções",
          description: "Instruções de sistema para o modelo",
        },
        stream: {
          label: "Transmissão",
          description:
            "Envie a resposta por eventos do formato Responses emitidos pelo servidor",
        },
        tools: {
          label: "Ferramentas",
          description:
            "Ferramentas function, custom e local_shell. A API ignora ferramentas hospedadas (web_search, ...).",
        },
        toolChoice: {
          label: "Escolha da ferramenta",
          description: "none, auto, required ou {type:'function', name}",
        },
        parallelToolCalls: {
          label: "Chamadas de ferramenta em paralelo",
          description: "Aceito por compatibilidade. O modelo decide.",
        },
        maxOutputTokens: {
          label: "Máximo de tokens de saída",
          description: "Limite de tokens gerados",
        },
        temperature: {
          label: "Temperatura",
          description: "Temperatura de amostragem, de 0 a 2",
        },
        topP: {
          label: "Top P",
          description: "Amostragem por núcleo, de 0 a 1",
        },
        reasoning: {
          label: "Raciocínio",
          description:
            "Aceito por compatibilidade. Modelos de raciocínio sempre retornam itens de raciocínio.",
        },
        text: {
          label: "Formato do texto",
          description:
            "{format:{type:'json_schema', schema}} solicita uma saída em JSON",
        },
        store: {
          label: "Armazenar",
          description: "Envie false. A API nunca armazena as respostas.",
        },
        previousResponseId: {
          label: "ID da resposta anterior",
          description:
            "Envie a conversa completa. A API não aceita esse parâmetro.",
        },
        include: {
          label: "Incluir",
          description:
            "Aceito por compatibilidade. Itens de raciocínio sempre incluem encrypted_content para reutilização.",
        },
      },
      response: { object: "Tipo de objeto" },
      success: {
        title: "Resposta criada",
        description: "O modelo respondeu",
      },
    },
  },

  messages: {
    badContentBlock:
      "Não é possível usar um bloco de conteúdo de {{param}}. Use imagens em base64 ou URLs http(s).",
    post: {
      title: "API Messages da Anthropic",
      titleShort: "Messages v1",
      description:
        "Chame qualquer modelo no formato Anthropic Messages, usado pelo Claude Code. Envie a chave com x-api-key ou Authorization: Bearer. Aceita transmissão, ferramentas e blocos de raciocínio.",
      fields: {
        model: {
          label: "Modelo",
          description:
            "ID do modelo retornado por GET /v1/models. IDs do Claude, como claude-sonnet-4-5-20250929, apontam para o modelo Claude correspondente.",
        },
        messages: {
          label: "Mensagens",
          description:
            "Mensagens no formato da Anthropic: turnos user e assistant com blocos text, image, tool_use, tool_result e thinking",
        },
        system: {
          label: "Sistema",
          description: "Prompt de sistema como string ou blocos de texto",
        },
        maxTokens: {
          label: "Máximo de tokens",
          description: "Limite de tokens gerados",
        },
        stream: {
          label: "Transmissão",
          description:
            "Envie a resposta por eventos do formato Anthropic emitidos pelo servidor",
        },
        tools: {
          label: "Ferramentas",
          description:
            "Ferramentas do cliente: [{name, description, input_schema}]. A API ignora ferramentas do servidor (web_search, ...).",
        },
        toolChoice: {
          label: "Escolha da ferramenta",
          description: "{type: auto | any | none | tool, name}",
        },
        stopSequences: {
          label: "Sequências de parada",
          description: "Strings que encerram a resposta",
        },
        temperature: {
          label: "Temperatura",
          description: "Temperatura de amostragem",
        },
        topP: {
          label: "Top P",
          description: "Amostragem por núcleo, de 0 a 1",
        },
        thinking: {
          label: "Raciocínio",
          description:
            "Aceito por compatibilidade. Modelos de raciocínio sempre retornam blocos thinking.",
        },
      },
      response: { type: "Tipo de objeto" },
      success: { title: "Mensagem criada", description: "O modelo respondeu" },
    },
  },

  countTokens: {
    post: {
      title: "Contagem de tokens da Anthropic",
      titleShort: "Contagem de tokens v1",
      description:
        "Estime os tokens de entrada de uma solicitação Anthropic Messages. A estimativa não chama o modelo nem consome créditos.",
      fields: {
        action: { label: "Ação", description: "Use sempre count_tokens" },
        model: { label: "Modelo", description: "ID do modelo" },
        messages: {
          label: "Mensagens",
          description: "Mensagens no formato da Anthropic",
        },
        system: { label: "Sistema", description: "Prompt de sistema" },
        tools: {
          label: "Ferramentas",
          description: "Definições das ferramentas",
        },
      },
      response: { inputTokens: "Tokens de entrada" },
      success: {
        title: "Tokens contados",
        description: "Estimativa de tokens de entrada",
      },
    },
  },

  embeddings: {
    post: {
      title: "Embeddings compatíveis com OpenAI",
      titleShort: "Embeddings v1",
      description:
        "Converta texto em vetores para busca, RAG e agrupamento. Use o formato de embeddings da OpenAI com uma ou mais entradas por chamada. A cobrança é o custo real do provedor mais a margem.",
      fields: {
        model: {
          label: "Modelo",
          description:
            "ID do modelo de embeddings retornado por GET /v1/models (modality: embedding), como text-embedding-3-small ou baai/bge-m3",
        },
        input: {
          label: "Entrada",
          description: "Uma string ou um array de até 2048 strings",
        },
        dimensions: {
          label: "Dimensões",
          description:
            "Vetores mais curtos nos modelos que aceitam essa opção (text-embedding-3, Qwen3, Gemini)",
        },
        encodingFormat: {
          label: "Formato de codificação",
          description: "float (padrão) ou base64 (float32 little-endian)",
        },
        user: {
          label: "Usuário",
          description:
            "ID do seu usuário final. A API aceita o ID por compatibilidade e não o armazena.",
        },
      },
      response: { object: "Tipo de objeto" },
      success: {
        title: "Embeddings criados",
        description: "Um vetor por entrada, na ordem em que você as enviou",
      },
    },
    errors: {
      modelNotFound:
        "O modelo de embeddings '{{model}}' não está disponível. Liste os modelos com GET /v1/models (modality: embedding), como text-embedding-3-small ou baai/bge-m3.",
      unavailable:
        "Esta instância ainda não tem embeddings configurados. Não houve cobrança.",
      dimensionsTooLarge:
        "{{model}} retorna até {{max}} dimensões. Você solicitou {{dimensions}}.",
      inputTooLong:
        "A entrada {{index}} tem cerca de {{tokens}} tokens. {{model}} aceita até {{limit}} por entrada. Divida o texto.",
      callTooLarge:
        "Esta chamada tem cerca de {{tokens}} tokens no total. O limite é de {{limit}} por chamada. Envie menos entradas por vez.",
      rejected: "O provedor rejeitou a entrada: {{error}}. Não houve cobrança.",
    },
  },

  media: {
    images: {
      generations: {
        title: "Geração de imagens compatível com OpenAI",
        titleShort: "Imagens v1",
        description:
          "Gere imagens com qualquer modelo de imagem listado em GET /v1/models. No formato OpenAI Images, use url (assinada e válida por 7 dias) ou b64_json. A cobrança é por imagem.",
        success: {
          title: "Imagens geradas",
          description: "As imagens foram salvas e têm links de acesso",
        },
      },
      edits: {
        title: "Edição de imagens compatível com OpenAI",
        titleShort: "Edição de imagens v1",
        description:
          "Edite uma imagem com um prompt em um modelo que aceite imagens como entrada. Envie o arquivo multipart no campo 'image' ou envie 'image_url'. A cobrança é por imagem.",
        success: {
          title: "Imagem editada",
          description: "A imagem editada foi salva e tem um link de acesso",
        },
      },
    },
    speech: {
      title: "Conversão de texto em fala compatível com OpenAI",
      titleShort: "Síntese de voz v1",
      description:
        "Converta texto em fala. A API retorna os bytes do áudio (mp3 por padrão). A cobrança é por caractere.",
      success: { title: "Fala gerada", description: "Arquivo de áudio" },
    },
    transcriptions: {
      title: "Transcrição compatível com OpenAI",
      titleShort: "Transcrições v1",
      description:
        "Transcreva um arquivo de áudio (campo multipart 'file', até 25 MB). Formatos: JSON, texto, SRT, WebVTT ou JSON detalhado com segmentos. A cobrança é por segundo de áudio.",
      success: { title: "Áudio transcrito", description: "Transcrição" },
    },
    translations: {
      title: "Tradução de áudio compatível com OpenAI",
      titleShort: "Traduções v1",
      description:
        "Transcreva um arquivo de áudio diretamente para texto em inglês usando Whisper. Os formatos e a cobrança são os mesmos da transcrição.",
      success: {
        title: "Áudio traduzido",
        description: "Transcrição em inglês",
      },
    },
    videos: {
      create: {
        title: "Geração de vídeo assíncrona",
        titleShort: "Vídeos v1",
        description:
          "Inicie uma tarefa de vídeo no formato da API de vídeo da OpenAI. A API retorna a tarefa na hora. Consulte GET /v1/videos/{id} e baixe o resultado com GET /v1/videos/{id}/content. A cobrança ocorre quando o vídeo fica pronto.",
        success: {
          title: "Tarefa de vídeo na fila",
          description: "Consulte a tarefa pelo ID",
        },
      },
      get: {
        title: "Status da tarefa de vídeo",
        titleShort: "Status de vídeo v1",
        description:
          "Veja o status, o progresso e a URL do resultado da tarefa de vídeo. Consultar é grátis e não conta para os limites de prevenção de abuso.",
        success: {
          title: "Tarefa de vídeo",
          description: "Estado atual da tarefa",
        },
      },
      content: {
        title: "Baixar vídeo",
        titleShort: "Conteúdo do vídeo v1",
        description: "Arquivo de vídeo gerado pela tarefa concluída.",
        success: { title: "Arquivo de vídeo", description: "Bytes do MP4" },
      },
    },
    music: {
      create: {
        title: "Geração de música assíncrona",
        titleShort: "Músicas v1",
        description:
          "Inicie uma tarefa de música. A API retorna a tarefa na hora. Consulte GET /v1/music/{id} e baixe o resultado com GET /v1/music/{id}/content. A cobrança é por clipe pronto.",
        success: {
          title: "Tarefa de música na fila",
          description: "Consulte a tarefa pelo ID",
        },
      },
      get: {
        title: "Status da tarefa de música",
        titleShort: "Status de música v1",
        description:
          "Veja o status e a URL do resultado da tarefa de música. Consultar é grátis e não conta para os limites de prevenção de abuso.",
        success: {
          title: "Tarefa de música",
          description: "Estado atual da tarefa",
        },
      },
      content: {
        title: "Baixar música",
        titleShort: "Conteúdo da música v1",
        description: "Arquivo de áudio gerado pela tarefa de música concluída.",
        success: { title: "Arquivo de música", description: "Bytes do áudio" },
      },
    },
    file: {
      title: "Baixar arquivo de mídia",
      titleShort: "Arquivo de mídia v1",
      description:
        "Baixe um arquivo gerado por uma chamada de mídia. A URL assinada funciona por 7 dias sem chave de API. Você pode usar sua chave de API a qualquer momento.",
      success: { title: "Arquivo", description: "Bytes do arquivo" },
    },
    fields: {
      model: {
        label: "Modelo",
        imageDescription:
          "ID do modelo de imagem retornado por GET /v1/models (modality: image)",
        speechDescription:
          "ID de voz retornado por GET /v1/models (modality: speech), como openai-nova. Você também pode usar tts-1 com uma voz.",
        transcriptionDescription:
          "ID do modelo de transcrição retornado por GET /v1/models (modality: transcription). Você pode usar whisper-1.",
        translationDescription:
          "Modelo Whisper servido pela OpenAI: whisper-1 ou openai-whisper",
        videoDescription:
          "ID do modelo de vídeo retornado por GET /v1/models (modality: video)",
        musicDescription:
          "ID do modelo de música retornado por GET /v1/models (modality: music)",
      },
      prompt: {
        label: "Prompt",
        imageDescription: "O que você quer gerar, em até 2000 caracteres",
        editDescription: "O que você quer mudar na imagem",
        transcriptionDescription:
          "Aceito por compatibilidade. A API só envia o prompt a alguns provedores",
        videoDescription: "O que acontece no clipe, em até 2000 caracteres",
        musicDescription: "Estilo, clima, instrumentos e andamento",
      },
      n: {
        label: "Imagens",
        description:
          "Quantidade de imagens, de 1 a 4. A cobrança é por imagem.",
      },
      size: {
        label: "Tamanho",
        imageDescription:
          "Use WIDTHxHEIGHT, como 1024x1024 ou 1536x1024, ou auto. A API escolhe o tamanho e a proporção mais próximos que o modelo aceita.",
        videoDescription:
          "Use WIDTHxHEIGHT, como 1280x720. Define a proporção da imagem e, se o modelo permitir, a resolução.",
      },
      aspectRatio: {
        label: "Proporção",
        imageDescription:
          "1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3 ou 21:9. Tem prioridade sobre size.",
        videoDescription:
          "16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3, 21:9 ou 9:21. Tem prioridade sobre size.",
      },
      quality: {
        label: "Qualidade",
        description:
          "standard, hd, low, medium, high ou auto. hd e high pedem mais detalhes nos modelos que oferecem essa opção.",
      },
      style: {
        label: "Estilo",
        description: "Aceito por compatibilidade. Informe o estilo no prompt.",
      },
      responseFormat: {
        label: "Formato da resposta",
        imageDescription:
          "url (padrão, link assinado válido por 7 dias) ou b64_json",
        speechDescription:
          "mp3 (padrão), opus, aac, flac, wav ou pcm. Os formatos disponíveis para cada voz dependem do provedor.",
        transcriptionDescription:
          "json (padrão), text, srt, verbose_json ou vtt",
      },
      user: {
        label: "Usuário",
        description: "ID do seu usuário final. Aceito por compatibilidade.",
      },
      image: {
        label: "Imagem",
        description:
          "Imagem que você quer editar, enviada como arquivo multipart",
      },
      imageUrl: {
        label: "URL da imagem",
        description:
          "Em solicitações JSON, envie a imagem que você quer editar como URL http(s) ou URL data: em base64",
        videoDescription:
          "Primeiro quadro como URL http(s) ou URL data: em base64 (de imagem para vídeo)",
      },
      mask: {
        label: "Máscara",
        description: "Este campo não é aceito. Descreva a edição no prompt.",
      },
      input: {
        label: "Entrada",
        description: "Texto que a voz vai ler, com até 4096 caracteres",
      },
      voice: {
        label: "Voz",
        description:
          "Com um modelo da OpenAI (tts-1), use alloy, nova, onyx, echo, shimmer ou fable. Você também pode usar qualquer ID de voz retornado por GET /v1/models ou o ID de uma das suas vozes clonadas.",
      },
      speed: {
        label: "Velocidade",
        description:
          "De 0.25 a 4.0. As vozes da OpenAI, da NanoGPT e da ElevenLabs aplicam esse ajuste.",
      },
      instructions: {
        label: "Instruções",
        description:
          "Aceito por compatibilidade. A voz lê o texto como você escreveu.",
      },
      file: {
        label: "Arquivo",
        description:
          "Arquivo de áudio de até 25 MB: mp3, mp4, m4a, wav, webm, ogg ou flac",
      },
      language: {
        label: "Idioma",
        description:
          "Código de idioma ou variante regional, como pt-BR ou pt-PT. Por padrão, a API detecta o idioma.",
        speechDescription:
          "Código de idioma ou variante regional para a voz, como pt-BR ou pt-PT. Por padrão, usa o idioma da interface.",
      },
      temperature: {
        label: "Temperatura",
        description: "Aceito por compatibilidade",
      },
      seconds: {
        label: "Segundos",
        videoDescription:
          "Duração do clipe. A API ajusta para uma das durações que o modelo aceita.",
        musicDescription:
          "Duração desejada: cerca de 8, 20 ou 30 segundos. O modelo pode arredondar.",
      },
      resolution: {
        label: "Resolução",
        description:
          "Por exemplo, 720p ou 1080p, se o modelo permitir escolher",
      },
      negativePrompt: {
        label: "Prompt negativo",
        description:
          "O que deve ficar fora do clipe, se o modelo aceitar essa opção",
      },
      inputReference: {
        label: "Imagem de referência",
        description:
          "Envie o primeiro quadro como arquivo de imagem multipart (de imagem para vídeo)",
      },
      jobId: { label: "ID da tarefa", description: "ID retornado pelo POST" },
      threadId: {
        label: "Pasta",
        description: "Pasta onde o arquivo está salvo",
      },
      filename: {
        label: "Nome do arquivo",
        description: "Nome do arquivo salvo",
      },
      expires: {
        label: "Expira em",
        description: "Timestamp Unix que indica quando o link assinado expira",
      },
      sig: {
        label: "Assinatura do link",
        description: "Assinatura usada para validar o link",
      },
    },
    response: {
      created: "Criado",
      object: "Tipo de objeto",
      text: "Texto",
      id: "ID da tarefa",
      status: "Status",
    },
    errors: {
      badSize:
        "Use WIDTHxHEIGHT (como 1024x1024) ou auto em size. O valor '{{size}}' não é válido.",
      maskUnsupported:
        "A API não aceita máscaras. Descreva a alteração no prompt.",
      oneImageOnly: "Envie só um 'image'. Cada edição aceita uma única imagem.",
      imageTooLarge: "A imagem tem mais de {{max}} MB.",
      imageRequired:
        "Envie a imagem que você quer editar no campo multipart 'image' ou em 'image_url' no JSON.",
      modelCannotEdit:
        "{{model}} não aceita imagens como entrada. Escolha um modelo de imagem para imagem em GET /v1/models (input_modalities inclui image).",
      storageFailed:
        "A API gerou o arquivo, mas não conseguiu salvá-lo. Tente de novo.",
      voiceNotFound:
        "A voz '{{voice}}' não está disponível para você. Liste as vozes com GET /v1/models (modality: speech) ou use o modelo tts-1 com a voz nova.",
      formatUnsupported:
        "{{voice}} aceita {{supported}}. Use um desses formatos em response_format.",
      audioTooLarge: "O arquivo de áudio tem mais de 25 MB.",
      fileRequired: "Envie o áudio no campo multipart 'file'.",
      translationUnsupported:
        "{{model}} não traduz. Para traduzir para inglês, use whisper-1.",
      jobNotFound: "A tarefa '{{id}}' ({{kind}}) não existe nesta conta.",
      jobNotReady:
        "A tarefa '{{id}}' ({{kind}}) está com o status {{status}}. Baixe o resultado quando o status for completed.",
      jobInterrupted:
        "A tarefa parou quando o servidor reiniciou. Não houve cobrança. Envie a tarefa novamente.",
      jobNotCreated:
        "Não foi possível salvar a tarefa. Não houve cobrança. Tente de novo.",
      mediaNotFound:
        "O arquivo não existe ou o link expirou. Pegue outro link na tarefa ou envie sua chave de API.",
      modelNoImageInput:
        "{{model}} não aceita uma imagem como primeiro quadro. Escolha um modelo de imagem para vídeo em GET /v1/models ou remova a imagem.",
      modelNeedsImage:
        "{{model}} anima uma imagem. Envie input_reference ou image_url.",
      resolutionUnsupported:
        "{{model}} gera mídia em {{supported}}. Use uma dessas resoluções em resolution.",
    },
  },

  errors: {
    validation: {
      title: "Erro de validação",
      description: "Solicitação inválida",
    },
    unauthorized: {
      title: "Autenticação obrigatória",
      description: "É preciso enviar uma chave de API válida",
    },
    server: {
      title: "Erro no servidor",
      description: "Erro interno no servidor",
    },
    unknown: {
      title: "Erro desconhecido",
      description: "Ocorreu um erro desconhecido",
    },
    network: { title: "Erro de rede", description: "Ocorreu um erro de rede" },
    forbidden: { title: "Acesso negado", description: "Você não tem acesso" },
    notFound: { title: "Não encontrado", description: "Modelo não encontrado" },
    conflict: {
      title: "Conflito",
      description: "A solicitação está em conflito com o estado atual",
    },
  },
};
