import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ IA sem censura: modelos, grátis e API | {{appName}}",
    description:
      "IA sem censura sem rodeios: melhores modelos, abliterados vs ajuste fino, créditos grátis sem cadastro, preços reais, privacidade, chaves API e self-hosting.",
    category: "FAQ",
    imageAlt: "Perguntas sobre IA sem censura, respondidas",
    keywords:
      "FAQ de IA sem censura, melhor chat de IA sem censura, melhor chatbot de IA sem censura, ChatGPT sem restrições, ChatGPT sem limites, abliterado vs sem censura, o que é abliterated, IA sem censura grátis, API de IA sem censura, IA sem censura self-hosted, UncensoredLM, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Melhor chat de IA sem censura, ChatGPT sem restrições, abliterado vs sem censura, preços e API. Cada uma respondida em uma frase.",
  linkLabel: "FAQ de IA sem censura: respostas diretas",
  footerLabel: "FAQ de IA sem censura",
  back: "IA sem censura",
  hero: {
    category: "FAQ",
    readTime: "5 min de leitura",
    updated: "Atualizado em {{date}}",
    title: "IA sem censura: respostas diretas",
    subtitle:
      "As perguntas que as pessoas fazem sobre chat de IA sem censura, respondidas logo na primeira frase. Todo número desta página é lido ao vivo do nosso catálogo de modelos e da nossa tabela de preços.",
  },
  lead: "O {{appName}} é uma plataforma de chat de IA sem censura com {{modelCount}} modelos de chat de {{labCount}} laboratórios, {{uncensored}} deles no nível sem censura. Visitantes recebem {{guestCredits}} créditos grátis por mês sem conta. Os planos pagos começam em {{subPrice}} por mês.",
  disclosure:
    "Transparência: este é o nosso próprio site. Quando outra plataforma serve melhor para uma tarefa, dizemos isso. Os dados das plataformas vêm da nossa comparação com fontes.",
  toc: "Nesta página",
  readMore: "Leia mais",
  best: {
    q: "Qual é o melhor chat de IA sem censura?",
    a: "Depende da tarefa. Para muitos modelos sem censura e mainstream num só chat no navegador, com créditos grátis e sem cadastro: {{appName}}. Para um app focado em privacidade com modelos sem censura próprios: Venice.ai. Para pagar por uso num catálogo enorme: NanoGPT. Para roleplay com personagens: Janitor AI ou SillyTavern. Para privacidade total no seu próprio hardware: Ollama ou LM Studio.",
    tableIntro:
      "As plataformas mais comparadas, com preços e filtros tirados das próprias páginas delas. A comparação completa cobre {{platformCount}}.",
    link: "Comparação completa: {{platformCount}} plataformas de IA sem censura, com fontes",
  },
  different: {
    q: "O que o {{appName}} tem de diferente?",
    a: "Modelos mainstream, abliterados e realmente sem censura numa só conta, e você escolhe o nível de filtro em cada chat. {{modelCount}} modelos de chat de {{labCount}} laboratórios, os mesmos modelos numa API compatível com OpenAI e Anthropic, e a plataforma inteira é open source e pode ser auto-hospedada.",
    link: "Como o {{appName}} se compara com {{platformCount}} outras plataformas",
  },
  chatgpt: {
    q: "Existe um ChatGPT sem restrições?",
    a: "Não. A OpenAI mantém o mesmo treinamento de segurança em todo modelo GPT, no ChatGPT, na API e no {{appName}}. Os prompts de jailbreak param de funcionar na próxima atualização. O que funciona é outro modelo: um modelo abliterado, que é um modelo mainstream com as recusas cortadas, ou um modelo realmente sem censura como o UncensoredLM.",
    tableIntro: "O que muda quando você deixa o GPT.",
    colOption: "Opção",
    colRefusals: "Recusas",
    colWorldview: "Visão de mundo",
    colExamples: "Teste no {{appName}}",
    gpt: {
      name: "ChatGPT / modelos GPT",
      refusals: "Recusa ou enrola em temas sensíveis",
      worldview: "Mainstream",
    },
    abliterated: {
      name: "Modelos abliterados",
      refusals: "Recusas removidas dos pesos",
      worldview: "A mesma do modelo base",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Treinado para responder",
      worldview: "Opiniões políticas contrárias",
    },
    gptExamples: "Todos os modelos GPT, com os filtros",
    link: "ChatGPT sem restrições: as alternativas que funcionam",
    jailbreakLink: "Por que os jailbreaks do ChatGPT sempre quebram",
  },
  abliterated: {
    q: "Abliterado vs sem censura: qual é a diferença?",
    a: "A abliteração é uma das formas de tornar um modelo sem censura. Ela edita os pesos de um modelo mainstream para remover a direção da recusa, então conhecimento, estilo e visão de mundo continuam iguais. Sem censura é o termo geral: também inclui fine-tunes treinados para responder livremente e modelos treinados com outro material. O UncensoredLM é treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
    tableIntro:
      "Três formas de um modelo ficar sem censura, da menor mudança à maior.",
    colMethod: "Método",
    colChanges: "O que muda",
    colStays: "O que fica",
    colExamples: "Exemplos no {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterado",
        changes: "Recusas cortadas dos pesos",
        stays: "Conhecimento, estilo de escrita, visão de mundo",
      },
      fineTuned: {
        method: "Fine-tuned",
        changes: "As recusas e muitas vezes a voz",
        stays: "A maior parte do conhecimento do modelo base",
      },
      ownWorldview: {
        method: "Visão de mundo própria",
        changes: "O material de treinamento e as próprias respostas",
        stays: "Nada do enquadramento de um modelo mainstream",
      },
    },
    none: "Nenhum no ar agora",
    link: "Modelos abliterados vs sem censura, explicados em detalhe",
    hubLink: "Teste modelos abliterados no chat",
  },
  models: {
    q: "Quais modelos sem censura posso usar?",
    a: "{{count}} modelos de chat sem censura estão no ar agora, a partir de {{cheapestCredits}} créditos por mensagem. Cada um leva à sua página, com janela de contexto, preço e o método por trás.",
    empty:
      "Nenhum modelo de chat sem censura está no ar nesta instância agora.",
    colModel: "Modelo",
    colKind: "Tipo",
    colContext: "Contexto",
    colCredits: "Créditos por mensagem",
    footnote:
      "Os créditos por mensagem cobrem {{input}} tokens de entrada e {{output}} tokens de saída na rota mais barata. 1 crédito = {{creditValue}}.",
    link: "Todos os modelos sem censura com chat ao vivo",
  },
  free: {
    q: "Existe IA sem censura grátis?",
    a: "Sim. Visitantes recebem {{guestCredits}} créditos grátis por mês, sem conta e sem cartão. Uma conta grátis com e-mail confirmado recebe até {{freeCredits}} créditos por mês, {{maxCredits}} com a newsletter. O modelo sem censura mais barato custa {{cheapestCredits}} créditos por mensagem.",
    link: "IA sem censura grátis: o que cada plataforma realmente dá",
    noSignUpLink:
      "Chat de IA sem censura e sem cadastro: créditos de visitante",
  },
  noSignUp: {
    q: "Posso usar IA sem censura sem criar conta?",
    a: "Sim. Abra o {{appName}} no navegador como visitante: você recebe {{guestCredits}} créditos grátis por mês sem cadastro, sem e-mail e sem cartão. Confirme uma única vez que tem 18 anos ou mais, escolha um modelo sem censura e comece a conversar na hora.",
  },
  price: {
    q: "Quanto custa um chat de IA sem censura?",
    a: "Os planos começam em {{subPrice}} por mês: {{planList}}. 1 crédito vale {{creditValue}}, e a página de cada modelo mostra o preço por mensagem. Assinantes podem recarregar com pacotes de créditos ({{packPrice}} por {{packCredits}} créditos) que nunca expiram.",
    colPlan: "Plano",
    colPrice: "Preço",
    colCredits: "Créditos",
    link: "Preços e planos",
  },
  payment: {
    q: "Como posso pagar?",
    a: "Aceitamos agora: {{payment}}. Os planos são cobrados por mês ou por ano. Os pacotes de créditos recarregam um plano ativo e nunca expiram.",
    link: "Planos e pagamento",
  },
  api: {
    q: "Existe uma API de IA sem censura?",
    a: "Sim. Os mesmos modelos sem censura respondem em endpoints compatíveis com OpenAI e Anthropic em {{apiBaseUrl}}. As chaves de API são liberadas com qualquer compra, a partir de {{apiSubPrice}}. Créditos grátis não liberam a API.",
    link: "API de LLM sem censura: ids de modelo, preços e código",
    docsLink: "Documentação da API",
  },
  selfHost: {
    q: "Posso hospedar por conta própria?",
    a: "Sim. O {{appName}} é open source: o código do app tem licença MIT, o núcleo do framework next-vibe é GPL-3.0. Clone o repositório, instale com Bun e inicie. A configuração acontece no navegador.",
    link: "Guia de self-hosting",
    repoLink: "Código-fonte no GitHub",
  },
  privacy: {
    q: "Os chats de IA sem censura são privados?",
    a: "Contas, chats e arquivos ficam nos nossos próprios servidores na Alemanha. Chats anônimos ficam no seu navegador, não nos nossos servidores. O provedor de IA recebe cada prompt para responder. Sem rastreadores de terceiros, sem pixels de anúncio. Com uma conta, você pode exportar seus dados ou excluir a conta nas configurações.",
    link: "Política de privacidade",
  },
  legal: {
    q: "IA sem censura é legal? Preciso ter 18 anos?",
    a: "Usar um modelo que recusa menos é legal. O que você faz com as respostas segue as mesmas leis de qualquer outro texto. Antes do seu primeiro modelo sem censura, você confirma uma vez que tem 18 anos ou mais.",
  },
  nsfw: {
    q: "Uma IA sem censura escreve ficção adulta e temas sombrios?",
    a: "Sim, depois da confirmação única de maioridade (18+). Os modelos do nível sem censura escrevem violência, vilões e cenas adultas que os modelos mainstream amenizam ou recusam. Para histórias longas, escolha um modelo com janela de contexto grande.",
    link: "Escritor de IA sem censura: modelos e fluxo para ficção",
    roleplayLink: "Roleplay com IA em modelos sem censura",
    imageLink: "Gerador de imagens com IA sem censura: modelos ativos e preços",
    videoLink:
      "Gerador de vídeo com IA sem censura? Compare todos os modelos de vídeo",
  },
  gpu: {
    q: "Preciso de GPU para rodar modelos sem censura?",
    a: "Não. Todo modelo roda no navegador, no computador ou no celular, sem instalar nada. GPU só importa se você quiser rodar um modelo inteiramente no seu próprio hardware.",
    link: "LLM sem censura online, sem GPU",
  },
  cta: {
    title: "Faça a sua própria pergunta",
    subtitle:
      "{{guestCredits}} créditos grátis, sem cadastro. Confirme uma vez que tem 18 anos ou mais e escolha um modelo do nível sem censura.",
    try: "Começar um chat sem censura",
    models: "Comparar modelos sem censura",
  },
};
