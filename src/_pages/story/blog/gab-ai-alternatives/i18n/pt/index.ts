import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao Gab AI (2026): IA sem censura e Arya",
    description:
      "Compare Gab AI e Arya com {{appName}}, Venice, Grok, Perplexity e IA local: regras para conteúdo adulto, viés político, privacidade, API e planos grátis.",
    category: "Comparação",
    imageAlt: "Alternativas ao Gab AI, comparadas lado a lado",
    keywords:
      "alternativas ao Gab AI, alternativa ao Gab AI, sites como Gab AI, Gab AI Arya, Gab AI vs Venice, chatbot de IA conservador, IA sem censura para política, chat de IA sem censura, IA sem viés político, IA de liberdade de expressão, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "9 min de leitura",
    title: "Alternativas ao Gab AI para pesquisa, chat e mídia",
    subtitle:
      "{{count}} alternativas e o {{appName}}, comparados pelo que as próprias páginas de termos, preços e privacidade dizem.",
  },
  intro: {
    lead: "O Gab AI criou uma IA que fala de política, cultura e fé sem o sermão das Big Techs. Essa parte funciona. As letras miúdas: nada de conteúdo adulto, seus chats nos servidores deles e a API só num plano pago.",
    p2: "Abaixo: o que o Gab AI realmente promete, onde a liberdade dele termina e {{count}} alternativas conferidas nas próprias páginas. Dados do Gab AI de {{gabDate}}, os demais de {{date}}. Dizemos onde eles são melhores que nós.",
    relation:
      "Transparência total: somos clientes do Gab AI. {{gabAiExamples}} roda no {{appName}} pela própria API do Gab.",
  },
  gab: {
    title: "O que o Gab AI oferece",
    intro:
      "Da página inicial, dos preços, dos termos de serviço, da política de privacidade e da página da API, lidos em {{gabDate}}.",
    models:
      "Modelos: {{gabModels}} modelos numa conta, de GPT, Claude, Gemini, DeepSeek, Qwen, Kimi, GLM e outros. Arya é o modelo próprio do Gab para chat sem censura sobre política, cultura e fé.",
    filter:
      "Filtro: os termos exigem 18+ e proíbem conteúdo obsceno, sexualmente explícito ou pornográfico, com exceção para nudez educativa ou médica. Sistemas automáticos podem analisar seu conteúdo por segurança e conformidade.",
    price:
      "Preço: {{gabFree}} créditos de cadastro depois de verificar o e-mail. O Plus custa {{plusMonth}} por mês ou {{plusYear}} por ano, com {{plusCredits}} créditos por mês. O Plus Premium custa {{premiumYear}} por ano, com {{premiumCredits}} por mês. Pacotes de créditos começam em {{gabPackPrice}} por {{gabPackCredits}} créditos e acumulam.",
    gated:
      "Só no Plus: o Work, modo de agente deles, e a voz ao vivo. No plano grátis, vídeo e música exigem créditos comprados. A API exige um plano Plus ou Plus Premium ativo.",
    privacy:
      "Privacidade: o Gab vê seus prompts e as respostas e guarda o histórico de conversas. Melhorar os modelos é uma das finalidades listadas. A política diz para não presumir que passar pelo Gab remove informações que identificam você. Os dados ficam guardados pelo tempo necessário para prestar o serviço.",
    apps: "Apps: web, Mac, Windows, iPhone, iPad, Android e uma extensão de navegador.",
    why: "Por que as pessoas procuram outra coisa: escrevem ficção que os termos do Gab proíbem, querem chats fora de um servidor, querem acesso à API sem assinatura ou querem comparar a resposta da Arya com outra visão de mundo.",
    sourceHome: "Página inicial do Gab AI",
    sourcePricing: "Preços do Gab AI",
    sourceTerms: "Termos de serviço do Gab AI",
    sourcePrivacy: "Política de privacidade do Gab AI",
    sourceApi: "Página da API do Gab AI",
  },
  split: {
    title: "Livre na política, rígido com conteúdo adulto",
    intro:
      "A liberdade do Gab AI tem uma fronteira clara. Veja onde ela passa.",
    politics:
      "Política, cultura, fé: a Arya responde sem os rodeios do mainstream. Esse é o produto, e ele entrega.",
    adult:
      "Ficção adulta: proibida pelos termos. Dark romance, cenas explícitas e roleplay adulto não recebem ajuda, e sistemas automáticos podem analisar o conteúdo por conformidade.",
    us: "No {{appName}} as duas coisas funcionam: opiniões contrárias do UncensoredLM ou da Arya, e ficção adulta com modelos sem censura depois de uma confirmação única de 18+. A lei continua valendo.",
    unbiasedLink:
      "Uma IA que defende os dois lados: modelos comparados em política",
    writerLink: "Escritor de IA sem censura: ficção sombria e cenas adultas",
    chanLink: "A skill 4chan: greentext e zoeira, sem censura",
  },
  criteria: {
    title: "O que comparar antes de trocar",
    intro: "Cinco perguntas decidem.",
    worldview:
      "Visão de mundo: um modelo da casa com uma visão declarada ou vários que você pode colocar um contra o outro?",
    filter:
      "Filtro: livre só na política ou também em ficção e conteúdo adulto? Quem analisa o quê?",
    privacy:
      "Privacidade: onde seus chats ficam e se eles alimentam a melhoria dos modelos.",
    price:
      "Preço: créditos grátis, assinatura ou pagamento por uso. E o que o plano grátis bloqueia.",
    api: "API: exige assinatura e quais formatos ela fala?",
  },
  table: {
    title: "Todos eles, lado a lado",
  },
  us: {
    title: "{{appName}}: várias visões de mundo, um chat",
    intro:
      "{{modelCount}} modelos num chat e num saldo só. Você escolhe o modelo a cada mensagem, então dá para colocar duas visões lado a lado.",
    models:
      "Modelos: {{uncensored}} sem censura ao lado de {{mainstream}} mainstream e {{open}} abertos. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    arya: "A Arya também está aqui ({{gabAiExamples}}). Pergunte à Arya e depois faça a mesma pergunta ao UncensoredLM ou a uma versão abliterada do GLM na mesma conversa.",
    aryaOff:
      "Versões abliteradas de GLM, DeepSeek e Kimi ao lado de Claude, GPT e Gemini. Faça a mesma pergunta duas vezes e compare.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta. Chats privados ficam salvos só na sua conta.",
    price:
      "Preço: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter. Planos a partir de {{subPrice}} por mês. Os modelos sem censura são liberados depois de uma confirmação única de 18+.",
    api: "API: os mesmos modelos por endpoints compatíveis com OpenAI e Anthropic. Qualquer plano a partir de {{apiSubPrice}} por mês libera o acesso.",
    weak: "Onde somos mais fracos: não há plano fixo, cada mensagem custa créditos conforme o modelo, e o Gab lista {{gabModels}} modelos enquanto nós rodamos {{modelCount}}. Os pacotes de créditos do Gab funcionam sem plano; os nossos complementam um plano ativo e nunca expiram.",
    hubLink:
      "IA sem censura: todos os modelos sem censura, com contexto e preço",
    abliteratedLink: "Modelos abliterados para conversar no navegador",
    ownLink: "Ver o {{ownModel}}",
    aryaLink: "Ver a Gab AI Arya no {{appName}}",
  },
  list: {
    title: "As {{count}} alternativas, uma por uma",
    intro:
      "Pelas próprias páginas, conferidas em {{date}}. O que cada uma é, quais modelos tem, o que o filtro permite, o que acontece com seus chats.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Modelos:",
    filter: "Filtro:",
    privacy: "Privacidade:",
    price: "Preço:",
    priceValue: "Plano grátis: {{free}}. Pago: {{plans}}.",
    pro: "Ponto forte:",
    con: "Porém:",
    forWho: "Escolha se:",
    versusLink: "{{appName}} vs {{name}}: comparação completa",
    visit: "Visitar {{name}}",
  },
  privacy: {
    title: "Privacidade: leia a política, não o slogan",
    intro: "O que cada lado de fato coloca por escrito.",
    gab: "Gab AI: prompts, respostas e histórico de conversas ficam nos servidores deles, e a melhoria dos modelos é uma finalidade listada. Ele coleta seu endereço IP e sua localização aproximada.",
    us: "{{appName}} anônimo: os chats ficam no armazenamento local do seu navegador, não nos nossos servidores. Limpe os dados do navegador e eles somem.",
    local:
      "LM Studio: o modelo roda na sua máquina e o prompt nunca sai dela. O preço é o seu próprio hardware.",
    callout:
      "Todo modelo hospedado vê o prompt que responde. Histórico no seu dispositivo mantém os chats fora do servidor de uma empresa, não longe do modelo.",
  },
  faq: {
    title: "Perguntas frequentes",
    best: {
      q: "Qual é a melhor alternativa ao Gab AI?",
      a: "Depende do que você sente falta. Um modelo direto com visão de mundo contrária: uncensored.ai. Histórico de chat no seu dispositivo e um filtro adulto que o Pro pode desligar: Venice. Modelos sem censura mais imagens e vídeo num plano só: FreedomGPT. Pagar por uso: NanoGPT. Privacidade total: LM Studio. Arya, UncensoredLM e modelos abliterados lado a lado num chat só: {{appName}}.",
    },
    free: {
      q: "Existe uma alternativa grátis ao Gab AI?",
      a: "Sim. O FreedomGPT começa grátis sem conta, o LM Studio é grátis no seu próprio hardware. O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta e {{maxCredits}} com a newsletter, modelos sem censura incluídos depois de uma confirmação única de 18+.",
    },
    arya: {
      q: "Dá para usar a Arya do Gab fora do Gab AI?",
      a: "Sim. O {{appName}} oferece {{gabAiExamples}} pela própria API do Gab, então você pode perguntar à Arya e comparar a resposta com o {{ownModel}} ou com um modelo mainstream na mesma conversa.",
      aOff: "A Arya é o modelo próprio do Gab. No {{appName}} você tem o {{ownModel}}, treinado com livros e documentos banidos da internet mainstream, mais modelos abliterados e mainstream num chat só.",
    },
    gabApi: {
      q: "O Gab AI tem API?",
      a: "Sim, mas só com um plano Plus ativo, a {{plusMonth}} por mês. No {{appName}}, qualquer plano a partir de {{apiSubPrice}} por mês dá acesso a uma API compatível com OpenAI, e {{gabAiExamples}} responde lá com o ID de modelo gab-ai-arya.",
      aOff: "Sim, mas só com um plano Plus ativo, a {{plusMonth}} por mês. No momento, o {{appName}} não oferece a Arya. Qualquer plano a partir de {{apiSubPrice}} por mês dá acesso a uma API compatível com OpenAI para o {{ownModel}} e o resto do catálogo.",
    },
    adult: {
      q: "O Gab AI permite conteúdo adulto ou NSFW?",
      a: "Não. Os termos proíbem conteúdo obsceno, sexualmente explícito ou pornográfico, e sistemas automáticos podem analisar o conteúdo por conformidade. O NanoGPT não tem proibição geral de NSFW para adultos, o Venice deixa assinantes Pro desligarem o filtro adulto e o {{appName}} libera os modelos sem censura depois de uma confirmação única de 18+.",
    },
    private: {
      q: "Qual alternativa é a mais privada?",
      a: "Um runner local como o LM Studio: os prompts nunca saem do seu dispositivo. Entre as opções hospedadas, Venice e o modo anônimo do {{appName}} guardam o histórico no seu navegador. O Gab AI guarda o histórico nos servidores dele e lista a melhoria dos modelos como finalidade.",
    },
    api: {
      q: "Qual alternativa tem uma API sem censura sem assinatura?",
      a: "NanoGPT e OpenRouter cobram por uso, sem assinatura. Venice e uncensored.ai vendem créditos de API. A API do Gab AI exige um plano Plus ativo. No {{appName}}, qualquer plano a partir de {{apiSubPrice}} por mês libera o acesso.",
    },
    freedomLink: "Alternativas ao FreedomGPT, comparadas",
    kindsLink: "Abliterado, fine-tune ou visão de mundo própria: os três tipos",
  },
  cta: {
    title: "Ouça todos os lados. Depois decida.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece no modo anônimo e coloque dois modelos na mesma pergunta.",
    start: "Começar um chat anônimo",
    models: "Ver os modelos sem censura",
  },
};
