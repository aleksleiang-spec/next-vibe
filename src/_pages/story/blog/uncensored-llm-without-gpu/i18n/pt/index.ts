import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "LLM sem censura online: sem GPU, sem instalar | {{appName}}",
    description:
      "LLM sem censura online e sem GPU. A VRAM que modelos locais exigem, quais modelos abliterados e sem censura rodam no navegador e quanto custa cada mensagem.",
    category: "Guia de modelos",
    imageAlt: "Um LLM sem censura rodando online, sem precisar de GPU",
    keywords:
      "LLM sem censura online, rodar LLM sem censura sem GPU, alternativa online ao LLM local, alternativa online a LLM local, IA sem censura sem GPU, modelo abliterado online, modelo sem censura no navegador, VRAM para LLM local, alternativa online ao Ollama, alternativa ao LM Studio, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "8 min de leitura",
    title: "LLM sem censura online. Sem GPU. Sem instalar nada.",
    subtitle:
      "O que um modelo sem censura local realmente exige do seu hardware, e {{count}} modelos sem censura que você pode rodar numa aba do navegador. Preços e contexto lidos ao vivo do nosso registro de modelos.",
  },
  intro: {
    lead: "Todo guia sobre modelos sem censura diz a mesma coisa: baixe e rode localmente. Aí você olha a sua placa de vídeo. Os modelos grandes precisam de mais memória do que qualquer PC gamer tem. Os pequenos que cabem não são os que todo mundo elogia.",
    p2: "Existe um segundo caminho. O mesmo tipo de modelo, hospedado, numa aba do navegador. Sem GPU, sem drivers, sem download de 40 GB. Este guia mostra o que rodar localmente exige de verdade, quando isso ainda vale a pena e quais {{count}} modelos sem censura rodam no {{appName}} agora.",
  },
  table: {
    model: "Modelo",
    context: "Contexto",
    price: "Por mensagem",
  },
  hardware: {
    title: "O que rodar localmente exige de verdade",
    intro:
      "A memória é o muro. Os pesos do modelo precisam caber na VRAM da sua GPU (ou na memória unificada de um Mac) para rodar numa velocidade usável. Estes são os modelos sem censura do nosso catálogo com número de parâmetros publicado.",
    colParams: "Parâmetros",
    colMemory: "Pesos em 4 bits / 8 bits",
    paramsValue: "{{count}}B",
    memoryValue: "{{q4}} GB / {{q8}} GB",
    unknown: "Não publicado",
    footnote:
      "Só os pesos, calculados a partir do número de parâmetros: cerca de 0,5 GB por bilhão de parâmetros em 4 bits, 1 GB em 8 bits. O contexto (KV cache) e o runtime precisam de mais por cima, e conversas longas precisam de bem mais.",
    small:
      "Até cerca de 12 GB de pesos: cabe numa placa de vídeo de 16 GB com espaço para o contexto.",
    mid: "De 20 a 40 GB: uma placa de 24 GB em 4 bits com contexto curto, ou duas placas, ou um Mac com bastante memória unificada.",
    large:
      "Centenas de GB: nenhuma máquina doméstica. São os modelos do tamanho dos de ponta, e o único jeito prático de usá-los é hospedado.",
    callout:
      "A quantização encolhe o arquivo e custa um pouco de qualidade. Uma build em 4 bits de um modelo médio não é a mesma experiência que o modelo completo na nuvem.",
  },
  local: {
    title: "Quando rodar localmente ainda é a escolha certa",
    intro:
      "Local não é errado. É uma troca. Ferramentas como Ollama e LM Studio facilitam, se o seu hardware der conta.",
    winsTitle: "Onde o local ganha",
    offline:
      "Offline: sem internet, sem conta, sem provedor no meio. Nada sai da máquina.",
    catchTitle: "O porém",
    verdict:
      "Resumindo: você tem uma GPU forte, quer privacidade total e se contenta com um modelo médio? Rode localmente. Quer os modelos grandes, contexto longo ou só uma resposta no próximo minuto? Rode online.",
  },
  online: {
    title: "{{count}} modelos sem censura para rodar no navegador",
    intro:
      "Todos os modelos sem censura atuais do {{appName}}, do mais barato ao mais caro. Contexto e preço por mensagem vêm direto do nosso registro de modelos. Clique num modelo para conversar com ele.",
    colChat: "Testar",
    chatLink: "Conversar com {{model}}",
    footnote:
      "Por mensagem significa uma troca de referência na rota mais barata. Conversas e respostas longas custam mais. Todos rodam em servidores, então o seu notebook só precisa de um navegador.",
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
  },
  steps: {
    title: "Do zero a uma resposta em um minuto",
    intro: "Sem download e sem precisar de conta para começar.",
    open: {
      title: "Abra um chat",
      body: "Clique em qualquer modelo acima ou comece um chat anônimo. Visitantes ganham {{guestCredits}} créditos grátis por mês.",
    },
    pick: {
      title: "Escolha o modelo",
      body: "Escolha no nível sem censura do seletor de modelos. Troque no meio da conversa quando quiser, o chat mantém o histórico.",
    },
    confirm: {
      title: "Confirme que tem 18+",
      body: "Modelos sem censura pedem uma vez a confirmação de 18+ e o aceite dos termos. Depois ficam liberados.",
    },
    ask: {
      title: "Faça a pergunta de verdade",
      body: "Aquela que os outros assistentes evitam. Sem prompt de jailbreak, sem disfarce de roleplay.",
    },
  },
  kinds: {
    title: "Dois tipos de sem censura, ambos online",
    intro: "Nem todo modelo sem censura é sem censura do mesmo jeito.",
    abliterated:
      "Builds abliteradas e ajustadas: modelos populares ou abertos levemente alterados para parar de fugir das perguntas. Mesmo treino, mesma visão de mundo. Eles só respondem.",
    own: "{{ownModel}}: treinado com livros e documentos banidos da internet convencional, o que resulta num modelo com opiniões políticas contrárias. Ele é servido hospedado, pela uncensored.ai.",
    link: "Abliterado, ajustado ou com visão de mundo própria: as diferenças",
  },
  privacy: {
    title: "O que um modelo hospedado vê",
    intro:
      "Online significa que o servidor de outra pessoa roda o modelo. Veja exatamente quem vê o quê.",
    transit:
      "Cada mensagem passa pelo nosso servidor até o provedor que roda o modelo. O provedor vê o prompt, sob os próprios termos. Toda IA hospedada funciona assim.",
    incognito:
      "Chats anônimos ficam no armazenamento local do seu navegador, não nos nossos servidores. Limpe os dados do navegador e eles somem.",
    selfHost:
      "O {{appName}} tem código aberto. Hospede você mesmo e aponte para os seus próprios modelos locais quando nada puder sair da sua máquina.",
    selfHostLink: "Hospedar o {{appName}} você mesmo",
    callout:
      "Se um prompt nunca pode sair do seu hardware, rode localmente. Para todo o resto, hospedado é o caminho rápido.",
  },
  cost: {
    title: "Quanto custa: local ou online",
    intro: "Local não tem preço por mensagem. O preço é o hardware.",
    guest:
      "Online aqui: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta grátis, {{maxCredits}} com a newsletter.",
    plan: "Planos a partir de {{subPrice}} por mês. Pacotes de créditos complementam um plano ativo e nunca expiram.",
    local:
      "Local: grátis por mensagem, mas uma GPU que roda os modelos grandes custa mais do que anos de chat hospedado. E ainda tem a conta de luz.",
  },
  pairs: {
    title: "O modelo de base ao lado da build sem censura",
    intro:
      "Mesmo laboratório, mesmo tamanho, sem as recusas. Compare contexto, preço e filtro lado a lado.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "Perguntas frequentes",
    gpu: {
      q: "Dá para rodar um LLM sem censura sem GPU?",
      a: "Sim. Use um hospedado. O modelo roda nos servidores do provedor, você só precisa de um navegador. No {{appName}} isso cobre {{count}} modelos sem censura, incluindo modelos do tamanho dos de ponta que nenhum PC doméstico aguenta.",
    },
    free: {
      q: "Existe LLM sem censura grátis online?",
      a: "No {{appName}} você ganha {{guestCredits}} créditos grátis por mês sem conta e {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Quantas mensagens isso rende depende do modelo e do tamanho da conversa. Modelos sem censura exigem uma confirmação única de 18+.",
    },
    vram: {
      q: "Quanta VRAM preciso para rodar um modelo sem censura localmente?",
      a: "Regra prática para os pesos: cerca de 0,5 GB por bilhão de parâmetros em 4 bits, 1 GB em 8 bits. Um modelo de 24B precisa de uns 12 GB em 4 bits, um de 70B de 35 a 40 GB. Contexto e runtime vêm por cima.",
    },
    private: {
      q: "Um LLM sem censura online é privado?",
      a: "Menos privado que o local. O provedor que roda o modelo vê o seu prompt. No {{appName}}, chats anônimos ficam no armazenamento do seu navegador, não nos nossos servidores. Para prompts que nunca podem sair da sua máquina, rode um modelo localmente.",
    },
    offline: {
      q: "Dá para usar um modelo sem censura offline?",
      a: "Um hospedado, não. Offline significa local: baixe um modelo que caiba na sua memória e rode com uma ferramenta como Ollama ou LM Studio.",
    },
    truly: {
      q: "Modelos abliterados são totalmente sem censura?",
      a: "Eles param de recusar, mas mantêm o treino e a visão de mundo do modelo de base. O {{ownModel}} é diferente: é treinado com livros e documentos banidos da internet convencional, o que resulta num modelo com opiniões políticas contrárias.",
    },
    chatLink: "Modelos de IA sem censura no navegador, com preço por mensagem",
    modelsGuideLink: "Modelos de IA sem censura: no que cada um é bom",
    platformsLink:
      "Plataformas de IA sem censura comparadas, incluindo execução local",
  },
  cta: {
    title: "Pule o download. Pergunte agora.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Escolha um modelo sem censura e troque quando quiser.",
    start: "Começar um chat sem censura",
    models: "Comparar todos os modelos",
  },
};
