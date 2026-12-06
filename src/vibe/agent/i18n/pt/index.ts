import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agente",
  media: {
    remoteImageMissing:
      "Não há nenhuma imagem nesse link. Envie a imagem ou informe um link direto para o arquivo.",
    pdfInImageTool:
      "Esta ferramenta precisa de uma imagem. Anexe o PDF à conversa para ler o texto ou envie uma página como imagem para analisá-la.",
  },
  tags: {
    streaming: "Streaming",
    chat: "Chat",
    ai: "IA",
    status: "Status",
    processing: "Processando",
    classification: "Classificação",
    automation: "Automação",
    execution: "Execução",
    confirmation: "Confirmação",
    speech: "Fala",
    transcription: "Transcrição",
    tts: "Conversão de texto em fala",
  },
  enums: {
    emailAgentStatus: {
      pending: "Pendente",
      processing: "Processando",
      hardRulesComplete: "Regras fixas aplicadas",
      aiProcessing: "Processando com IA",
      awaitingConfirmation: "Aguardando confirmação",
      completed: "Concluído",
      failed: "Falhou",
      skipped: "Ignorado",
    },
    emailAgentActionType: {
      markBounced: "Marcar como não entregue",
      markSpam: "Marcar como spam",
      classifyDeliveryFailure: "Classificar falha na entrega",
      respondToEmail: "Responder ao e-mail",
      deleteEmail: "Excluir e-mail",
      searchKnowledgeBase: "Consultar base de conhecimento",
      webSearch: "Busca na web",
      escalateToHuman: "Encaminhar para análise humana",
      noAction: "Nenhuma ação",
      chainAnalysis: "Análise da sequência",
    },
    emailAgentToolType: {
      knowledgeBaseSearch: "Busca na base de conhecimento",
      emailResponse: "Resposta ao e-mail",
      emailDelete: "Exclusão de e-mail",
      webSearch: "Busca na web",
    },
    bounceCategory: {
      hardBounce: "Falha permanente na entrega",
      softBounce: "Falha temporária na entrega",
      spamComplaint: "Denúncia de spam",
      unsubscribe: "Cancelar recebimento",
      blockBounce: "Entrega bloqueada",
      invalidAddress: "Endereço inválido",
      mailboxFull: "Caixa de entrada cheia",
      contentRejected: "Conteúdo rejeitado",
    },
    confirmationStatus: {
      pending: "Pendente",
      approved: "Aprovado",
      rejected: "Rejeitado",
      expired: "Expirado",
    },
    processingPriority: {
      low: "Baixa",
      normal: "Normal",
      high: "Alta",
      urgent: "Urgente",
    },
    sortOrder: {
      asc: "Crescente",
      desc: "Decrescente",
    },
    emailAgentSortField: {
      emailId: "ID do e-mail",
      status: "Status",
      lastProcessedAt: "Último processamento",
      createdAt: "Data de criação",
      priority: "Prioridade",
    },
    emailAgentStatusFilter: {
      all: "Todos",
      pending: "Pendente",
      processing: "Processando",
      hardRulesComplete: "Regras fixas aplicadas",
      aiProcessing: "Processando com IA",
      awaitingConfirmation: "Aguardando confirmação",
      completed: "Concluído",
      failed: "Falhou",
      skipped: "Ignorado",
    },
    emailAgentActionTypeFilter: {
      all: "Todos",
      markBounced: "Marcar como não entregue",
      markSpam: "Marcar como spam",
      classifyDeliveryFailure: "Classificar falha na entrega",
      respondToEmail: "Responder ao e-mail",
      deleteEmail: "Excluir e-mail",
      searchKnowledgeBase: "Consultar base de conhecimento",
      webSearch: "Busca na web",
      escalateToHuman: "Encaminhar para análise humana",
      noAction: "Nenhuma ação",
      chainAnalysis: "Análise da sequência",
    },
    confirmationStatusFilter: {
      all: "Todos",
      pending: "Pendente",
      approved: "Aprovado",
      rejected: "Rejeitado",
      expired: "Expirado",
    },
    processingPriorityFilter: {
      all: "Todos",
      low: "Baixa",
      normal: "Normal",
      high: "Alta",
      urgent: "Urgente",
    },
    confirmationResponseAction: {
      approve: "Aprovar",
      reject: "Rejeitar",
    },
    modelUtilities: {
      chat: "Chat",
      coding: "Programação",
      creative: "Escrita criativa",
      analysis: "Análise",
      reasoning: "Raciocínio",
      roleplay: "Interpretação de personagens",
      fast: "Rápido",
      smart: "Inteligente",
      vision: "Visão",
      imageGen: "Geração de imagens",
      politicalLeft: "Esquerda política",
      politicalRight: "Direita política",
      controversial: "Temas polêmicos",
      adultImplied: "Conteúdo adulto implícito",
      adultExplicit: "Conteúdo adulto explícito",
      violence: "Violência",
      harmful: "Conteúdo nocivo",
      illegalInfo: "Informações sobre atividades ilegais",
      medicalAdvice: "Orientação médica",
      offensiveLanguage: "Linguagem ofensiva",
      roleplayDark: "Interpretação de personagens em cenários sombrios",
      conspiracy: "Teorias da conspiração",
      legacy: "Legado",
      uncensored: "Sem censura",
    },
  },
  aiStream: {
    category: "Agente",
    tags: {
      streaming: "Streaming",
      chat: "Chat",
      ai: "IA",
    },

    run: {
      task: {
        name: "Verificação periódica da IA",
        description:
          "Agente de IA que roda em segundo plano, verifica o estado do sistema, executa tarefas e entra em contato com a pessoa responsável quando necessário",
      },
      post: {
        title: "Executar agente de IA",
        dynamicTitle: "Execução de IA{{suffix}}: {{prompt}}",
        description:
          "Delegue uma tarefa a um agente de IA especializado e receba a resposta. Para criar ou editar habilidades ou personas de IA, delegue sempre a skill='skill-creator'. Informe skill e prompt. O agente cuida do restante. O custo em créditos depende do modelo.",
        container: {
          title: "Execução do agente de IA",
          description:
            "Configure as chamadas prévias e o prompt para executar a IA sem interface",
        },
        fields: {
          favoriteId: {
            label: "ID do favorito",
            description:
              "Slug ou ID de um favorito salvo. O favorito define a habilidade, o modelo e as ferramentas padrão. Os campos preenchidos nesta solicitação têm prioridade.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          model: {
            label: "Modelo",
            description:
              "LLM para raciocínio com texto. Opcional se favoriteId ou skill estiver definido. Rápidos: claude-haiku-4.5, gemini-2.5-flash. Equilibrados: claude-sonnet-4.6, gpt-5. Maior capacidade: claude-opus-4.7. Gratuito: qwen3_235b-free. Use apenas para texto.",
          },
          skill: {
            label: "Habilidade",
            description:
              "ID da habilidade ou nome de uma habilidade padrão. Define a persona da IA e o prompt de sistema. Use 'skill-creator' para criar ou editar habilidades de IA. Opcional se favoriteId estiver definido.",
            placeholder: "default",
          },
          prompt: {
            label: "Prompt",
            description:
              "Instrução ou pergunta principal para a IA. Seja específico. Se você informar preCalls, a IA usará os resultados como contexto.",
            placeholder: "Digite seu prompt...",
          },
          instructions: {
            label: "Instruções adicionais de sistema",
            description:
              "Instruções opcionais acrescentadas ao prompt de sistema. Use para definir formato, tom ou tamanho da resposta. Exemplo: 'Seja breve. Responda só em JSON.'",
            placeholder: "Seja breve. No máximo, um parágrafo.",
          },
          preCalls: {
            label: "Chamadas prévias",
            description:
              "Ferramentas chamadas antes do prompt. A IA recebe os resultados como contexto. Use tool-help para consultar as ferramentas disponíveis e seus argumentos.",
            routeId: {
              label: "ID da ferramenta",
              description:
                "Alias ou nome completo da ferramenta. Exemplos: 'web-search' e 'agent_skills_GET'. Consulte as ferramentas em tool-help.",
              placeholder: "web-search",
            },
            args: {
              label: "Argumentos",
              description:
                'Argumentos da ferramenta em pares de chave e valor. Junte urlPathParams e os campos do corpo da solicitação em um só objeto. Exemplo: {"query": "latest news", "maxResults": 5}.',
            },
          },
          availableTools: {
            label: "Ferramentas com permissão de execução",
            description:
              "Define quais ferramentas a IA pode executar. null permite todas. Uma lista limita a execução às ferramentas incluídas. Padrão: [{toolId:'execute-tool'},{toolId:'tool-help'}].",
            toolId: {
              label: "ID da ferramenta",
              description:
                "Alias ou nome completo da ferramenta. Exemplos: 'execute-tool', 'tool-help' e 'web-search'",
            },
            requiresConfirmation: {
              label: "Exige confirmação",
              description:
                "Aguarde a confirmação do usuário antes de executar esta ferramenta",
            },
          },
          pinnedTools: {
            label: "Ferramentas visíveis ao modelo",
            description:
              "Ferramentas incluídas no contexto do modelo. null usa a seleção padrão do usuário. Essa configuração determina apenas o que o modelo vê. As permissões de execução são independentes.",
            toolId: {
              label: "ID da ferramenta",
              description:
                "Alias ou nome completo da ferramenta a incluir no contexto",
            },
            requiresConfirmation: {
              label: "Exige confirmação",
              description:
                "Indica se o usuário precisa confirmar a execução desta ferramenta",
            },
          },
          maxTurns: {
            label: "Limite de rodadas",
            description:
              "Número máximo de rodadas com chamadas de ferramentas antes de encerrar. Padrão: ilimitado. Use 1 para enviar um prompt e receber uma resposta sem chamadas de ferramentas.",
          },
          appendThreadId: {
            label: "ID da conversa a continuar",
            description:
              "UUID de uma conversa existente. A nova mensagem entra nessa conversa. Deixe em branco para começar outra.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          rootFolderId: {
            label: "Pasta de destino",
            description:
              "Escolha onde salvar a conversa. Segundo plano: automações, incluindo Dreamer, Autopilot e tarefas agendadas. Privada: sua pasta. Compartilhada: equipe. Anônima: a conversa não será salva.",
            placeholder: "background",
            options: {
              background: "Segundo plano",
              private: "Privado",
              shared: "Compartilhado",
              incognito: "Anônimo (sem salvar)",
            },
          },
          subFolderId: {
            label: "ID da subpasta",
            description:
              "UUID opcional de uma subpasta dentro da pasta raiz. Use apenas para organizar conversas manualmente. Deixe em branco ao chamar ai-run por código, por ferramentas de IA ou em qualquer execução automatizada ou de agente.",
            placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
          },
          excludeMemories: {
            label: "Ignorar memórias",
            description:
              "Não inclua as memórias salvas no contexto. Use para bots públicos ou tarefas isoladas. Padrão: false.",
          },
        },
        response: {
          text: "Texto da resposta da IA, sem as tags think. O valor é null se o modelo não gerar uma resposta.",
          promptTokens: "Tokens usados no prompt (custo de entrada)",
          completionTokens: "Tokens gerados na resposta (custo de saída)",
          creditCost:
            "Créditos cobrados nesta execução. O valor é null no modo anônimo.",
          threadId:
            "UUID da conversa em que a execução foi salva. O valor é null se rootFolderId for 'incognito'. Use este UUID em appendThreadId para continuar a conversa.",
          lastAiMessageId:
            "UUID da última mensagem do assistente. Use para abrir uma ramificação ou citar a resposta.",
          threadTitle: "Título gerado automaticamente para esta conversa",
          threadCreatedAt: "Data e hora de criação da conversa (ISO 8601)",
          preCallResults: {
            title: "Resultados das chamadas prévias",
            routeId: "Ferramenta chamada",
            succeeded: "Indica se a chamada deu certo",
            errorMessage: "Mensagem de erro em caso de falha na chamada",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description: "Os parâmetros informados são inválidos",
          },
          unauthorized: {
            title: "Sem autenticação",
            description: "É preciso se autenticar",
          },
          forbidden: {
            title: "Acesso proibido",
            description: "Acesso negado",
          },
          notFound: {
            title: "Não encontrado",
            description: "Rota ou recurso não encontrado",
          },
          internal: {
            title: "Erro no servidor",
            description: "Erro interno do servidor durante a execução da IA",
          },
          network: {
            title: "Erro de rede",
            description: "Erro de rede durante a execução da IA",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          unsaved: {
            title: "Alterações não salvas",
            description: "Conflito com alterações não salvas",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito de dados",
          },
        },
        success: {
          title: "Execução da IA concluída",
          description: "O agente de IA terminou a execução",
        },
        backButton: {
          label: "Voltar",
        },
      },
    },
    route: {
      debug: {
        userObject: "Rota de streaming da IA: objeto do usuário",
        extracted: "Rota de streaming da IA: valores extraídos",
      },
      errors: {
        invalidJson: "JSON inválido no corpo da solicitação",
        invalidRequestData: "Dados inválidos na solicitação ({{issue}})",
        uncensoredApiKeyMissing:
          "A chave de API da Uncensored.ai não está configurada",
        openrouterApiKeyMissing:
          "A chave de API da OpenRouter não está configurada",
        streamCreationFailed:
          "Não foi possível conectar ao serviço de IA. Tente de novo.",
        unknownError: "Ocorreu um erro",
        creditValidationFailed: "Não foi possível validar o saldo de créditos",
        noIdentifier: "Falta o identificador do usuário ou do lead",
        insufficientCredits:
          "Créditos insuficientes para concluir esta solicitação (custo: {{cost}}, saldo: {{balance}})",
        noResponseBody: "O streaming não retornou um corpo de resposta",
        authenticationRequired:
          "Entre na sua conta para salvar conversas em pastas. Para conversar sem se identificar, use o modo anônimo.",
      },
    },
    post: {
      title: "Chat com IA em tempo real",
      titleShort: "Chat com IA",
      description:
        "Receba respostas em tempo real de {{modelCount}} modelos de IA, como Claude, GPT, Gemini e Llama. Converse por texto ou voz, envie arquivos e use ferramentas que a IA pode acionar.",
      form: {
        title: "Configuração do chat com IA",
        description: "Configure os parâmetros e as mensagens do chat com IA",
      },
      operation: {
        label: "Operação",
        description: "Ação a realizar na mensagem",
        options: {
          send: "Enviar mensagem",
          retry: "Tentar enviar de novo",
          edit: "Editar mensagem",
          answerAsAi: "Responder como IA",
        },
      },
      rootFolderId: {
        label: "Pasta raiz",
        description: "Pasta raiz à qual a mensagem pertence",
      },
      subFolderId: {
        label: "Subpasta",
        description: "Subpasta opcional dentro da pasta raiz",
      },
      threadId: {
        label: "ID da conversa",
        description:
          "UUID da conversa que receberá a mensagem. Informe um UUID válido. Se ainda não houver uma conversa, crie uma primeiro.",
      },
      userMessageId: {
        label: "ID da mensagem do usuário",
        description: "ID da mensagem do usuário gerado pelo cliente",
      },
      parentMessageId: {
        label: "ID da mensagem anterior",
        description:
          "ID da mensagem anterior usado para encadear ou ramificar a conversa",
      },
      leafMessageId: {
        label: "ID da última mensagem da ramificação",
        description:
          "ID da última mensagem da ramificação atual. Identifica a ramificação ativa sem depender da URL",
      },
      messageHistory: {
        label: "Histórico de mensagens",
        description: "Histórico de mensagens opcional no modo anônimo",
        item: {
          title: "Mensagem",
          description: "Mensagem do chat no histórico",
          role: {
            label: "Papel",
          },
          content: {
            label: "Conteúdo",
          },
          metadata: {
            toolCall: {
              toolName: {
                label: "Nome da ferramenta",
              },
              args: {
                label: "Argumentos da ferramenta",
              },
              result: {
                label: "Resultado da ferramenta",
              },
              error: {
                label: "Erro da ferramenta",
              },
              executionTime: {
                label: "Tempo de execução (ms)",
              },
              creditsUsed: {
                label: "Créditos usados",
              },
            },
          },
        },
      },
      content: {
        label: "Conteúdo da mensagem",
        description: "Conteúdo da mensagem a enviar",
        placeholder: "Digite sua mensagem...",
      },
      role: {
        label: "Papel",
        description: "Papel de quem enviou a mensagem",
        options: {
          user: "Usuário",
          assistant: "Assistente",
          system: "Sistema",
        },
      },
      model: {
        label: "Modelo",
        description: "Modelo de IA que vai gerar a resposta",
      },
      skill: {
        label: "Habilidade",
        description: "Habilidade opcional para a IA",
      },
      systemPrompt: {
        label: "Prompt de sistema",
        description: "Instruções opcionais de sistema",
        placeholder: "Digite o prompt de sistema...",
        now: "agora",
        minutesAgo: "há {{minutes}} min",
        hoursAgo: "há {{hours}} h",
        daysAgo: "há {{days}} d",
      },
      enableSearch: {
        label: "Ativar busca na web",
        description: "Permita que a IA pesquise informações recentes na web",
      },
      timezone: {
        label: "Fuso horário",
        description:
          "Fuso horário do usuário para manter as datas e horas consistentes no cache",
      },
      imageSize: {
        label: "Tamanho da imagem",
        description:
          "Formato da imagem gerada, como quadrado, horizontal ou vertical",
      },
      imageQuality: {
        label: "Qualidade da imagem",
        description: "Qualidade da imagem gerada (standard ou hd)",
      },
      musicDuration: {
        label: "Duração da música",
        description: "Duração do trecho de áudio gerado",
      },
      favoriteConfig: {
        label: "Configuração do favorito",
        description:
          "Configuração completa do favorito ativo: modelos, ferramentas e contexto. Use null para adotar os padrões da habilidade ou do sistema sem ativar um favorito.",
      },
      enabledToolIds: {
        label: "IDs das ferramentas ativadas",
        description:
          "Lista dos IDs das ferramentas de IA a ativar nesta conversa",
      },
      toolConfirmation: {
        label: "Confirmação de uso da ferramenta",
        description:
          "Resposta do usuário ao pedido de confirmação de uso da ferramenta",
        success: "Confirmação de uso da ferramenta processada",
        messageId: {
          label: "ID da mensagem",
          description: "ID da mensagem que contém a chamada da ferramenta",
        },
        confirmed: {
          label: "Confirmado",
          description: "Indica se o usuário confirmou a execução da ferramenta",
        },
        updatedArgs: {
          label: "Argumentos atualizados",
          description:
            "Argumentos atualizados opcionais para a chamada da ferramenta",
        },
        errors: {
          messageNotFound: "Mensagem da ferramenta não encontrada",
          toolCallMissing: "Faltam os metadados de ToolCall",
          toolNotFound: "Ferramenta não encontrada",
        },
      },
      resumeToken: {
        label: "Token de retomada",
        description: "Token para retomar transmissões interrompidas",
      },
      voiceMode: {
        label: "Modo de voz",
        description: "Configuração da interação por voz",
        enabled: {
          label: "Ativar modo de voz",
          description:
            "Ative a interação por voz com conversão de texto em fala",
        },
        voice: {
          label: "Voz",
          description:
            'Escolha a voz para ler o texto em voz alta. Informe "voices.MALE" para voz masculina ou "voices.FEMALE" (padrão) para voz feminina.',
          male: "Voz masculina",
          female: "Voz feminina",
        },
      },
      audioInput: {
        title: "Entrada de áudio",
        description: "Envie um arquivo de áudio para conversar no modo de voz",
        file: {
          label: "Arquivo de áudio",
          description: "Arquivo de áudio a transcrever e processar",
        },
      },
      attachments: {
        label: "Anexos",
        description: "Arquivos anexados à mensagem, como imagens e documentos",
      },
      response: {
        title: "Resposta em streaming",
        description: "Resposta da IA transmitida em tempo real",
        success: "Transmissão concluída",
        messageId: "ID da mensagem",
        threadId: "ID da conversa",
        totalTokens: "Total de tokens usados",
        finishReason: "Motivo do encerramento",
      },
      errors: {
        unauthorized: {
          title: "Sem autenticação",
          description: "É preciso se autenticar para usar o streaming de IA",
        },
        validation: {
          title: "Erro de validação",
          description: "Os parâmetros da solicitação são inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Ocorreu um erro interno no servidor",
        },
        unknown: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro desconhecido",
        },
        network: {
          title: "Erro de rede",
          description: "Ocorreu um erro de rede durante a transmissão",
        },
        forbidden: {
          title: "Acesso proibido",
          description: "Você não tem permissão para usar o streaming de IA",
        },
        notFound: {
          title: "Não encontrado",
          description: "Endpoint de streaming de IA não encontrado",
        },
        unsavedChanges: {
          title: "Alterações não salvas",
          description: "Salve as alterações antes de continuar",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito de dados durante a transmissão",
        },
      },
      success: {
        title: "Sucesso",
        description: "Resposta da IA transmitida com sucesso",
      },
    },
    enums: {
      role: {
        user: "Usuário",
        assistant: "Assistente",
        system: "Sistema",
      },
    },
    streamingErrors: {
      aiStream: {
        error: {
          apiKey: {
            missing: "Falta a chave de API da OpenAI",
            invalid: "A chave de API da OpenAI é inválida",
          },
          configuration: "Erro na configuração do streaming de IA",
          processing: "Erro ao processar o streaming de IA",
        },
      },
    },
    debugView: {
      systemPromptTitle: "Prompt de sistema",
      copied: "Copiado!",
    },
    errorTypes: {
      streamError: "Erro na transmissão",
    },
    errorThread: {
      title: "Erro",
    },
    error: {
      title: "Erro na transmissão",
    },
    wakeUp: {
      revivalPrompt:
        "A tarefa assíncrona que você enviou terminou. O resultado está na mensagem da ferramenta acima. Resuma para mim o que a tarefa retornou.",
      revivalInstructions:
        "MODO DE RETOMADA WAKE-UP: uma tarefa assíncrona terminou e o resultado está na conversa. Responda à última mensagem do usuário com um resumo do resultado da ferramenta em apenas 1 a 3 frases. Não chame ferramentas. Não execute novamente a solicitação original.",
    },
    info: {
      streamInterrupted: "A geração parou. A resposta parcial foi salva.",
    },
    errors: {
      toolExecutionError: "Uma ferramenta falhou. Tente de novo.",
      toolExecutionErrorDetail: "Erro da ferramenta: {{error}}",
      toolExecutionFailed: "A execução da ferramenta falhou. Tente de novo.",
      toolDisabledByUser:
        "O usuário desativou esta ferramenta. Não tente chamá-la de novo.",
      userDeclinedTool: "A execução da ferramenta foi cancelada.",
      streamError: "A IA não terminou de responder. Tente de novo.",
      pendingToolCall:
        "Uma ferramenta ainda está rodando em segundo plano. Aguarde a conclusão antes de continuar.",
      streamProcessingError:
        "Não foi possível processar a resposta da IA. Tente de novo.",
      timeout:
        "A IA não respondeu em até {{maxDuration}} segundos. Tente de novo com uma mensagem mais curta.",
      noResponse: "A IA não gerou uma resposta. Tente de novo.",
      modelUnavailable:
        "O modelo escolhido está indisponível. Tente outro modelo.",
      rateLimitExceeded:
        "Muitas solicitações. Aguarde um momento e tente de novo.",
      insufficientCredits:
        "Você não tem créditos suficientes para concluir esta solicitação.",
      connectionFailed:
        "Não foi possível conectar ao serviço de IA. Confira sua conexão e tente de novo.",
      invalidRequest: "Solicitação inválida. Confira os dados e tente de novo.",
      compactingStreamError:
        "A conversa ficou longa demais para recompactar o histórico automaticamente. Abra uma ramificação a partir de uma mensagem anterior, troque para um modelo com uma janela de contexto maior ou ajuste a janela nas configurações do favorito.",
      compactingStreamErrorExpensive:
        "A conversa atingiu o limite de contexto ({{tokens}} tokens). Aumentar a janela de contexto pode sair caro. Antes, tente abrir uma ramificação a partir de uma mensagem anterior ou trocar de modelo.",
      compactingException:
        "Não foi possível compactar o histórico. Tente abrir uma ramificação em um ponto anterior da conversa ou trocar de modelo.",
      compactingRebuildFailed:
        "Não foi possível reconstruir a conversa depois de compactar o histórico. Tente abrir uma ramificação a partir de uma mensagem anterior.",
      unexpectedError: "Ocorreu um erro inesperado: {{error}}. Tente de novo.",
    },
    headless: {
      errors: {
        // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
        // Either pass model+skill directly, or pass favoriteId pointing to a favorite
        // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
        missingModelOrSkill:
          "Informe model ou skill. Você também pode informar um favoriteId que aponte para um modelo disponível.",
        favoriteNotFound: "O favorito não existe ou pertence a outro usuário",
      },
    },
    resumeStream: {
      post: {
        title: "Retomar streaming de IA",
        description:
          "Continue uma conversa existente com uma rodada de IA sem interface. Use depois que uma tarefa remota assíncrona terminar (callbackMode=wait ou wakeUp). Informe favoriteId para carregar o modelo e a habilidade de uma vez ou defina modelId e skillId diretamente.",
        fields: {
          threadId: {
            title: "ID da conversa",
            description: "UUID da conversa que você quer continuar.",
          },
          favoriteId: {
            title: "ID do favorito",
            description:
              "UUID de um favorito salvo do qual carregar o modelo e a habilidade. Tem prioridade sobre modelId e skillId quando os dois estão definidos.",
          },
          modelId: {
            title: "ID do modelo",
            description:
              "Modelo de IA para a rodada retomada. Opcional se você informar favoriteId.",
          },
          skillId: {
            title: "ID da habilidade",
            description:
              "Habilidade ou persona para a rodada retomada. Opcional se você informar favoriteId.",
          },
          callbackMode: {
            title: "Modo de retorno",
            description:
              "Modo de retorno da chamada que originou a tarefa (wait ou wakeUp). Define como a IA retoma a conversa.",
          },
          wakeUpToolMessageId: {
            title: "ID da mensagem da ferramenta WakeUp",
            description:
              "ID da mensagem da chamada original, já atualizada com o resultado.",
          },
          wakeUpTaskId: {
            title: "ID da tarefa WakeUp",
            description:
              "ID da tarefa cron remota que iniciou a execução. A tarefa é excluída após a retomada.",
          },
          resumeTaskId: {
            title: "ID da tarefa de retomada",
            description:
              "ID da tarefa cron resume-stream. A tarefa é excluída após a retomada.",
          },
          resumed: {
            title: "Retomada concluída",
            description: "Indica se a conversa foi retomada.",
          },
          lastAiMessageId: {
            title: "ID da última mensagem da IA",
            description:
              "UUID da última mensagem gerada pelo assistente. O valor é null se ele não gerar uma mensagem.",
          },
        },
        errors: {
          validation: {
            title: "Erro de validação",
            description:
              "Parâmetros inválidos. threadId precisa ser um UUID válido.",
          },
          unauthorized: {
            title: "Sem autenticação",
            description: "É preciso se autenticar",
          },
          forbidden: {
            title: "Acesso proibido",
            description: "Acesso negado",
          },
          notFound: {
            title: "Não encontrado",
            description: "Conversa ou modelo não encontrado",
          },
          internal: {
            title: "Erro no servidor",
            description: "Erro interno ao retomar a transmissão",
          },
          network: {
            title: "Erro de rede",
            description: "Ocorreu um erro de rede",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          unsaved: {
            title: "Alterações não salvas",
            description: "Conflito com alterações não salvas",
          },
          conflict: {
            title: "Conflito",
            description: "Houve um conflito",
          },
        },
        success: {
          title: "Transmissão retomada",
          description: "A conversa com IA foi retomada",
        },
      },
    },
    providers: {
      uncensoredHandler: {
        errors: {
          apiError: "Erro na API da Uncensored.ai ({{status}}): {{errorText}}",
        },
      },
    },
    onboarding: {
      back: "Voltar",
      welcome: {
        title: "Uma IA pro dia a dia. Especialistas quando você precisar.",
        line1:
          "Escolha com quem conversar no dia a dia. Quando for programar, pesquisar ou escrever, chame um especialista.",
        line2: "Troque de especialista em segundos, no mesmo chat.",
        line3: "Em menos de um minuto, fica tudo pronto.",
        continue: "Começar",
      },
      guest: {
        title: "Você está navegando como visitante",
        line1:
          "Suas configurações, seu companheiro de conversa e seu histórico só ficam salvos neste dispositivo.",
        line2:
          "Entre na sua conta para guardar suas configurações e acessar tudo em outros dispositivos.",
        signIn: "Entrar ou criar conta",
        continueAnyway: "Continuar como visitante",
        note: "Você pode entrar na sua conta pelo menu a qualquer momento.",
      },
      companion: {
        title: "Escolha seu companheiro de conversa",
        subtitle: "Com quem você quer conversar no dia a dia?",
        modelTitle: "Qual modelo você quer usar?",
        customSetup: "Configuração avançada →",
        next: "Avançar",
        selectFirst: "Escolha um companheiro de conversa para continuar",
      },
      usecases: {
        title: "Para que você mais vai usar a IA?",
        subtitle: "A gente adiciona os especialistas de cada área para você.",
        saving: "Configurando...",
        start: "Começar a conversar",
        hintNoneSelected:
          "Selecione as áreas em que quer ter especialistas ou toque em Começar para pular",
        noProviderAvailable:
          "Nenhum provedor de IA configurado. Adicione OPENROUTER_API_KEY ou ative Claude Code (CLAUDE_CODE_ENABLED=true) para continuar.",
        coding: {
          label: "Programação e tecnologia",
          hint: "Vibe Coder, Programador",
        },
        research: {
          label: "Pesquisa e análise",
          hint: "Pesquisador, Analista de dados",
        },
        writing: {
          label: "Escrita e edição",
          hint: "Escritor, Editor",
        },
        business: {
          label: "Negócios e estratégia",
          hint: "Consultor de negócios, Gerente de produto",
        },
        learning: {
          label: "Aprendizado e estudo",
          hint: "Tutor, Questionador socrático",
        },
        creative: {
          label: "Criação e histórias",
          hint: "Contador de histórias, Criativo",
        },
        health: {
          label: "Saúde e carreira",
          hint: "Saúde e bem-estar, Orientador de carreira",
        },
        controversial: {
          label: "Pensamento livre",
          hint: "Sem censura, Filósofo",
        },
        roleplay: {
          label: "Interpretação e personagens",
          hint: "Interpretação, Criador de personagens",
        },
      },
    },
    input: {
      placeholder: "Escreva uma mensagem...",
      imagePlaceholder: "Descreva a imagem que você quer criar...",
      audioPlaceholder: "Descreva o áudio ou a música que você quer criar...",
      noPermission: "Você não tem permissão para publicar aqui",
      keyboardShortcuts: {
        enter: "Enter",
        toSend: "para enviar",
        shiftEnter: "Shift+Enter",
        forNewLine: "para pular linha",
        ctrlV: "Ctrl+V",
        orPasteFiles: "ou cole arquivos",
      },
      speechInput: {
        transcribing: "Transcrevendo...",
      },
      attachments: {
        uploadFile: "Anexar arquivos",
        attachedFiles: "Arquivos anexados",
        addMore: "Adicionar mais",
      },
    },
    imageGen: {
      sizeSquare: "Quadrado (1024×1024)",
      sizeLandscape: "Horizontal (1792×1024)",
      sizePortrait: "Vertical (1024×1792)",
      qualityStandard: "Padrão",
      qualityHD: "HD",
    },
    audioGen: {
      durationShort: "Curto (~8 s)",
      durationMedium: "Médio (~15 s)",
      durationLong: "Longo (~30 s)",
    },
    voiceMode: {
      unconfiguredTitle: "Voz sem configuração",
      unconfiguredDescription:
        "Esta habilidade não oferece conversão de texto em fala.",
      callMode: "Modo de chamada",
      callModeDescription: "A IA vai responder por voz",
      tapToRecord: "Toque para gravar",
      recording: {
        paused: "Em pausa",
        resume: "Retomar",
        pause: "Pausar",
      },
      callOverlay: {
        listening: "Ouvindo...",
      },
      actions: {
        cancel: "Cancelar",
        toInput: "Voltar ao campo de mensagem",
        sendVoice: "Enviar áudio",
        retry: "Tentar de novo",
        download: "Baixar áudio",
        downloadHint: "Baixe o arquivo e anexe à sua próxima mensagem.",
      },
    },
    actions: {
      cancellingGeneration: "Cancelando...",
      stopGeneration: "Parar",
      sendMessage: "Enviar",
    },
    toolsButton: {
      title: "Ferramentas de IA",
      tools: "Ferramentas",
    },
  },
  chat: {
    category: "Chat",
    tags: {
      threads: "Conversas",
      folders: "Pastas",
      files: "Arquivos",
      messages: "Mensagens",
      characters: "Habilidades",
      memories: "Memórias",
      favorites: "Favoritos",
      credits: "Créditos",
      balance: "Saldo",
      permissions: "Permissões",
      hotkey: "Atalho de teclado",
      cli: "CLI",
      speech: "Fala",
      sharing: "Compartilhamento",
      settings: "Configurações",
    },
    config: {
      appName: "unbottled.ai",
      folders: {
        private: "Privado",
        shared: "Compartilhado",
        public: "Público",
        incognito: "Anônimo",
        background: "Segundo plano",
        remote: "Remoto",
      },
      foldersShort: {
        private: "Privado",
        shared: "Compartilhado",
        public: "Público",
        incognito: "Anônimo",
        background: "Segundo plano",
        remote: "Remoto",
      },
    },
    enums: {
      role: {
        user: "Usuário",
        assistant: "Assistente",
        system: "Sistema",
        tool: "Ferramenta",
        error: "Erro",
      },
      threadStatus: {
        active: "Ativo",
        archived: "Arquivado",
        deleted: "Excluído",
      },
      viewMode: {
        linear: "Linear",
        threaded: "Em árvore",
        flat: "Em lista",
        debug: "Depuração",
      },
    },
    components: {
      sidebar: {
        login: "Entrar",
        logout: "Sair",
        footer: {
          account: "Conta",
          profile: "Perfil",
          balance: "Saldo",
          buy: "Comprar",
          freeCreditsLeft: "Créditos grátis",
        },
      },
      credits: {
        credit: "{{count}} crédito",
        credits: "{{count}} créditos",
      },
      navigation: {
        subscription: "Assinatura e créditos",
        referral: "Programa de indicações",
        help: "Ajuda",
        about: "Sobre",
      },
      confirmations: {
        deleteMessage: "Quer excluir esta mensagem?",
      },
      welcomeTour: {
        authDialog: {
          title: "Acesse suas pastas privadas e compartilhadas",
          description:
            "Crie uma conta ou entre para acessar pastas privadas e compartilhadas. Suas conversas ficam sincronizadas entre dispositivos.",
          continueTour: "Continuar o tour",
          signUp: "Criar conta ou entrar",
        },
        buttons: {
          back: "Voltar",
          close: "Fechar",
          last: "Concluir",
          next: "Avançar",
          skip: "Pular",
        },
        welcome: {
          title: "Boas-vindas ao {{appName}}!",
          description:
            "Aqui, você conversa com {{modelCount}} modelos de IA, escolhe a filtragem de conteúdo e conta com uma plataforma que prioriza a privacidade e a liberdade de expressão.",
          subtitle: "Vamos mostrar como começar em um tour rápido.",
        },
        aiCompanion: {
          title: "Escolha sua IA para conversar",
          description:
            "Escolha entre {{modelCount}} modelos de IA, com opções populares, de código aberto e sem censura.",
          tip: "Clique para abrir a lista de modelos e escolher com quem conversar.",
        },
        rootFolders: {
          title: "Suas pastas de conversas",
          description:
            "Organize suas conversas em pastas com diferentes níveis de privacidade:",
          private: {
            name: "Privado",
            suffix: "(só você pode ver)",
          },
          incognito: {
            name: "Anônimo",
            suffix: "(sem salvar histórico)",
          },
          shared: {
            name: "Compartilhado",
            suffix: "(para colaborar com outras pessoas)",
          },
          public: {
            name: "Público",
            suffix: "(visível para todo mundo)",
          },
        },
        privateFolder: {
          name: "Privado",
          suffix: "Pasta",
          description:
            "Só você vê suas conversas privadas. Use essa pasta para assuntos delicados.",
        },
        incognitoFolder: {
          name: "Anônimo",
          suffix: "Pasta",
          description:
            "Converse sem guardar o histórico no servidor. As mensagens ficam no navegador até você apagá-las.",
          note: "Durante sessões anônimas, não guardamos dados nos nossos servidores. Por motivos técnicos, guardamos temporariamente as mídias geradas.",
        },
        sharedFolder: {
          name: "Compartilhado",
          suffix: "Pasta",
          description:
            "Compartilhe o acesso à pasta com as pessoas com quem você quer colaborar.",
        },
        publicFolder: {
          name: "Público",
          suffix: "Pasta",
          description:
            "Publique suas conversas com IA. Outras pessoas podem ler e criar ramificações a partir delas.",
          note: "Qualquer pessoa e os mecanismos de busca podem ver tudo na pasta Pública.",
        },
        newChatButton: {
          title: "Começar uma conversa",
          description:
            "Clique aqui para iniciar uma nova conversa em qualquer pasta.",
        },
        sidebarLogin: {
          title: "Entre para acessar mais recursos",
          description:
            "Crie uma conta grátis para usar pastas privadas e compartilhadas, sincronizar seu histórico entre dispositivos e permitir que a IA se lembre de informações sobre você.",
          tip: "Criar uma conta é grátis!",
        },
        subscriptionButton: {
          title: "Créditos e assinatura",
          description:
            "Assine por {{price}} por mês e receba {{credits}} créditos mensais. Contas grátis recebem {{freeCredits}} créditos por mês, ou {{freeCreditsMax}} com a newsletter.",
        },
        chatInput: {
          title: "Digite sua mensagem",
          description:
            "Escreva sua mensagem e pressione Enter ou clique em Enviar para conversar com a IA.",
          tip: "Use Shift+Enter para pular linha. Você também pode anexar arquivos e imagens.",
        },
        voiceInput: {
          title: "Entrada por voz",
          description: "Use o microfone para conversar com a IA:",
          options: {
            transcribe: "Transformar fala em texto",
            sendAudio: "Enviar áudio direto para a IA",
            pauseResume: "Pausar e retomar a gravação",
          },
        },
        callMode: {
          title: "Modo de chamada",
          description:
            "Ative o modo de chamada para conversar com a IA em tempo real, sem precisar usar as mãos.",
          tip: "Use quando estiver em movimento ou preferir falar em vez de digitar.",
        },
        complete: {
          title: "Tudo pronto!",
          description: "Você terminou o tour. Já pode conversar com a IA.",
          help: "Precisa de ajuda? Clique no ponto de interrogação na barra lateral.",
        },
        authUnlocked: {
          unlocked: "Pasta disponível!",
          privateDescription:
            "Sua pasta privada já está disponível. Só você vê as conversas que ficam nela.",
          privateNote:
            "Suas conversas privadas sincronizam automaticamente em todos os dispositivos.",
          sharedDescription:
            "Sua pasta compartilhada já está disponível. Convide outras pessoas para colaborar em conversas com a IA.",
          sharedNote:
            "Você escolhe quem pode acessar suas pastas e conversas compartilhadas.",
        },
      },
    },
    selector: {
      loading: "Carregando...",
      best: "Melhor opção",
      free: "GRÁTIS",
      creditsSingle: "1 crédito",
      creditsExact: "{{cost}} créditos",
      modelOnly: "Só o modelo",
      editModelSettings: "Editar configurações do modelo",
      editSettings: "Editar configurações",
      switchSkill: "Trocar de habilidade",
      editSkill: "Editar habilidade",
      delete: "Excluir",
      autoSelectedModel: "POR FILTROS",
      manualSelectedModel: "SELEÇÃO MANUAL",
      intelligence: "Inteligência",
      contentFilter: "Conteúdo",
      maxPrice: "Preço máximo",
      modelSelection: "Escolha do modelo",
      autoModeDescription:
        "O sistema escolhe o modelo que melhor atende aos seus filtros",
      manualModeDescription: "Escolha um modelo específico",
      autoMode: "Por filtros",
      manualMode: "Manual",
      allModelsCount: "Todos os {{count}} modelos",
      filteredModelsCount: "{{count}} modelos atendem aos filtros",
      showFiltered: "Mostrar modelos filtrados",
      showAllModels: "Mostrar todos os modelos",
      showLess: "Mostrar menos",
      showMore: "Mostrar mais {{remaining}}",
      showLegacyModels_one: "Mostrar {{count}} modelo legado",
      showLegacyModels_other: "Mostrar {{count}} modelos legados",
      noMatchingModels: "Nenhum modelo encontrado",
      noModelsWarning: "Nenhum modelo atende aos seus filtros",
      useOnce: "Usar uma vez",
      saveAsDefault: "Adicionar aos favoritos",
      deleteSetup: "Excluir configuração",
      content: "Buscar conteúdo...",
      characterSetup: "Configuração da habilidade",
      noResults: "Nenhum resultado",
      add: "Adicionar aos favoritos",
      added: "Adicionado",
      addNew: "Adicionar",
      searchSkills: "Buscar habilidades...",
      createCustom: "Criar personalizada",
      customizeSettings: "Personalizar configurações",
      requirements: {
        characterConflict: "Há conflito com os requisitos da habilidade",
        tooLow: "abaixo do mínimo",
        tooHigh: "acima do máximo",
        min: "mín.",
        max: "máx.",
      },
    },
    common: {
      newChat: "Nova conversa",
      privateChats: "Conversas privadas",
      search: "Buscar",
      delete: "Excluir",
      cancel: "Cancelar",
      save: "Salvar",
      edit: "Editar",
      settings: "Configurações",
      close: "Fechar",
      toggleSidebar: "Mostrar ou ocultar barra lateral",
      lightMode: "Modo claro",
      darkMode: "Modo escuro",
      searchPlaceholder: "Buscar...",
      searchThreadsPlaceholder: "Buscar conversas...",
      searchResults: "Resultados da busca",
      noChatsFound: "Nenhuma conversa encontrada",
      noThreadsFound: "Nenhuma conversa encontrada",
      enableTTSAutoplay: "Ativar leitura automática",
      disableTTSAutoplay: "Desativar leitura automática",
      selector: {
        country: "País",
        language: "Idioma",
      },
      copyButton: {
        copied: "Copiado!",
        copyToClipboard: "Copiar para a área de transferência",
        copyAsMarkdown: "Copiar como Markdown",
        copyAsText: "Copiar como texto",
      },
      assistantMessageActions: {
        cancelLoading: "Cancelar carregamento",
        stopAudio: "Parar áudio",
        playAudio: "Reproduzir áudio",
        answerAsAI: "Responder com um modelo de IA",
        deleteMessage: "Excluir mensagem",
      },
      characterSelector: {
        placeholder: "Selecionar habilidade",
        addNewLabel: "Criar habilidade personalizada",
        grouping: {
          bySource: "Por origem",
          byCategory: "Por categoria",
          sourceLabels: {
            builtIn: "Do sistema",
            my: "Minhas habilidades",
            community: "Comunidade",
          },
          sourceIcons: {
            builtIn: "sparkles",
            my: "user",
            community: "people",
          },
        },
        addDialog: {
          title: "Criar habilidade personalizada",
          fields: {
            name: {
              label: "Nome",
              placeholder: "Digite o nome da habilidade",
            },
            icon: {
              label: "Ícone (emoji)",
              placeholder: "😊",
            },
            description: {
              label: "Descrição",
              placeholder: "Breve descrição da habilidade",
            },
            systemPrompt: {
              label: "Prompt de sistema",
              placeholder: "Defina como a habilidade deve se comportar...",
            },
            category: {
              label: "Categoria",
            },
          },
          createCategory: "Criar categoria",
          cancel: "Cancelar",
          create: "Criar habilidade",
        },
        addCategoryDialog: {
          title: "Criar categoria",
          fields: {
            name: {
              label: "Nome da categoria",
              placeholder: "Digite o nome da categoria",
            },
            icon: {
              label: "Ícone (emoji)",
              placeholder: "📁",
            },
          },
          cancel: "Cancelar",
          create: "Criar categoria",
        },
      },
    },
    actions: {
      newChatInFolder: "Nova conversa na pasta",
      newFolder: "Nova pasta",
      deleteFolder: "Excluir pasta",
      deleteMessage: "Excluir mensagem",
      deleteThisMessage: "Excluir esta mensagem",
      searchEnabled: "Busca ativada",
      searchDisabled: "Busca desativada",
      answerAsAI: "Responder com um modelo de IA",
      retry: "Tentar de novo com outro modelo ou habilidade",
      branch: "Criar ramificação a partir daqui",
      editMessage: "Editar mensagem",
      stopAudio: "Parar reprodução do áudio",
      playAudio: "Reproduzir áudio",
      copyContent: "Copiar para a área de transferência",
    },
    dialogs: {
      searchAndCreate: "Buscar e criar",
      deleteChat: 'Excluir a conversa "{{title}}"?',
      deleteFolderConfirm:
        'Excluir a pasta "{{name}}" e mover as conversas ({{count}}) para Geral?',
    },
    views: {
      linearView: "Visualização linear (estilo ChatGPT)",
      threadedView: "Visualização em árvore (estilo Reddit ou Discord)",
      flatView: "Visualização em lista (estilo 4chan)",
      debugView: "Visualização de depuração (com prompts de sistema)",
    },

    screenshot: {
      capturing: "Capturando...",
      capture: "Capturar tela",
      failed: "Não foi possível capturar a tela",
      failedWithMessage: "Não foi possível capturar a tela: {{message}}",
      tryAgain: "Não foi possível capturar a tela. Tente de novo.",
      noMessages:
        "A área de mensagens não apareceu. Confira se a conversa tem mensagens.",
      quotaExceeded: "A captura de tela excede o limite de armazenamento.",
      canvasError: "Não foi possível converter a captura de tela em imagem.",
    },
    errors: {
      noResponse:
        "A solicitação terminou, mas a IA não enviou nenhuma resposta. Tente de novo.",
      noStream:
        "Não foi possível transmitir a resposta. Nenhum leitor de fluxo disponível.",
      saveFailed: "Não foi possível salvar a edição",
      branchFailed: "Não foi possível criar a ramificação",
      retryFailed: "Não foi possível tentar de novo",
      answerFailed: "Não foi possível responder",
      deleteFailed: "Não foi possível excluir",
    },
    errorTypes: {
      streamError: "Erro na transmissão",
    },
    hooks: {
      stt: {
        "endpoint-not-available":
          "O endpoint de transcrição de áudio está indisponível",
        "failed-to-start": "Não foi possível iniciar a gravação",
        "permission-denied":
          "O acesso ao microfone está bloqueado. Permita o uso do microfone nas configurações do navegador e recarregue a página.",
        "permission-denied-ios":
          "O microfone está bloqueado. Acesse Ajustes → Safari → Microfone e permita o acesso para este site.",
        "permission-denied-android":
          "O microfone está bloqueado. Toque no cadeado na barra de endereços → Configurações do site → Microfone → Permitir.",
        "permission-denied-mac":
          "O microfone está bloqueado. Abra Ajustes do Sistema → Privacidade e Segurança → Microfone e permita o acesso do navegador.",
        "permission-denied-windows":
          "O microfone está bloqueado. Abra Configurações → Privacidade → Microfone e confira se seu navegador tem permissão.",
        "no-microphone":
          "Nenhum microfone encontrado. Conecte um microfone ou fone com microfone e tente de novo.",
        "microphone-in-use":
          "Outro aplicativo está usando o microfone. Feche esse aplicativo e tente de novo.",
        "not-supported":
          "Seu navegador não oferece acesso ao microfone. Tente usar Chrome, Firefox ou Safari.",
        "transcription-failed": "Não foi possível transcrever o áudio",
        "audio-too-short":
          "A gravação ficou curta demais. Segure o botão do microfone, fale com clareza e tente de novo.",
      },
      tts: {
        "endpoint-not-available":
          "O endpoint de conversão de texto em fala está indisponível",
        "failed-to-play": "Não foi possível reproduzir o áudio",
        "conversion-failed": "Não foi possível converter o texto em fala",
        "failed-to-generate": "Não foi possível gerar o áudio",
      },
    },
    post: {
      title: "Chat",
      description: "Interface do chat",
    },
    models: {
      descriptions: {
        uncensoredLmV11:
          "Modelo próprio da Uncensored.ai, treinado com livros e documentos banidos da internet convencional. Os outros modelos desta categoria partem de modelos populares e removem as recusas, mantendo o treinamento e a visão de mundo originais. Este pode trazer opiniões políticas que fogem do consenso. Serve para discutir política e outros pontos de vista ou escrever ficção sombria e temas tabus sem suavizar cenas, dar sermão ou insistir na visão dominante. Aciona ferramentas, tem contexto de 32K e aceita só texto. É experimental e pouco indicado para código. Trata afirmações discutíveis com a mesma segurança que fatos estabelecidos, então confira as informações.",
        freedomgptLiberty:
          "Principal modelo sem censura da Age of AI e o chatbot de liberdade de expressão que deu início à categoria. Tem pesos abertos e foi ajustado para responder direto, sem sermão. É rápido, tem jogo de cintura e oferece 32K de contexto. O Qwen 3.6 Plus Uncensored se sai melhor com ferramentas, código e análises a fundo. Para explorar outra visão de mundo além de reduzir as recusas, escolha o UncensoredLM.",
        gabAiArya:
          "Assistente sem censura da Gab, que o apresenta como um modelo de direita, sem as restrições de conteúdo mais comuns. Tem boa capacidade de raciocínio, 131K de contexto, lê imagens e vídeos e aciona ferramentas. Escolha se quiser esse ponto de vista. O UncensoredLM também foi treinado com uma visão própria. Tem desempenho inferior em programação e a Gab não informa qual é o modelo-base.",
        gemini31ProPreviewCustomTools:
          "Versão de prévia do Gemini 3.1 Pro ajustada para chamar as ferramentas que você define antes de recorrer ao bash. Serve para agentes de programação e tarefas que combinam várias ferramentas. Tem 1M de contexto e aceita texto, imagem, vídeo e áudio. O Gemini 4 Argon é a opção Pro mais recente e custa quase o mesmo.",
        gemini31FlashImagePreview:
          "O Gemini 3.1 Flash Image, do Google, ainda está em prévia. Gera e edita imagens no chat e combina texto e imagens na mesma resposta. É o modelo de imagem mais barato do catálogo. Tem os filtros convencionais do Google, 64K de contexto e não aciona ferramentas. Para prompts complexos e texto mais legível nas imagens, o Nano Banana Pro custa mais e entrega resultados melhores. É um modelo legado. O Nano Banana 2.1 custa cerca de metade por imagem.",
        gemini31FlashLitePreview:
          "Modelo econômico do Google para tarefas em volume, ainda em prévia. Faz traduções, ordenação, extração e conversas rápidas com 1M de contexto. Aceita texto, imagem, vídeo e áudio. É rápido e barato, indicado para tarefas que exigem pouco raciocínio. Ainda custa menos que seu sucessor, o Gemini 3.5 Flash Lite.",
        gemini3Pro:
          "Google Gemini 3 Pro, modelo de IA multimodal com janela de contexto ampla e bom desempenho em tarefas de raciocínio.",
        gemini35Flash:
          "Modelo Flash do Google com programação e raciocínio próximos do nível Pro. Tem níveis de raciocínio ajustáveis, 1M de contexto e entrada de texto, imagem, vídeo e áudio. O Gemini 3.8 Flash é mais recente e custa cerca de metade.",
        gemini3Flash:
          "Primeiro Gemini 3 Flash do Google. Rápido e competente em programação e raciocínio no dia a dia. Tem 1M de contexto e aceita texto, imagem, vídeo e áudio. Ainda tem bom custo-benefício e é mais barato que o sucessor. O Gemini 3.8 Flash é a opção mais recente.",
        deepseekV32:
          "Modelo de pesos abertos da DeepSeek do fim de 2025. Usa atenção esparsa para reduzir o custo de tarefas com contexto longo. Tem 671B de parâmetros e arquitetura de mistura de especialistas. Bom para código e análise por um custo baixo. Só texto. O DeepSeek V4.1 Flash é mais recente e custa ainda menos.",
        deepseekV4Pro:
          "Principal modelo de pesos abertos da DeepSeek. Usa mistura de especialistas com 1,6 trilhão de parâmetros, 49B ativos e licença MIT. Resolve problemas complexos, escreve código, analisa repositórios inteiros e conduz tarefas de agente com várias etapas. Tem 1M de contexto, aciona ferramentas e aceita só texto. Custa uma fração do Claude Opus 5.5. Para tarefas rápidas e baratas do dia a dia, use o DeepSeek V4.1 Flash.",
        deepseekV4Flash:
          "Modelo Flash da DeepSeek com mistura de especialistas e 284B de parâmetros. Tem 1M de contexto, programa bem e responde rápido por um custo quase zero. Só texto. O sucessor, DeepSeek V4.1 Flash, custa o mesmo. Use esta edição se precisar desta versão específica.",
        gpt55:
          "Antigo modelo geral de ponta da OpenAI. Bom em raciocínio, programação e análise, com 1M de contexto e entrada de texto e imagem. Ainda dá conta dessas tarefas, mas custa caro. O GPT-6.1 Sol faz o mesmo por bem menos. Tem dificuldade para interpretar personagens.",
        gpt55Pro:
          "Variante Pro do GPT-5.5 com raciocínio estendido. Usa bem mais capacidade de processamento em problemas difíceis e decisões de alto impacto. É um dos modelos mais caros do catálogo. Vale o custo quando errar custa mais do que a mensagem. O GPT-6 Astra é mais recente e custa cerca de um terço.",
        gpt54Pro:
          "Variante Pro do GPT-5.4 que usa o máximo de processamento para raciocínio avançado, pesquisa e análises de alto impacto, com 1M de contexto. É lenta e está entre as mais caras do catálogo. O GPT-6 Astra cobre as mesmas tarefas por cerca de um terço do preço.",
        gpt54:
          "Modelo que trouxe a programação no nível do Codex à linha principal GPT. Tem 1M de contexto, aceita imagens e lida bem com documentos longos, código e análises. O GPT-6.1 Sol é mais recente, tem classificação superior e custa menos por mensagem.",
        gpt53Codex:
          "Especialista da OpenAI em agentes de programação, com 400K de contexto para sessões longas de desenvolvimento com ferramentas, refatoração e depuração. Manda bem no código, mas tem dificuldade em escrita criativa e interpretação de personagens. O GPT-6.1 Sol também programa, custa quase o mesmo e cobre mais tarefas.",
        gpt53Chat:
          "GPT-5.3 Chat, versão atualizada do modelo de conversa do ChatGPT. Dá respostas mais precisas e contextualizadas, com bem menos recusas e ressalvas desnecessárias.",
        gpt52Pro:
          "GPT-5.2 com raciocínio estendido para os problemas mais difíceis: pesquisa a fundo, matemática avançada e revisão cuidadosa de código. É lento e muito caro. O GPT-6 Astra é a opção Pro atual e custa bem menos da metade.",
        gpt52:
          "Modelo de uso profissional da OpenAI do fim de 2025. Dá conta de código, documentos longos e análise estruturada, com 400K de contexto e entrada de imagens. É confiável, mas perdeu a vantagem de preço. O GPT-6.1 Sol é mais recente e custa quase o mesmo.",
        gpt52_chat:
          "Variante rápida do GPT-5.2 no estilo ChatGPT. Responde em tom de conversa, sem passar muito tempo raciocinando, e tem 128K de contexto. Serve para conversar e escrever rascunhos. Tem menos contexto que as outras variantes, e o GPT-6.1 Terra já faz esse trabalho por cerca de metade do preço.",
        dolphin3_0_r1_mistral_24b:
          "Dolphin 3.0 R1 Mistral 24B, modelo de linguagem de grande porte sem censura, baseado no Mistral.",
        dolphinLlama3_70B:
          "Dolphin Llama 3 70B, modelo de linguagem de grande porte sem censura, baseado no Llama 3.",
        veniceUncensored:
          "Modelo sem censura da Venice, em uma edição própria do Dolphin Mistral 24B. Está entre os que menos recusam pedidos. Bom para ficção e conversas abertas sem censura. Lê imagens, tem 128K de contexto e custa pouco. O ajuste remove recusas e mantém a visão de mundo do Mistral em política e nas cenas mais sombrias. Se quiser outro ponto de vista, escolha o UncensoredLM. Para código e análise pesada, o Qwen 3.6 Plus Uncensored se sai melhor.",
        veniceUncensoredRoleplay:
          "Modelo de 24B da Venice ajustado para interpretar personagens sem recusar pedidos. Os personagens mantêm a voz ao longo de campanhas extensas, sem sermões no meio da trama. Lê imagens e tem 128K de contexto. O ajuste preserva a visão de mundo do modelo-base, então o UncensoredLM vai mais longe nos temas mais sombrios e tabus. Este se destaca em campanhas longas e aceita imagens. Use para contar histórias e deixe análise e código para outro modelo.",
        gemma4Uncensored:
          "Gemma 4 26B do Google, com mistura de especialistas, oferecido pela Venice em uma versão sem censura. É rápido, barato, lê imagens, aciona ferramentas e tem 256K de contexto. Responde a temas polêmicos com o mesmo enquadramento do Google, pois mantém o treinamento e a visão de mundo originais. Para raciocínio mais complexo sem recusas, o GLM 5.3 Flash Uncensored rende mais por um pouco mais.",
        qwen36PlusUncensored:
          "Modelo de raciocínio Qwen 3.6 Plus da Alibaba, sem recusas e oferecido pela Venice. Está entre os melhores modelos sem censura para programação e análise. Lê imagens, aciona ferramentas e tem 256K de contexto. Mantém o treinamento e a visão de mundo do Qwen. Para outra perspectiva política, o UncensoredLM tem visão própria. Custa mais que os modelos Flash. O GLM 5.3 Uncensored é outra opção para tarefas pesadas, com 1M de contexto e entrada apenas de texto.",
        glm47FlashHeretic:
          "Versão ablacionada do GLM 4.7 Flash. O ajuste remove as recusas, então o modelo responde direto, sem sermão. É rápido, custa centavos por mensagem, aciona ferramentas e serve para conversar sem censura e escrever ficção. Mantém o treinamento e a visão de mundo do GLM original. Tem dificuldade com análises a fundo. O GLM 5.3 Flash Uncensored é mais recente e raciocina melhor por um pouco mais.",
        glm53Abliterated:
          "GLM 5.3 completo, com recusas removidas dos pesos pela Abliteration.ai. Indicado para raciocínio avançado. Aciona ferramentas e tem 1M de contexto. Mantém o treinamento e a perspectiva do GLM original.",
        deepseekV41FlashAbliterated:
          "DeepSeek V4.1 Flash sem recusas da Abliteration.ai. Usa mistura de especialistas com 552B de parâmetros, resolve problemas complexos, lê imagens, aciona ferramentas e tem 1M de contexto. Preserva a perspectiva do DeepSeek original.",
        mimoV26FlashAbliterated:
          "MiMo V2.6 Flash da Xiaomi com ablação do comportamento de recusa. É rápido, lê imagens, aciona ferramentas e tem 1M de contexto. Dá conta de tarefas sem censura em volume. Prioriza velocidade em vez de profundidade e mantém a visão de mundo do modelo-base. Custa mais que o dobro do GLM 5.3 Flash Uncensored, que cobre tarefas parecidas.",
        glm53Uncensored:
          "GLM 5.3 completo, modelo de raciocínio da Z.AI com as recusas removidas. É a opção para tarefas pesadas sem censura: código, textos longos, análise e ferramentas, com 1M de contexto. Preserva a visão de mundo do GLM original, inclusive em política. Para opiniões políticas fora do consenso, use o UncensoredLM. Aceita só texto, é mais lento que os modelos Flash e ainda é experimental. Para o dia a dia, o GLM 5.3 Flash Uncensored é mais rápido e barato.",
        glm53FlashUncensored:
          "GLM 5.3 Flash da Z.AI com as recusas removidas. Usa mistura de especialistas com 320B de parâmetros. É rápido, barato, lê imagens, aciona ferramentas e tem 1M de contexto. Serve para tarefas sem censura no dia a dia. Mantém o treinamento e a visão de mundo do GLM original, inclusive em política. O UncensoredLM oferece outra perspectiva. Para problemas de raciocínio mais difíceis, use o GLM 5.3 Uncensored completo.",
        veniceLustifyV8:
          "Checkpoint SDXL ajustado para imagens adultas fotorrealistas, oferecido pela Venice.ai. Funciona sem censura, sem borrar imagens nem recusar pedidos. Está entre nossos modelos de imagem mais baratos. É especializado em corpos e pele. Use o Chroma para explorar mais estilos artísticos. Texto em imagens e cenas complexas não são o forte deste modelo.",
        veniceChroma:
          "Modelo de pesos abertos baseado no FLUX.1 schnell, retreinado para funcionar sem censura e oferecido pela Venice.ai. Aceita prompts longos e gera imagens em vários estilos, inclusive conteúdo explícito. Tem custo baixo por imagem. O Lustify v8 é mais especializado em nudez fotorrealista. Este modelo só recebe texto. Para editar uma imagem existente, use o Qwen Edit Uncensored.",
        veniceQwenEdit:
          "Editor de imagens sem censura, baseado no Qwen de edição de imagem da Alibaba e oferecido pela Venice.ai. Envie uma imagem de referência e descreva o que quer mudar: troque elementos, mude o estilo, experimente outras roupas ou refaça a cena. O modelo não borra imagens nem recusa pedidos. Custa mais que o Chroma e o Lustify v8, que só geram imagens a partir de texto.",
        veniceFireredImageEdit:
          "Editor de imagens por prompt, oferecido pela Venice.ai. Descreva o que quer mudar. Ele edita essa parte e preserva o restante. Está na categoria sem censura e não recusa pedidos. O Qwen Edit Uncensored tem indicação específica para conteúdo explícito. Os dois custam o mesmo. Em edições difíceis, vale testar ambos.",
        claudeOpus45:
          "Opus de novembro de 2025 da Anthropic. Era referência em programação e uso de agentes e foi o primeiro Opus com preço bem mais baixo. Escreve com cuidado, lida bem com código complexo e tem 200K de contexto. É cauteloso em temas polêmicos. O Claude Opus 5.5 é mais recente e mais barato.",
        claudeOpus46:
          "Opus de fevereiro de 2026 da Anthropic, o primeiro da linha com janela de contexto de 1M. Bom para sessões longas de programação com agentes, análise a fundo e escrita cuidadosa. Tem preço alto, filtros convencionais e cautela em temas polêmicos. O Claude Opus 5.5 é mais recente e mais barato.",
        claudeOpus47:
          "Opus de 2026 lançado entre as versões 4.6 e 4.8. Lida com problemas complexos, código e textos longos, com 1M de contexto. Custa caro e é cauteloso em temas polêmicos. O Claude Opus 5.5 é seu sucessor e custa menos por mensagem.",
        claudeOpus48:
          "Última versão do Opus 4. Projetado para tarefas longas com agentes, programação complexa e respostas extensas. Tem 1M de contexto e aceita imagens. Custa caro, usa filtros convencionais e é cauteloso em temas polêmicos. O Claude Opus 5.5 é mais recente e mais barato.",
        claudeSonnet46:
          "Sonnet da Anthropic do início de 2026. Melhora em relação ao 4.5 na programação, no uso de agentes e nas tarefas de escritório, com 1M de contexto. Usa filtros convencionais e é cauteloso em temas polêmicos. Seu sucessor, Claude Sonnet 5.5, custa menos por mensagem.",
        claudeHaiku45:
          "Modelo pequeno da Anthropic de outubro de 2025. É rápido, programa bem no dia a dia, lê imagens e tem 200K de contexto. Usa filtros convencionais e é cauteloso em temas polêmicos. O Claude Haiku 5.5 custa cerca de um décimo.",
        glm5_1:
          "Modelo de programação da Z.AI para trabalho de longa duração, anunciado como capaz de passar horas na mesma tarefa. Bom em planejamento, código e execuções de agentes em várias etapas. Tem 200K de contexto, aceita só texto e usa a categoria de conteúdo aberto. O GLM-5.3 é mais recente e custa uma fração do preço, mas fica um nível abaixo. Entre as opções abertas atuais, o Kimi K3 tem desempenho superior.",
        glm5: "Principal modelo de pesos abertos da Z.AI no início de 2026. Projetado para desenhar sistemas e conduzir tarefas longas com agentes. É forte em raciocínio e programação, tem 200K de contexto, aceita só texto e usa a categoria de conteúdo aberto. O GLM-5.3 é mais recente e bem mais barato, mas fica um nível abaixo em inteligência. O Kimi K3 é a opção aberta de maior desempenho.",
        glm5Turbo:
          "Versão mais rápida do GLM-5, ajustada para ciclos de agentes. Responde rápido, divide bem as tarefas em etapas e mantém a estabilidade em execuções longas. Serve para automações que usam muitas ferramentas. Tem 200K de contexto, aceita só texto e usa a categoria de conteúdo aberto. O GLM-5.3 faz tarefas parecidas por uma fração do preço.",
        glm46:
          "Lançamento da Z.AI de setembro de 2025 que elevou o contexto para 200K e melhorou em programação e uso de agentes. Ainda serve para várias tarefas nos dois idiomas. Aceita só texto e usa a categoria de conteúdo aberto. O GLM-5.3 é mais recente e mais barato.",
        glm47:
          "Lançamento da Z.AI de dezembro de 2025. Dá conta de várias tarefas em chinês e inglês e supera o 4.6 em código e raciocínio. Serve para conversar, analisar e rodar agentes. Tem 200K de contexto, aceita só texto e usa a categoria de conteúdo aberto. O GLM-5.3 é mais recente e custa cerca de um quarto do preço.",
        glm47Flash:
          "Versão pequena e rápida do GLM 4.7, entre os modelos mais baratos daqui. Serve para conversas rápidas, chamadas simples de ferramentas e tarefas de texto em volume, com 200K de contexto. Tem dificuldade com raciocínio complexo. O GLM-5.3 Flash é mais recente, mas custa cerca do dobro.",
        kimiK2:
          "Modelo de pesos abertos da Moonshot AI de julho de 2025. Usa uma mistura de especialistas com 1 trilhão de parâmetros e ganhou destaque em programação e uso de ferramentas por agentes. É rápido, tem 262K de contexto, aceita só texto e usa a categoria de conteúdo aberto. Não tem modo de raciocínio. O Kimi K3 é o modelo de ponta mais recente e custa cerca do dobro.",
        kimiK2_5:
          "Kimi da Moonshot de janeiro de 2026, multimodal desde o treinamento e com entrada de imagens. Dá conta de código com contexto longo, transforma capturas de tela em código e escreve ficção. Tem 262K de contexto e usa filtros da categoria de conteúdo aberto. O Kimi K3 é mais recente, mas custa cerca do dobro.",
        kimiK2_6:
          "Kimi K2.6 da Moonshot, voltado a sessões longas de programação, criação de interfaces a partir de prompts ou capturas de tela e execução de vários subagentes em paralelo. É rápido, raciocina bem, aceita imagens, tem 262K de contexto e usa a categoria de conteúdo aberto. O Kimi K3 é mais recente e custa mais.",
        claudeSonnet45:
          "Sonnet da Anthropic de setembro de 2025, conhecido pela programação e por sessões longas com agentes autônomos. Ainda escreve e programa bem, com 1M de contexto aqui. É cauteloso em temas polêmicos e fraco na interpretação de personagens. O Claude Sonnet 5.5 é mais recente e custa menos por mensagem.",
        claudeAgentSonnet:
          "Claude Agent Sonnet, agente de IA autônomo baseado no Claude Sonnet com o Agent SDK da Anthropic. Raciocina e executa ferramentas de forma independente.",
        claudeAgentHaiku:
          "Claude Agent Haiku, agente de IA autônomo baseado no Claude Haiku com o Agent SDK da Anthropic. Prioriza velocidade na execução de ferramentas.",
        claudeAgentOpus:
          "Claude Agent Opus, agente de IA autônomo de maior capacidade baseado no Claude Opus com o Agent SDK da Anthropic. Combina o nível mais alto de inteligência com execução de ferramentas.",
        grok4:
          "Principal modelo da xAI de julho de 2025. Sempre raciocina antes de responder, se sai bem em matemática, ciências e análise e usa filtros de conteúdo mais leves que a maioria dos modelos convencionais. É mais lento que os modelos de conversa simples. O Grok 4.7 é a versão atual e custa mais.",
        grok4Fast:
          "Antiga versão do Grok voltada à velocidade. A xAI encerrou a categoria Fast de baixo custo, então este nome hoje roda o Grok 4.3 pelo preço do Grok 4.3. Lê imagens, aciona ferramentas, tem 1M de contexto e adota uma política de conteúdo aberta. O Grok 4.7 é o sucessor e raciocina com bem mais profundidade por cerca do dobro do preço de saída. Para conversas rápidas e baratas, o MiniMax M3.1 Flash e o DeepSeek V4.1 Flash custam uma fração disso.",
        grok43:
          "Versão posterior do Grok 4, com raciocínio sempre ativo e 1M de contexto, voltada a tarefas com agentes e pesquisa aprofundada. Usa a categoria de conteúdo aberto, aciona ferramentas e lê imagens. Custa o mesmo que o Grok 4 e menos que o Grok 4.7, a opção mais recente.",
        grok420Beta:
          "Antigo modelo de ponta da xAI, com janela de contexto de 2M, chamadas de ferramentas por agentes e entrada de imagens. Serve para documentos enormes e sessões longas com agentes, com filtros da categoria de conteúdo aberto. O Grok 4.7 é mais recente, mas custa mais.",
        gpt5Pro:
          "GPT-5 com raciocínio estendido, lançado pela OpenAI em 2025 para as perguntas mais difíceis. É minucioso, mas lento e muito caro para um modelo de geração anterior. O GPT-6 Astra é a opção Pro atual e custa menos.",
        gpt5Codex:
          "GPT-5 Codex, modelo especializado da OpenAI para programação e tarefas técnicas avançadas.",
        gpt51Codex:
          "GPT-5.1 ajustado para agentes de programação no Codex da OpenAI. Sustenta ciclos longos de edição, execução e correção em repositórios reais, com 400K de contexto. Tem bom custo-benefício para código. É menos indicado para conversas abertas ou escrita. O GPT-6.1 Sol é mais recente e já o supera.",
        gpt51:
          "Atualização do GPT-5 lançada pela OpenAI em novembro de 2025. Tem tom mais próximo de uma conversa e raciocínio adaptativo, que dedica mais tempo às perguntas difíceis. Ainda é uma boa opção de uso geral, com 400K de contexto e entrada de imagens. O GPT-6.1 Sol é mais recente, raciocina melhor e custa um pouco mais por mensagem.",
        gpt5: "Principal modelo da OpenAI em agosto de 2025, o primeiro da linha a combinar respostas rápidas com raciocínio a fundo. Ainda lida bem com conversa, escrita e código, com 400K de contexto e entrada de imagens. O GPT-6.1 Sol é a opção atual da OpenAI, mais recente e com melhor desempenho por um pouco mais por mensagem.",
        gpt54Mini:
          "Versão menor do GPT-5.4. Raciocina, programa e aciona ferramentas por um preço mais baixo, com 400K de contexto e entrada de imagens. Serve para conversas em volume e tarefas de subagentes. O GPT-6 Luna é mais recente e custa bem menos por mensagem, mas prioriza velocidade.",
        gpt54Nano:
          "Menor versão do GPT-5.4 da OpenAI. Feita para classificação, extração de dados e chamadas rápidas de subagentes. É barata, rápida, aciona ferramentas e lê imagens. Tem dificuldade com análise a fundo. O GPT-6 Luna é a opção econômica mais recente e custa ainda menos.",
        gpt5Mini:
          "GPT-5 compacto para tarefas rápidas do dia a dia: respostas curtas, resumos e chamadas simples de ferramentas. Tem 400K de contexto, é barato e rápido, mas tem dificuldade com análise aprofundada. O GPT-6 Luna é mais recente e custa cerca de um terço.",
        gpt5Nano:
          "Menor GPT-5 da OpenAI e ainda um dos modelos mais baratos daqui. Serve para classificar, etiquetar e dar respostas curtas em volume. Para código ou análise a fundo, use outro modelo. O GPT-6 Luna é a opção econômica mais recente e custa um pouco mais.",
        gptOss120b:
          "Modelo de pesos abertos da OpenAI, com 117B de parâmetros no total, mistura de especialistas e licença Apache 2.0. Raciocina e programa bem por centavos, aciona ferramentas e tem 131K de contexto. Aceita só texto. Os filtros são mais leves que os da linha GPT-6 da OpenAI, mas ainda impõem restrições. O GLM-5.3 custa quase o mesmo e tem 1M de contexto.",
        kimiK2Thinking:
          "Versão de raciocínio do Kimi K2 de novembro de 2025. Foi feita para manter o raciocínio ao longo de centenas de chamadas encadeadas de ferramentas. Serve para pesquisar e conduzir tarefas com agentes em várias etapas por um preço baixo, na categoria de conteúdo aberto. Só aceita texto e é mais lenta que o K2 original. O Kimi K3 é a opção mais recente.",
        minimaxM27:
          "Modelo da MiniMax voltado a agentes para tarefas práticas: depuração, modelagem financeira, geração de documentos e execuções com vários agentes. Raciocina bem, custa pouco, tem 196K de contexto, aceita só texto e usa a categoria de conteúdo aberto. Seu sucessor, MiniMax M3.1 Flash, tem desempenho superior, é multimodal, oferece 1M de contexto e custa menos.",
        mimoV2Pro:
          "Principal modelo da linha MiMo V2 da Xiaomi. Feito para coordenar agentes e conduzir tarefas longas de engenharia com 1M de contexto. Tem bom raciocínio e programação por um preço baixo, aceita só texto e usa a categoria de conteúdo aberto. O MiMo V2.6 Pro é mais recente e um pouco mais barato.",
        glm45Air:
          "Versão leve do GLM 4.5. A mistura de especialistas tem 106B de parâmetros, com apenas 12B ativos, o que mantém as respostas rápidas e baratas. Serve para conversas e tarefas simples, com 128K de contexto e entrada só de texto. O raciocínio já ficou para trás. O GLM-5.3 Flash é mais recente e mais barato.",
        glm45v:
          "Modelo de visão da Z.AI baseado no GLM-4.5-Air, uma mistura de especialistas com 106B de parâmetros. Lê capturas de tela, gráficos e fotos, conversa e aciona ferramentas. Tem só 64K de contexto e raciocínio de geração anterior. O GLM-5.3 Flash é a opção mais recente e barata da Z.AI.",
        geminiFlash25Lite:
          "Gemini mais barato do Google em 2025. Custa centavos por mensagem, tem 1M de contexto e recebe texto, imagem, vídeo e áudio. Bom para etiquetar em volume, traduzir e dar respostas curtas. Tem dificuldade com raciocínio a fundo. O Gemini 3.5 Flash Lite é mais recente e custa quase quatro vezes mais.",
        geminiFlash25Flash:
          "Flash do Google de 2025 com raciocínio híbrido e orçamento de raciocínio ajustável. Tem 1M de contexto e recebe texto, imagem, vídeo e áudio. Ainda é uma opção barata e rápida para resumos e conversas do dia a dia. O Gemini 3.8 Flash é mais recente e raciocina melhor, mas custa cerca do dobro.",
        geminiFlash25Pro:
          "Modelo de raciocínio do Google de 2025, com 1M de contexto. Na época, se destacava em programação e análise de documentos longos. Hoje está uma geração atrás. O Gemini 4 Argon é a opção Pro atual e custa um pouco mais.",
        deepseekV31:
          "Modelo híbrido da DeepSeek de agosto de 2025. Alterna entre respostas rápidas e raciocínio passo a passo no mesmo modelo. Programa bem por um custo baixo, usa uma mistura de especialistas de pesos abertos com 671B de parâmetros e recebe só texto. O DeepSeek V4.1 Flash é mais recente e custa cerca de um terço.",
        deepseekR1:
          "Modelo de raciocínio de pesos abertos de janeiro de 2025. Mostrou que era possível expor o raciocínio com baixo custo. Ainda se sai bem em matemática e lógica, mas é lento, prolixo e evita assuntos políticos que a China considera sensíveis. O DeepSeek V4.1 Flash é mais recente e custa uma fração do preço.",
        qwen3235bFree:
          "Qwen3 235B de pesos abertos da Alibaba, com arquitetura de mistura de especialistas e 22B de parâmetros ativos. Raciocina e programa bem por um custo baixo, aciona ferramentas e tem 131K de contexto. Recebe só texto e está uma geração atrás. O Qwen 3.8 Flash é mais recente, lê imagens e custa quase o mesmo.",
        deepseekR1Distill:
          "Versão compacta do DeepSeek R1 destilada sobre o Qwen para raciocínio passo a passo a baixo custo. Recebe só texto e tem 32K de contexto. Nenhum provedor ainda oferece o modelo. Seu sucessor, DeepSeek V4.1 Flash, raciocina melhor, lê imagens, tem 1M de contexto e ainda custa quase nada.",
        qwen257b:
          "Modelo pequeno de pesos abertos da Alibaba, de 2024, com 7B de parâmetros. É barato e rápido para conversas simples, reescritas curtas e traduções básicas, com 32K de contexto. Pelos padrões atuais, deixa a desejar em programação e análise. O Qwen 3.8 Flash da Alibaba é mais recente e raciocina melhor por um pouco mais.",
        dallE3:
          "DALL-E 3, modelo da OpenAI que gera imagens detalhadas e de alta qualidade a partir de prompts de texto.",
        gptImage1:
          "GPT-Image-1, modelo rápido e econômico da OpenAI para gerar imagens.",
        fluxSchnell:
          "Flux Schnell, modelo da Black Forest Labs feito para gerar imagens com rapidez.",
        fluxPro:
          "Modelo da geração FLUX.1 da Black Forest Labs para gerar imagens a partir de texto. Entrega composições limpas, segue bem o prompt e gera rápido. Aceita só texto. O FLUX.2 Pro custa cerca de metade e aceita imagens de referência, então use este principalmente para prompts já ajustados a ele.",
        flux2Max:
          "Versão de ponta da família FLUX.2 da Black Forest Labs. Gera imagens a partir de texto ou edita imagens de referência, com o maior nível de detalhe e consistência da linha. Custa várias vezes o preço do FLUX.2 Pro. Reserve para imagens de destaque e edições difíceis com várias referências. Para o dia a dia, o FLUX.2 Pro dá conta da maioria das tarefas por menos. É um modelo legado. O FLUX.3 é mais nítido e barato por imagem.",
        flux2Klein4b:
          "FLUX.2 Klein 4B, modelo de imagem mais rápido e econômico da Black Forest Labs, feito para geração em volume. É um modelo legado. Seu sucessor é o FLUX.3 Klein.",
        riverflowV2Pro:
          "Riverflow V2 Pro, modelo de imagem de maior capacidade da Sourceful, com controle preciso e reprodução fiel de texto.",
        riverflowV2Fast:
          "Riverflow V2 Fast, modelo de imagem mais rápido da Sourceful, feito para uso em produção e tarefas que exigem respostas rápidas.",
        riverflowV2MaxPreview:
          "Riverflow V2 Max Preview, a prévia de maior capacidade da Sourceful. Gera imagens a partir de texto ou de outra imagem. A Sourceful desativou esta prévia. Use o Riverflow V2 Pro.",
        riverflowV2StandardPreview:
          "Riverflow V2 Standard Preview, prévia padrão da Sourceful. Supera a família Riverflow 1 e gera imagens a partir de texto ou de outra imagem. A Sourceful desativou esta prévia. Use o Riverflow V2 Pro.",
        riverflowV2FastPreview:
          "Riverflow V2 Fast Preview, prévia mais rápida e barata da Sourceful. Gera imagens a partir de texto ou de outra imagem. A Sourceful desativou esta prévia. Use o Riverflow V2 Fast.",
        flux2Flex:
          "FLUX.2 Flex, modelo de imagem da Black Forest Labs que se destaca em tipografia, texto complexo em imagens e edições com várias referências na mesma arquitetura.",
        flux2Pro:
          "Modelo FLUX.2 da Black Forest Labs para gerar e editar imagens. Aceita texto e imagens de referência, mantém personagens e produtos consistentes entre as imagens e lida bem com prompts longos. Tem preço intermediário. Está na categoria aberta, com filtros mais leves que o Imagen 4. Para conteúdo explícito, use Chroma ou Lustify v8. Passe para o FLUX.2 Max quando o nível de detalhe for decisivo.",
        gemini3ProImagePreview:
          "Gemini 3 Pro Image do Google, em prévia. É a versão mais capaz do Nano Banana. Segue melhor prompts complexos, escreve texto legível nas imagens e edita os arquivos que você envia. Usa filtros convencionais, não aciona ferramentas e tem 64K de contexto. Custa várias vezes o preço do Nano Banana. Reserve para trabalhos que exigem mais qualidade de imagem.",
        gpt5ImageMini:
          "GPT-5 Image Mini da OpenAI. Combina a linguagem do GPT-5 Mini com geração e edição de imagens no mesmo chat. Lê imagens e tem 400K de contexto. Usa filtros convencionais e não aciona ferramentas. Custa mais que o Nano Banana e quase o mesmo que o Nano Banana Pro. Compare os dois usando seu prompt. É um modelo legado. A OpenRouter o desativa em 1º de dezembro de 2026. Use o Nano Banana 2.1 no chat ou o GPT Image 2.6 Flare se quiser a qualidade da OpenAI.",
        gpt5Image:
          "GPT-5 combinado com o gerador de imagens da OpenAI. Converse e depois crie ou edite imagens no mesmo chat, com entrada de imagens. Dá para refinar o visual descrevendo o que você quer mudar. Não aciona ferramentas e custa caro por mensagem. O GPT-5 Image Mini é mais barato. Também vale comparar com o Nano Banana Pro.",
        gpt54Image2:
          "Raciocínio do GPT-5.4 com geração de imagens do GPT Image 2. No mesmo chat, dá para sair de uma análise ou de código e chegar à imagem final. Também lê imagens. Não aciona ferramentas e custa caro. O GPT-5 Image Mini custa bem menos. Nano Banana e Nano Banana Pro são outras opções atuais para imagens.",
        seedream45:
          "Modelo da ByteDance para gerar e editar imagens. É bom em retratos, mantém o mesmo tema ou personagem entre imagens e combina várias imagens em uma cena só. Tem preço intermediário, próximo do FLUX.2 Pro. A categoria aberta usa filtros mais leves que os modelos convencionais e restringe conteúdo explícito. Experimente quando o FLUX.2 Pro não chegar ao visual que você quer. É um modelo legado. Seu sucessor, Seedream 5.5, custa metade.",
        sdxl: "Stable Diffusion XL, modelo aberto da Stability AI para gerar imagens de alta qualidade.",
        cassetteMusic:
          "CassetteAI Music, geração rápida de música a partir de texto na Fal.ai, com trechos de até três minutos.",
        musicgenStereo:
          "Versão estéreo do MusicGen de código aberto da Meta. Gera música instrumental a partir de um prompt com gênero, clima e instrumentos. Não gera voz nem letra. É barato e serve para trilhas de fundo e loops. Para músicas com voz, use ElevenLabs Music ou Sonauto Song.",
        stableAudio:
          "Stable Audio, modelo da Stability AI para gerar trechos de música e áudio de alta qualidade.",
        udioV2:
          "Udio v2, geração de música com IA, vocais e qualidade de produção profissional.",
        modelsLabMusicGen:
          "Modelo próprio da ModelsLab para gerar música a partir de texto, com saída em MP3, WAV ou FLAC. Cria trilhas de fundo e jingles pelo prompt. Custa várias vezes o preço do Lyria 3 ou do MusicGen Stereo. O modelo-base não está documentado. Experimente o Lyria 3 primeiro para ter boa qualidade por menos.",
        modelsLabElevenlabsMusic:
          "Modelo de música da ElevenLabs. Cria faixas completas com voz e letra em vários idiomas ou versões instrumentais, conforme o seu prompt. Aplica filtros de conteúdo convencionais e está na faixa mais cara entre os modelos de música. Serve para músicas com acabamento de rádio. Para faixas completas com voz por menos, experimente o Sonauto Song.",
        modelsLabSonautoSong:
          "Gerador de músicas da Sonauto. Cria faixas completas com voz e letra em vários gêneros por um preço baixo. Usa a categoria aberta, com filtros mais leves que os da ElevenLabs. O nível de acabamento varia. Para mixagens mais limpas, ElevenLabs Music e Lyria 3 Pro Preview custam mais.",
        modelsLabLyria3:
          "Lyria 3 do Google. Gera faixas originais de cerca de 30 segundos a partir de um prompt de texto, com alta qualidade de produção. Tem um custo bem baixo para o que entrega. Aplica os filtros convencionais do Google. Para composições completas, use o Lyria 3 Pro Preview.",
        modelsLabCogVideoX:
          "CogVideoX, modelo da ModelsLab para criar clipes curtos a partir de texto.",
        modelsLabWanx:
          "Wanx, modelo da ModelsLab para gerar vídeos a partir de texto.",
        modelsLabWan22:
          "Wan 2.2 Ultra, modelo da ModelsLab para gerar vídeos de alta qualidade a partir de texto.",
        modelsLabWan21:
          "Wan 2.1 Ultra, modelo da ModelsLab para gerar vídeos a partir de texto com qualidade melhorada.",
        modelsLabWan25T2V:
          "Wan 2.5 T2V, modelo Wan 2.5 da ModelsLab para gerar vídeos a partir de texto.",
        modelsLabWan25I2V:
          "Wan 2.5 I2V, modelo Wan 2.5 da ModelsLab para gerar vídeos a partir de imagens.",
        modelsLabWan27T2V:
          "Modelo de vídeo Wan 2.7 da Alibaba. Gera clipes de até 10 segundos (15 pela ModelsLab) em até 1080p, com várias proporções, áudio nativo e opção de definir os quadros inicial e final. Tem preço intermediário por segundo e serve para vários tipos de cena. Para testar por menos, use o Seedance 1.5 Pro. Para mais realismo, use o Veo 3.1. É um modelo legado. O Wan 3.0 mantém o preço em 720p e gera clipes de até 30 segundos.",
        modelsLabWan26T2V:
          "Wan 2.6 T2V, modelo Wan 2.6 da ModelsLab para gerar vídeos a partir de texto.",
        modelsLabWan26I2V:
          "Wan 2.6 da Alibaba para gerar vídeos a partir de imagens. Envie o quadro inicial para animar a cena com áudio nativo. Gera clipes de 5 ou 10 segundos em 720p ou 1080p, na horizontal ou na vertical. Custa quase o mesmo por segundo que o Wan 2.7. Escolha o Wan 2.7 T2V se quiser definir o quadro final ou precisar de outras proporções.",
        modelsLabWan26I2VFlash:
          "Versão rápida do Wan 2.6 para gerar vídeo de uma imagem. Anima uma imagem em clipes de 5 ou 10 segundos a 720p ou 1080p, com menos espera. Custa o mesmo por segundo que o Wan 2.6 I2V padrão. Use quando precisar de rapidez. O áudio nativo só consta nas especificações do modelo padrão.",
        modelsLabSeedanceT2V:
          "Seedance T2V, modelo da BytePlus para gerar vídeos a partir de texto.",
        modelsLabSeedanceI2V:
          "Seedance I2V, modelo da BytePlus para gerar vídeos a partir de imagens.",
        modelsLabOmnihuman:
          "Omnihuman, modelo da BytePlus para gerar vídeos de pessoas.",
        modelsLabSeedance1ProI2V:
          "Seedance 1.0 Pro I2V, modelo profissional da BytePlus para gerar vídeos a partir de imagens.",
        modelsLabSeedance1ProFastI2V:
          "Seedance 1.0 Pro Fast I2V, modelo profissional rápido da BytePlus para gerar vídeos a partir de imagens.",
        modelsLabSeedance1ProFastT2V:
          "Seedance 1.0 Pro Fast T2V, modelo profissional rápido da BytePlus para gerar vídeos a partir de texto.",
        modelsLabOmnihuman15:
          "OmniHuman 1.5 da ByteDance. Anima uma pessoa a partir de uma única foto, seguindo uma faixa de áudio. Cria falas, canto e gestos, com foco em avatares e dublagem. Custa mais por segundo que a maioria dos modelos de vídeo intermediários. Para cenas sem alguém falando, use Kling 3.0 ou Wan 2.7.",
        modelsLabSeedance15Pro:
          "Seedance 1.5 Pro da ByteDance, oferecido pela nuvem BytePlus. Gera vídeo a partir de texto, com áudio nativo, de 480p a 1080p, na horizontal ou na vertical. Está entre os modelos mais baratos por clipe, e 480p custa metade de 720p. Serve para testar ideias e produzir em volume. O Seedance 2.0 oferece controle dos quadros, mais consistência e 4K.",
        modelsLabVeo2:
          "Veo 2, modelo do Google para gerar vídeos de alta qualidade pela ModelsLab.",
        modelsLabVeo3:
          "Veo 3, modelo de geração de vídeo mais recente do Google pela ModelsLab.",
        modelsLabVeo3Fast:
          "Veo 3 Fast, modelo rápido do Google para gerar vídeos pela ModelsLab.",
        modelsLabVeo3FastPreview:
          "Veo 3 Fast Preview, prévia do modelo rápido do Google para gerar vídeos pela ModelsLab.",
        modelsLabVeo31:
          "Principal modelo de vídeo do Google. Gera clipes de 4 a 8 segundos em até 4K com realismo cinematográfico, áudio nativo, diálogos, efeitos sonoros e controle dos quadros inicial e final. É o modelo de vídeo mais caro do catálogo. Reserve para as cenas finais e faça os rascunhos no Veo 3.1 Fast por uma fração do preço.",
        modelsLabVeo31Fast:
          "Versão rápida e mais barata do Veo 3.1 do Google. Mantém clipes de 4 a 8 segundos, áudio nativo, resolução de até 4K e controle dos quadros por cerca de um terço a metade do preço da versão completa. Perde um pouco de fidelidade nas cenas mais difíceis. Serve para a maioria dos trabalhos com Veo. O Veo 3.1 Lite custa ainda menos.",
        modelsLabKlingV21I2V:
          "Kling V2.1 I2V, versão 2.1 do modelo da Kling AI para gerar vídeos a partir de imagens.",
        modelsLabKlingV25TurboI2V:
          "Kling 2.5 Turbo para gerar vídeos a partir de imagens. Anima uma imagem em um clipe curto, com os movimentos expressivos do Kling e custo baixo por clipe. As especificações não listam áudio nativo. O Kling 3.0 adiciona som e cenas de até 15 segundos por um preço maior.",
        modelsLabKlingV25TurboT2V:
          "Kling 2.5 Turbo a partir de texto. Gera clipes de 5 ou 10 segundos em 16:9, 9:16 ou 1:1 e está entre as opções mais baratas por clipe. Entrega bom movimento pelo preço e não tem áudio nativo. Para som e clipes de até 15 segundos, use o Kling 3.0 T2V.",
        modelsLabKlingV2MasterT2V:
          "Kling V2 Master T2V, modelo de alta qualidade da Kling AI para gerar vídeos a partir de texto.",
        modelsLabKlingV2MasterI2V:
          "Kling V2 Master I2V, modelo de alta qualidade da Kling AI para gerar vídeos a partir de imagens.",
        modelsLabKlingV21MasterT2V:
          "Kling 2.1 Master, a versão premium da geração 2.1 do Kling. Gera clipes de 5 ou 10 segundos a partir de texto, com alta fidelidade visual. Está entre os modelos mais caros do catálogo. Custa cerca do triplo do Kling 3.0 T2V, que é mais recente e tem áudio nativo. Vale principalmente para prompts que já funcionam bem aqui.",
        modelsLabKlingV21MasterI2V:
          "Kling 2.1 Master para transformar uma imagem em um clipe de 5 ou 10 segundos com alta fidelidade visual. Está entre os modelos mais caros do catálogo. Custa cerca do triplo do Kling 3.0 mais recente, que também inclui áudio nativo. Escolha se o visual desta versão for exatamente o que você busca. O Kling V2.5 Turbo I2V é a alternativa econômica.",
        modelsLabKlingV16MultiI2V:
          "Kling V1.6 Multi I2V, versão 1.6 do modelo da Kling AI para gerar vídeo a partir de várias imagens.",
        modelsLabKling30T2V:
          "Kling 3.0 Pro da Kuaishou. Gera clipes de 3 a 15 segundos em 720p, com áudio nativo, controle dos quadros inicial e final e proporções 16:9, 9:16 ou 1:1. Produz movimentos convincentes por um preço intermediário. Para 1080p ou mais, use o Veo 3.1 Fast ou o Hailuo 3. O Kling 3.0 Std custa menos quando você parte de uma imagem.",
        modelsLabLtx2ProT2V:
          "LTX-2 Pro da Lightricks. Gera vídeos em 2K ou 4K a partir de texto, em clipes de cerca de 6 a 10 segundos. Tem preço intermediário para essa resolução e é uma opção mais barata para 4K que o Veo 3.1. As especificações não listam áudio nativo. Para som com 4K, use o Veo 3.1 Fast.",
        modelsLabLtx2ProI2V:
          "LTX 2 PRO I2V, modelo profissional da LTX para gerar vídeos a partir de imagens.",
        modelsLabLtx23ProI2V:
          "LTX 2.3 Pro da Lightricks para transformar uma imagem em um clipe de 6 a 10 segundos em 2K ou 4K. É mais recente que o LTX 2 Pro e custa um pouco mais. Serve para manter a nitidez de imagens de alta resolução em movimento. As especificações não listam áudio nativo.",
        modelsLabHailuo23T2V:
          "Hailuo 2.3 da MiniMax. Gera vídeo a partir de texto ou de uma imagem inicial e se destaca em movimentos expressivos, como dança e cenas de ação. Gera clipes de 6 ou 10 segundos em até 1080p e 16:9. Tem preço intermediário e não inclui áudio nativo. O Hailuo 3 adiciona som, 2K e controle de quadros por cerca do dobro do preço.",
        modelsLabHailuo02T2V:
          "Hailuo 02 T2V, modelo 02 da MiniMax para gerar vídeos a partir de texto.",
        modelsLabHailuo23I2V:
          "Hailuo 2.3 da MiniMax para gerar vídeos a partir de imagens. Anima uma imagem em um clipe de 6 ou 10 segundos com movimentos expressivos. Não tem áudio nativo. O Hailuo 2.3 Fast I2V faz o mesmo por cerca de metade do preço, com menos acabamento.",
        modelsLabHailuo23FastI2V:
          "Versão rápida e econômica do Hailuo 2.3 para transformar uma imagem em um clipe de 6 ou 10 segundos por cerca de metade do preço do Hailuo 2.3 I2V padrão. Serve para rascunhos e produção em volume. Entrega menos detalhes e não tem áudio nativo.",
        modelsLabHailuo02I2V:
          "Hailuo 02 I2V, modelo 02 da MiniMax para gerar vídeos a partir de imagens.",
        modelsLabHailuo02StartEnd:
          "Hailuo 02 Start/End, modelo da MiniMax para gerar vídeos com quadros inicial e final definidos.",
        modelsLabSora2:
          "Sora 2 da OpenAI. Produz clipes de 4, 8 ou 12 segundos em 720p, com física convincente, áudio e diálogos sincronizados. Neste endpoint, só aceita 16:9. Tem preço intermediário a alto. O Sora 2 Pro gera clipes das mesmas durações com mais detalhes por cerca do triplo do preço.",
        modelsLabSora2Pro:
          "Versão premium do Sora 2 da OpenAI. Gera clipes de 4, 8 ou 12 segundos em 720p com maior fidelidade e áudio sincronizado. Neste endpoint, só aceita 16:9. É um dos modelos de vídeo mais caros daqui. Reserve para cenas finais com acabamento. O Sora 2 serve para rascunhos por cerca de um terço do preço.",
        modelsLabGen4Aleph:
          "Aleph da Runway é voltado à edição de vídeo. Envie uma gravação para adicionar ou remover objetos, mudar o estilo, refazer a iluminação ou trocar o ângulo da câmera. Aceita várias proporções, inclusive formatos largos de cinema. Custa mais que a maioria dos geradores. Para criar um clipe a partir de um prompt, use Veo 3.1 Fast ou Kling 3.0.",
        modelsLabLipsync2:
          "lipsync-2 da Sync sincroniza os movimentos da boca de um vídeo existente com uma nova faixa de áudio. Serve para dublagem, locuções traduzidas e correção de diálogos. Edita a gravação que você envia. Para animar uma pessoa falando a partir de uma foto, use o Omnihuman 1.5.",
        modelsLabGrokT2V:
          "Grok Imagine da xAI para gerar vídeo a partir de texto. Cria clipes de 1 a 15 segundos em 480p ou 720p, com quadro inicial opcional. Tem preço intermediário, gera rápido e oferece mais liberdade. Usa a categoria aberta, com filtros mais leves que Veo ou Sora e restrições a conteúdo explícito. O Grok Imagine Video 1.5 adiciona 1080p. É um modelo legado. O Grok Imagine Video 1.5 Lite custa menos da metade.",
        modelsLabGrokI2V:
          "Grok Imagine da xAI para gerar vídeo a partir de imagens. Anima uma imagem em um clipe de até 15 segundos em HD. Custa um pouco menos que o Grok T2V e serve para animações rápidas. Para resolução maior, use o Grok Imagine Video 1.5. É um modelo legado. O Grok Imagine Video 1.5 Lite anima imagens por menos.",
        klingV30Std:
          "Versão padrão do Kling 3.0 da Kuaishou. Gera os mesmos clipes de 3 a 15 segundos em 720p, com áudio nativo e controle dos quadros do Kling 3.0 T2V, a versão Pro. É a opção mais barata do Kling 3 quando você parte de uma imagem. Para prompts só de texto, o Kling 3.0 T2V costuma custar menos.",
        klingVideoO1:
          "Modelo multimodal do Kling que gera e edita clipes a partir de referências no mesmo lugar. Faz vídeos de 5 ou 10 segundos em 720p, com áudio nativo e controle dos quadros inicial e final. Tem preço intermediário. Use quando precisar de referências. Para gerar vídeo só a partir de texto, o Kling 3.0 T2V custa menos.",
        veo31Lite:
          "Versão econômica do Veo 3.1 do Google. Gera clipes de 4 a 8 segundos em 720p ou 1080p, com áudio nativo e controle dos quadros inicial e final. É a opção mais barata do Veo, com limite de 1080p. Serve para produzir clipes para redes sociais em volume. Para mais qualidade, use o Veo 3.1 Fast.",
        seedance2:
          "Seedance 2.0 da ByteDance. Gera clipes de 4 a 15 segundos, de 480p a 4K, com áudio nativo, quadros inicial e final e referências para manter os personagens consistentes. Está na faixa de preço mais alta. Serve para contar histórias com personagens recorrentes. O Seedance 2.0 Fast é mais barato para rascunhos em até 720p.",
        seedance2Fast:
          "Versão mais rápida e barata do Seedance 2.0 da ByteDance. Gera clipes de até 15 segundos com áudio nativo e controle de quadros, em até 720p. Custa cerca de 60% do preço da versão completa. Serve para rascunhos e clipes para redes sociais. Use o Seedance 2.0 completo quando precisar de 1080p ou 4K.",
        happyhorse11:
          "Segunda versão do modelo de vídeo HappyHorse da Alibaba. Gera clipes de 3 a 15 segundos em 720p ou 1080p a partir de texto, imagens ou imagens de referência. Este endpoint não oferece áudio nativo. Custa o mesmo que HappyHorse 1.0 em 720p e menos em 1080p. Segundo a Alibaba, também melhora o movimento e a consistência, por isso é a opção padrão entre os dois. Tem custo intermediário.",
        happyhorse10:
          "Primeira versão do modelo de vídeo HappyHorse da Alibaba. Gera clipes de 3 a 15 segundos em 720p ou 1080p a partir de texto, imagens ou imagens de referência. Este endpoint não oferece áudio nativo. Custa o mesmo que HappyHorse 1.1 em 720p e mais em 1080p. A versão nova costuma valer mais a pena. Use esta para prompts já ajustados à 1.0.",
        modelsLabGen4T2ITurbo:
          "Versão mais rápida e barata do modelo de imagem Gen-4 da Runway. Gera imagens a partir de texto por menos de um terço do preço do Gen4 Image. Serve para testar ideias e explorar o visual de cinema da Runway. Para editar a partir de imagens de referência, use FLUX.2 Pro ou Seedream 4.5.",
        modelsLabGen4Image:
          "Modelo de imagem Gen-4 da Runway, conhecido pelo visual de cena de cinema. Gera imagens a partir de texto. Está entre as opções mais caras de imagem do catálogo, então reserve para quando quiser a estética da Runway. Para testar por menos, comece com o Gen4 T2I Turbo. Para editar a partir de uma imagem de referência, use o FLUX.2 Pro.",
        modelsLabWan27T2I:
          "Modelo de imagem Wan 2.7 da Alibaba, da mesma família dos modelos de vídeo Wan. Gera imagens a partir de texto, na faixa mais baixa dos preços intermediários. Serve para ilustrações e cenas variadas. Para editar a partir de uma imagem de referência, use Qwen Image 3 ou Seedream 4.5.",
        modelsLabGrokT2I:
          "Gerador de imagens Grok Imagine da xAI. Cria imagens a partir de texto por um custo baixo. Está na categoria aberta, com filtros mais leves que o Imagen 4 e restrições a conteúdo explícito. Serve para imagens rápidas e marcantes. Para editar com referências em um modelo mais recente, o Grok Imagine Image 2.0 custa um pouco mais.",
        modelsLabZImageBase:
          "Versão completa, sem destilação, do Z-Image, modelo de imagem de pesos abertos do laboratório Tongyi da Alibaba. Está entre as opções mais baratas do catálogo. Gera imagens com mais variedade que o Z Image Turbo, mas leva mais tempo por imagem. Serve para experimentar e gerar em volume. Para dar acabamento à arte final, use o FLUX.2 Pro.",
        modelsLabZImageTurbo:
          "Versão destilada e rápida do Z-Image, modelo de pesos abertos do laboratório Tongyi da Alibaba. Gera imagens em poucos passos e está na faixa mais barata do catálogo. Entrega bom fotorrealismo e texto legível pelo preço. Tem menos variedade que o Z Image Base e fica atrás do FLUX.2 Pro em prompts difíceis.",
        modelsLabFlux2MaxT2I:
          "Flux 2 Max T2I, modelo Flux 2 Max da Black Forest Labs para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabFluxPro11Ultra:
          "Modo de alta resolução do Flux Pro 1.1, feito para imagens de cerca de 4 megapixels. Aceita só texto e está entre as opções mais caras de imagem. Use para gerar imagens grandes e prontas para impressão. Para editar ou trabalhar com várias referências, o FLUX.2 Pro é mais barato e flexível.",
        modelsLabFluxPro11:
          "Flux Pro 1.1, modelo da Black Forest Labs para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabFlux2ProT2I:
          "Flux 2 Pro T2I, modelo Flux 2 Pro da Black Forest Labs para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabFlux2DevT2I:
          "Flux 2 Dev T2I, modelo Flux 2 Dev da Black Forest Labs para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabFluxT2I:
          "Flux T2I, modelo Flux da Black Forest Labs para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabSeedream45T2I:
          "Seedream 4.5 T2I, modelo Seedream 4.5 da ByteDance para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabSeedream40T2I:
          "Seedream 4.0 T2I, modelo Seedream 4.0 da ByteDance para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabSeedreamT2I:
          "Seedream T2I, modelo Seedream da ByteDance para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabImagen4Ultra:
          "Versão de ponta do Imagen 4 do Google. Segue os prompts com a maior precisão da linha e gera texto legível nas imagens. Aplica todos os filtros convencionais do Google. Custa cerca do triplo do Imagen 4 Fast, então reserve para imagens finais. Para menos restrições, use o FLUX.2 Pro. Para conteúdo explícito, use o Chroma.",
        modelsLabImagen4:
          "Imagen 4 padrão do Google. Oferece detalhes fotorrealistas, boa tipografia e segue bem os prompts por um preço intermediário. Aplica os filtros do Google e pode recusar pedidos mais ousados. O Imagen 4 Fast custa cerca de metade e serve para rascunhos. Use o Imagen 4 Ultra para o acabamento.",
        modelsLabImagen4Fast:
          "Versão rápida do Imagen 4 do Google. É o Imagen mais barato, gera rápido e serve para rascunhos e lotes grandes. Entrega menos detalhes e segue os prompts com menos precisão que o Imagen 4 e o Ultra. Tem filtros convencionais. Para produzir em volume gastando menos e com filtros mais leves, teste o Z Image Turbo.",
        modelsLabImagen3:
          "Imagen 3, modelo do Google para gerar imagens a partir de texto pela ModelsLab.",
        modelsLabNanoBananaPro:
          "Nano Banana Pro, geração de imagens de alta qualidade pela ModelsLab.",
        modelsLabNanoBanana: "Nano Banana, geração de imagens pela ModelsLab.",
        modelsLabQwenT2I:
          "Modelo Qwen da Alibaba para gerar imagens a partir de texto. A linha Qwen de imagem se destaca pelo texto legível, inclusive em caracteres chineses. Serve para cartazes, placas e mockups. Está na faixa mais barata do catálogo e recebe só texto. Para editar imagens, use o Qwen Image 3.",
        modelsLabRealtimeT2I:
          "Endpoint em tempo real da ModelsLab, ajustado para entregar imagens rápidas ao menor preço do catálogo. Use para testar ideias, fazer miniaturas e experimentar prompts antes de gastar com FLUX.2 Pro ou Imagen 4. Para arte final ou cenas complexas, escolha outro modelo.",
        claudeSonnet5:
          "Primeiro Sonnet 5 da Anthropic. Equilibra programação, uso de agentes e análise, com 1M de contexto e entrada de imagens. Aplica filtros convencionais, é cauteloso em temas polêmicos e tem dificuldade para interpretar personagens. O Claude Sonnet 5.5 é mais recente e custa o mesmo.",
        claudeOpus5:
          "Primeiro Opus 5 da Anthropic, voltado às tarefas mais difíceis de agentes e análise. Tem 1M de contexto e aceita imagens. Tem preço alto, filtros convencionais e cautela em temas polêmicos. O Claude Opus 5.5 é mais recente e mais barato.",
        claudeOpus5Fast:
          "Claude Opus 5 Fast, variante do Claude Opus 5 para processar muitas solicitações com baixa latência. Tem contexto de 1M de tokens.",
        claudeFable5:
          "Primeiro Fable da Anthropic, modelo de ponta em raciocínio para sínteses aprofundadas, criação e planejamento de longo prazo. Tem 1M de contexto e aceita imagens. Está entre os modelos mais caros e aplica filtros convencionais. O Claude Fable 5.2 é mais recente e barato. Para código, use o Claude Opus 5.5.",
        grok45:
          "Grok 4.5 da xAI, modelo de raciocínio que se sai bem em análise e código. Lê imagens e tem 500K de contexto, com a política de conteúdo aberta do Grok. O Grok 4.7 é mais recente e custa o mesmo. Use esta opção se precisar da versão exata.",
        grok46:
          "O Grok 4.6 melhora o raciocínio e a programação em relação ao 4.5. Aceita imagens, tem 500K de contexto e aplica os filtros mais leves da xAI. Ainda é competente entre modelos com filtros leves. O Grok 4.7 é seu sucessor e custa o mesmo.",
        gpt56Luna:
          "Versão rápida e barata da linha GPT-5.6 da OpenAI. Serve para conversas e tarefas curtas, com 1M de contexto e entrada de imagens. Tem dificuldade com análise a fundo. Seu sucessor, GPT-6 Luna, custa cerca de metade.",
        gpt56LunaPro:
          "Luna com melhorias em programação e na capacidade de seguir instruções, pelo mesmo preço baixo do Luna comum. Serve para ajudar com código e tarefas estruturadas, com 1M de contexto. O GPT-6 Luna é mais recente e custa cerca de metade.",
        gpt56Terra:
          "Versão intermediária da linha GPT-5.6 da OpenAI. Dá conta de código, análise e conversa, com 1M de contexto e entrada de imagens. Tem dificuldade para interpretar personagens. Seu sucessor, GPT-6.1 Terra, custa cerca de metade.",
        gpt56TerraPro:
          "Terra com raciocínio mais profundo para tarefas de análise. Tem 1M de contexto e custa o mesmo que o Terra comum. Tem dificuldade para interpretar personagens. O GPT-6.1 Terra é mais recente e custa cerca de metade. Para raciocínio mais aprofundado, use o GPT-6.1 Sol.",
        gpt56Sol:
          "Versão de ponta da linha GPT-5.6 da OpenAI. Faz raciocínio complexo, código, escrita e análise, com 1M de contexto e entrada de imagens. Tem preço alto e filtros convencionais. O GPT-6.1 Sol é mais recente e custa cerca de metade.",
        gpt56SolPro:
          "Sol com esforço extra de raciocínio para problemas difíceis. Tem 1M de contexto e custa o mesmo que o Sol comum. Usa filtros convencionais e tem dificuldade para interpretar personagens. O GPT-6.1 Sol é mais recente e custa metade. Para a maior profundidade, use o GPT-6 Astra.",
        gemini36Flash:
          "Gemini 3.6 Flash do Google. É rápido, programa bem e tem 1M de contexto, com entrada de texto, imagem, vídeo e áudio. Ainda tem bom custo-benefício no dia a dia. O Gemini 3.8 Flash é mais recente e custa só um pouco mais.",
        gemini35FlashLite:
          "Gemini mais leve do Google. Aceita texto, imagem, vídeo e áudio, aciona ferramentas e tem 1M de contexto. Serve para tarefas simples em volume, como resumos, classificação e respostas rápidas. Usa filtros convencionais e tem raciocínio limitado. Tem preço alto para um modelo leve. GPT-6 Luna e Claude Haiku 5.5 custam menos.",
        gemini37Flash:
          "O Gemini 3.7 Flash melhorou o raciocínio e a análise da linha Flash. Tem 1M de contexto e aceita texto, imagem, vídeo e áudio. Serve para o dia a dia por um preço justo. Seu sucessor, Gemini 3.8 Flash, custa só um pouco mais.",
        kimiK3:
          "Kimi K3 da Moonshot AI, modelo de ponta para código, análise, escrita criativa e execuções longas com agentes. Lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Os filtros são mais leves que os dos laboratórios dos EUA. O Kimi K3.1 Pro é mais recente, tem desempenho superior e custa quase o dobro.",
        glm52:
          "GLM-5.2 da Z.AI. Dá conta de raciocínio avançado com inferência rápida e 1M de contexto. Programa e analisa bem entradas longas de texto e usa a categoria de conteúdo aberto. O GLM-5.3 é mais recente e custa cerca de um terço.",
        minimaxM3:
          "Antigo modelo de ponta da MiniMax. Programa, raciocina e analisa bem, lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Os filtros são mais leves que os dos laboratórios mais conhecidos. Seu sucessor, MiniMax M3.1 Flash, tem desempenho superior com agentes e código por metade do preço ou menos.",
        qwen37Flash:
          "Modelo Flash econômico da Alibaba, entre os mais baratos do catálogo. Tem 1M de contexto, recebe texto, imagem e vídeo e aciona ferramentas. Serve para tarefas em volume e conversas rápidas. Tem dificuldade com raciocínio complexo. O Qwen 3.8 Flash é mais recente e raciocina melhor, mas custa várias vezes mais.",
        qwen38Max:
          "Modelo Qwen de ponta da Alibaba. Tem raciocínio, programação e análise de ponta, lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Os filtros são mais leves que os dos laboratórios dos EUA. É caro para um modelo aberto. Se você só precisa de texto, o DeepSeek V4 Pro chega ao mesmo nível por bem menos da metade.",
        mimoV25:
          "MiMo V2.5 da Xiaomi. É rápido, programa bem, tem 1M de contexto e recebe texto, imagem, vídeo e áudio. Usa a categoria de conteúdo aberto. O MiMo V2.6 Flash é mais recente e custa menos de um terço.",
        mimoV25Pro:
          "MiMo V2.5 Pro da Xiaomi. Resolve problemas complexos e escreve código por um preço baixo, com 1M de contexto. Recebe só texto e usa a categoria de conteúdo aberto. Ainda custa menos que seu sucessor, o MiMo V2.6 Pro.",
        metaMuseSpark12:
          "Muse Spark 1.2 da Meta, modelo de raciocínio multimodal que lê texto, imagens e vídeo, com 1M de contexto. Analisa bem informações de vários formatos e usa a categoria de conteúdo aberto. Não tem indicação para programação. Meta Muse Spark 1.3 é mais recente e custa o mesmo.",
        mistralMedium35:
          "Medium 3.5, modelo intermediário do laboratório francês Mistral AI. Programa, faz análises e aceita imagens, com 262K de contexto e filtros convencionais. O Mistral Large 4 é mais recente e custa menos da metade.",
        claudeOpus55:
          "Claude de ponta da Anthropic para tarefas pesadas do dia a dia. Lida com código difícil, execuções longas com agentes e análises que exigem cuidado. Também escreve bem, lê imagens, aciona ferramentas e tem 1M de contexto. Tem preço alto e filtros convencionais, recusa pedidos ousados e não se sai bem ao interpretar personagens. O Claude Sonnet 5.5 cobre a maioria das tarefas diárias por metade do preço.",
        claudeSonnet55:
          "Claude de uso geral da Anthropic. Programa, conduz tarefas com agentes, analisa e escreve bem por metade do preço do Opus 5.5. Lê imagens, aciona ferramentas e tem 1M de contexto. Os filtros convencionais limitam a interpretação de personagens e discussões polêmicas. Custa o mesmo que GPT-6.1 Sol e Gemini 4 Argon, seus concorrentes diretos.",
        claudeHaiku55:
          "Claude mais rápido e barato da Anthropic. Conversa, ajuda com código simples, lê imagens e aciona ferramentas, com 1M de contexto e custo de centavos por mensagem. Tem filtros convencionais e dificuldade com interpretação de personagens e temas mais ousados. Custa o mesmo que o GPT-6 Luna. Para tarefas que exigem mais profundidade, use o Claude Sonnet 5.5.",
        claudeFable51:
          "Fable 5.1 da Anthropic, modelo de ponta em raciocínio para sínteses aprofundadas, planejamento de longo prazo e escrita cuidadosa, com 1M de contexto. Tem preço alto, usa filtros convencionais, é cauteloso em temas polêmicos e tem dificuldade para interpretar personagens. Seu sucessor, Claude Fable 5.2, custa menos. Para código, o Claude Opus 5.5 é mais adequado.",
        claudeFable52:
          "Modelo de ponta em raciocínio da Anthropic e o Claude mais caro. Serve para sínteses aprofundadas, pesquisa, planejamento de longo prazo e escrita. Lê imagens, aciona ferramentas e tem 1M de contexto. Custa cerca do dobro do Opus 5.5 e usa filtros convencionais. Para código, o Claude Opus 5.5 compensa mais.",
        gpt6Astra:
          "O modelo de ponta anterior da linha Astra aceita texto, imagens e ferramentas. Seu sucessor é o GPT-6.2 Astra.",
        gpt6AstraPro:
          "GPT-6 Astra Pro, versão do GPT-6 Astra com raciocínio estendido. É mais lenta e minuciosa, com 1,05 milhão de tokens de contexto.",
        gpt61Sol:
          "A versão anterior do Sol aceita texto, imagens e ferramentas. Seu sucessor é o GPT-6.2 Sol.",
        gpt61SolPro:
          "GPT-6.1 Sol Pro, versão do GPT-6.1 Sol com raciocínio estendido para análise e código complexos. Tem 1,05 milhão de tokens de contexto.",
        gpt61Terra:
          "Versão intermediária da OpenAI. Faz código, análise e conversa no dia a dia, lê imagens, aciona ferramentas e tem 1M de contexto. Custa metade do GPT-6.1 Sol. Usa filtros convencionais e tem dificuldade para interpretar personagens. Se você preferir filtros mais leves, o DeepSeek V4 Pro alcança um nível superior por menos.",
        gpt61TerraPro:
          "GPT-6.1 Terra Pro, versão do GPT-6.1 Terra com raciocínio mais profundo para tarefas de análise. Tem 1,05 milhão de tokens de contexto.",
        gpt6Luna:
          "GPT-6 leve da OpenAI. Dá respostas rápidas por centavos, lê imagens, aciona ferramentas e tem 1M de contexto. Serve para perguntas rápidas e tarefas simples. Para raciocínio complexo ou interpretação de personagens, use outro modelo. Custa o mesmo que Claude Haiku 5.5. O DeepSeek V4.1 Flash é ainda mais barato e tem filtros mais leves.",
        gpt6LunaPro:
          "GPT-6 Luna Pro, versão do GPT-6 Luna com raciocínio extra. Melhora em código e ao seguir instruções pelo mesmo preço baixo. Tem 1,05 milhão de tokens de contexto.",
        gemini4Argon:
          "Principal Gemini do Google. Recebe texto, imagem, vídeo e áudio e tem desempenho de ponta em raciocínio, código e análise. Aciona ferramentas e tem 1M de contexto. Serve para analisar gravações, vídeos ou muitas capturas de tela. Usa filtros convencionais. Custa o mesmo que Claude Sonnet 5.5 e GPT-6.1 Sol. O Gemini 4 Carbon vai mais fundo nas tarefas difíceis. O Gemini 4 Hydrogen é mais rápido e custa um quarto a menos.",
        gemini38Flash:
          "Flash atual do Google. É rápido, faz código e análise, recebe texto, imagem, vídeo e áudio, aciona ferramentas e tem 1M de contexto. Aplica filtros convencionais. Tem preço intermediário, bem abaixo da metade do Gemini 4 Argon, mas bem acima de modelos abertos rápidos como o Qwen 3.8 Flash. O Gemini 4 Hydrogen é bem mais capaz e rápido por quase o dobro do preço.",
        grok47:
          "Grok mais recente da xAI. Raciocina e programa bem, lê imagens, aciona ferramentas e tem 500K de contexto, metade do que a maioria dos modelos de ponta oferece. A política de conteúdo aberta permite responder a mais pedidos que os laboratórios convencionais, embora ainda haja restrições. Custa o mesmo que o Qwen 3.8 Max. A xAI encerrou a opção Fast barata. Para conversar rápido, com filtros leves e baixo custo, use MiniMax M3.1 Flash ou Meta Muse Ember.",
        kimiK31Pro:
          "Kimi de maior capacidade da Moonshot AI. Tem desempenho de ponta em raciocínio, programação, escrita criativa e execuções longas com agentes. Lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Usa filtros mais leves que os laboratórios dos EUA. Custa o mesmo que Claude Sonnet 5.5. O Kimi K3 chega perto por pouco mais da metade do preço.",
        gpt62Sol:
          "Sol lê textos e imagens, escreve código e aciona ferramentas.",
        gpt62Astra:
          "Astra resolve problemas complexos de engenharia e análise com texto, imagens e ferramentas.",
        superGemma426b:
          "Gemma 4 ajustado por Jiunsong. Lê uma imagem junto com o texto e pode acionar ferramentas.",
        deepseekV41FlashCsf:
          "DeepSeek V4.1 Flash ablacionado por jcartu, com entrada de texto, raciocínio e chamadas de ferramentas.",
        maiImage27:
          "O modelo da Microsoft para gerar imagens a partir de texto produz imagens em 1K neste endpoint.",
        maiImage27Flash:
          "A variante mais rápida do MAI Image 2.7 gera imagens em 1K a partir de texto.",
        qwen4Max:
          "Novo modelo de ponta da Alibaba e primeiro Qwen 4. Tem raciocínio, programação e análise de ponta, lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Usa filtros mais leves que os laboratórios dos EUA. Raciocina antes de cada resposta, então leva um pouco mais de tempo. Custa um quarto a menos que seu antecessor, Qwen 3.8 Max.",
        kimiK31ProUncensored:
          "Kimi de maior capacidade da Moonshot AI, com recusas removidas por ablação. É o novo modelo de ponta da categoria sem censura para raciocínio, código, textos longos e ferramentas, com 1M de contexto. Mantém a visão de mundo do Kimi original em assuntos políticos. Para opiniões políticas fora do consenso, use o UncensoredLM. Aceita só texto e custa várias vezes mais que o GLM 5.3 Uncensored, uma opção mais barata para tarefas complexas.",
        hy4: "Hy4, principal modelo da Tencent. Raciocina por padrão, programa, lê imagens, aciona ferramentas e tem 1M de contexto. Tem filtros convencionais e preço baixo para a categoria. É um modelo mais recente, então teste com seus próprios prompts. O Hy4 Flash é a opção rápida e econômica.",
        hy4Flash:
          "Hy4 pequeno da Tencent. Lê textos e imagens, programa, aciona ferramentas e tem 1M de contexto. É um dos modelos mais baratos do catálogo, feito para tarefas em volume. Prioriza velocidade. Para problemas mais difíceis, use o Hy4.",
        step5:
          "Step 5, modelo de ponta da StepFun. Usa uma mistura de especialistas com 600B de parâmetros, 27B ativos, feita para execuções longas com agentes. Raciocina, programa, lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Usa filtros convencionais. É um modelo recente, então teste com seus próprios prompts.",
        hemmingway15:
          "Modelo de escrita da Hemmingway AI, ajustado para escrever com naturalidade. Serve para e-mails, artigos, diálogos e ficção. Raciocina antes de responder, aciona ferramentas, aceita só texto e tem 262K de contexto. Usa filtros convencionais. Para escrever ficção sem recusas, escolha um modelo sem censura.",
        qwen3827bUncensored:
          "Qwen 3.8 27B com as recusas removidas. É rápido e de porte médio, para conversa, escrita criativa e programação. Lê imagens, aciona ferramentas e tem 1M de contexto. Mantém a visão de mundo do modelo-base. Para opiniões políticas fora do consenso, use o UncensoredLM.",
        glm54:
          "GLM-5.4 da Z.AI, o primeiro modelo principal da empresa que enxerga: lê imagens e vídeos junto com o texto. Feito para sessões longas de programação e de agente, raciocina, aciona ferramentas e tem 1M de contexto. Tem filtros mais leves que os laboratórios dos EUA. A saída custa cerca de três vezes a do GLM-5.3, então para trabalho só com texto pelo menor preço o GLM-5.3 continua sendo a melhor escolha.",
        minimaxM4:
          "M4, o principal modelo de pesos abertos da MiniMax: um mixture-of-experts de 2,74 trilhões de parâmetros, com 66 bilhões ativos. Pensa antes de cada resposta, dá conta de código difícil e de tarefas longas de agente, lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Tem filtros mais leves que os laboratórios dos EUA. Para conversa rápida e barata, o MiniMax M3.1 Flash custa um quinto ou menos.",
        amazonErgo1:
          "Ergo 1.0, o modelo de pesos abertos da Amazon: um mixture-of-experts de 1,1 trilhão de parâmetros, com 55 bilhões ativos, feito para programação e tarefas longas de agente. Sempre raciocina, aciona ferramentas e tem 1M de contexto. Aceita só texto. Usa filtros convencionais. É um nome novo, então teste com seus próprios prompts.",
        qwen435b:
          "Qwen 4 pequeno da Alibaba: 35 bilhões de parâmetros, 3 bilhões ativos, com a mesma arquitetura do Qwen 4 Max. Lê texto, imagens e vídeos, programa, aciona ferramentas e tem 1M de contexto. É um dos modelos mais baratos do catálogo e tem filtros mais leves. Troca profundidade por velocidade. Para problemas mais difíceis, use o Qwen 4 Max.",
        qwen435bUncensored:
          "Qwen 4 pequeno com recusas removidas por ablação: o modelo de 35 bilhões da Alibaba, levemente alterado para não fugir das perguntas. É rápido e barato para conversa, escrita criativa e programação, e aciona ferramentas. Aceita só texto e tem 262K de contexto. Mantém a visão de mundo do modelo-base. Para opiniões políticas fora do consenso, use o UncensoredLM.",
        deepseekV41Flash:
          "Modelo rápido da DeepSeek, agora com capacidade de ler imagens. É o mais barato do catálogo e dá conta de código e análise por quase nada. Aciona ferramentas, tem 1M de contexto e usa filtros mais leves. Para problemas que exigem mais raciocínio, use o DeepSeek V4 Pro. Se quiser evitar recusas, use o DeepSeek V4.1 Flash Uncensored.",
        qwen38Flash:
          "Qwen rápido da Alibaba. Recebe texto, imagem e vídeo, responde rápido, dá conta de código, aciona ferramentas e tem 1M de contexto. Tem preço econômico e filtros mais leves. Serve para o dia a dia. Para problemas mais difíceis, use o Qwen 4 Max.",
        glm53:
          "GLM-5.3, modelo-base da Z.AI. Raciocina e programa bem por centavos, aciona ferramentas e tem 1M de contexto. Recebe só texto e usa filtros mais leves. Está entre os modelos com bom raciocínio mais baratos do catálogo. Para evitar recusas, use o GLM 5.3 Uncensored.",
        glm53Flash:
          "GLM rápido da Z.AI. Lê texto, imagens e vídeos, programa, aciona ferramentas e tem 1M de contexto. Feito para tarefas em volume, por um preço baixo e com filtros mais leves. O GLM-5.3 raciocina melhor pelo mesmo preço. Escolha o Flash quando precisar enviar mídia ou quiser mais velocidade.",
        mimoV26Pro:
          "MiMo de ponta da Xiaomi. Tem raciocínio, código e análise de ponta e recebe texto, imagem, vídeo e áudio. Aciona ferramentas, tem 1M de contexto e usa filtros mais leves. É o mais barato na categoria de maior inteligência do catálogo e custa uma fração do Gemini 4 Argon, com formatos de entrada parecidos. É recente, então teste com seus próprios prompts.",
        mimoV26Flash:
          "MiMo rápido da Xiaomi. Recebe texto, imagem, vídeo e áudio, programa bem pelo preço, aciona ferramentas e tem 1M de contexto. É bem barato, usa filtros mais leves e prioriza velocidade. O MiMo V2.6 Pro é mais capaz. O MiMo V2.6 Flash Abliterated remove as recusas.",
        metaMuseSpark13:
          "Muse intermediário da Meta. Raciocina e analisa informações em texto, imagem e vídeo, aciona ferramentas e tem 1M de contexto, com filtros mais leves. Tem foco em análise. Para código, escolha outro modelo. Nesse preço, o Kimi K3 chega a um nível superior. O Meta Muse Wonder é o modelo de ponta da Meta.",
        metaMuseWonder:
          "Muse de ponta da Meta. Tem raciocínio, código, análise e criação de ponta, com entrada de texto, imagem, vídeo e áudio. Aciona ferramentas, tem 1M de contexto e usa filtros mais leves que os dos laboratórios mais conhecidos. Tem preço alto, no nível do Claude Opus 5.5. Kimi K3.1 Pro e Gemini 4 Argon estão na mesma categoria por metade do preço.",
        mistralLarge4:
          "Modelo de ponta do laboratório europeu Mistral AI. Programa e analisa bem, lê imagens, aciona ferramentas e tem 1M de contexto por um preço moderado. Usa filtros convencionais. O DeepSeek V4 Pro custa um pouco mais e raciocina com mais profundidade.",
        gemini4Hydrogen:
          "Gemini 4 rápido do Google. Feito para ciclos de agentes, programação e análises rápidas. Chega à primeira linha nos benchmarks e roda cerca de 2,5 vezes mais rápido que o Gemini 3.8 Flash. Recebe texto, imagem, vídeo e áudio, aciona ferramentas e tem 1M de contexto. Usa filtros convencionais. Deixe raciocínios longos e complexos para o Gemini 4 Carbon ou Argon. Custa um quarto a menos que o Argon e quase o dobro do Gemini 3.8 Flash.",
        gemini4NeonNative:
          "Gemini 4 Neon usa a CLI local do Antigravity. Lê e edita arquivos na pasta de trabalho da conversa e aceita até 512 mil tokens de contexto.",
        gemini4Carbon:
          "Gemini de maior capacidade do Google, entre os melhores modelos atuais. Feito para código difícil, execuções longas com agentes e raciocínio complexo. Recebe texto, imagem, vídeo e áudio, aciona ferramentas e tem 1M de contexto. Usa filtros convencionais. Consome mais tokens que o Argon por tarefa, o que aumenta o custo. Até 30 de novembro, o preço de lançamento é igual ao de Argon, Claude Sonnet 5.5 e GPT-6.1 Sol. Depois, dobra e chega ao nível do Claude Opus 5.5.",
        minimaxM31Flash:
          "Modelo rápido da MiniMax. Supera o M3 em agentes, código e tarefas de segurança. Lê imagens e vídeos, aciona ferramentas e tem 1M de contexto. Usa filtros mais leves que os laboratórios mais conhecidos. Sempre raciocina antes de responder e escreve bastante, então as respostas demoram mais e são mais longas que as de outros modelos Flash. Custa metade do M3 ou menos, na faixa de DeepSeek V4.1 Flash e Qwen 3.8 Flash.",
        metaMuseEmber:
          "Menor Muse da Meta, feito para tarefas que agentes repetem o tempo todo: acionar ferramentas, encaminhar tarefas, extrair dados e conversar rápido. Lê texto, imagem, vídeo e áudio, tem 1M de contexto e usa filtros mais leves que os laboratórios mais conhecidos. Para o porte, vai bem em chamadas de ferramentas e tarefas no computador. Tem dificuldade com código complexo e raciocínio a fundo. Custa o mesmo que GPT-6 Luna e Claude Haiku 5.5. Acima de 200K tokens no prompt, o preço triplica.",
        veniceDeepseekV41FlashUncensored:
          "DeepSeek V4.1 Flash com recusas removidas, oferecido pela Venice. Programa, analisa, escreve ficção e interpreta personagens sem sermão. Lê imagens, aciona ferramentas, tem 1M de contexto e custa pouco. Mantém o treinamento e a visão de mundo do DeepSeek, o que aparece nas respostas políticas e pode suavizar as cenas mais sombrias. O UncensoredLM oferece outra visão. Custa cerca de quatro vezes o DeepSeek V4.1 Flash padrão. O GLM 5.3 Flash Uncensored é a alternativa sem censura mais barata.",
        drummerArtemis31b:
          "Gemma 4 31B ajustado por TheDrummer para interpretação de personagens e ficção. Mantém o personagem, escreve ficção grimdark e cenas adultas explícitas sem recusar e mantém a escrita viva. Lê imagens, aciona ferramentas e tem 262K de contexto. É voltado a histórias e tem dificuldade com programação e análise avançada. É um ajuste da comunidade em um único servidor da NanoGPT, então pode ficar indisponível por breves períodos. Custa cerca de um quinto do Venice Role Play Uncensored. Quando a história exigir mais lógica, use o DeepSeek V4.1 Flash Uncensored.",
        hermes4405b:
          "Hermes 4 da Nous Research, baseado no Llama 3.1 405B da Meta. Tem pesos abertos com alinhamento leve, segue o prompt de sistema, mantém o personagem e recusa bem menos que os laboratórios mais conhecidos. Como não passou por ablação, ainda pode recusar alguns pedidos. Usa raciocínio híbrido para pensar passo a passo quando a tarefa pede. Tem 131K de contexto, recebe só texto e não aciona ferramentas neste endpoint. Serve para ficção longa, interpretação de personagens e conversas francas. Está atrás dos modelos atuais de ponta em programação. Para evitar recusas, use GLM 5.3 Uncensored ou DeepSeek V4.1 Flash Uncensored.",
        grokImagineImage2:
          "Segunda geração do Grok Imagine da xAI para imagens. Recebe texto ou imagem de referência, então tanto cria imagens quanto edita as que você envia. Tem preço intermediário e está na categoria aberta, com filtros mais leves que os modelos convencionais e restrições a conteúdo explícito. É uma evolução do Grok Imagine T2I quando você precisa editar ou seguir o prompt com mais precisão.",
        recraftV41:
          "Recraft V4.1. Feito para design: logotipos, cartazes, embalagens, anúncios e outras peças com texto. Tem tipografia legível, boa composição e aceita uma imagem de referência. Gera em cerca de 1K, com preço por imagem na faixa intermediária. Aplica filtros convencionais. Use Pro para impressão em 2K e Flash para rascunhos baratos.",
        recraftV41Pro:
          "Recraft V4.1 premium. Mantém a qualidade de design e a tipografia nítida, com mais detalhes em cerca de 2K. Serve para impressão, fotos de produto e materiais de marca prontos para publicar. Custa cerca de seis vezes o preço do V4.1. Comece o rascunho com V4.1 ou Flash. Aplica filtros convencionais.",
        recraftV41Flash:
          "Versão rápida da Recraft. Leva cerca de 1,5 segundo por imagem, custa um quinto do V4.1 e só aceita prompts de texto. Serve para painéis de referência, miniaturas e testes em volume. Entrega menos detalhes que o Recraft V4.1 e usa filtros convencionais.",
        qwenImage3:
          "Versão rápida do Qwen Image 3 da Alibaba. Gera imagens a partir de texto e edita imagens de referência por um preço baixo. Serve para edições rápidas, peças com bastante texto e testes. O Qwen Image 3 Pro traz mais detalhes por um pouco mais. Para editar sem censura, use o Qwen Edit Uncensored.",
        qwenImage3Pro:
          "Versão de maior qualidade do Qwen Image 3 da Alibaba. Recebe texto ou imagem de referência e entrega mais detalhe e acabamento que o Qwen Image 3 por um pouco mais. Bom para edições e imagens com texto. Está na categoria aberta. Para conteúdo explícito, use o Qwen Edit Uncensored.",
        hailuo3:
          "Hailuo 3 da MiniMax. Gera clipes de até 15 segundos em 2K, com áudio nativo e controle dos quadros inicial e final. As especificações superam as do Hailuo 2.3, por cerca do dobro do preço. Está na faixa mais cara. Para 1080p sem som por menos, use o Hailuo 2.3 T2V.",
        seedance25:
          "Seedance 2.5 da ByteDance. O destaque é a duração: clipes de até 30 segundos, com áudio nativo e controle de quadros, em 480p ou 720p. É o Seedance mais caro por clipe. Use para tomadas longas e contínuas. Para clipes curtos mais nítidos, o Seedance 2.0 chega a 4K.",
        flux3Video:
          "Flux 3 Video, principal modelo de vídeo da Black Forest Labs. Entrega alta qualidade e segue os prompts com precisão.",
        grokImagineVideo15:
          "Grok Imagine Video 1.5 da xAI. Gera clipes de até 15 segundos em 480p, 720p ou 1080p, com quadro inicial opcional. Tem resolução superior ao Grok T2V e custa cerca do dobro. Está na categoria aberta, com filtros mais leves que Veo ou Sora e restrições a conteúdo explícito.",
        lyria3ProPreview:
          "Versão premium do Lyria 3 do Google, ainda em prévia. Cria músicas completas com alta qualidade de produção. Aplica os filtros convencionais do Google. Custa cerca de uma vez e meia o preço do Lyria 3. Por estar em prévia, o funcionamento e a disponibilidade ainda podem mudar.",
        lyria3ClipPreview:
          "Lyria 3 Clip do Google, em prévia. Gera trechos musicais curtos com rapidez e baixo custo, para aberturas, vinhetas e posts em redes sociais. Aplica filtros convencionais. Para faixas mais longas, use Lyria 3 ou Lyria 3 Pro Preview.",
        geminiNanoBanana21:
          "Nano Banana 2.1 do Google. Gera e edita imagens direto no chat, com texto e imagens na mesma resposta. Cada imagem custa metade do Nano Banana original, que ele substitui. Faz edições precisas e escreve texto legível nas imagens. Usa filtros convencionais e não aciona ferramentas. O Nano Banana Pro ainda se sai melhor em cenas complexas, por cerca do quádruplo do preço.",
        seedream55:
          "Seedream 5.5 da ByteDance. Gera imagens a partir de texto ou edita usando até dez imagens de referência. É bom em retratos, personagens consistentes e cenas que combinam várias imagens. Custa metade do Seedream 4.5, que ele substitui. Está na categoria aberta, com filtros mais leves que os dos modelos convencionais e restrições a conteúdo explícito.",
        flux3Image:
          "FLUX.3 da Black Forest Labs. Gera a partir de texto ou de imagens de referência, com detalhes mais nítidos, texto mais legível e maior fidelidade ao prompt que o FLUX.2. Custa menos que o FLUX.2 Max, que ele substitui. Está na categoria aberta e restringe conteúdo explícito. O FLUX.2 Pro ainda custa menos para o dia a dia. Use o FLUX.3 Klein para gerar em volume.",
        flux3Klein:
          "FLUX.3 pequeno e rápido. Está entre os modelos de imagem mais baratos do catálogo e aceita referências para editar. Serve para rascunhos, miniaturas e produção em volume. Entrega menos detalhes que o FLUX.3 completo. Está na categoria aberta e restringe conteúdo explícito.",
        flux31Image:
          "FLUX.3.1 da Black Forest Labs. Gera a partir de texto ou edita com até dez imagens de referência, com detalhes mais nítidos e texto mais limpo. Custa cerca de um terço do FLUX.3, que ele substitui. Está na categoria aberta e restringe conteúdo explícito. Para rascunhos em volume, o FLUX.3 Klein continua mais barato.",
        gptImage26Flare:
          "Versão rápida do GPT Image 2.6 da OpenAI. Aceita texto ou imagem de referência e entrega rápido, com bom texto e boa composição visual. Custa cerca de dois terços do Sunburst e aplica os filtros rigorosos da OpenAI. Para composições complexas e edições cheias de detalhes, use Sunburst.",
        gptImage26Sunburst:
          "GPT Image 2.6 da OpenAI ajustado para detalhes. Serve para composições complexas, cartazes com bastante texto e edições que precisam preservar detalhes a cada rodada. Aplica os filtros rigorosos da OpenAI. Quando você puder abrir mão de detalhes finos, Flare é mais rápido e barato.",
        geminiOmni12Flash:
          "Gemini Omni 1.2 Flash, modelo de vídeo do Google. Gera clipes de 3 a 15 segundos com áudio nativo, de 360p a 4K, e permite definir os quadros inicial e final. Custa menos que o Veo 3.1 Fast na mesma resolução. Aplica os filtros do Google.",
        grokImagineVideo15Lite:
          "Versão rápida e barata do Grok Imagine Video 1.5 da xAI. Gera clipes de 1 a 15 segundos em 480p, 720p ou 1080p, com quadro inicial opcional. Em 720p, custa menos da metade do Grok Imagine original, que ele substitui. Prioriza velocidade. O Grok Imagine Video 1.5 completo oferece qualidade maior. Está na categoria aberta e restringe conteúdo explícito.",
        wan30:
          "Wan 3.0 da Alibaba. Gera clipes de 2 a 30 segundos com áudio nativo, de 480p a 1080p, e permite definir os quadros inicial e final. Substitui o Wan 2.7. A opção em 480p custa metade do preço em 720p. Serve para tomadas longas de baixo custo. Está na categoria aberta e restringe conteúdo explícito.",
        seedance2Mini:
          "Seedance 2.0 econômico. Gera clipes de 4 a 15 segundos a partir de texto ou imagem, com áudio nativo e controle dos quadros inicial e final, em 480p ou 720p. Cada segundo custa menos que no Seedance 2.0 Fast. Serve para rascunhos e clipes para redes sociais. O Seedance 2.0 chega a 4K. Está na categoria aberta e restringe conteúdo explícito.",
        seedance25Flash:
          "Seedance 2.5 Flash da ByteDance, a versão rápida do Seedance 2.5. Gera clipes de 4 a 30 segundos a partir de texto ou imagem, com áudio nativo, em 480p ou 720p. Custa cerca de metade do Seedance 2.5 completo nas duas resoluções. Serve para tomadas longas por menos. Roda de forma anonimizada na Venice.ai. Está na categoria aberta e restringe conteúdo explícito.",
        seedance25Uncensored:
          "Seedance 2.5 da ByteDance sem o filtro de sempre, oferecido pela AI/ML API. Vídeo a partir de texto, de 4 a 30 segundos, em 480p ou 720p, sem som. Mostra nudez e cenas sensuais que o Seedance 2.5 comum recusa. Sexo explícito sai suavizado, e a checagem de saída da própria ByteDance ainda barra alguns clipes; clipe barrado não é cobrado. Está na categoria sem censura, só para maiores de 18.",
        seedance25FlashUncensored:
          "O rápido Seedance 2.5 Flash sem o filtro de sempre, oferecido pela AI/ML API. Vídeo a partir de texto, de 4 a 30 segundos em 480p, sem som. A mesma nudez e as mesmas cenas sensuais do Seedance 2.5 Uncensored, com movimento e anatomia um pouco mais fracos, por cerca de um quarto a menos. Sexo explícito sai suavizado. Está na categoria sem censura, só para maiores de 18.",
        seedream55Uncensored:
          "O modelo de imagem Seedream 5.5 da ByteDance sem o filtro de sempre, oferecido pela AI/ML API. Você manda texto e recebe uma imagem de 2 megapixels. Gera cenas adultas explícitas que o Seedream 5.5 comum recusa. Toda imagem traz uma marca visível “AI generated” que o provedor não consegue desligar. Está na categoria sem censura, só para maiores de 18.",
        hailuo3Max:
          "Hailuo 3 Max da MiniMax, versão do Hailuo 3 treinada para gerar mais rápido. Cria clipes de 5 a 15 segundos em 768p ou 480p, com controle dos quadros inicial e final, sem som. Custa bem menos que o Hailuo 3. Use para testar ajustes rapidamente. O Hailuo 3 oferece 2K e áudio nativo. Está na categoria aberta e restringe conteúdo explícito.",
        runwayGen45:
          "Gen-4.5 da Runway. Cria clipes de 2 a 10 segundos em 720p sem som, com movimento de cinema e boa fidelidade ao prompt. Recebe texto ou um quadro inicial. O preço por segundo fica na parte alta da faixa intermediária. Serve para cenas com visual de filme. Para clipes com som, use Veo 3.1 Fast ou Wan 3.0. Está na categoria aberta e restringe conteúdo explícito.",
      },
    },
    modelUtilities: {
      adultExplicit: "Conteúdo adulto explícito",
      adultImplied: "Conteúdo adulto implícito",
      analysis: "Análise",
      chat: "Chat",
      coding: "Programação",
      conspiracy: "Teorias da conspiração",
      controversial: "Temas polêmicos",
      creative: "Escrita criativa",
      fast: "Rápido",
      harmful: "Conteúdo potencialmente nocivo",
      illegalInfo: "Informações sobre atividades ilegais",
      imageGen: "Geração de imagens",
      legacy: "Legado",
      medicalAdvice: "Orientação médica",
      offensiveLanguage: "Linguagem ofensiva",
      politicalLeft: "Opiniões políticas de esquerda",
      politicalRight: "Opiniões políticas de direita",
      reasoning: "Raciocínio avançado",
      roleplay: "Interpretação de personagens",
      roleplayDark: "Interpretação de personagens em cenários sombrios",
      smart: "Inteligente",
      uncensored: "Sem censura",
      violence: "Violência",
      vision: "Visão",
    },
    input: {
      attachments: {
        uploadFile: "Anexar arquivos",
        attachedFiles: "Arquivos anexados",
        addMore: "Adicionar mais",
      },
    },
  },

  search: {
    brave: {
      category: "Informação",
      get: {
        title: "Buscar na web",
        dynamicTitle: "Busca: {{query}}",
        description:
          "Busque notícias, fatos e acontecimentos recentes na internet. Use para se atualizar ou verificar informações.",
        form: {
          title: "Parâmetros da busca",
          description: "Configure sua busca na web",
        },
        submitButton: {
          label: "Buscar",
          loadingText: "Buscando...",
        },
        backButton: {
          label: "Voltar",
        },
        fields: {
          query: {
            title: "Termos de busca",
            description:
              "Use palavras-chave claras e específicas para a busca.",
            placeholder: "Digite os termos de busca...",
          },
          maxResults: {
            title: "Limite de resultados",
            description: "Quantidade de resultados a retornar (1-10)",
          },
          includeNews: {
            title: "Incluir notícias",
            description:
              "Inclua notícias sobre acontecimentos recentes nos resultados",
          },
          freshness: {
            title: "Período",
            description: "Filtre os resultados pela data de publicação",
            options: {
              day: "Últimas 24 horas",
              week: "Última semana",
              month: "Último mês",
              year: "Último ano",
            },
          },
        },
        response: {
          success: {
            title: "Sucesso",
            description: "Indica se a busca deu certo",
          },
          message: {
            title: "Mensagem",
            description: "Mensagem com o status da busca",
          },
          query: {
            title: "Consulta",
            description: "Termos usados na busca",
          },
          results: {
            title: "Resultados",
            description: "Lista de resultados da busca",
            result: "Resultado",
            item: {
              title: "Resultado da busca",
              description: "Um resultado da busca",
              url: "URL",
              snippet: "Trecho",
              age: "Tempo desde a publicação",
              source: "Fonte",
            },
          },
          cached: {
            title: "Em cache",
            description: "Indica se os resultados vieram do cache",
          },
          timestamp: {
            title: "Data e hora",
            description: "Data e hora da busca",
          },
        },
        errors: {
          queryEmpty: {
            title: "Informe os termos de busca",
            description: "Digite o que você quer buscar",
          },
          queryTooLong: {
            title: "A consulta é longa demais",
            description: "A consulta pode ter até 400 caracteres",
          },
          timeout: {
            title: "A busca excedeu o tempo limite",
            description: "A busca demorou mais do que o limite permitido",
          },
          searchFailed: {
            title: "A busca falhou",
            description: "Ocorreu um erro durante a busca",
          },
          validation: {
            title: "Busca inválida",
            description: "Confira os parâmetros da busca e tente de novo",
          },
          internal: {
            title: "Algo deu errado",
            description: "Não foi possível concluir a busca. Tente de novo",
          },
          notConfigured: {
            title:
              "A chave de API de {{label}} não está configurada. Adicione {{envKey}}=<your-key> ao arquivo .env. Obtenha a chave em {{url}}",
            description: "Configure {{label}} para ativar a busca na web",
          },
        },
        success: {
          title: "Busca concluída",
          description: "A busca na web terminou",
        },
      },
      tags: {
        search: "Buscar",
        web: "Web",
        internet: "Internet",
      },
    },
    kagi: {
      category: "Informação",
      get: {
        title: "Buscar com Kagi",
        dynamicTitle: "Kagi: {{query}}",
        description:
          "Pesquise na internet ou receba respostas de IA com Kagi. O modo FastGPT responde com detalhes e cita as fontes. O modo de busca mostra os resultados diretamente.",
        form: {
          title: "Parâmetros da busca",
          description: "Configure sua busca no Kagi",
        },
        submitButton: {
          label: "Buscar",
          loadingText: "Buscando...",
        },
        backButton: {
          label: "Voltar",
        },
        fields: {
          query: {
            title: "Termos de busca",
            description:
              "Digite termos de busca ou uma pergunta clara e específica.",
            placeholder: "Digite os termos de busca...",
          },
          mode: {
            title: "Modo de busca",
            description:
              "Escolha entre respostas geradas por IA (FastGPT) e resultados diretos da busca",
            options: {
              fastgpt: "FastGPT (respostas de IA)",
              search: "Busca (resultados diretos)",
            },
          },
        },
        response: {
          success: {
            title: "Sucesso",
            description: "Indica se a busca deu certo",
          },
          message: {
            title: "Mensagem",
            description: "Mensagem com o status da busca",
          },
          output: {
            title: "Resposta",
            description: "Resposta gerada pela IA do FastGPT",
          },
          query: {
            title: "Consulta",
            description: "Termos usados na busca",
          },
          references: {
            title: "Referências",
            description: "Referências e citações das fontes",
            reference: "Referência",
            item: {
              title: "Referência",
              description: "Referência da fonte com citação",
              url: "URL",
              snippet: "Trecho",
            },
          },
          cached: {
            title: "Em cache",
            description: "Indica se os resultados vieram do cache",
          },
          timestamp: {
            title: "Data e hora",
            description: "Data e hora da busca",
          },
        },
        errors: {
          queryEmpty: {
            title: "Informe os termos de busca",
            description: "Digite o que você quer buscar",
          },
          queryTooLong: {
            title: "A consulta é longa demais",
            description: "A consulta pode ter até 400 caracteres",
          },
          timeout: {
            title: "A busca excedeu o tempo limite",
            description: "A busca demorou mais do que o limite permitido",
          },
          searchFailed: {
            title: "A busca falhou",
            description: "Ocorreu um erro durante a busca",
          },
          validation: {
            title: "Busca inválida",
            description: "Confira os parâmetros da busca e tente de novo",
          },
          internal: {
            title: "Algo deu errado",
            description: "Não foi possível concluir a busca. Tente de novo",
          },
          notConfigured: {
            title:
              "A chave de API de {{label}} não está configurada. Adicione {{envKey}}=<your-key> ao arquivo .env. Obtenha a chave em {{url}}",
            description: "Configure {{label}} para ativar a busca com Kagi",
          },
        },
        success: {
          title: "Busca concluída",
          description: "A busca com Kagi terminou",
        },
      },
      tags: {
        search: "Buscar",
        web: "Web",
        ai: "IA",
      },
    },
    enums: {
      provider: {
        BRAVE: "Brave Search",
        KAGI: "Kagi FastGPT",
      },
    },
  },
  speechToText: {
    category: "Agente",

    hotkey: {
      post: {
        title: "Atalho de transcrição de áudio",
        titleShort: "Atalho de transcrição",
        description:
          "Grave e transcreva áudio com inserção automática do texto",
        form: {
          title: "Configuração do atalho",
          description: "Configure o atalho de transcrição de áudio",
        },
        action: {
          label: "Ação",
          description: "Ação a executar (start/stop/toggle)",
          options: {
            start: "Iniciar",
            stop: "Parar",
            toggle: "Alternar",
            status: "Status",
          },
        },
        provider: {
          label: "Provedor",
          description: "Provedor de IA para transcrição",
        },
        language: {
          label: "Idioma",
          description: "Idioma do áudio",
        },
        insertPrefix: {
          label: "Inserir prefixo",
          description: "Texto a inserir antes da transcrição",
          placeholder: "ex.: '> '",
        },
        insertSuffix: {
          label: "Inserir sufixo",
          description: "Texto a inserir depois da transcrição",
          placeholder: "ex.: ' '",
        },
        response: {
          title: "Resultado",
          description: "Resultado da gravação e da transcrição",
          success: "Sucesso",
          status: "Status",
          message: "Mensagem",
          text: "Texto transcrito",
          recordingDuration: "Duração da gravação (ms)",
        },
        errors: {
          unauthorized: {
            title: "Sem autenticação",
            description: "Entre na sua conta para usar este recurso",
          },
          validation: {
            title: "Erro de validação",
            description: "Parâmetros inválidos na solicitação",
          },
          server: {
            title: "Erro no servidor",
            description: "Não foi possível processar a gravação",
          },
          conflict: {
            title: "Conflito",
            description: "Já há uma gravação em andamento",
          },
          forbidden: {
            title: "Acesso proibido",
            description: "Você não tem permissão para usar este recurso",
          },
          network: {
            title: "Erro de rede",
            description: "Não foi possível conectar ao serviço de transcrição",
          },
          notFound: {
            title: "Não encontrado",
            description: "Sessão não encontrada",
          },
          unsaved: {
            title: "Alterações não salvas",
            description: "Gravação em andamento",
          },
          unknown: {
            title: "Erro desconhecido",
            description: "Ocorreu um erro inesperado",
          },
          dependenciesMissing:
            "Dependências necessárias indisponíveis: {missing}. {recommendations}",
          invalidAction: "Ação inválida: {action}",
          actionFailed: "Não foi possível executar a ação: {error}",
          alreadyRecording: "Já há uma gravação em andamento",
          notRecording: "Nenhuma gravação em andamento",
        },
        success: {
          title: "Sucesso",
          description: "Operação concluída",
        },
      },
      tags: {
        ai: "IA",
        transcription: "Transcrição",
        speech: "Fala",
        hotkey: "Atalho de teclado",
        cli: "CLI",
      },
      platforms: {
        macos: "macOS",
        linuxWayland: "Linux (Wayland)",
        linuxX11: "Linux (X11)",
        windows: "Windows",
      },
      status: {
        idle: "Em espera",
        recording: "Gravando",
        processing: "Processando",
        completed: "Concluído",
        error: "Erro",
      },
      actions: {
        start: "Iniciar gravação",
        stop: "Parar gravação",
        toggle: "Alternar gravação",
        status: "Consultar status",
      },
      recorderBackends: {
        ffmpegAvfoundation: "FFmpeg (AVFoundation)",
        ffmpegPulse: "FFmpeg (PulseAudio)",
        ffmpegAlsa: "FFmpeg (ALSA)",
        ffmpegDshow: "FFmpeg (DirectShow)",
        wfRecorder: "wf-recorder",
        arecord: "arecord",
      },
      typerBackends: {
        applescript: "AppleScript",
        wtype: "wtype",
        xdotool: "xdotool",
        wlClipboard: "wl-clipboard",
        xclip: "xclip",
        powershell: "PowerShell",
      },
    },
    post: {
      title: "Transcrição de áudio",
      description:
        "Converta áudio em texto com IA. A cobrança por segundo de áudio segue a tarifa do modelo escolhido.",
      form: {
        title: "Transcrição de áudio",
        description:
          "Envie um arquivo de áudio para transcrever. A cobrança por segundo segue a tarifa do modelo escolhido.",
      },
      fileUpload: {
        title: "Envio de arquivo de áudio",
        description: "Envie seu arquivo de áudio para transcrição",
      },
      audio: {
        label: "Arquivo de áudio",
        description: "Arquivo de áudio a transcrever (MP3, WAV, WebM etc.)",
        validation: {
          maxSize: "O arquivo precisa ter menos de 25 MB",
          audioOnly: "Envie um arquivo de áudio ou vídeo",
        },
      },
      provider: {
        label: "Provedor",
        description: "Provedor de IA para transcrição",
      },
      language: {
        label: "Idioma",
        description: "Idioma do áudio",
      },
      response: {
        title: "Resultado da transcrição",
        description: "Texto transcrito do seu áudio",
        success: "Sucesso",
        text: "Texto transcrito",
        provider: "Provedor usado",
        confidence: "Índice de confiança",
      },
      errors: {
        unauthorized: {
          title: "Sem autenticação",
          description: "Entre na sua conta para usar este recurso",
        },
        validation: {
          title: "Erro de validação",
          description: "O arquivo de áudio ou os parâmetros são inválidos",
        },
        server: {
          title: "Erro no servidor",
          description: "Não foi possível processar a transcrição",
        },
        apiKeyMissing: "A chave de API da Eden AI não está configurada",
        transcriptionFailed: "A transcrição falhou: {{error}}",
        audioTooShort:
          "A gravação ficou curta demais. Segure o botão por mais tempo e fale com clareza.",
        noAudioFile: "Nenhum arquivo de áudio enviado",
        internalError: "Erro interno do servidor",
        noPublicId: "Nenhum ID público recebido",
        pollFailed: "Não foi possível consultar os resultados da transcrição",
        failed: "A transcrição falhou",
        timeout: "A transcrição excedeu o tempo limite",
        creditsFailed: "Não foi possível descontar os créditos: {{error}}",
        providerError:
          "Erro no serviço de transcrição. Tente de novo. Se o erro continuar, fale com o suporte.",
        balanceCheckFailed:
          "Não foi possível consultar seu saldo de créditos. Tente de novo",
        insufficientCredits:
          "Você não tem créditos suficientes para esta transcrição. Adicione mais créditos para continuar",
      },
      success: {
        title: "Sucesso",
        description: "Áudio transcrito",
        transcriptionComplete: "Transcrição concluída",
      },
    },
    providers: {
      openai: "OpenAI Whisper",
      assemblyai: "AssemblyAI",
      deepgram: "Deepgram",
      google: "Google Speech-to-Text",
      amazon: "Amazon Transcribe",
      microsoft: "Microsoft Azure",
      ibm: "IBM Watson",
      rev: "Rev.ai",
    },
    languages: {
      en: "Inglês",
      de: "Alemão",
      pl: "Polonês",
      es: "Espanhol",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Português",
      id: "Indonésio",
      fr: "Francês",
      it: "Italiano",
    },
    models: {
      descriptions: {
        openaiWhisper:
          "Whisper da OpenAI, modelo de reconhecimento de fala treinado em 99 idiomas. Transcreve entrevistas, áudios e reuniões e lida bem com sotaques e ruído de fundo. Custa pouco por uso. Não identifica quem está falando e pode inventar texto em pausas longas. Para uma opção mais recente da OpenAI, experimente GPT-4o Mini Transcribe.",
        deepgramNova3:
          "Transcrição da Deepgram pela Eden AI, com reconhecimento de variantes regionais do português.",
        deepgramNova2:
          "Deepgram Nova-2, transcrição rápida e precisa mesmo com ruído de fundo.",
        whisperLargeV3:
          "Whisper Large V3, modelo de pesos abertos da OpenAI para 99 idiomas. Custa bem menos que a versão hospedada do whisper-1.",
        voxtralSmall:
          "Transcreva gravações de voz com o Voxtral Small da Mistral.",
        voxtralMini:
          "Voxtral Mini Transcribe, transcrição da Mistral que distingue falantes e marca o tempo de cada trecho, em áudios de até 10 minutos.",
        qwen3Asr:
          "Transcreva fala em 30 idiomas e 22 dialetos chineses com o Qwen3 ASR.",
        parakeetV3:
          "Transcreva áudio em 25 idiomas europeus, com detecção automática do idioma e pontuação.",
        nemotron35Transcribe:
          "Transcreva até uma hora de áudio em 40 idiomas com o NVIDIA Nemotron.",
        nemotronAsr:
          "Nemotron ASR, reconhecimento de fala multilíngue aberto da NVIDIA, com 40 variantes de idioma e baixa latência.",
        gpt4oMiniTranscribe:
          "GPT-4o Mini Transcribe, com menos erros de transcrição de palavras que o Whisper e melhor detecção de idioma.",
      },
    },
  },
  textToSpeech: {
    category: "Agente",
    tags: {
      speech: "Fala",
      tts: "Conversão de texto em fala",
      ai: "IA",
    },

    post: {
      title: "Conversão de texto em fala",
      description:
        "Transforme texto em fala natural com IA. A cobrança por caractere segue a tarifa da voz escolhida.",
      form: {
        title: "Conversão de texto em fala",
        description:
          "Digite o texto que você quer ouvir. A cobrança por caractere segue a tarifa da voz escolhida.",
      },
      text: {
        label: "Texto",
        description: "Texto para ler em voz alta",
        placeholder: "Digite o texto que você quer ouvir...",
      },
      voice: {
        label: "Voz",
        description: "Modelo de voz para síntese de fala",
      },
      response: {
        title: "Áudio gerado",
        description: "Áudio com a leitura do texto",
        success: "Sucesso",
        audioUrl: "URL do áudio",
      },
      errors: {
        validation_failed: {
          title: "Erro de validação",
          description: "O texto ou os parâmetros informados são inválidos",
        },
        network_error: {
          title: "Erro de rede",
          description: "Não foi possível conectar ao servidor",
        },
        unauthorized: {
          title: "Sem autenticação",
          description:
            "Entre na sua conta para usar a conversão de texto em fala",
        },
        forbidden: {
          title: "Acesso proibido",
          description:
            "Você não tem permissão para usar a conversão de texto em fala",
        },
        not_found: {
          title: "Não encontrado",
          description: "O recurso solicitado não foi encontrado",
        },
        server_error: {
          title: "Erro no servidor",
          description: "Ocorreu um erro ao converter o texto em fala",
        },
        unknown_error: {
          title: "Erro desconhecido",
          description: "Ocorreu um erro inesperado",
        },
        unsaved_changes: {
          title: "Alterações não salvas",
          description: "Você tem alterações não salvas",
        },
        conflict: {
          title: "Conflito",
          description: "Houve um conflito",
        },
        notConfigured:
          "A chave de API de {{label}} não está configurada. Adicione {{envKey}}=<your-key> ao arquivo .env. Obtenha a chave em {{url}}",
        conversionFailed: "A síntese de fala falhou: {{error}}",
        noText: "Nenhum texto informado",
        noAudioUrl: "O provedor não retornou a URL do áudio",
        audioFetchFailed:
          "Não foi possível criar o arquivo de áudio. Tente de novo",
        providerError: "Erro do provedor: {{error}}",
        internalError: "Erro interno do servidor",
        unsupportedProvider:
          "Provedor de síntese de fala incompatível com a voz: {{voiceId}}",
        creditsFailed: "Não foi possível descontar os créditos: {{error}}",
        balanceCheckFailed:
          "Não foi possível consultar seu saldo de créditos. Tente de novo",
        insufficientCredits:
          "Você não tem créditos suficientes para esta conversão. Adicione mais créditos para continuar",
      },
      success: {
        title: "Sucesso",
        description: "Texto convertido em fala",
        conversionComplete: "Síntese de fala concluída",
      },
    },
    languages: {
      en: "Inglês",
      de: "Alemão",
      pl: "Polonês",
      es: "Espanhol",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Português",
      id: "Indonésio",
      fr: "Francês",
      it: "Italiano",
    },
    models: {
      descriptions: {
        openaiAlloy:
          "Alloy da OpenAI. Voz equilibrada e neutra, com andamento constante e sem um tom claramente masculino ou feminino. Serve para narrações, explicações e conteúdo profissional em que a voz precisa ser discreta. Custa uma fração do preço das vozes da ElevenLabs. Tem menos calor que Nova e menos peso que Onyx.",
        openaiNova:
          "Nova da OpenAI. Voz de tom feminino, alegre, acolhedora e simpática. Serve para assistentes, aplicativos de conversa e leituras animadas. Custa bem pouco. Para textos solenes ou formais, Onyx é mais adequada.",
        openaiOnyx:
          "Onyx da OpenAI. Voz masculina grave e calma, com tom de autoridade. Serve para documentários, narrações formais e comunicados. Custa bem pouco. Para conversar de forma casual, Nova é uma opção mais leve e simpática.",
        openaiEcho: "OpenAI Echo, voz clara e articulada, com ritmo natural.",
        openaiShimmer:
          "OpenAI Shimmer, voz expressiva e dinâmica para dar vida ao conteúdo.",
        openaiFable: "OpenAI Fable, voz expressiva para contar histórias.",
        elevenlabsRachel:
          "ElevenLabs Rachel, voz feminina natural que expressa várias emoções.",
        elevenlabsJosh:
          "ElevenLabs Josh, voz masculina natural em tom de conversa.",
        elevenlabsBella: "ElevenLabs Bella, voz feminina acolhedora e suave.",
        elevenlabsAdam:
          "ElevenLabs Adam, voz masculina profissional para criação de conteúdo.",
        elevenlabsRachelTurbo:
          "ElevenLabs Rachel Turbo, a mesma voz em v4 Turbo. Custa metade e responde quase na hora.",
        elevenlabsJoshTurbo:
          "ElevenLabs Josh Turbo, a mesma voz em v4 Turbo. Custa metade e responde quase na hora.",
        elevenlabsBellaTurbo:
          "ElevenLabs Bella Turbo, a mesma voz em v4 Turbo. Custa metade e responde quase na hora.",
        elevenlabsAdamTurbo:
          "ElevenLabs Adam Turbo, a mesma voz em v4 Turbo. Custa metade e responde quase na hora.",
        kokoroBella:
          "Kokoro Bella, modelo de pesos abertos com 82M de parâmetros e voz feminina americana acolhedora. Sem censura.",
        qwen3Ryan:
          "Ryan lê em voz alta em 10 idiomas, incluindo alemão, com o modelo aberto de voz Qwen3.",
        orpheusTara:
          "Tara lê em inglês com ritmo expressivo e variações de entonação.",
        kokoroSarah:
          "Kokoro Sarah, modelo de pesos abertos com 82M de parâmetros e voz feminina americana clara. Sem censura.",
        kokoroNicole:
          "Kokoro Nicole, modelo de pesos abertos com 82M de parâmetros e voz feminina suave e discreta. Sem censura.",
        kokoroAdam:
          "Kokoro Adam, modelo de pesos abertos com 82M de parâmetros e voz masculina americana de ritmo constante. Sem censura.",
        kokoroMichael:
          "Kokoro Michael, modelo de pesos abertos com 82M de parâmetros e voz masculina americana confiante. Sem censura.",
        kokoroEmma:
          "Kokoro Emma, modelo de pesos abertos com 82M de parâmetros e voz feminina britânica. Sem censura.",
        kokoroGeorge:
          "Kokoro George, modelo de pesos abertos com 82M de parâmetros e voz masculina britânica. Sem censura.",
        voxtralPaul:
          "Ouça textos em inglês na voz neutra de Paul com Voxtral Mini.",
        inworldAshley:
          "Inworld Ashley, voz feminina rápida e econômica, com leitura animada.",
        pollyInes: "Voz natural em português de Portugal da Amazon Polly.",
        pollyCamila: "Voz natural em português do Brasil da Amazon Polly.",
        inworldMaite: "Voz brasileira para narração e conversas do dia a dia.",
        inworldCraig:
          "Inworld Craig, voz masculina britânica rápida e econômica.",
        xaiEve:
          "xAI Eve, voz feminina expressiva com controle de emoções no próprio texto.",
        geminiZephyr:
          "Gemini Zephyr, voz feminina animada, com mais de 100 idiomas e instruções para o estilo de leitura.",
        geminiPuck:
          "Gemini Puck, voz masculina animada, com mais de 100 idiomas e instruções para o estilo de leitura.",
        elevenlabsV4Voice:
          "Voz ElevenLabs v4. Qualidade de estúdio com respiração natural e emoção em mais de 70 idiomas.",
        elevenlabsV4TurboVoice:
          "Voz ElevenLabs v4 Turbo. Tão natural quanto a v4, responde mais rápido e custa metade.",
        elevenlabsV3Voice:
          "Voz ElevenLabs v3 para contar histórias. Tags de áudio como [whispers], [sighs] ou [laughs] controlam a emoção em mais de 70 idiomas.",
        minimaxSpeechVoice:
          "Voz de personagem MiniMax Speech 2.8 HD. Interpretação expressiva para narração, audiolivros e roleplay.",
        maiVoice:
          "Voz nativa Microsoft MAI-Voice 2.1. Qualidade de estúdio, estável em textos longos, lê no próprio idioma.",
        geminiVoice:
          "Voz Gemini. Lê mais de 100 idiomas e segue instruções de interpretação.",
        openaiMiniVoice:
          "Voz OpenAI GPT-4o mini TTS. Timbre natural, multilíngue, preço baixo por caractere.",
        kokoroVoice:
          "Voz Kokoro. Modelo aberto de 82M com o menor preço por caractere. Sem censura.",
        xaiVoice:
          "Voz xAI. Fala expressiva em mais de 20 idiomas, com emoções controladas no próprio texto.",
        orpheusVoice:
          "Voz Orpheus. Modelo aberto de 3B com ritmo natural em inglês e efeitos como risadas e suspiros.",
        qwen3Voice:
          "Voz Qwen3 TTS. Modelo aberto que lê 10 idiomas, incluindo português.",
        deepgramAuraVoice:
          "Voz Deepgram Aura-2. Fala clara e resposta rápida, feita para tempo real. Lê no idioma da própria voz.",
        inworldMaxVoice:
          "Voz Inworld TTS 1.5 Max. O melhor modelo da Inworld: entonação natural e expressiva, no idioma da própria voz.",
        voxtralVoice:
          "Voz Mistral Voxtral com um humor fixo, indicado no nome. A neutra para textos longos, as outras para cenas e diálogos.",
      },
    },
  },
};
