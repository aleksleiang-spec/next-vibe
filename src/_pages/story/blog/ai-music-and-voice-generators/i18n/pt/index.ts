import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gerador de música IA, vozes e transcrição | {{appName}}",
    description:
      "{{musicCount}} modelos de música com IA, {{voiceCount}} vozes de texto para fala, {{sttCount}} de transcrição. Alternativas ao Suno com preço real por clipe e minuto. Créditos grátis.",
    category: "Comparação de modelos",
    imageAlt:
      "{{appName}}: modelos de música, voz e transcrição com IA comparados",
    keywords:
      "gerador de música com IA, alternativa ao Suno, gerador de músicas com IA, gerador de beats com IA, Lyria 3, ElevenLabs Music, Sonauto, MusicGen, texto para fala com IA, gerador de voz com IA, gerador de voz com IA créditos grátis, vozes de texto para fala, alternativa ao ElevenLabs, Kokoro TTS, Gemini TTS, fala para texto, transcrição com IA, Whisper, Whisper Large V3, Deepgram Nova-2, GPT-4o Mini Transcribe, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação de modelos",
    readTime: "11 min de leitura",
    title: "Músicas, beats, vozes, transcrições. Uma conta só.",
    subtitle:
      "{{musicCount}} modelos de música, {{voiceCount}} vozes e {{sttCount}} modelos de transcrição em um único saldo do {{appName}}. O preço real por clipe, por minuto, por hora. E qual serve para cada trabalho.",
  },
  intro: {
    lead: "Um app de música. Um app de voz. Um app de transcrição. Três assinaturas, três logins, três montes de créditos que expiram. E você só queria um jingle, uma locução e uma transcrição.",
    p2: "O {{appName}} roda {{modelCount}} modelos de áudio de {{labCount}} laboratórios em um único saldo de créditos. Cada número abaixo vem ao vivo do nosso catálogo de modelos: durações, vozes, níveis, preços reais. Quatro trabalhos, quatro respostas:",
    songs:
      "Músicas com voz: Sonauto, ElevenLabs Music, Lyria 3 Pro. Clipes de até {{longestMusic}} segundos.",
    beats:
      "Beats e instrumentais: MusicGen Stereo, ModelsLab Music Gen, Lyria 3.",
    voiceovers:
      "Locuções e leitura em voz alta: {{voiceCount}} vozes, de {{cheapVoiceMinute}} a {{priceyVoiceMinute}} por minuto de fala.",
    transcription:
      "Transcrição: {{sttCount}} modelos, de {{cheapSttHour}} a {{priceySttHour}} por hora de áudio.",
  },
  tiers: {
    mainstream: "Mainstream",
    open: "Aberto",
    uncensored: "Sem censura",
  },
  music: {
    title: "Gerador de música com IA: todos os {{musicCount}} modelos",
    intro:
      "Do clipe mais barato ao mais caro. Os preços incluem nossa margem de {{markup}}%. 1 crédito = {{creditValue}}.",
    colModel: "Modelo",
    colLength: "Duração do clipe",
    colTier: "Nível",
    colCredits: "Créditos / clipe",
    colPrice: "Preço / clipe",
    lengthChoice: "{{lengths}} s",
    lengthFixed: "{{seconds}} s",
    footnote:
      "Um preço por clipe, seja qual for a duração escolhida. Se você pedir uma duração que o modelo não oferece, o pedido vai para a mais próxima disponível.",
    factLine: "{{credits}} créditos ({{price}}) por clipe · {{length}}",
    picks: {
      songs: {
        title: "Músicas com voz",
        body: "Um cantor e um refrão que gruda. Descreva o gênero, o clima, a voz e sobre o que a música fala. Esses modelos foram feitos para músicas cantadas.",
      },
      beats: {
        title: "Beats e instrumentais",
        body: 'Música de fundo, loops para um vídeo, um beat para rimar em cima. Sem voz. Diga gênero, andamento e instrumentos: "lo-fi hip hop, 85 bpm, dusty piano, vinyl crackle".',
      },
      short: {
        title: "Clipes curtos, vinhetas, jingles",
        body: "Intros, sons de notificação, a vinheta do podcast. Curto e barato. Gere dez, fique com um.",
      },
    },
    suno: "Procurando uma alternativa ao Suno? Suno e Udio não estão no {{appName}}. Em vez disso, você tem {{musicCount}} modelos de música em um único saldo, a partir de {{cheapMusicPrice}} por clipe, sem assinatura extra. A pegadinha, sendo honesto: os clipes param em {{longestMusic}} segundos. Faixas completas de três minutos ainda são coisa dos apps dedicados a música.",
    toolLink: "Abrir o gerador de música",
  },
  voices: {
    title: "Texto para fala com IA: {{voiceCount}} vozes comparadas",
    intro:
      "Da mais barata para a mais cara. Cobrança por caractere de texto. A última coluna estima um minuto de fala com cerca de {{charsPerMinute}} caracteres.",
    colVoice: "Voz",
    colCharacter: "Som",
    colTier: "Nível",
    colCredits: "Créditos / 1.000 caracteres",
    colMinute: "Cerca de 1 min de fala",
    gender: {
      male: "Masculina",
      female: "Feminina",
      neutral: "Neutra",
    },
    style: {
      conversational: "conversacional",
      warm: "calorosa",
      deep: "grave",
      expressive: "expressiva",
      calm: "calma",
      friendly: "simpática",
      authoritative: "firme",
      clear: "clara",
      soft: "suave",
      steady: "estável",
      confident: "confiante",
      british: "britânica",
      lively: "animada",
      bright: "brilhante",
      upbeat: "alto-astral",
    },
    footnote:
      "Os valores incluem nossa margem de {{markup}}%. O minuto é uma estimativa: quem fala rápido e palavras longas mudam a conta. Você paga pelos caracteres que envia, não pelos segundos que recebe.",
    factLine:
      "{{credits}} créditos / 1.000 caracteres · cerca de {{minute}} por minuto · {{character}}",
    picks: {
      everyday: {
        title: "Leitura em voz alta no dia a dia",
        body: "Limpa, clara e barata o bastante para deixar ligada. {{defaultVoice}} é a voz padrão para ler respostas em voz alta.",
      },
      natural: {
        title: "Mais natural: locuções para publicar",
        body: "Variação emocional e ritmo humano. Para narração no YouTube, anúncios, trechos de audiolivro. São as vozes mais caras daqui, então feche o roteiro antes e gere uma vez só.",
      },
      multilingual: {
        title: "Vários idiomas, uma voz",
        body: "As vozes Gemini falam mais de 100 idiomas e seguem instruções de entonação: mais devagar, sussurrando, empolgada.",
      },
      expressive: {
        title: "Personagens e narrativas",
        body: "Mais drama, mais alcance. Feitas para ficção, personagens de jogos e cenas de roleplay.",
      },
      budget: {
        title: "Mais barata e sem censura",
        body: "Kokoro é um modelo open-weight de 82M. {{uncensoredVoiceCount}} vozes Kokoro estão no nosso nível sem censura: leem seu roteiro do jeito que está, sem recusas. Também são as vozes mais baratas da plataforma.",
      },
    },
    languages:
      "Todas as vozes daqui são ajustadas para inglês. As vozes Gemini lidam com mais de 100 idiomas. As outras conseguem ler outros idiomas, muitas vezes com sotaque. Teste uma frase antes de gerar o roteiro inteiro.",
    toolLink: "Abrir texto para fala",
  },
  stt: {
    title: "Transcrição com IA: {{sttCount}} modelos de fala para texto",
    intro:
      "Do mais barato por minuto ao mais caro. Cobrança por segundo de áudio. Os preços incluem nossa margem de {{markup}}%.",
    colModel: "Modelo",
    colTier: "Nível",
    colCredits: "Créditos / minuto",
    colHour: "Preço / hora",
    footnote:
      "Quando um provedor informa o custo real de um trabalho, cobramos esse custo mais a margem. A cobrança final pode ficar um pouco diferente da tabela.",
    factLine: "{{credits}} créditos / minuto · {{hour}} por hora",
    picks: {
      cheapest: {
        title: "Mais barato: horas de áudio por centavos",
        body: "Whisper open-weight, 99 idiomas. Uma assinatura cobre cerca de {{subSttHours}} horas de áudio nesse preço.",
      },
      accuracy: {
        title: "Precisão em primeiro lugar",
        body: "Menos palavras erradas, melhor detecção de idioma. Para entrevistas, citações, tudo o que você publica. {{defaultStt}} é o padrão para entrada por voz.",
      },
      languages: {
        title: "Vários idiomas",
        body: "O Whisper cobre 99 idiomas, o Nemotron 40 variantes regionais. O Voxtral é o modelo de transcrição da Mistral, feito para gravações de até 10 minutos.",
      },
      fast: {
        title: "Rápido e resistente a ruído",
        body: "Baixa latência, aguenta ambientes barulhentos. Feito para notas de voz rápidas e ditado.",
      },
    },
    toolLink: "Abrir fala para texto",
  },
  chat: {
    title: "Como funciona no chat",
    intro:
      "Nada de app separado. Música, voz e transcrição ficam dentro de todo chat no {{appName}}.",
    steps: {
      song: {
        title: "Peça uma música",
        body: 'Digite "faça uma intro synthwave de 30 segundos para o meu podcast". A IA chama o gerador de música com o modelo de música da sua skill, {{defaultMusic}} se você não tiver mudado. Cite outro modelo no prompt para trocar.',
      },
      voice: {
        title: "Ouça qualquer resposta",
        body: "Toque no ícone de alto-falante de uma resposta e ela é lida em voz alta com a voz da sua skill, {{defaultVoice}} por padrão. Defina uma voz diferente para cada skill.",
      },
      dictate: {
        title: "Fale em vez de digitar",
        body: "Toque no microfone e fale. {{defaultStt}} transcreve suas palavras no campo de texto, ou a gravação vai direto para modelos que entendem áudio.",
      },
      transcribe: {
        title: "Transcreva arquivos inteiros",
        body: "Reuniões, entrevistas, memos de voz: solte até {{sttMaxFiles}} arquivos na página de fala para texto e escolha o modelo.",
      },
      call: {
        title: "Modo chamada",
        body: "Sem usar as mãos. Você fala, a IA responde em voz alta, você responde de volta. Voz de entrada, voz de saída, mesmo saldo.",
      },
    },
    toolPages:
      "Quer controle total? Cada trabalho tem sua própria página: escolha o modelo ou a voz, defina a duração do clipe, cole um roteiro longo.",
  },
  pricing: {
    title: "Quanto custam música e voz com IA aqui",
    intro:
      "Três fórmulas, um saldo. Cada preço é o que o provedor nos cobra mais a nossa margem. 1 crédito = {{creditValue}}.",
    music:
      "Música: preço fixo por clipe. De {{cheapMusicCredits}} créditos ({{cheapMusicPrice}}) no {{cheapMusicName}} a {{priceyMusicCredits}} créditos ({{priceyMusicPrice}}) no {{priceyMusicName}}.",
    voice:
      "Voz: por caractere. De {{cheapVoiceCredits}} créditos por 1.000 caracteres na {{cheapVoiceName}} a {{priceyVoiceCredits}} na {{priceyVoiceName}}.",
    stt: "Transcrição: por segundo de áudio. De {{cheapSttCredits}} créditos por minuto no {{cheapSttName}} a {{priceySttCredits}} no {{priceySttName}}.",
    failed:
      "Os créditos só saem quando você recebe o resultado. Trabalho com falha, timeout, prompt recusado: você não paga nada.",
    free: "Grátis: {{guestCredits}} créditos por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. {{freeCredits}} créditos compram {{freeClips}} clipes no {{cheapMusicName}}, ou cerca de {{freeVoiceMinutes}} minutos da {{cheapVoiceName}}.",
    sub: "Planos mensais: quatro tamanhos, a partir de {{subCredits}} créditos por {{subPrice}}.",
    pack: "Pacotes de créditos: uma recarga para assinantes, {{packCredits}} créditos por {{packPrice}}. Nunca expiram. Aceitamos agora: {{payment}}.",
    link: "Ver planos e pacotes de créditos",
  },
  limits: {
    title: "Os limites, sem rodeios",
    intro: "Conheça os limites antes de gastar um crédito.",
    musicLength:
      "Clipes de música têm no máximo {{longestMusic}} segundos. Nada de faixas de três minutos, nada de estender um clipe.",
    musicFlat:
      "Um clipe custa o mesmo em qualquer duração. Clipes curtos são o jeito barato de testar um prompt, não um desconto.",
    noSuno: "Sem Suno, sem Udio. As APIs deles não estão no {{appName}}.",
    ttsLength:
      "Texto para fala aceita até {{ttsMaxChars}} caracteres por pedido. Roteiros maiores: divida em partes.",
    sttFiles:
      "A transcrição aceita até {{sttMaxFiles}} arquivos por pedido, {{sttMaxMb}} MB cada.",
    noCloning:
      "Sem clonagem de voz. Você escolhe entre as vozes da tabela. Não dá para enviar a sua.",
    filters:
      "A maioria dos modelos de música e voz roda atrás da moderação do próprio provedor. Um prompt pode ser recusado lá na origem. Essa recusa não custa nada.",
    callout:
      "Antes de publicar: confira os termos do provedor sobre uso comercial de músicas e vozes geradas. As regras variam por laboratório e mudam com o tempo.",
  },
  faq: {
    title: "Perguntas frequentes",
    bestMusic: {
      q: "Qual é o melhor gerador de música com IA?",
      a: "Depende da faixa. Músicas com voz: Sonauto ou ElevenLabs Music. Faixas curtas bem acabadas: Lyria 3 Pro. Beats e loops: MusicGen Stereo. Mais barato: {{cheapMusicName}} a {{cheapMusicPrice}} por clipe. Os {{musicCount}} rodam em um único saldo do {{appName}}, então você troca a cada clipe.",
    },
    suno: {
      q: "Existe uma boa alternativa ao Suno?",
      a: "Para músicas curtas e beats, sim: Sonauto, ElevenLabs Music e o Lyria 3 do Google rodam aqui em um único saldo, a partir de {{cheapMusicPrice}} por clipe, sem assinatura extra. Para músicas completas de três minutos, ainda não: os clipes daqui param em {{longestMusic}} segundos.",
    },
    vocals: {
      q: "A IA consegue fazer músicas com voz?",
      a: "Sim. Peça uma música ao Sonauto, ao ElevenLabs Music ou ao Lyria 3 Pro e descreva o tema, o clima e o cantor. Modelos instrumentais como o MusicGen Stereo fazem música sem voz.",
    },
    bestVoice: {
      q: "Qual gerador de voz com IA soa mais natural?",
      a: "Para leitura no dia a dia, vozes da OpenAI como {{defaultVoice}} soam limpas e custam pouco. Mais expressivas: xAI Eve e Inworld. Para vários idiomas: Gemini. Para o menor preço e fala sem censura: Kokoro.",
    },
    free: {
      q: "Existe gerador de voz com IA com créditos grátis?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Na {{cheapVoiceName}}, isso dá cerca de {{freeVoiceMinutes}} minutos de fala. Os mesmos créditos pagam música e transcrição.",
    },
    transcribeCost: {
      q: "Quanto custa a transcrição com IA?",
      a: "De {{cheapSttHour}} por hora de áudio no {{cheapSttName}} a {{priceySttHour}} no {{priceySttName}}. Cobrança por segundo. Trabalhos com falha não custam nada.",
    },
    cloning: {
      q: "Posso clonar minha própria voz?",
      a: "Não. O {{appName}} oferece {{voiceCount}} vozes prontas. Sem clonagem, sem enviar a sua própria voz.",
    },
    uncensored: {
      q: "Existe texto para fala sem censura?",
      a: "Sim. {{uncensoredVoiceCount}} vozes Kokoro estão no nosso nível sem censura: um modelo open-weight sem censura que lê o roteiro do jeito que está. A maioria dos modelos de música e as outras vozes rodam atrás dos filtros do provedor.",
    },
    modelsLink: "Ver todos os modelos com specs e preços",
    imageLink:
      "Gerador de imagens IA sem censura: todos os modelos e o preço por imagem",
    videoLink: "Precisa de vídeo também? Geradores de vídeo com IA comparados",
    pricingLink: "Ver planos e preços",
  },
  partners: {
    body: "Faz música, podcast ou locução? O programa de parceiros do {{appName}} paga a você uma parte recorrente de cada pagamento que você indicar.",
    link: "Entrar no programa de parceiros",
  },
  cta: {
    title: "Escolha um modelo. Aperte o play.",
    subtitle:
      "Músicas, beats, vozes e transcrições em um único saldo. Comece com {{guestCredits}} créditos grátis, sem criar conta.",
    music: "Criar música",
    voice: "Gerar uma voz",
    transcribe: "Transcrever áudio",
    models: "Ver todos os modelos",
  },
};
