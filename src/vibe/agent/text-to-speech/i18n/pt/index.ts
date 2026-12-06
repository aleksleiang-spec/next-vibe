// oxlint-disable boilerplate/i18n-pattern -- imports model translations shared across scoped files
import { translations as modelTranslations } from "../../../models/i18n/pt";
import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Agente",
  tags: {
    speech: "Voz",
    tts: "Síntese de voz",
    ai: "IA",
  },

  post: {
    title: "Converter texto em voz",
    titleShort: "Converter texto em voz",
    dynamicTitle: "Voz: {{text}}",
    description:
      "Converta texto em voz. Omita voiceId para usar a voz configurada. Consulte os IDs das vozes e os preços por caractere na ferramenta models (modelType=audio). Retorna audioUrl.",
    form: {
      title: "Conversão de texto em voz",
      description: "Digite o texto para converter em voz",
    },
    text: {
      label: "Texto",
      description: "Texto para converter em voz (até 5000 caracteres)",
      placeholder: "Digite o texto que você quer ouvir...",
    },
    language: {
      label: "Idioma da fala",
      description: "Idioma e sotaque da voz. Digite o texto neste idioma.",
      defaultOption: "Usar o idioma da interface",
    },
    voice: {
      label: "Voz",
      description:
        "ID do modelo de voz. Use a ferramenta models (modelType=audio) para consultar as vozes disponíveis e seus IDs.",
    },
    customVoice: {
      label: "Sua voz",
      description:
        "ID de uma das suas vozes clonadas (ferramenta voices). Quando informado, substitui o voiceId e o texto sai nessa voz.",
      group: "Suas vozes",
      cloned: "Voz clonada",
    },
    download: "Baixar",
    response: {
      title: "Áudio gerado",
      description: "Áudio da fala gerada",
      success: "Sucesso",
      audioUrl: "URL do áudio",
      creditCost: "Créditos usados",
      clonedVoiceId: "Voz clonada usada",
    },
    submitButton: {
      label: "Gerar áudio",
      loadingText: "Gerando áudio...",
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
        title: "Acesso não autorizado",
        description: "Entre na conta para converter texto em voz",
      },
      forbidden: {
        title: "Acesso negado",
        description: "Você não tem permissão para converter texto em voz",
      },
      not_found: {
        title: "Não encontrado",
        description: "O recurso solicitado não foi encontrado",
      },
      server_error: {
        title: "Erro no servidor",
        description: "Ocorreu um erro ao converter o texto em voz",
      },
      unknown_error: {
        title: "Erro desconhecido",
        description: "Ocorreu um erro inesperado",
      },
      unsaved_changes: {
        title: "Alterações não salvas",
        description: "Você tem alterações sem salvar",
      },
      conflict: {
        title: "Conflito",
        description: "Ocorreu um conflito",
      },
      noTtsProviderConfigured:
        "Nenhum provedor de síntese de voz configurado. Adicione OPENAI_API_KEY, EDEN_AI_API_KEY ou ELEVENLABS_API_KEY, ou conecte um provedor de inferência do sistema.",
      notConfigured:
        "Chave de API de {{label}} não configurada. Adicione {{envKey}}=<your-key> ao seu arquivo .env. Obtenha sua chave em {{url}}",
      conversionFailed: "Falha na síntese de voz: {{error}}",
      unsupportedLanguage:
        "Nenhuma voz configurada oferece suporte a este idioma.",
      providerUnavailable:
        "O provedor de voz está indisponível no momento. Seus créditos seguem intactos. Tente de novo em instantes ou escolha outra voz.",
      noText: "Nenhum texto informado",
      noAudioUrl: "O provedor não retornou a URL do áudio",
      audioFetchFailed:
        "Não foi possível criar o arquivo de áudio. Tente de novo",
      providerError: "Erro do provedor: {{error}}",
      internalError: "Erro interno no servidor",
      unsupportedProvider:
        "Provedor de síntese de voz incompatível com a voz {{voiceId}}",
      creditsFailed: "Não foi possível descontar os créditos: {{error}}",
      balanceCheckFailed:
        "Não foi possível consultar seu saldo de créditos. Tente de novo",
      insufficientCredits:
        "Créditos insuficientes para converter. Saldo: {{balance}}, mínimo necessário: {{minimum}}. Adicione créditos para continuar",
    },
    success: {
      title: "Sucesso",
      description: "Texto convertido em voz",
      conversionComplete: "Síntese de voz concluída",
    },
  },
  languages: {
    en: "Inglês",
    de: "Alemão",
    pl: "Polonês",
    es: "Espanhol",
    sk: "Eslovaco",
    hi: "Híndi",
    pt: "Português",
    id: "Indonésio",
    fr: "Francês",
    it: "Italiano",
  },
  models: {
    descriptions: {
      qwen3Ryan:
        "Ryan lê em voz alta em 10 idiomas, incluindo alemão, com o modelo de voz aberto Qwen3.",
      orpheusTara:
        "Tara lê em inglês com ritmo expressivo e variações de entonação.",
      openaiAlloy:
        "OpenAI Alloy: voz equilibrada e neutra para conteúdo profissional",
      openaiNova:
        "OpenAI Nova: voz calorosa e amigável para aplicativos de conversa",
      openaiOnyx: "OpenAI Onyx: voz grave e firme para conteúdo formal",
      openaiEcho: "OpenAI Echo: voz clara, com dicção precisa e ritmo natural",
      openaiShimmer:
        "OpenAI Shimmer: voz expressiva e dinâmica para prender a atenção",
      openaiFable: "OpenAI Fable: voz expressiva para contar histórias",
      elevenlabsRachel:
        "ElevenLabs Rachel: voz feminina natural que expressa várias emoções",
      elevenlabsJosh:
        "ElevenLabs Josh: voz masculina natural em tom de conversa",
      elevenlabsBella: "ElevenLabs Bella: voz feminina calorosa com fala suave",
      elevenlabsAdam:
        "ElevenLabs Adam: voz masculina em tom profissional para produção de conteúdo",
      elevenlabsRachelTurbo:
        "ElevenLabs Rachel Turbo: a mesma voz no v4 Turbo. Metade do preço e respostas quase instantâneas.",
      elevenlabsJoshTurbo:
        "ElevenLabs Josh Turbo: a mesma voz no v4 Turbo. Metade do preço e respostas quase instantâneas.",
      elevenlabsBellaTurbo:
        "ElevenLabs Bella Turbo: a mesma voz no v4 Turbo. Metade do preço e respostas quase instantâneas.",
      elevenlabsAdamTurbo:
        "ElevenLabs Adam Turbo: a mesma voz no v4 Turbo. Metade do preço e respostas quase instantâneas.",
      kokoroBella:
        "Kokoro Bella: modelo de pesos abertos com 82 milhões de parâmetros e voz feminina americana calorosa. Sem censura.",
      kokoroSarah:
        "Kokoro Sarah: modelo de pesos abertos com 82 milhões de parâmetros e voz feminina americana clara. Sem censura.",
      kokoroNicole:
        "Kokoro Nicole: modelo de pesos abertos com 82 milhões de parâmetros e voz feminina suave e discreta. Sem censura.",
      kokoroAdam:
        "Kokoro Adam: modelo de pesos abertos com 82 milhões de parâmetros e voz masculina americana de ritmo constante. Sem censura.",
      kokoroMichael:
        "Kokoro Michael: modelo de pesos abertos com 82 milhões de parâmetros e voz masculina americana segura. Sem censura.",
      kokoroEmma:
        "Kokoro Emma: modelo de pesos abertos com 82 milhões de parâmetros e voz feminina britânica. Sem censura.",
      kokoroGeorge:
        "Kokoro George: modelo de pesos abertos com 82 milhões de parâmetros e voz masculina britânica. Sem censura.",
      voxtralPaul:
        "Ouça textos em inglês na voz neutra de Paul com o Voxtral Mini.",
      pollyInes: "Uma voz natural em português de Portugal, do Amazon Polly.",
      pollyCamila: "Uma voz natural em português brasileiro, do Amazon Polly.",
      inworldMaite:
        "Voz em português brasileiro para narrações e conversas do dia a dia.",
      inworldAshley:
        "Inworld Ashley: voz feminina rápida e de baixo custo, com fala animada.",
      inworldCraig:
        "Inworld Craig: voz masculina britânica rápida e de baixo custo.",
      xaiEve:
        "xAI Eve: voz feminina expressiva, com ajustes de emoção no próprio texto.",
      geminiZephyr:
        "Gemini Zephyr: voz feminina clara. Mais de 100 idiomas e instruções para orientar a interpretação.",
      geminiPuck:
        "Gemini Puck: voz masculina animada. Mais de 100 idiomas e instruções para orientar a interpretação.",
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
    names: modelTranslations.names,
  },
};

export default translations;
