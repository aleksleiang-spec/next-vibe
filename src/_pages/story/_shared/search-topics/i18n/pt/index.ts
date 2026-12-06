import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  related: "Guias e comparações sobre o tema",
  topics: {
    home: {
      title: "Chat de IA sem censura: escolha o modelo | {{appName}}",
      description:
        "Comece um chat de IA sem censura no navegador com créditos grátis de visitante. Escolha um modelo e mantenha o histórico do modo anônimo neste dispositivo.",
      heading: "Como começo um chat sem censura?",
      answer:
        "Abra um chat em modo anônimo e escolha um modelo sem censura. Confirme uma vez que você tem pelo menos 18 anos. Dá para usar os créditos grátis de visitante antes de criar uma conta.",
      link: "Abrir o chat de IA sem censura",
    },
    guest: {
      title: "Chat de IA sem censura e sem conta",
      description:
        "Teste a IA sem censura sem informar e-mail nem cartão. Veja como os créditos de visitante funcionam, onde o histórico fica salvo e quando criar uma conta.",
      heading: "O que faço se os créditos de visitante acabarem?",
      answer:
        "Os créditos de visitante são renovados todo mês. Você pode esperar pela renovação ou criar uma conta grátis para receber mais créditos. O histórico do modo anônimo fica neste navegador.",
      link: "Conversar sem se cadastrar",
    },
    api: {
      title: "API de LLM sem censura com SDKs da OpenAI e Anthropic",
      description:
        "Use modelos sem censura com os SDKs da OpenAI ou da Anthropic. Veja os IDs, os preços por token, um exemplo de requisição e como liberar a chave.",
      heading: "Como faço a primeira chamada à API?",
      answer:
        "Uma compra libera o acesso à API. Crie uma chave, configure a URL abaixo no seu SDK e use um ID da tabela. Para chamar um modelo sem censura, confirme uma vez que você tem pelo menos 18 anos.",
      link: "Usar a API de LLM sem censura",
    },
    platforms: {
      title: "Compare IA sem censura: chat, API e preços",
      description:
        "Compare plataformas de IA sem censura para conversar como visitante, interpretar personagens ou usar a API. Veja preços, modelos e dados que elas guardam.",
      heading: "Por qual plataforma vale a pena começar?",
      answer:
        "Para testar no navegador, procure uma opção com acesso de visitante. Para desenvolver um app, confira os IDs, a cobrança e o acesso à API. Para rodar localmente, busque modelos com pesos para baixar.",
      link: "Comparar plataformas de IA sem censura",
    },
    gpt5: {
      title: "OpenAI GPT-5: ficha técnica e modelo sucessor",
      description:
        "Confira as especificações do GPT-5 original da OpenAI e veja seu sucessor no {{appName}}. Compare o contexto, as entradas aceitas e os preços.",
      heading: "Ainda posso escolher o GPT-5 original?",
      answer:
        "Não. O GPT-5 foi aposentado no {{appName}}: chats e chamadas de API que pedem esse modelo passam para o sucessor indicado acima. A ficha original fica aqui para consulta. Para conversar sem censura, escolha um modelo sem censura na lista.",
      link: "Ver a ficha do GPT-5 e do sucessor",
    },
    lustify: {
      title: "Lustify v8: imagens sem censura e preço por imagem",
      description:
        "Crie imagens sem censura a partir de texto com Lustify v8. Confira o preço por imagem, as entradas aceitas e como fazer um retrato no navegador.",
      heading: "Que tipo de entrada o Lustify v8 aceita?",
      answer:
        "Descreva em texto a pessoa ou o objeto, a luz e o enquadramento. O Lustify v8 cria uma imagem por pedido. Se você já tem uma foto, use um modelo de edição de imagem.",
      link: "Ver o modelo Lustify v8 e seu preço",
    },
    venice: {
      title: "Venice Uncensored 1.2: chat, ID da API e preço",
      description:
        "Teste Venice Uncensored 1.2 no chat. Confira preço, contexto e ID para a API e veja quando vale a pena trocar pela versão Role Play.",
      heading: "Qual versão do Venice devo escolher?",
      answer:
        "Use Venice Uncensored 1.2 para conversar e escrever rascunhos. Para diálogos longos no papel de um personagem, escolha a versão Role Play. Ao usar a API, copie o ID da ficha técnica.",
      link: "Ver a ficha do Venice Uncensored 1.2",
    },
    deepseek: {
      title: "DeepSeek R1 ou V4 Pro? Compare preço e contexto",
      description:
        "Compare DeepSeek R1 e V4 Pro em preço, contexto e raciocínio. Veja o que substituiu o R1 no {{appName}} e onde encontrar DeepSeek sem censura.",
      heading: "Ainda dá para usar o DeepSeek R1?",
      answer:
        "O R1 foi aposentado no {{appName}}: chats e chamadas de API que pedem o R1 agora rodam no DeepSeek V4.1 Flash. Para raciocínios longos, escolha o V4 Pro, com 1 milhão de tokens de contexto contra 164 mil do R1. Para respostas sem censura, use o DeepSeek V4.1 Flash Uncensored.",
      link: "Comparar DeepSeek R1 e V4 Pro",
    },
    wan30: {
      title: "Wan 3.0 sem censura? O que ele permite e preço por clipe",
      description:
        "O Wan 3.0, da Alibaba, transforma texto ou imagem em vídeo com áudio nativo, de até 30 segundos. Veja os filtros no {{appName}} e quanto custa um clipe.",
      heading: "O Wan 3.0 é sem censura?",
      answer:
        "No {{appName}}, não. O Wan 3.0 fica no nosso nível Abertos: não colocamos filtro nenhum, mas o provedor que roda o modelo mantém a própria moderação, e uma geração recusada não custa nada. O Venice.ai marca as próprias variantes do Wan 3.0 como sem censura, mas nós não passamos o Wan 3.0 pelo Venice. Para conteúdo explícito, use os modelos de imagem sem censura.",
      link: "Wan 3.0: filtros e preço por clipe",
    },
    seedance25: {
      title: "Seedance 2.5 Flash sem censura? Filtros e preço",
      description:
        "O Seedance 2.5 Flash, da ByteDance, cria vídeo com áudio a partir de texto ou de uma imagem, até 30 segundos em 480p ou 720p. Veja os filtros e o preço.",
      heading: "O Seedance 2.5 Flash é sem censura?",
      answer:
        "Não. O Seedance 2.5 Flash roda pelo Venice.ai e fica no nosso nível Abertos. Não colocamos filtro, a moderação do provedor continua valendo e uma geração recusada não custa nada. O Venice não marca as variantes do Seedance como sem censura. Hoje o {{appName}} não oferece vídeo explícito.",
      link: "Seedance 2.5 Flash: filtros e preço",
    },
    seedream45: {
      title: "Seedream 4.5: regras de NSFW, preço por imagem, edição",
      description:
        "O Seedream 4.5, da ByteDance, gera e edita imagens a partir de texto e fotos de referência. Veja os limites de NSFW, o preço por imagem e as opções sem censura.",
      heading: "O Seedream 4.5 gera imagens NSFW?",
      answer:
        "Não de forma confiável. O Seedream 4.5 fica no nosso nível Abertos: filtros leves, e tanto a ByteDance quanto o host mantêm as próprias regras de conteúdo, então prompts explícitos podem ser recusados na origem. Não colocamos nenhum filtro por cima. Para imagens explícitas, troque para o Lustify v8 ou o Chroma no nível Sem censura. O Seedream 5.5 é a versão mais nova deste modelo.",
      link: "Seedream 4.5: limites de NSFW e preço",
    },
    liberty: {
      title: "FreedomGPT Liberty: converse online sem o app",
      description:
        "Converse com o FreedomGPT Liberty no navegador, sem o app nem conta no FreedomGPT. Compare com outros modelos sem censura e veja o preço por mensagem.",
      heading: "Isso é o app do FreedomGPT?",
      answer:
        "Não. O {{appName}} roda o Liberty, modelo próprio do FreedomGPT, pela API do FreedomGPT, então você conversa com ele no navegador sem o app nem conta no FreedomGPT. O FreedomGPT não diz em qual modelo o Liberty se baseia. Ele fica no nosso nível Sem censura: confirme uma vez que tem 18 anos ou mais e depois compare as respostas dele com outros modelos sem censura na mesma conversa.",
      link: "FreedomGPT Liberty no navegador",
    },
    arya: {
      title: "Gab AI Arya: chat online, ID da API e preço",
      description:
        "Converse com a Gab AI Arya no navegador ou chame pela API como gab-ai-arya. Compare as respostas com o UncensoredLM e modelos mainstream na mesma conversa.",
      heading: "Dá para usar a Arya por API?",
      answer:
        "Sim. A API do próprio Gab exige um plano Plus ativo. No {{appName}}, qualquer compra dá acesso à API compatível com OpenAI, e a Arya responde com o ID de modelo gab-ai-arya, servida pela própria API do Gab. No navegador, confirme uma vez que tem 18 anos ou mais e pergunte à Arya ao lado de outros modelos num chat só.",
      link: "Gab AI Arya: chat e API",
    },
    fable52: {
      title: "Claude Fable 5.2: especificações, preço e ID da API",
      description:
        "O Claude Fable 5.2 é o modelo de raciocínio de ponta da Anthropic, com 1M de tokens de contexto. Confira o preço por mensagem, as entradas e o ID da API.",
      heading: "O que é o Claude Fable 5.2?",
      answer:
        "O modelo de raciocínio de ponta da Anthropic, feito para síntese profunda e planejamento de longo prazo. Ele substitui o Fable 5.1 no {{appName}}: chats e chamadas de API que pedem o Fable 5.1 ou o Fable 5 rodam no 5.2. Lê texto e imagens, chama ferramentas e segura 1M de tokens de contexto. O ID da API é claude-fable-5.2. Mantém os filtros da Anthropic; escolha um modelo sem censura se quiser respostas sem eles.",
      link: "Claude Fable 5.2: ficha e preço",
    },
    deepseekR1: {
      title: "DeepSeek R1: ficha, substituto e chat online",
      description:
        "DeepSeek R1 é o modelo de raciocínio aberto de janeiro de 2025. Veja a ficha, quem atende os pedidos de R1 no {{appName}} e quando escolher o V4 Pro.",
      heading: "O que é o DeepSeek R1 e o que o substituiu?",
      answer:
        "O modelo de raciocínio de pesos abertos que a DeepSeek lançou em janeiro de 2025: 671 bilhões de parâmetros, 164 mil tokens de contexto, só texto. No {{appName}} ele é um modelo legado: chats e chamadas de API que pedem o R1 rodam no DeepSeek V4.1 Flash, a opção barata para o dia a dia. Para raciocínios longos, escolha o DeepSeek V4 Pro, com 1 milhão de tokens de contexto. Para respostas sem recusas, use o DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1: ficha e substituto",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro online: contexto 1M, API deepseek-v4-pro",
      description:
        "Converse com o DeepSeek V4 Pro online ou chame-o como deepseek-v4-pro: MoE de 1,6 trilhão de parâmetros, contexto 1M, ferramentas. O Pro atual da DeepSeek.",
      heading: "Existe DeepSeek V4.1 Pro ou um V4 Pro sem censura?",
      answer:
        "Nenhum dos dois. O V4 Pro é o modelo Pro atual da DeepSeek: um mixture-of-experts de 1,6 trilhão de parâmetros com licença MIT, 1 milhão de tokens de contexto, chamadas de ferramentas, só texto. Ele fica no nosso nível Abertos: não colocamos filtro, mas o treinamento da DeepSeek ainda molda algumas respostas. Não existe versão sem censura do V4 Pro; para respostas sem recusas, use o DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro: contexto 1M e API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored: abliterado e online",
      description:
        "Converse online com o DeepSeek V4.1 Flash Uncensored: DeepSeek abliterado, contexto 1M, lê imagens, ID de API venice-deepseek-v4.1-flash-uncensored.",
      heading: "O que é o DeepSeek V4.1 Flash Uncensored?",
      answer:
        "A versão abliterada do DeepSeek V4.1 Flash feita pela Venice.ai: o modelo convencional, levemente alterado para parar de se esquivar. Mesmo treinamento, mesma visão de mundo: o enquadramento da DeepSeek ainda molda as respostas políticas. Ele lê imagens, chama ferramentas e aceita 1 milhão de tokens de contexto. ID de API: venice-deepseek-v4.1-flash-uncensored. Você confirma uma única vez que tem 18 anos ou mais. A alternativa sem censura mais barata é o GLM 5.3 Flash Uncensored.",
      link: "DeepSeek V4.1 Flash Uncensored no navegador",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored: GLM abliterado, chat e API",
      description:
        "GLM 5.3 Flash Uncensored é o GLM da Z.AI sem recusas: MoE de 320 bilhões, 1M de contexto, lê imagens e usa ferramentas. Chat online ou via API.",
      heading: "O que é o GLM 5.3 Flash Uncensored?",
      answer:
        "O GLM 5.3 Flash da Z.AI, abliterado: sem recusas, com o mesmo treinamento e a mesma visão de mundo, política incluída. Um mixture-of-experts de 320 bilhões de parâmetros que lê imagens, chama ferramentas e aceita 1 milhão de tokens de contexto, servido pela Venice.ai, NanoGPT e outros hosts. ID de API: glm-5.3-flash-uncensored. Você confirma uma única vez que tem 18 anos ou mais. Para o raciocínio mais pesado, suba para o GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored: chat e API",
    },
  },
};
