// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../../models/i18n/pt";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  guestTerms: {
    before: "Ao enviar uma mensagem, você aceita os",
    link: "Termos de Serviço",
    after: ".",
  },
  category: "Agente",
  tags: {
    streaming: "Transmissão em tempo real",
    chat: "Chat",
    ai: "IA",
  },

  run: {
    task: {
      name: "Verificação periódica da IA",
      description:
        "Agente de IA em segundo plano que verifica a saúde do sistema, executa tarefas e entra em contato com a pessoa responsável quando necessário",
    },
    post: {
      title: "Executar agente de IA",
      titleShort: "Executar agente",
      dynamicTitle: "Execução de IA{{suffix}}: {{prompt}}",
      description:
        "Delegue uma tarefa a um agente de IA especializado e receba a resposta. Para criar ou editar habilidades ou personas de IA, delegue sempre para skill='skill-creator'. Envie skill e prompt, e o agente cuida do restante. O consumo de créditos depende do modelo.",
      container: {
        title: "Execução do agente de IA",
        description:
          "Configure as chamadas prévias e o prompt para executar a IA sem interface",
      },
      fields: {
        favoriteId: {
          label: "ID do favorito",
          description:
            "Identificador de um favorito salvo (por exemplo, 'thea-cheap'). Para escolher uma habilidade, use o campo skill. O favorito carrega de uma vez a habilidade, o modelo e as ferramentas. Se mais de um campo estiver preenchido, a ordem de prioridade é model > favoriteId > skill.",
          placeholder: "thea-cheap",
        },
        model: {
          label: "Modelo (só na CLI)",
          description:
            "Escolha o LLM diretamente pela CLI. Nas outras plataformas, use favoriteId ou skill. Rápidos: claude-haiku-4.5, gemini-2.5-flash. Equilibrados: claude-sonnet-4.6, gpt-5. Maior capacidade: claude-opus-4.7. Grátis: qwen3_235b-free.",
        },
        skill: {
          label: "Habilidade",
          description:
            "Identificador da habilidade (por exemplo, 'thea', 'thea__cheap-smart'). Para escolher um favorito, use favoriteId. Define a persona da IA e o prompt do sistema. Use 'skill-creator' para criar ou editar habilidades.",
          placeholder: "default",
        },
        prompt: {
          label: "Prompt",
          description:
            "Instrução ou pergunta principal para a IA. Seja específico. Se você informar preCalls, a IA usa os resultados como contexto.",
          placeholder: "Digite seu prompt...",
        },
        instructions: {
          label: "Instruções extras do sistema",
          description:
            "Instruções opcionais acrescentadas ao prompt do sistema. Use para definir formato, tom ou tamanho da resposta (por exemplo, 'Seja breve. Envie só JSON.').",
          placeholder: "Seja breve. No máximo um parágrafo.",
        },
        preCalls: {
          label: "Chamadas prévias",
          description:
            "Chamadas de ferramenta feitas antes de enviar o prompt. A IA recebe os resultados como contexto. Use tool-help para ver as ferramentas disponíveis e seus parâmetros.",
          routeId: {
            label: "ID da ferramenta",
            description:
              "Alias ou nome completo da ferramenta (por exemplo, 'web-search', 'agent_skills_GET'). Use tool-help para ver quais ferramentas existem.",
            placeholder: "web-search",
          },
          args: {
            label: "Argumentos",
            description:
              'Parâmetros simples no formato chave-valor. Junte urlPathParams e os campos do corpo em um único objeto (por exemplo, {"query": "latest news", "maxResults": 5}).',
          },
        },
        availableTools: {
          label: "Permissão para executar",
          description:
            "Ferramentas que o modelo pode executar nesta rodada. [] = apenas texto, ideal para rascunhos. Uma lista limita a execução às ferramentas indicadas e às que estiverem fixadas. Omita o campo ou use null para herdar as ferramentas da habilidade ou do favorito.",
          toolId: {
            label: "ID da ferramenta",
            description:
              "Alias ou nome completo da ferramenta (por exemplo, 'execute-tool', 'tool-help', 'web-search')",
          },
          requiresConfirmation: {
            label: "Exige confirmação",
            description:
              "Aguarde a confirmação do usuário antes de executar esta ferramenta",
          },
        },
        pinnedTools: {
          label: "No contexto do modelo",
          description:
            "Ferramentas sempre disponíveis no contexto. Informe uma lista para carregar exatamente as ferramentas indicadas e permitir que o modelo as chame sempre. Omita o campo ou use null para herdar os padrões da habilidade ou do favorito. Se houver restrição, será usada a lista availableTools.",
          toolId: {
            label: "ID da ferramenta",
            description:
              "Alias ou nome completo da ferramenta que entra no contexto",
          },
          requiresConfirmation: {
            label: "Exige confirmação",
            description:
              "Indica se a ferramenta exige confirmação do usuário antes de rodar",
          },
        },
        maxTurns: {
          label: "Máximo de rodadas",
          description:
            "Número máximo de etapas do modelo nesta execução. Deixe em branco para usar o limite das configurações do chat.",
        },
        appendThreadId: {
          label: "ID da conversa (para continuar)",
          description:
            "UUID de uma conversa existente. A nova mensagem é anexada a essa conversa. Deixe em branco para iniciar outra.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        rootFolderId: {
          label: "Pasta de armazenamento",
          description:
            "Onde guardar a conversa. Segundo plano: todas as execuções automatizadas (Dreamer, Autopilot e tarefas agendadas). Privada: sua pasta. Compartilhada: equipe. Anônima: nada fica salvo.",
          placeholder: "background",
          options: {
            background: "Segundo plano",
            private: "Privada",
            shared: "Compartilhada",
            public: "Pública",
            incognito: "Anônima (sem histórico)",
          },
        },
        subFolderId: {
          label: "ID da subpasta",
          description:
            "UUID opcional de uma subpasta dentro da pasta raiz. Use apenas para organização manual. Deixe vazio em automações e chamadas de agentes, inclusive ao chamar ai-run pelo código ou por ferramentas de IA.",
          placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        },
        excludeMemories: {
          label: "Não usar memórias",
          description:
            "Não inclui as memórias salvas no contexto. Use para bots públicos ou tarefas isoladas. Padrão: false.",
        },
      },
      response: {
        text: "Texto da resposta da IA, sem as tags de raciocínio. Retorna null quando o modelo não gera uma resposta.",
        promptTokens: "Tokens consumidos pelo prompt (custo de entrada)",
        completionTokens: "Tokens gerados na resposta (custo de saída)",
        creditCost:
          "Créditos cobrados nesta execução. Retorna null em execuções anônimas.",
        threadId:
          "UUID da conversa onde a execução foi salva. Retorna null se rootFolderId era 'incognito'. Use este UUID em appendThreadId para continuar a conversa.",
        lastAiMessageId:
          "UUID da última mensagem do assistente. Use para criar uma ramificação ou referenciar a resposta.",
        threadTitle: "Título gerado automaticamente para esta conversa",
        threadCreatedAt: "Data e hora de criação da conversa (ISO 8601)",
        preCallResults: {
          title: "Resultados das chamadas prévias",
          routeId: "Ferramenta chamada",
          succeeded: "Indica se a chamada deu certo",
          errorMessage: "Mensagem de erro quando a chamada falha",
        },
      },
      errors: {
        validation: {
          title: "Erro de validação",
          description: "Os parâmetros informados são inválidos",
        },
        unauthorized: {
          title: "Acesso restrito",
          description: "É preciso se autenticar",
        },
        forbidden: {
          title: "Sem permissão",
          description: "Acesso negado",
        },
        notFound: {
          title: "Não encontrado",
          description: "Rota ou recurso não encontrado",
        },
        internal: {
          title: "Erro no servidor",
          description: "Erro interno no servidor durante a execução da IA",
        },
        network: {
          title: "Erro de rede",
          description: "A conexão com a rede falhou durante a execução da IA",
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
          description: "Ocorreu um conflito de dados",
        },
      },
      requireFavOrSkill:
        "Informe pelo menos um destes campos: favoriteId, skill ou model (só na CLI). A execução depende de identificar o modelo e a habilidade.",
      skillNotFound:
        "Habilidade '{{skill}}' não encontrada. Se for o identificador de um favorito (por exemplo, 'thea-cheap'), use --favoriteId no lugar de --skill.",
      success: {
        title: "Execução da IA concluída",
        description: "O agente de IA concluiu a execução",
      },
      backButton: {
        label: "Voltar",
      },
    },
  },
  route: {
    debug: {
      userObject: "Rota de transmissão da IA: objeto do usuário",
      extracted: "Rota de transmissão da IA: valores extraídos",
    },
    errors: {
      invalidJson: "JSON inválido no corpo da solicitação",
      invalidRequestData: "Dados inválidos na solicitação ({{issue}})",
      nativeAgentLocalOnly:
        "{{model}} só roda nesta máquina, em um chat normal. Não funciona no modo anônimo nem por conexão remota.",
      nativeAgentQuotaExhausted:
        "O limite da sua assinatura para {{model}} acabou até {{resetsAt}}. Escolha outro modelo ou espere a renovação.",
      modelAdminOnly:
        "{{model}} não está disponível na sua conta. Escolha outro modelo.",
      threadPostForbidden:
        "Você não pode enviar mensagens nesta conversa. Abra um novo chat para continuar.",
      fileTypeNotAllowed: "Tipo de arquivo não permitido: {{fileType}}",
      uncensoredApiKeyMissing: "Chave de API da Uncensored.ai não configurada",
      openrouterApiKeyMissing: "Chave de API da OpenRouter não configurada",
      streamCreationFailed:
        "Não foi possível conectar ao serviço de IA. Tente novamente.",
      unknownError: "Ocorreu um erro",
      creditValidationFailed: "Não foi possível verificar o saldo de créditos",
      noIdentifier: "Nenhum identificador de usuário ou lead informado",
      insufficientCredits:
        "Faltam créditos. Esta solicitação custa {{cost}}, e seu saldo é de {{balance}}. Adicione créditos ou escolha um modelo mais barato.",
      noResponseBody: "A transmissão não retornou corpo de resposta",
      authenticationRequired:
        "Entre na sua conta para usar pastas com histórico. Para conversar sem conta, use o modo anônimo.",
    },
  },
  post: {
    title: "Chat com IA em tempo real",
    titleShort: "Chat com IA",
    description:
      "Receba respostas em tempo real de qualquer modelo de chat (Claude, GPT, Gemini, Llama e outros). Use texto, voz, anexos e ferramentas que o agente pode chamar.",
    form: {
      title: "Configuração do chat com IA",
      description: "Configure os parâmetros e as mensagens do chat com IA",
    },
    operation: {
      label: "Operação",
      description: "Ação a executar na mensagem",
      options: {
        send: "Enviar mensagem",
        retry: "Tentar enviar a mensagem de novo",
        edit: "Editar mensagem",
        answerAsAi: "Responder como IA",
      },
    },
    rootFolderId: {
      label: "Pasta raiz",
      description: "Pasta raiz da mensagem",
      options: {
        private: "Privada",
        shared: "Compartilhada",
        public: "Pública",
        incognito: "Anônima (sem histórico)",
        background: "Segundo plano",
      },
    },
    subFolderId: {
      label: "Subpasta",
      description: "Subpasta opcional dentro da pasta raiz",
    },
    threadId: {
      label: "ID da conversa",
      description:
        "UUID da conversa que receberá a mensagem. Use um UUID válido. Se ainda não tiver uma conversa, crie uma primeiro.",
    },
    userMessageId: {
      label: "ID da mensagem do usuário",
      description: "ID da mensagem do usuário gerado pelo cliente",
    },
    parentMessageId: {
      label: "ID da mensagem pai",
      description:
        "ID da mensagem pai usado para encadear ou ramificar a conversa",
    },
    leafMessageId: {
      label: "ID da mensagem na ponta do ramo",
      description:
        "ID da última mensagem do ramo atual. Acompanha o ramo ativo sem depender da URL.",
    },
    incognitoThreadTitle: {
      label: "Título da conversa anônima",
      description:
        "Título atual da conversa anônima. O cliente envia o título porque o servidor não guarda um registro da conversa.",
    },
    incognitoThreadDescription: {
      label: "Descrição da conversa anônima",
      description: "Descrição atual da conversa anônima",
    },
    messageHistory: {
      label: "Histórico de mensagens",
      description: "Histórico opcional de mensagens para o modo anônimo",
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
      description: "Papel de quem envia a mensagem",
      options: {
        user: "Usuário",
        assistant: "Assistente",
        system: "Sistema",
        tool: "Ferramenta",
        error: "Erro",
      },
    },
    model: {
      label: "Modelo",
      description: "Modelo de IA que gera a resposta",
    },
    skill: {
      label: "Habilidade",
      description:
        'ID ou identificador da habilidade na lista (aceita slug__variant). Para não escolher uma, omita o campo ou use "default". IDs desconhecidos usam a opção padrão.',
    },
    systemPrompt: {
      label: "Prompt do sistema",
      description: "Instruções opcionais do sistema",
      placeholder: "Digite o prompt do sistema...",
      now: "agora",
      minutesAgo: "há {{minutes}} min",
      hoursAgo: "há {{hours}} h",
      daysAgo: "há {{days}} d",
    },
    enableSearch: {
      label: "Ativar busca na web",
      description: "Permita à IA buscar informações atualizadas na web",
    },
    timezone: {
      label: "Fuso horário",
      description:
        "Fuso horário do usuário para manter as datas e horas estáveis no cache",
    },
    imageSize: {
      label: "Tamanho da imagem",
      description:
        "Formato da imagem gerada (por exemplo, quadrado, horizontal ou vertical)",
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
        "Configuração completa do favorito ativo: modelos escolhidos, ferramentas e contexto. Use null para rodar sem favorito e usar os padrões da habilidade ou do sistema.",
    },
    enabledToolIds: {
      label: "IDs das ferramentas ativas",
      description: "Lista de IDs das ferramentas de IA ativadas nesta conversa",
    },
    toolConfirmation: {
      label: "Confirmação de ferramenta",
      description: "Resposta do usuário ao pedido de confirmação",
      success: "Confirmação da ferramenta processada",
      messageId: {
        label: "ID da mensagem",
        description: "ID da mensagem que contém a chamada da ferramenta",
      },
      confirmed: {
        label: "Confirmada",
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
      language: "Idioma da fala",
      label: "Modo de voz",
      description: "Configuração para conversar por voz",
      enabled: {
        label: "Ativar modo de voz",
        description: "Ative a conversa por voz com leitura em voz alta",
      },
      voice: {
        label: "Voz",
        description:
          'Escolha a voz para ler as respostas em voz alta. Use "voices.MALE" para voz masculina ou "voices.FEMALE" (padrão) para voz feminina.',
        male: "Voz masculina",
        female: "Voz feminina",
      },
    },
    audioInput: {
      language: "Idioma da transcrição",
      title: "Entrada de áudio",
      description: "Envie um arquivo de áudio para conversar por voz",
      file: {
        label: "Arquivo de áudio",
        description: "Arquivo de áudio para transcrever e processar",
      },
    },
    attachments: {
      label: "Anexos",
      description: "Arquivos anexados à mensagem (imagens, documentos etc.)",
    },
    executionContext: {
      label: "Contexto de execução",
      description:
        "Onde a transmissão roda: local, retransmissão remota ou inference-provider. Solicitações comuns do chat usam local (padrão).",
    },
    response: {
      title: "Resposta em tempo real",
      description: "Resposta gerada pela IA em tempo real",
      success: "Transmissão concluída",
      messageId: "ID da mensagem",
      threadId: "ID da conversa",
      totalTokens: "Total de tokens usados",
      finishReason: "Motivo do encerramento",
      lastAiMessageContent: "Conteúdo da mensagem final da IA",
      lastGeneratedMediaUrl: "URL da mídia gerada",
      totalCreditsDeducted: "Créditos descontados",
    },
    errors: {
      unauthorized: {
        title: "Acesso restrito",
        description: "É preciso se autenticar para usar a transmissão da IA",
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
        description: "A conexão com a rede falhou durante a transmissão",
      },
      serviceUnavailable: {
        title: "Instância remota indisponível",
        description:
          "Não foi possível conectar à instância da qual esta conversa depende",
      },
      forbidden: {
        title: "Sem permissão",
        description: "Você não tem acesso à transmissão da IA",
      },
      notFound: {
        title: "Não encontrado",
        description: "Rota de transmissão da IA não encontrada",
      },
      unsavedChanges: {
        title: "Alterações não salvas",
        description: "Salve suas alterações antes de continuar",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito de dados durante a transmissão",
      },
    },
    success: {
      title: "Sucesso",
      description: "A IA concluiu a transmissão",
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
        configuration: "Erro na configuração da transmissão da IA",
        processing: "Erro ao processar a transmissão da IA",
      },
    },
  },
  debugView: {
    systemPromptTitle: "Prompt do sistema",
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
  info: {
    streamInterrupted:
      "A geração parou. Salvamos a parte da resposta que já estava pronta.",
    repetitionLoop:
      "Interrompido: o modelo travou e ficou repetindo a mesma frase. A resposta até esse ponto foi salva.",
    billingFailed:
      "Interrompemos a resposta porque não conseguimos cobrar os créditos. Nada se perdeu. Reenvie a mensagem daqui a pouco.",
    budgetExceeded:
      "A tarefa em segundo plano parou ao atingir o teto de créditos. Aumente o teto em Limites de créditos por tarefa para que ela continue.",
    taskWatchdog:
      "O monitor encerrou a execução porque ela excedeu o limite de tempo, rodadas ou chamadas de ferramentas.",
    turnOutputLimit:
      "A resposta chegou ao limite de extensão. Selecione «Continuar» para retomar de onde parou.",
    turnStepLimit:
      "A IA pausou após {{steps}} etapas. Digite “continue” para retomar de onde parou.",
    raiseTurnStepLimit: "Aumentar o limite de etapas nas configurações do chat",
    turnCreditLimit:
      "A IA pausou: esta resposta já gastou {{used}} créditos (limite: {{limit}}). Digite “continue” para retomar de onde parou.",
    raiseTurnCreditLimit:
      "Alterar o limite de créditos nas configurações do chat",
    repeatedToolCall:
      "A IA pausou: ela chamou “{{tool}}” {{count}} vezes com os mesmos dados e recebeu sempre o mesmo resultado. Digite “continue” para ela tentar outro caminho, ou diga o que fazer.",
  },
  errors: {
    toolExecutionError:
      "Uma ferramenta falhou durante a execução. Tente novamente.",
    toolExecutionErrorDetail: "Erro da ferramenta: {{error}}",
    toolExecutionFailed: "A ferramenta não conseguiu rodar. Tente novamente.",
    toolDisabledByUser:
      "O usuário desativou esta ferramenta. Não tente chamá-la de novo.",
    userDeclinedTool: "A execução da ferramenta foi cancelada.",
    streamError: "A IA não conseguiu terminar a resposta. Tente novamente.",
    pendingToolCall:
      "Uma ferramenta ainda está rodando em segundo plano. Aguarde a conclusão antes de continuar.",
    streamProcessingError:
      "Não foi possível processar a resposta da IA. Tente novamente.",
    timeout: "A IA parou de responder. Tente de novo.",
    providerFirstTokenTimeout:
      "{{model}} está demorando demais para responder. Tente de novo ou escolha outro modelo.",
    providerStallTimeout:
      "{{model}} parou de responder. Tente de novo ou escolha outro modelo.",
    providerStallTimeoutPartial:
      "{{model}} parou no meio da resposta. Salvamos o que já estava pronto. Retome, tente de novo ou escolha outro modelo.",
    noResponse: "A IA não gerou uma resposta. Tente novamente.",
    creditBudgetReached:
      "Seus créditos acabaram no meio da resposta. Adicione créditos para continuar.",
    emptyAnswer:
      "O modelo encerrou a execução sem escrever uma resposta. Você pagou só o valor cobrado pelo provedor, sem taxa da plataforma. Tente de novo ou escolha outro modelo.",
    outputLimitBeforeAnswer:
      "O modelo atingiu o limite de saída antes de escrever uma resposta. A plataforma não cobra taxa pelo uso do modelo nesta execução. Tente um prompt mais curto ou escolha outro modelo.",
    outputLimitBeforeAnswerBilled:
      "O modelo atingiu o limite de saída antes de responder. Esta tentativa consumiu créditos. Encurte a mensagem ou troque de modelo.",
    emptyAnswerFree:
      "O modelo encerrou a execução sem escrever uma resposta. Você não recebeu nenhuma cobrança. Tente de novo ou escolha outro modelo.",
    outputLimitBeforeAnswerFree:
      "O modelo atingiu o limite de saída antes de escrever uma resposta. Você não recebeu nenhuma cobrança. Tente um prompt mais curto ou escolha outro modelo.",
    contentFiltered:
      "O filtro de conteúdo do provedor bloqueou a resposta. Tente outro modelo.",
    contextTooLong:
      "A mensagem não cabe na janela de contexto deste modelo. Encurte a mensagem, abra um novo chat ou escolha um modelo com uma janela maior.",
    providerRequestTooLarge:
      "A solicitação é grande demais para este provedor. Encurte a conversa, remova anexos grandes ou troque de modelo.",
    providerInvalidImage:
      "Este modelo não conseguiu ler uma imagem na conversa. Envie a imagem de novo em JPEG ou PNG ou abra um novo chat.",
    imageTooLarge:
      "Esta imagem ultrapassa o limite de tamanho do modelo. Envie uma imagem menor e tente de novo.",
    malformedToolCall:
      "O modelo enviou uma chamada inválida e a ferramenta não rodou. Clique em Continuar para tentar de novo.",
    providerBusy:
      "Este modelo está sobrecarregado. Tente de novo em alguns segundos ou escolha outro.",
    modelRetired:
      "{{model}} saiu de catálogo. Escolha outro modelo para continuar.",
    modelUnavailable:
      "O modelo de IA escolhido está indisponível no momento. Tente usar outro.",
    providerCreditsUnavailable:
      "O provedor deste modelo ficou sem créditos de API. Escolha outro modelo para continuar.",
    rateLimitExceeded:
      "Solicitações demais. Aguarde um momento e tente novamente.",
    insufficientCredits: "Faltam créditos para concluir esta solicitação.",
    balanceStoppedBeforeAnswer:
      "Seus créditos acabaram antes da resposta. Escrevê-la custa {{cost}} créditos e você tem {{balance}}. Adicione créditos ou escolha um modelo mais barato e envie de novo.",
    connectionFailed:
      "Não foi possível conectar ao serviço de IA. Confira sua conexão e tente de novo.",
    upstreamConnectionClosed:
      "A conexão com o provedor da IA caiu no meio da resposta. Tente de novo ou escolha outro modelo.",
    invalidRequest: "Solicitação inválida. Confira os dados e tente de novo.",
    compactingStreamError:
      "Sua conversa é longa demais para resumir automaticamente. Abra um ramo a partir de uma mensagem anterior, troque para um modelo com janela de contexto maior ou ajuste a janela nas configurações do favorito.",
    compactingStreamErrorExpensive:
      "Limite de contexto atingido ({{tokens}} tokens). Aumentar a janela de contexto pode sair caro. Primeiro, tente abrir um ramo a partir de uma mensagem anterior ou trocar de modelo.",
    compactingException:
      "Não foi possível resumir o histórico. Tente abrir um ramo a partir de uma mensagem anterior ou trocar de modelo.",
    compactingRebuildFailed:
      "Não foi possível reconstruir a conversa após o resumo. Tente abrir um ramo a partir de uma mensagem anterior.",
    unexpectedError: "Ocorreu um erro inesperado: {{error}}. Tente novamente.",
  },
  modelRetiredNotice:
    "{{model}} saiu de catálogo e deu lugar a {{successor}}. Seu histórico continua aqui.",
  headless: {
    errors: {
      // Thrown when runHeadlessAiStream() is called without a resolvable model+skill.
      // Either pass model+skill directly, or pass favoriteId pointing to a favorite
      // that has a MANUAL or FILTERS modelSelection (not SKILL_BASED with no skill).
      missingModelOrSkill:
        "Informe model ou skill diretamente ou use um favoriteId que permita identificar o modelo",
      favoriteNotFound:
        "Não encontramos o favorito ou ele pertence a outro usuário",
      ambiguousModel:
        "Informe um model explícito ou escolha um favorito ou uma habilidade. Use apenas uma dessas opções.",
    },
  },
  providers: {
    uncensoredHandler: {
      errors: {
        apiError: "Erro da API da Uncensored.ai ({{status}}): {{errorText}}",
      },
    },
  },
  onboarding: {
    signin: {
      title: "Leve suas escolhas com você",
      subtitle:
        "Entre uma vez para acessar em outros dispositivos tudo o que você configurar aqui.",
      benefits: {
        sync: {
          title: "Sincronize seus dispositivos",
          body: "Seu assistente, seus especialistas e suas conversas em todos os dispositivos que você usa.",
        },
        keep: {
          title: "Guarde o que você criou",
          body: "Sem conta, suas escolhas ficam só neste navegador. Entre para guardá-las na sua conta.",
        },
        private: {
          title: "Privacidade por padrão",
          body: "Você sempre decide como usar seus dados e qual nível de filtragem quer.",
        },
      },
      cta: "Entrar ou criar conta",
      continueAsGuest: "Continuar sem conta",
      note: "Você pode entrar pelo menu quando quiser.",
    },
    setup: {
      title: "Configure sua IA",
      subtitle:
        "Escolha com quem conversar. Se quiser, adicione especialistas. Você pode mudar tudo depois.",
      arrivalTitle: "Começar com {{skill}}",
      arrivalSubtitle:
        "{{skill}} responde neste chat. Seu assistente cuida do resto.",
      arrivalLabel: "Sua habilidade",
      arrivalBadge: "Incluso",
      companionLabel: "Seu assistente",
      specialistsLabel: "Adicionar especialistas",
      optional: "opcional",
      start: "Começar a conversar",
      saving: "Preparando...",
      failed:
        "Não foi possível salvar suas escolhas. Confira sua conexão e tente de novo.",
      retry: "Tentar de novo",
      noProviderAvailable:
        "Nenhum provedor de IA configurado. Adicione OPENROUTER_API_KEY ou ative o Claude Code (CLAUDE_CODE_ENABLED=true) para continuar.",
    },
    usecases: {
      coding: "Programação e tecnologia",
      research: "Pesquisa e análise",
      writing: "Escrita e edição",
      business: "Negócios e estratégia",
      creative: "Criação e histórias",
      learning: "Aprendizado e estudos",
      health: "Saúde e carreira",
      controversial: "Pensamento livre",
      roleplay: "Interpretação e personagens",
    },
  },
  mediaCompatibility: {
    attachmentBridge:
      "{{model}} consegue trabalhar com uma descrição em texto dos anexos. Troque de modelo para usar os arquivos originais.",
    attachmentUnsupported: "{{model}} não consegue abrir estes anexos.",
    imageTool:
      "{{model}} pode criar imagens com a ferramenta de imagem. Você também pode trocar para um modelo de imagem.",
    imageUnsupported:
      "{{model}} não consegue criar imagens aqui. Escolha um modelo de imagem para continuar.",
    switchModel: "Trocar para {{model}}",
    openImageGenerator: "Abrir gerador de imagens",
    providerMediaUnsupported:
      "O provedor não conseguiu enviar os anexos para este modelo. Troque de modelo para tentar de novo.",
  },
  input: {
    placeholder: "Envie uma mensagem...",
    imagePlaceholder: "Descreva a imagem que você quer criar...",
    audioPlaceholder: "Descreva o áudio ou a música que você quer criar...",
    noPermission: "Você não tem permissão para postar aqui",
    signInToPost: {
      title: "Crie uma conta grátis para postar",
      description:
        "Qualquer pessoa pode ler as conversas públicas. Para abrir uma conversa ou responder, crie uma conta grátis. Você volta direto para esta página.",
    },
    noCredits: {
      title: "Seus créditos acabaram",
      addCredits: "Adicionar créditos",
      description:
        "Seu saldo zerou. Adicione créditos para continuar a conversar.",
    },
    creditsLoadFailed: {
      title: "Não foi possível carregar seu saldo.",
      retry: "Tentar novamente",
    },
    insufficientCredits: {
      title: "Créditos insuficientes (custo: {{cost}}, saldo: {{balance}})",
      description: "Adicione créditos ou escolha um modelo mais barato.",
    },
    noModel: {
      title: "Nenhum modelo selecionado",
      description:
        "Escolha um modelo primeiro. Se a lista estiver vazia, confira as chaves de API dos provedores.",
    },
    keyboardShortcuts: {
      enter: "Enter",
      toSend: "para enviar",
      shiftEnter: "Shift+Enter",
      forNewLine: "para quebrar a linha",
      ctrlV: "Ctrl+V",
      orPasteFiles: "ou cole arquivos",
    },
    speechInput: {
      transcribing: "Transcrevendo...",
    },
    attachments: {
      uploadFile: "Anexar arquivos",
      attachedFiles: "Arquivos anexados",
      addMore: "Anexar mais",
      unreadable:
        "Seu navegador não conseguiu ler um anexo. Remova-o e selecione o arquivo novamente.",
    },
  },
  outOfCredits: {
    dismiss: "Fechar",
    dailyLimit: {
      title: "Você atingiu o limite de créditos grátis de hoje",
      requestTitle:
        "Esta mensagem passa do seu limite de créditos grátis de hoje",
      whyRequest:
        "Esta mensagem precisa de cerca de {{required}} créditos. Você ainda pode usar {{remaining}} créditos grátis.",
      whyCaller:
        "Os créditos grátis têm um limite diário por dispositivo e rede.",
      whyPool:
        "Todos os visitantes compartilham um único limite diário de créditos grátis. O de hoje já acabou.",
      whyNewcomers:
        "O saldo gratuito de hoje está quase no fim. O que sobrou fica para quem chega pela primeira vez.",
      kept: "Você mantém seus {{balance}} créditos grátis e pode voltar a usá-los às {{time}} ({{relative}}).",
      keptNoBalance:
        "Você mantém seus créditos grátis e pode voltar a usá-los às {{time}} ({{relative}}).",
      lighterFits: "Ainda dá para usar {{model}} com o limite de hoje.",
      pickLighter: "Escolher um modelo mais leve",
      guestPlan:
        "Quer continuar agora? Crie uma conta grátis para escolher um plano. Os créditos pagos já podem ser usados na hora.",
    },
    inFlight: {
      title: "Uma resposta ainda está sendo gerada",
      description:
        "Seus créditos grátis estão sendo usados nessa resposta. Espere terminar e envie de novo.",
    },
    guest: {
      title: "Seus créditos grátis acabaram",
      description:
        "Conta grátis: {{signedIn}} créditos por mês, ou {{max}} se você assinar a newsletter. Depois do cadastro, você volta para este chat.",
      privacy:
        "Só pedimos e-mail para entrar. Sem telefone, cartão ou rastreadores de terceiros.",
      signUp: "Criar conta grátis",
      haveAccount: "Já tem conta?",
      logIn: "Entrar",
    },
    member: {
      title: "Seus créditos acabaram",
      shortTitle: "Faltam créditos para esta mensagem",
      shortDescription:
        "Você tem {{balance}} créditos. Em conversas longas, cada mensagem custa mais. Abra outro chat, use um modelo mais barato ou adicione créditos:",
      description:
        "Seus créditos grátis voltam em {{date}}. Escolha um plano se quiser continuar agora:",
      subscriberDescription:
        "Os créditos do plano renovam em {{date}}. Se precisar de mais antes, adicione créditos ou escolha um plano maior:",
      orTopUp: "Para continuar agora:",
      newsletter: {
        title: "+{{bonus}} créditos grátis todo mês",
        consent:
          "Assine a newsletter com {{email}} para receber novidades do produto e dos modelos. Você pode cancelar quando quiser. Primeiro, enviamos um link de confirmação.",
        claim: "Assinar e ganhar +{{bonus}} por mês",
        claiming: "Enviando...",
        pending:
          "Abra o e-mail em {{email}} e clique no link de confirmação para receber +{{bonus}} créditos por mês.",
      },
    },
  },
  imageGen: {
    sizeSquare: "Quadrada (1024×1024)",
    sizeLandscape: "Horizontal (1792×1024)",
    sizePortrait: "Vertical (1024×1792)",
    qualityStandard: "Padrão",
    qualityHD: "HD",
  },
  audioGen: {
    durationShort: "Curta (~8 s)",
    durationMedium: "Média (~15 s)",
    durationLong: "Longa (~30 s)",
  },
  voiceMode: {
    unconfiguredTitle: "Voz não configurada",
    unconfiguredDescription: "Esta habilidade não oferece leitura em voz alta.",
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
      toInput: "Levar para o campo de mensagem",
      sendVoice: "Enviar áudio",
      retry: "Tentar novamente",
      download: "Baixar áudio",
      downloadHint: "Baixe o arquivo e anexe-o à próxima mensagem.",
    },
  },
  actions: {
    cancellingGeneration: "Cancelando...",
    stopGeneration: "Parar",
    sendMessage: "Enviar",
    openThread: "Abrir conversa",
  },
  toolsButton: {
    title: "Ferramentas de IA",
    tools: "Ferramentas",
  },
  config: {
    folders: {
      private: "Privada",
      shared: "Compartilhada",
      public: "Pública",
      background: "Segundo plano",
      incognito: "Anônimo",
      remote: "Remoto",
    },
  },
  models: { names: modelTranslations.names },
};
