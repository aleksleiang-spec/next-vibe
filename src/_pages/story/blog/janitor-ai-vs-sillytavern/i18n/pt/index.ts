import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Janitor AI ou SillyTavern: custo, privacidade e instalação",
    description:
      "Janitor AI é um site de personagens hospedado. SillyTavern é um app grátis que você roda com uma API de modelo. Instalação, custo, exportação e privacidade.",
    category: "Comparação",
    imageAlt:
      "Janitor AI vs SillyTavern: chat de personagens hospedado contra um frontend que você mesmo roda",
    keywords:
      "Janitor AI vs SillyTavern, SillyTavern vs Janitor AI, Janitor AI ou SillyTavern, alternativa ao Janitor AI, como usar SillyTavern, SillyTavern é grátis, Janitor AI proxy, SillyTavern cost, Janitor+ preço, exportar chats Janitor AI, roleplay com IA sem censura, uncensored roleplay, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "8 min de leitura",
    title: "Janitor AI vs SillyTavern: pagar aluguel ou ter casa própria",
    subtitle:
      "Um site de personagens hospedado contra um frontend que você mesmo roda. Conferido nas páginas oficiais dos dois projetos em {{date}}.",
  },
  intro: {
    lead: "Janitor AI e SillyTavern colocam você num chat com um personagem. Todo o resto é diferente: quem hospeda, quem paga o modelo, onde ficam seus chats e o que acontece quando você quer ir embora.",
    p2: "Janitor AI é um site e um app com milhões de bots públicos e modelos próprios. SillyTavern é um software livre e de código aberto (AGPL-3.0) que roda no seu computador e conversa com qualquer API de modelo que você conectar. Este guia responde a uma pergunta só: qual dos dois combina com o jeito que você quer fazer roleplay. Todos os fatos abaixo vêm das páginas oficiais dos projetos, lidas em {{date}}.",
  },
  answer: {
    title: "A resposta curta",
    a: "Escolha o Janitor AI se você quer abrir o navegador e conversar hoje mesmo. Contas grátis têm chats ilimitados nos modelos padrão, com cerca de 9 mil tokens de contexto. O Janitor+ custa {{monthly}} por mês na App Store.",
    b: "Escolha o SillyTavern se você quer controle e seus chats no seu próprio disco. O software é grátis, mas você paga o provedor do modelo por token ou roda um modelo local no seu próprio hardware.",
    c: "Os dois aceitam a sua própria chave de API. O Janitor AI chama isso de proxy, o SillyTavern de conexão de API. É essa chave que decide qual modelo escreve e o que ele pode escrever.",
  },
  table: {
    title: "Lado a lado",
    intro:
      "Em {{date}}, segundo as páginas de ajuda, a documentação e a página na loja de cada projeto.",
    colTopic: "Tema",
    colA: "Janitor AI",
    colB: "SillyTavern",
    rows: {
      what: {
        label: "O que é",
        a: "Site hospedado e app de celular com uma biblioteca pública de personagens.",
        b: "Frontend de código aberto (AGPL-3.0) que você instala e roda. Versão mais recente: 1.19.1.",
      },
      setup: {
        label: "Instalação",
        a: "Crie uma conta e converse. Para usar seu próprio modelo: ícone de engrenagem, API Settings, informe nome do modelo, URL do proxy e chave.",
        b: "Instale Node.js e Git, clone a branch release, rode Start.bat ou start.sh e depois conecte uma API de modelo.",
      },
      models: {
        label: "Modelos",
        a: "Os modelos de chat padrão do Janitor, swipes do Janitor+ com os melhores modelos dele ou sua própria chave via proxy.",
        b: "Qualquer API conectada: OpenAI, Claude, Google, Mistral, OpenRouter, DeepSeek e outras, ou local com KoboldCpp, llama.cpp e Ollama.",
      },
      price: {
        label: "Preço",
        a: "Plano grátis. Janitor+ por {{weekly}} na semana, {{monthly}} no mês ou {{yearly}} no ano (App Store).",
        b: "Software grátis. Você paga a API do modelo por token, ou nada a mais com um modelo local.",
      },
      adult: {
        label: "Conteúdo adulto",
        a: "Bots com temas sexuais ou românticos precisam ser marcados como Limitless. O app de celular começa em Safe Mode até você ativar o NSFW pelo site.",
        b: "Não filtra nada por conta própria. O modelo e o provedor que você conectar definem as regras.",
      },
      data: {
        label: "Onde ficam os chats",
        a: "Nos servidores do Janitor, vinculados à sua conta.",
        b: "Na pasta data da sua instalação (data/default-user por padrão).",
      },
      export: {
        label: "Exportação",
        a: "Não achamos nenhum artigo de ajuda sobre exportar chats ou personagens. Excluir a conta apaga personagens, personas e posts para sempre.",
        b: "Chats exportam como .jsonl (dá para importar de novo) ou .txt. Personagens são importados de arquivo e exportados pela lista de personagens.",
      },
      phone: {
        label: "Celular",
        a: "App oficial para iOS e Android.",
        b: "Sem app. Você roda um servidor e abre no navegador do celular, com o acesso remoto configurado por você.",
      },
    },
  },
  cost: {
    title: "Quanto custa de verdade",
    intro:
      "Nenhum dos dois tem taxa escondida. A diferença é quem manda a conta para você.",
    a: "Janitor AI: grátis, ou Janitor+ por {{monthly}} por mês, com 5x mais contexto, respostas prioritárias e swipes mensais com os melhores modelos dele. Com seu próprio proxy, você paga também esse provedor.",
    b: "SillyTavern: o app não custa nada. Cada resposta custa o que seu provedor cobra pelos tokens enviados e recebidos. Todo o histórico que você mantém no contexto é enviado de novo a cada resposta.",
    math: "Conta de exemplo, não uma medição: uma resposta que envia {{contextTokens}} tokens de histórico e recebe {{replyTokens}} de volta custa cerca de {{perReply}} pelo preço de tabela da Venice para o GLM 5.3 Flash Uncensored ({{inputPrice}} de entrada e {{outputPrice}} de saída por milhão de tokens). Dá uns {{perThousand}} a cada 1.000 respostas. Contexto maior ou modelo mais caro, conta maior.",
  },
  example: {
    title: "Exemplo: um personagem, dos dois jeitos",
    intro:
      "Digamos que você quer uma aventura longa, de romance lento, com um personagem fixo. É este tipo de configuração que você digitaria:",
    inputLabel: "Exemplo de entrada do usuário, não é resposta de modelo",
    input:
      "Capitã Mara Vell, contrabandista que deve dinheiro à guilda do porto. Humor seco, nunca implora. Cenário: eu sou o novo navegador e acabei de descobrir que a carga está viva.",
    aTitle: "No Janitor AI",
    aOne: "Crie o personagem no site e escolha Limited ou Limitless conforme os temas.",
    aTwo: "Converse no modelo padrão, ou abra API Settings e adicione seu próprio modelo de proxy, URL e chave.",
    aThree:
      "O personagem e o chat ficam na sua conta do Janitor. Planeje a saída antes de a história crescer: não existe exportação documentada.",
    bTitle: "No SillyTavern",
    bOne: "Instale Node.js e Git, clone a branch release e inicie o servidor.",
    bTwo: "Abra API Connections e adicione a chave de um provedor ou um backend local.",
    bThree:
      "Crie o personagem ou importe um arquivo de card e comece a conversar.",
    bFour:
      "Faça backup da pasta data. Exporte o chat como .jsonl se quiser levá-lo para outra instalação.",
  },
  criteria: {
    title: "Como decidir",
    aTitle: "O Janitor AI combina com você se",
    aOne: "Você quer começar em um minuto, no celular, sem instalar nada.",
    aTwo: "Você gosta de explorar uma grande biblioteca pública de personagens criados por outras pessoas.",
    aThree:
      "Você não se importa que seus chats fiquem no servidor de outra empresa.",
    bTitle: "O SillyTavern combina com você se",
    bOne: "Você quer chats e personagens como arquivos na sua própria máquina.",
    bTwo: "Você quer escolher qualquer modelo, local ou na nuvem, e ajustar prompts e presets.",
    bThree:
      "Você não tem problema em rodar e atualizar um pequeno servidor por conta própria.",
  },
  limits: {
    title: "O que esta comparação não consegue dizer",
    intro:
      "Só afirmamos o que os projetos publicam. Algumas coisas eles não publicam.",
    one: "A página da política de privacidade do Janitor AI não carregou para nós na data da checagem, então não afirmamos nada sobre por quanto tempo ele guarda os chats.",
    two: "O guia de proxy do Janitor AI usa o OpenRouter como exemplo. Outros provedores compatíveis com OpenAI podem funcionar, mas o guia não lista nenhum.",
    three:
      "A própria documentação do SillyTavern avisa que o servidor dele não é seguro o bastante para ficar aberto na internet. O acesso remoto é responsabilidade sua.",
    four: "A qualidade depende do modelo que você escolhe, não do frontend. Nenhuma das duas ferramentas faz um modelo fraco escrever melhor.",
  },
  us: {
    title: "Onde o {{appName}} entra",
    intro:
      "Uma terceira opção: hospedado como o Janitor AI, portátil como o SillyTavern. {{modelCount}} modelos num só chat, {{uncensored}} deles sem censura.",
    cards:
      "Cards entram e saem: importe um Character Card V1, V2 ou V3 em .json ou .png como personagem seu, e exporte qualquer personagem seu como PNG V2 e arquivo JSON para o SillyTavern. Lorebooks não são importados.",
    models:
      "Modelos: os mesmos modelos sem censura que o pessoal do SillyTavern conecta, sem chave para colar. {{veniceModels}} dos nossos modelos rodam pela Venice e {{nanoGptModels}} pela NanoGPT. Modelos sem censura pedem uma confirmação única de 18+.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta.",
    api: "API: endpoints compatíveis com OpenAI, então o SillyTavern pode usar nossos modelos como fonte personalizada. Qualquer compra libera o acesso à API.",
    weak: "Onde os outros ganham: o Janitor AI tem uma biblioteca pública de personagens muito maior. O SillyTavern oferece extensões, presets e modelos totalmente locais. Ainda não importamos lorebooks.",
    skillsLink: "Ver personagens e skills",
    buildLink: "Criar seu próprio personagem",
    modelLink: "GLM 5.3 Flash Uncensored: preços e rotas",
    versusLink: "{{appName}} vs Janitor AI: comparação completa",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Janitor AI ou SillyTavern: qual é melhor para roleplay?",
      a: "Nenhum dos dois escreve as respostas. Quem escreve é o modelo. O Janitor AI é melhor se você quer zero configuração e uma biblioteca pública de bots. O SillyTavern é melhor se você quer controle, qualquer modelo e chats guardados na sua máquina.",
    },
    free: {
      q: "O SillyTavern é grátis?",
      a: "Sim, o software é grátis e de código aberto, sob a AGPL-3.0. O modelo não é, a menos que você rode um localmente no seu hardware. APIs na nuvem cobram por token.",
    },
    move: {
      q: "Dá para levar meus personagens do Janitor AI para o SillyTavern?",
      a: "O Janitor AI não documenta exportação de personagens nem de chats. Você pode recriar o personagem no SillyTavern copiando a descrição pública para um novo card. Cards que já existem como arquivo importam direto.",
    },
    private: {
      q: "Qual dos dois é mais privado?",
      a: "O SillyTavern com modelo local: nada sai da sua máquina. Com uma API na nuvem, o provedor vê seus prompts. O Janitor AI guarda os chats nos servidores dele, vinculados à sua conta.",
    },
    phone: {
      q: "O SillyTavern funciona no celular?",
      a: "Não há app. Você roda o SillyTavern num computador ou servidor e abre no navegador do celular, o que exige acesso remoto configurado com segurança. O Janitor AI tem apps oficiais para iOS e Android.",
    },
  },
  sources: {
    title: "Fontes",
    intro: "Só fontes primárias, todas lidas em {{date}}.",
    items: {
      janitorPlus:
        "Ajuda do Janitor AI: o que o Janitor+ e o plano grátis incluem.",
      janitorStore: "Página na App Store dos EUA: preços do Janitor+.",
      janitorProxy: "Ajuda do Janitor AI: guia rápido de proxy.",
      janitorLimitless: "Ajuda do Janitor AI: Limited vs Limitless.",
      janitorApp: "Ajuda do Janitor AI: moderação no app de celular.",
      janitorDelete: "Ajuda do Janitor AI: excluir a conta.",
      stInstall: "Documentação do SillyTavern: instalação no Windows.",
      stApis: "Documentação do SillyTavern: conexões de API.",
      stChats:
        "Documentação do SillyTavern: gerenciamento e exportação de chats.",
      stAdmin: "Documentação do SillyTavern: administração e segurança.",
      stReleases: "Versões do SillyTavern: versão 1.19.1.",
      veniceModels:
        "API de modelos da Venice: preço de tabela do GLM 5.3 Flash Uncensored.",
    },
  },
  cta: {
    title: "Sem instalar nada. Cards que viajam com você.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem conta e sem chave de API.",
    start: "Começar um roleplay",
    chat: "Abrir um chat anônimo",
  },
};
