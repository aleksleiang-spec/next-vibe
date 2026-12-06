import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Comparação de plataformas",
  verify:
    "Opções adicionais conferidas nas fontes oficiais linkadas em {{date}}. No celular, role a tabela para o lado para ver todas as colunas. Os limites mudam conforme o plano e a região.",
  verifyRange:
    "Opções adicionais conferidas nas fontes oficiais linkadas entre {{from}} e {{to}}. No celular, role a tabela para o lado para ver todas as colunas. Os limites mudam conforme o plano e a região.",
  related: "Mais guias de alternativas",
  kind: {
    chat: "Chat com menos recusas",
    assistant: "Assistente geral",
    writing: "Escrita criativa",
    privateChat: "Chat focado em privacidade",
    frontend: "Interface para modelos",
    local: "Executor de modelos locais",
    multiChat: "Chat com vários modelos",
    research: "Assistente de pesquisa",
    roleplay: "Roleplay com personagens",
    companion: "Companheiro de IA",
    gateway: "Gateway de API",
    inference: "Inferência hospedada",
  },
  free: {
    yes: "Acesso grátis limitado",
    software: "Software gratuito",
    trial: "Teste ou créditos iniciais",
    unlisted: "Veja no provedor",
    public: "Acesso grátis",
  },
  paid: {
    plan: "Assinatura",
    usage: "Por uso",
    both: "Assinatura ou uso, conforme o produto",
    hosted: "Plano hospedado opcional",
    none: "Custo do hardware",
    contact: "Planos comerciais",
    license: "Licença mais uso do modelo",
    unlisted: "Veja no provedor",
    fixedAccess: "Acesso pré-pago por 30 dias",
    byoApi: "App grátis, você paga o provedor do modelo",
  },
  filter: {
    permissive: "Anuncia menos recusas",
    policy: "Vale a política do provedor",
    adultPolicy: "Opções adultas, com regras da plataforma",
    selected: "Menos recusas em modelos selecionados",
    varies: "Depende do modelo e do provedor",
    guardrails: "Guardrails configuráveis mais regras do provedor",
  },
  privacy: {
    noFilter: "Diz apagar os chats, mas registra IP e uso",
    trainingControl: "Hospedado, com ajustes de treinamento",
    hosted: "Hospedado sob os termos do provedor",
    deviceHistory: "Histórico no aparelho, prompts vão para modelos remotos",
    enclave: "Processamento isolado em hardware",
    encryptedHistory: "Histórico salvo criptografado",
    proxy: "Proxy para as requisições hospedadas",
    noTraining: "O provedor diz que não usa os chats para treinamento",
    configurable: "Depende da implantação e dos logs",
    localOption: "No aparelho, com um modelo local",
    upstream: "Depende do provedor de origem",
    noLogs: "O provedor diz que não guarda logs de prompts",
    noDisk: "O provedor diz que não grava entradas da API em disco",
  },
  api: {
    separate: "Produto de API separado",
    unlisted: "API pública não divulgada",
    available: "Disponível",
    local: "API local",
    backend: "Conecta a um backend",
    openAi: "Compatível com OpenAI",
    dual: "Compatível com OpenAI e Anthropic",
    eligible: "Planos pagos elegíveis",
  },
  media: {
    text: "Texto",
    image: "Imagens",
    voice: "Voz",
    imageVoice: "Imagens, voz",
    imageVideo: "Imagens, vídeo",
    all: "Imagens, vídeo, voz",
    varies: "Depende do modelo ou plano",
  },
  open: {
    closed: "Serviço proprietário",
    weights: "Alguns pesos de modelo disponíveis",
    client: "Código do cliente disponível",
    open: "Código aberto, auto-hospedável",
    core: "Componente aberto disponível",
    license: "Código disponível, com condições de licença",
  },
  fees: {
    topUp: "{{fee}} nas compras de créditos",
    markup: "{{fee}} sobre o uso do modelo",
    noMarkup: "Preço de token do provedor",
  },
  summaries: {
    noFilter:
      "Chat no estilo GPT personalizado, com tom ajustável. O plano grátis limita as mensagens por dia.",
    chatGpt:
      "Busca, arquivos e voz num app só. Os limites de uso dependem do plano.",
    grok: "Pesquisa posts do X e a web. Limites maiores e alguns recursos exigem plano pago.",
    unrestricted:
      "Chat simples no navegador com um modelo Dolphin-Mistral identificado. O app web usa um único modelo de texto.",
    uncensoredCom:
      "Chat, personagens e mídia num só serviço. As cotas de uso variam por nível.",
    hemmingway:
      "Ficção adulta e roleplay com um modelo de pesos abertos. A oferta Unlocked é focada em texto.",
    maple:
      "O app verifica o enclave de processamento. O modelo sem censura exige plano pago.",
    confer:
      "O cliente confere se está enviando para um enclave atestado. Boa escolha para chat de texto privado.",
    lumo: "A Proton oferece chat como convidado e criptografia de acesso zero para o histórico salvo. A inferência roda nos servidores da Proton.",
    duck: "Teste vários modelos sem conta. O DuckDuckGo repassa os prompts aos provedores dos modelos via proxy.",
    morse:
      "Oferece inferência privada e uma opção de texto sem censura. Confira quais modelos seu plano inclui.",
    harbor:
      "Chat privado e busca na web com o Harbor-1. O serviço processa os prompts na nuvem.",
    leo: "Converse com a página aberta no Brave. Modelos integrados e personalizados seguem caminhos de dados diferentes.",
    openWebUi:
      "Interface web auto-hospedada para Ollama e APIs compatíveis. O backend de modelos é configurado à parte.",
    jan: "Chat para desktop com modelos para baixar e uma API local. Os modelos disponíveis dependem do seu hardware.",
    anythingLlm:
      "Faça perguntas sobre um espaço de documentos. Escolha geração e embeddings locais para manter o processamento no aparelho.",
    gpt4all:
      "Chat para desktop com busca em documentos locais. O tamanho do modelo depende da memória disponível.",
    llamaCpp:
      "Rode modelos GGUF com controle fino da inferência e um servidor local compatível. A configuração é voltada a usuários técnicos.",
    typingMind:
      "Espaço de chat com armazenamento local e suas próprias chaves de provedor. O uso dos modelos é cobrado à parte.",
    poe: "Teste modelos e bots da comunidade num app só. O uso consome pontos de computação.",
    claude:
      "Projetos, artifacts e busca na web para escrever e programar. Limites de uso e políticas continuam valendo.",
    gemini:
      "Deep Research e integração com os apps do Google. As cotas de modelos e mídia dependem do plano.",
    perplexity:
      "Respostas da web com citações que você pode conferir. Pesquisa avançada e escolha de modelos ficam nos planos pagos.",
    copilot:
      "Encaixa nos fluxos do Microsoft 365. A integração com o Office depende do plano.",
    meta: "Disponível nos apps da Meta onde há suporte. Os recursos variam por app e país.",
    mistral:
      "O assistente da Mistral junta chat e recursos de programação. O app hospedado segue as regras da Mistral.",
    deepseek:
      "Chat DeepSeek hospedado, uma API separada e pesos para baixar em modelos selecionados. Confira a política da versão que você usa.",
    qwen: "A Alibaba oferece um chat Qwen hospedado e publica os pesos dos modelos. Hospedagem e filtragem dependem da versão que você usa.",
    kimi: "O assistente da Moonshot oferece modelos Kimi e fluxos de programação. O uso hospedado depende dos planos.",
    spicychat:
      "Escolha entre personagens da comunidade e comece com acesso grátis. Os planos pagos trazem mais capacidade e recursos.",
    chub: "Biblioteca enorme de character cards e lorebooks. Os modelos próprios exigem o plano Mars; o caminho grátis é uma cota diária pequena ou seu próprio backend.",
    dreamgen:
      "Conduza cenas e jogue com vários personagens. Os limites de uso dependem do plano e do modelo.",
    novelai:
      "Ficção longa com entradas de Lorebook e geração de imagens em estilo anime. Os recursos completos exigem assinatura.",
    chai: "Descoberta de bots da comunidade pensada para o celular. A interação segue as políticas do app.",
    replika:
      "Um companheiro fixo, com voz e avatar. Os recursos dependem da assinatura.",
    polybuzz:
      "Crie e descubra personagens num app de celular. O app tem compras opcionais e regras próprias.",
    fictionlab:
      "Ficção interativa construída em cenários criados por usuários. O foco é texto guiado pela história.",
    zeta: "Crie personagens e jogue cenários feitos por usuários. A disponibilidade varia por mercado.",
    characterTavern:
      "Descubra e crie character cards e comece num plano grátis. O foco é chat com personagens.",
    liteLlm:
      "Hospede você mesmo um proxy compatível com chaves virtuais, orçamentos e limites de taxa. Você opera e fornece o acesso aos provedores.",
    portkey:
      "Configure fallbacks, guardrails e monitoramento. As opções de log e implantação dependem da sua configuração.",
    vercel:
      "Funciona com o AI SDK da Vercel e não cobra margem sobre tokens. O roteamento passa pelo serviço hospedado da Vercel.",
    cloudflare:
      "Cache na borda, limite de taxa e roteamento. Confira o custo do faturamento unificado e as configurações de log.",
    requesty:
      "Gateway hospedado com roteamento por latência e opção na UE. Confira a disponibilidade por modelo e configuração.",
    helicone:
      "Gateway de IA com rastreamento de requisições e visão dos gastos. Revise o que é registrado antes de enviar dados sensíveis.",
    eden: "Uma API para modelos de linguagem e serviços como OCR ou tradução. Os recursos dependem do provedor escolhido.",
    together:
      "Inferência serverless e dedicada com as APIs OpenAI, Responses e Anthropic Messages, além de imagens, vídeo e fala. Nenhum modelo sem censura, e os termos proíbem pornografia.",
    bifrost:
      "Hospede você mesmo um gateway em Go com failover e cache semântico. Você configura as implantações e o acesso aos provedores.",
    truefoundry:
      "Políticas de acesso centralizadas e monitoramento para equipes. Revise a implantação e os termos comerciais para sua empresa.",
    llmGateway:
      "Compatível com OpenAI e Anthropic, com opção auto-hospedada. Faturamento e retenção dependem da implantação.",
    deepInfra:
      "Um dos mais baratos por token para modelos abertos padrão, com 200 requisições simultâneas por modelo por padrão. Nenhum modelo sem censura ou de roleplay no catálogo.",
    bedrock:
      "Catálogo de modelos gerenciado com controles de acesso da AWS. Modelos e recursos disponíveis dependem da região.",
    kong: "Adiciona roteamento de modelos e políticas a um gateway de API. Confira quais plugins sua edição inclui.",
    huggingFace:
      "Chame modelos do Hub por vários provedores de inferência. A disponibilidade de modelos e hardware depende do provedor.",
    apiko:
      "Um endpoint compatível para texto, imagem, vídeo e áudio. Confira preço e disponibilidade do modelo que você quer.",
    zerouter:
      "Uma chave para clientes de programação como Claude Code e Codex. Confira preços e roteamento antes de migrar o tráfego.",
    shannon:
      "Oferece o próprio modelo Shannon e vários modelos de pesos abertos modificados. A API cobra por uso.",
    nokeep:
      "Chat e mídia sem cadastro. O histórico fica no navegador, mas os modelos hospedados ainda processam os prompts.",
    icelake:
      "Cota diária de chat mais ferramentas de imagem e vídeo. A API compatível com OpenAI exige um plano pago elegível.",
    uncensoredChat:
      "Chat no navegador com 2.000 tokens iniciais. Mídia e acesso à API dependem do plano.",
    aiDungeon:
      "Aventuras interativas com Story Cards. As assinaturas pagas liberam mais contexto e memórias.",
    talkie:
      "Descubra e crie personagens num catálogo social. Confira as regras de conteúdo do próprio app.",
    perchance:
      "Chat grátis com personagens no navegador, sem cadastro. É uma ferramenta leve para sessões avulsas.",
    candy:
      "Companheiros focados em romance, com voz e imagens. O produto gira em torno de chats com companheiros.",
    ngrok:
      "Roteia chamadas de modelos entre provedores com failover de chaves. Revise roteamento e logs ao configurar.",
    sandbase:
      "Junta chamadas de modelos, dados da web e sandboxes de código numa API. As chamadas grátis têm limite diário.",
    openUncensored:
      "Chave pré-paga, sem conta, sem e-mail: 58 modelos de texto, quase todos abliterados, mais fine-tunes de RP, 20 modelos de imagem e 3 de vídeo. Preço do provedor sem comissão, recargas a partir de $5 que nunca expiram. Sem plano grátis, sem chat web.",
    risuAi:
      "Cliente de chat com personagens de código aberto, com lorebooks, chats em grupo, imagens de emoção e TTS. Você traz e paga a API do modelo.",
    agnai:
      "Cliente de roleplay hospedado ou auto-hospedado, com chats em grupo multiusuário e lorebooks. Os preços do plano hospedado não são públicos.",
    koboldCpp:
      "Executor local em um único arquivo para modelos GGUF, com interface de chat integrada e API compatível com OpenAI. Sem GPU própria, você entra na fila da AI Horde voluntária.",
    talemate:
      "Motor de roleplay multiagente com narrador, diretor e controle do estado do mundo. Ferramenta de instalação própria para usuários avançados.",
    featherless:
      "Mais de 50.000 modelos do Hugging Face com uma chave, 1.398 marcados como “abliterated” e 1.605 como sem censura. O plano Chat de $25 tem tokens ilimitados, mas contexto de 32K, pouca concorrência e só uso pessoal.",
    arliAi:
      "Tokens ilimitados em planos fixos a partir de $15: cerca de 121 modelos de texto, muitos fine-tunes sem restrições ou sem censura, mais geração de imagens. Core e Plus rodam uma requisição por vez.",
    infermatic:
      "Planos fixos a partir de $9 para uma seleção de tunes 70B sem censura e de roleplay, com promessa de não guardar logs. O plano grátis é só web, e planos individuais podem não alimentar apps.",
    chutes:
      "Inferência descentralizada paga por token, a maioria dos modelos de texto em computação confidencial, aceita cripto. Nenhum modelo sem censura e sem plano grátis.",
    kagi: "Assistente multimodelo incluído na busca Kagi. As conversas são apagadas após 24 horas por padrão, e os modelos de ponta exigem o plano mais alto.",
    huggingChat:
      "Converse com modelos abertos por meio de um roteador automático. O código do chat é aberto, e a inferência é cobrada em créditos do Hugging Face.",
    zai: "Chat próprio da Zhipu para modelos GLM, com API separada. A política de privacidade lista o conteúdo das mensagens para treinar modelos.",
    ourDream:
      "Criador de companheiros adultos com chat, imagens e vídeo. A mídia usa moedas que só podem ser compradas com um plano ativo.",
    refuseless:
      "Host só de API para GLM 5.3, DeepSeek V4.1 Flash e Kimi K3.1 Pro abliterados com contexto de 1M, nos formatos OpenAI, Responses e Anthropic Messages. Exige e-mail verificado, sem app de chat.",
    nearAi:
      "API de computação confidencial com dois modelos abliterados e atestação de hardware. Sem formulário, sem checagem de identidade, pague por token.",
    uncensoredLlmAi:
      "Gateway pré-pago com 332 modelos de chat abliterados e sem censura, com checagem diária de recusas. Cartão ou cripto a partir de $3, revenda só com consentimento por escrito.",
    abliterationAi:
      "Modelos abliterados próprios nos formatos OpenAI e Anthropic, uma região na UE e uma camada de políticas para suas próprias regras. Planos a partir de $20 por mês.",
    mancer:
      "Fine-tunes de roleplay como MythoMax e Magnum, com um nível grátis MythoLite. Nenhum modelo abliterado, e os termos proíbem material obsceno ou lascivo.",
  },
  articles: {
    "uncensored-ai-alternatives": {
      question:
        "Qual alternativa ao uncensored.ai mantém o UncensoredLM e soma modelos abliterados?",
      answer:
        "O {{appName}} roda o UncensoredLM direto ao lado de modelos de chat abliterados, modelos mainstream, geração de imagem e vídeo e uma API OpenAI/Anthropic. Venice, NanoGPT e OpenUncensored trazem grandes catálogos de modelos abliterados, enquanto LM Studio e Ollama rodam modelos locais offline.",
    },
    "nofiltergpt-alternatives": {
      question:
        "Alguma alternativa ao NoFilterGPT diz qual modelo usa ou roda offline?",
      answer:
        "O Unrestricted.chat identifica o modelo Dolphin-Mistral, mas roda ele por você. LM Studio, Ollama e Jan rodam modelos baixados no seu aparelho. O {{appName}} tem seletor de modelos e histórico anônimo salvo só no navegador. Os modelos hospedados ainda recebem o prompt.",
    },
    "freedomgpt-alternatives": {
      question: "O que substitui o app desktop offline do FreedomGPT?",
      answer:
        "LM Studio e Jan oferecem apps desktop para modelos baixados. O Ollama dá uma API local e combina com o Open WebUI para ter interface no navegador. O AnythingLLM serve para trabalhar com documentos se você configurar modelos e embeddings locais.",
    },
    "gab-ai-alternatives": {
      question: "O que substitui a Arya para perguntas políticas?",
      answer:
        "Para ver pontos de vista opostos, use o {{appName}} e pergunte a modelos diferentes na mesma conversa. Para pesquisa na web com fontes, teste o Perplexity ou confira os materiais originais pela busca do Grok. Compare as fontes entre as respostas. Todo modelo pode refletir um ponto de vista ou errar um fato.",
    },
    "openrouter-alternatives": {
      question: "Qual substituto do OpenRouter serve para um app em produção?",
      answer:
        "Para tráfego sem censura: OpenUncensored, Refuseless ou NEAR AI Cloud para pesos abliterados a preço de provedor, ou o {{appName}} se você também precisa de modelos mainstream, mídia e chat na mesma chave. Para rotear suas próprias contas de provedor: LiteLLM ou Bifrost auto-hospedados, Vercel hospedado sem margem sobre tokens. Confira fallbacks, retenção e taxas antes de migrar o tráfego.",
    },
    "venice-ai-alternatives": {
      question: "Que opções de privacidade vão além do histórico no navegador?",
      answer:
        "Maple, Confer e Morse descrevem processamento isolado em hardware com verificação. O Lumo criptografa o histórico salvo e o Duck.ai usa um proxy. LM Studio e Ollama rodam modelos baixados no seu aparelho. Cada opção protege uma parte diferente da requisição, então confira onde o prompt é descriptografado e se você precisa de mídia ou API.",
    },
    "character-ai-alternatives": {
      question:
        "Quais apps servem para explorar personagens, histórias longas ou um companheiro fixo?",
      answer:
        "Janitor AI, SpicyChat e Chub têm bibliotecas de personagens. DreamGen e NovelAI dão mais controle sobre uma cena ou história longa. Kindroid e Nomi focam num companheiro ao longo do tempo. Use o SillyTavern se quiser configurar seu próprio backend e seus character cards.",
    },
    "chatgpt-alternative-without-filters": {
      question: "Quais alternativas ao ChatGPT dão mais escolha de modelos?",
      answer:
        "{{appName}} e Venice deixam você escolher modelos com comportamentos de recusa diferentes. O NanoGPT adiciona acesso pré-pago por uso. LM Studio e Ollama rodam modelos baixados no seu aparelho. Claude e Gemini são úteis para escrita ou pesquisa, e as políticas deles continuam valendo.",
    },
    "chatgpt-jailbreak-alternative": {
      question: "O que comparar antes de trocar de modelo?",
      answer:
        "Veja se o serviço diz qual modelo usa, como funciona a cota grátis e onde seu prompt é processado. Teste prompts comuns da sua escrita ou do seu roleplay no {{appName}}, no Venice ou num app local. Respostas e recusas variam por modelo e serviço.",
    },
    "grok-alternative": {
      question:
        "Quais alternativas substituem a busca e os recursos criativos do Grok?",
      answer:
        "O Perplexity é feito para respostas da web com citações. O Gemini oferece Deep Research e vídeo nos planos elegíveis. Venice e {{appName}} juntam seletor de modelos e geração de mídia. Fique com o Grok se pesquisar posts do X no mesmo chat for essencial para você.",
    },
    "chub-ai-alternatives": {
      question: "Posso levar meus character cards do Chub para outro lugar?",
      answer:
        "Sim. Os cards do Chub baixam como PNG ou JSON no formato V2, e SillyTavern, RisuAI e Agnaistic importam direto. O {{appName}} transforma um personagem numa skill para conversar em qualquer modelo. Os lorebooks passam para o SillyTavern e o RisuAI.",
    },
    "crushon-ai-alternatives": {
      question: "Qual alternativa ao CrushOn tem o custo mais previsível?",
      answer:
        "Planos fixos: Kindroid, Nomi e SpicyChat cobram um preço mensal. Pague por uso: {{appName}} e NanoGPT cobram por mensagem, então um mês tranquilo sai mais barato. Rodar um modelo no seu PC com SillyTavern e KoboldCpp não custa nada depois do hardware.",
    },
    "sillytavern-alternatives": {
      question: "Existe alternativa ao SillyTavern que não precisa instalar?",
      answer:
        "Sim. Janitor AI, Chub e Character Tavern rodam no navegador com personagens prontos. O RisuAI também tem versão web. O {{appName}} roda em qualquer navegador, inclusive no iPhone, com os modelos já conectados, então não tem chave de API para configurar.",
    },
    "nanogpt-alternatives": {
      question:
        "Qual alternativa ao NanoGPT oferece modelos abertos com preço fixo?",
      answer:
        "Featherless, Arli AI e Infermatic vendem planos mensais para modelos abertos e sem censura, com limites de contexto ou de requisições paralelas. OpenRouter e Chutes cobram por token. O {{appName}} cobra por mensagem de um saldo único para modelos sem censura, abertos e mainstream.",
    },
    "claude-alternatives": {
      question: "Qual alternativa ao Claude escreve melhor textos longos?",
      answer:
        "GPT e Gemini chegam mais perto em escrita estruturada. Kimi e GLM são modelos abertos fortes com menos recusas. Para a ficção que o Claude recusa, use um modelo sem censura como GLM 5.3 Uncensored ou UncensoredLM no {{appName}}, e mantenha o Claude na mesma conversa para revisar.",
    },
  },
};
