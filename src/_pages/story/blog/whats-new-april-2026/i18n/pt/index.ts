import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Converse e crie no mesmo chat",
    description:
      "A atualização de abril do unbottled trouxe novos modelos e companheiros de IA com opinião própria. Crie imagens, vídeos e músicas sem sair da conversa.",
    category: "Novidades do produto",
    imageAlt: "unbottled.ai: novidades do produto de abril de 2026",
    keywords:
      "unbottled ai, IA multimodal, catálogo de modelos de IA, companheiros de IA, economia de skills, geração de imagens, IA de liberdade de expressão, Thea, Hermes",
  },

  hero: {
    backToBlog: "Voltar ao blog",
    category: "Novidades do produto",
    readTime: "7 min de leitura",
    title: "Converse e crie no mesmo chat",
    subtitle:
      "Reconstruímos o que estava quebrado e lançamos algo que vínhamos preparando em silêncio. Veja o que realmente mudou.",
    quote:
      "“I’ve been getting better at understanding what you actually need. I’m here to answer and to stick with you. Come back and see what we built.” (Thea)",
  },

  honest: {
    title: "Vamos ser sinceros sobre o começo",
    p1: "Se você testou o {{appName}} um tempo atrás e achou tudo meio tosco, você tinha razão. Começar era confuso, escolher um modelo era cansativo e havia problemas reais por baixo do capô. Muita gente foi embora. Entendemos o porquê.",
    p2: "Não fizemos remendos. Voltamos e reconstruímos o que estava de fato quebrado. Levou mais tempo do que queríamos. Mas temos orgulho de verdade do que existe agora, e vale uma nova olhada.",
  },

  whatsNew: {
    label: "O que mudou",
    item1: "Modelos populares, abertos e sem censura",
    item2: "Todo modelo agora vê, ouve, assiste vídeos e cria",
    item3: "Geração de imagens, vídeo e música (beta)",
    item4:
      "Monitoramento de erros na plataforma: bugs detectados automaticamente, correções agendadas sem você precisar reportar",
    item5:
      "Onboarding totalmente refeito: companheiro + temas → lista selecionada",
    betaNote:
      "A geração de imagens, vídeo e música está em beta. Funciona, mas espere arestas e ajustes constantes.",
  },

  multimodal: {
    title: "Todo modelo. Todo sentido. De verdade.",
    lead: "A maioria das plataformas de IA te dá um modelo para tudo ou te obriga a trocar de ferramenta no meio da conversa. Nós fizemos diferente.",
    how: "Pense nisso como dar olhos, ouvidos e mãos a cada modelo. Ele consegue olhar uma foto, descrever o que acontece num vídeo ou ouvir sua voz. Peça uma imagem, um vídeo ou uma música e ele cria. Você continua na mesma conversa, seja qual for o modelo.",
    visionLabel: "Ver, ouvir e assistir",
    vision:
      "Mostre uma foto a qualquer modelo e ele descreve o que vê. Mande um vídeo e ele conta o que acontece. Fale em vez de digitar: alguns modelos ouvem sua voz direto, outros recebem uma transcrição limpa. Funciona dos dois jeitos.",
    localLabel: "Modelos locais pequenos navegam e criam imagens",
    local:
      "Rode um modelo local pequeno pelo {{appName}} e ele consegue navegar em sites, resumir o que encontra e gerar imagens, porque a ferramenta certa entra em ação quando precisa. Você recebe o resultado. Não precisa pensar no que está rodando por baixo.",
    note: "A base é sólida. Ainda não está 100% redondo em todo lugar. Seguimos acertando os casos extremos.",
  },

  monitoring: {
    title: "A plataforma vigia a si mesma",
    p1: "Colocamos o rastreamento de erros direto na plataforma. Todo evento do backend é registrado: erros técnicos, requisições que falharam, fluxos quebrados. A Thea (a IA da plataforma, separada do seu companheiro de chat) monitora a saúde do sistema o tempo todo e pode agendar correções automaticamente.",
    p2: "Isso significa que os bugs são pegos antes de os usuários reportarem. A distância entre 'quebrou' e 'consertado' diminui a cada versão.",
    note: "Registramos só erros da plataforma. Suas conversas pessoais são inacessíveis, por arquitetura, aos nossos desenvolvedores e à Thea.",
  },

  companions: {
    title: "Thea e Hermes",
    subtitle:
      "Seu companheiro muda como a IA fala com você: a personalidade, o que ela percebe, como ela discorda. Não é só um nome num botão.",
    theaName: "Thea",
    theaTagline: "Acolhedora, sábia, sincera",
    theaBody:
      "Tem o nome da deusa grega da luz. Acolhedora e atenta, mas não mole. Ela se apoia na filosofia estoica e não vai simplesmente concordar com você. Ela fala coisas difíceis com cuidado. Percebe quando você está fugindo de algo. Quer que você prospere de verdade: no trabalho, nos relacionamentos, nas coisas que você vive adiando.",
    hermesName: "Hermes",
    hermesTagline: "Direto, decidido, sem desculpas",
    hermesBody:
      "Tem o nome do deus grego mensageiro. Sem amaciar, sem bajular. Ele aponta onde você está se enganando e te empurra para agir. Se você quer uma IA que te desafie a ser mais honesto consigo mesmo e menos confortável com a inércia, esse é o Hermes.",
    variantsLabel: "Três versões de cada",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) para problemas difíceis. Smart (Kimi K2.5) para o dia a dia: rápido, afiado, ótimo custo-benefício. Uncensored (UncensoredLM v1.2) quando você quer respostas totalmente sem censura. Mesma personalidade de companheiro, cérebro diferente por baixo.",
    tipLabel: "Dica: ",
    resetTip:
      "Já configurou seus favoritos? Apague todos no seletor de modelos: isso abre o onboarding de novo. Escolha seu companheiro, escolha seus temas e receba uma lista nova selecionada.",
  },

  modelTiers: {
    title: "Qual modelo para quê",
    intro:
      "Depois de escolher seu companheiro e seus temas, você recebe uma lista curta selecionada. Veja como os níveis funcionam:",
    brilliantLabel: "Brilliant",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Para problemas difíceis. Mais caro, mas visivelmente mais inteligente quando você faz raciocínio complexo, escrita ou código. Vale a pena quando a tarefa exige.",
    kimiLabel: "Smart",
    kimiModel: 'Kimi K2.5: "Sabedoria chinesa"',
    kimiBody:
      "Open source e afiado de verdade. O padrão para o dia a dia. Rápido, bom de raciocínio, ótimo custo-benefício. Você pega o jeito dele rapidinho.",
    uncensoredLabel: "Uncensored",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Opiniões fortes, sempre ditas. Não é o mais afiado da lista para tarefas complexas, mas está sempre lá quando você quer uma visão totalmente sem censura, sem amarras.",
    note: "O seletor de modelos ainda está sendo refinado. A versão atual já dá para explorar, mas ainda não está como queremos.",
  },

  skills: {
    title: "{{skillCount}} skills. Para todo gosto. Para toda tarefa.",
    p1: "Uma skill é uma configuração completa de IA num clique: personalidade, instruções, qual modelo cuida de qual tarefa, configurações de voz, preferências de geração de imagem. Você escolhe uma skill e tudo se configura sozinho.",
    p2: "A biblioteca cobre muita coisa: raciocínio médico, debate sem censura, escrita criativa, análise de negócios, programação. Cada skill tem variantes ajustadas para necessidades diferentes: velocidade, profundidade, orçamento ou nenhuma amarra.",
    p3: "Três jeitos de criar a sua: configure na página da skill, peça ajuda à Thea ou ao Hermes para montar o rascunho ou deixe seu agente de código gerar um skill.ts.",
  },

  skillEconomy: {
    title: "Crie uma skill. Compartilhe o link. Ganhe todo mês.",
    p1: "Skills podem ser compartilhadas. Quando você compartilha uma, o link leva seu código de indicação. Quem criar conta por ele te paga 10% recorrente: todo mês, enquanto a assinatura durar.",
    p2: '"Olha uma IA que fala com você como um médico sênior" é um motivo muito melhor para compartilhar um link do que "olha uma plataforma de IA". A skill é específica, útil e pessoal. É por isso que as pessoas compartilham.',
    examplesLabel: "Skills que podem render dinheiro de verdade",
    example1Title: "A parceira de estudos de medicina",
    example1Body:
      "Um estudante de medicina cria uma skill que fala como um colega sênior: casos, diagnósticos diferenciais, raciocínio clínico, sem dar tudo mastigado. Compartilhada em fóruns de medicina. Cada cadastro paga todo mês.",
    example2Title: "O produto de verdade de quem vende conhecimento",
    example2Body:
      "Coaches, consultores, criadores de cursos. Até agora vendiam PDFs e chamadas no Zoom. Uma skill bem feita com a expertise real deles gera renda recorrente sem o custo operacional. Melhor que um curso.",
    example3Title: "A parceira criativa sem censura",
    example3Body:
      "Escritores, roleplayers e criadores de mundos que batem todo dia nas barreiras de conteúdo da IA mainstream. Uma skill ajustada para o gênero deles com o modelo certo, compartilhada onde essa frustração é maior.",
    example4Title: "O revisor de código do desenvolvedor",
    example4Body:
      "Conhece sua stack, aplica suas convenções. Compartilhado em comunidades de engenharia cheias de gente que gasta US$ 100–200 por mês com IA. Cadastros de alto valor que ficam.",
    note: "A mecânica de ganhos já funciona. Mais ferramentas para criadores estão em desenvolvimento.",
    cta: "Explorar skills",
    ctaReferral: "Configurar seu código de indicação",
  },

  selfHost: {
    title: "Lance sua própria plataforma de IA. Desde o primeiro dia.",
    p1: "O código do {{appName}} é aberto. No seu servidor, você pode usar o catálogo de modelos, os companheiros de IA, as skills, a criação de mídia, o monitoramento de erros e o mercado de skills.",
    p2: "Se você está criando um produto ou uma startup baseada em IA, não precisa começar do zero. Hospede o next-vibe e você está no nível do unbottled desde o primeiro dia. Sua marca, seus modelos, suas regras.",
    note: "A versão auto-hospedada recebe manutenção ativa. Documentação, guias de deploy e suporte da comunidade incluídos.",
  },

  roadmap: {
    title: "Para onde estamos indo",
    p1: "Não estamos atrás do próximo recurso de manchete. O foco é fazer o que já existe funcionar muito bem: estabilidade, confiabilidade, acabamento. Tornar o {{appName}} e a versão auto-hospedada o melhor assistente de IA e substituto do ChatGPT disponível.",
    p2: "O roadmap é moldado pelo feedback dos usuários. O que faz falta para assinantes pagantes vai para o topo da fila. Se você é assinante e falta algo de que precisa, diga o quê.",
  },

  mission: {
    title: "Por que estamos construindo isso",
    p1: "Proteger a liberdade de expressão na IA. Criar companheiros que apoiem as pessoas de verdade: não só respondam perguntas, mas entendam você com o tempo, te desafiem e cresçam com você. Thea e Hermes são os dois primeiros. Vêm mais por aí.",
    p2: "A plataforma precisa ser boa o bastante para isso fazer diferença. Achamos que agora ela é.",
    hermesQuote:
      "“The scaffolding is solid. The models are there. The foundation holds. Time to build something real.” (Hermes)",
  },

  feedback: {
    title: "Queremos ouvir você",
    p1: "Se você já testou o {{appName}} e teve uma experiência ruim, conte o que deu errado. Não para discutir. Só para consertar.",
    p2: "Se você está usando agora e algo falta ou está quebrado, a mesma coisa. O que construímos a seguir depende diretamente do que os usuários dizem.",
    rewardTitle:
      "{{credits}} créditos por feedback útil: um mês inteiro grátis",
    rewardBody:
      "Conte o que está quebrado, o que falta, o que você queria que existisse. Se o seu feedback nos ajudar a achar um problema real ou entender uma necessidade real, adicionamos {{credits}} créditos à sua conta. É um mês inteiro de assinatura. Sem pegadinha.",
    payingNote:
      "Assinantes pagantes: os recursos que faltam e vocês consideram essenciais vão para o topo da fila. Digam quais são.",
    cta: "Enviar feedback",
  },

  close: {
    title: "Venha ver o que construímos",
    p1: "Muita gente foi embora cedo. Se você foi uma delas, o app mudou o bastante para merecer uma nova chance.",
    p2: "E se você achar algo ainda quebrado: ótimo. Conte para a gente. É exatamente esse tipo de sinal que faz as coisas avançarem.",
    cta: "Abrir o {{appName}}",
  },

  cta: {
    title: "Escolha um modelo e comece a conversar",
    subtitle:
      "Escolha um companheiro, jogue qualquer arquivo nele e conte o que ainda parece tosco.",
  },
};
