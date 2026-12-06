import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativas ao FreedomGPT sem censura (2026): preços",
    description:
      "Alternativas sem censura ao FreedomGPT: {{appName}}, Venice, NanoGPT, LM Studio e Ollama. Nuvem vs local, custos reais, privacidade e limites gratuitos.",
    category: "Comparação",
    imageAlt: "Alternativas ao FreedomGPT, comparadas lado a lado",
    keywords:
      "alternativas ao FreedomGPT, alternativa ao FreedomGPT, sites como FreedomGPT, apps como FreedomGPT, FreedomGPT vs Venice, FreedomGPT Liberty, alternativa ao FreedomGPT desktop, app de IA sem censura, chat de IA sem censura, IA sem censura, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "9 min de leitura",
    title: "Alternativas ao FreedomGPT para IA online e offline",
    subtitle:
      "{{count}} alternativas e o {{appName}}, comparados pelo que as próprias páginas de preço, privacidade e filtro dizem.",
  },
  intro: {
    lead: "O FreedomGPT vende uma assinatura para centenas de modelos, incluindo os sem censura. Boa ideia. Os poréns: ele nunca diz quais são esses modelos sem censura, a política de privacidade não promete privacidade nenhuma e o app desktop não recebe atualização há anos.",
    p2: "Abaixo: o que o FreedomGPT realmente promete, o que os créditos dele compram e {{count}} alternativas conferidas nas próprias páginas. Dados do FreedomGPT de {{fgDate}}, os demais de {{date}}. Dizemos onde eles são melhores que nós.",
    relation:
      "Transparência total: somos clientes do FreedomGPT. {{freedomGptExamples}} roda no {{appName}} pela própria API do FreedomGPT.",
  },
  fg: {
    title: "O que o FreedomGPT oferece",
    intro:
      "Da página inicial, da página de preços, dos termos, da política de privacidade e da documentação da API, lidos em {{fgDate}}.",
    models:
      "Modelos: a página inicial fala em mais de 400 modelos numa assinatura e cita ChatGPT, Claude, Gemini, Grok, Kimi, GLM, DeepSeek, Qwen, Llama e outros. Promete opções sem censura, mas não nomeia nenhum modelo sem censura. A API usa por padrão um modelo chamado Liberty e não diz o que ele é.",
    filter:
      "Filtro: os termos só permitem uso para fins legais e éticos e não detalham mais nada. Nenhuma idade mínima é informada.",
    price:
      "Preço: teste grátis sem cartão e sem conta. O Pro custa {{proPrice}} por mês por {{proCredits}} créditos. Estimativas deles: cerca de {{replyCost}} créditos por resposta premium, {{imageCost}} por imagem, {{videoCost}} por vídeo de cinco segundos.",
    bonus:
      "Bônus de cadastro: 100 créditos, mas só para contas novas elegíveis do Google, Apple ou X. Quem se cadastra com e-mail e senha não ganha nada.",
    privacy:
      "Privacidade: a página inicial avisa para não contar com anonimato nem com retenção zero. A política de privacidade diz que o FreedomGPT pode coletar e guardar qualquer informação que você fornecer, que os usuários não têm expectativa de privacidade e que as mensagens vão para provedores de IA para gerar as respostas. Não informa prazo de retenção.",
    apps: "Apps e API: web, iPhone e Android. A API tem endpoints de chat, imagem, ligação telefônica e vídeo, mas as respostas vêm no formato próprio do FreedomGPT, não no schema da OpenAI, e a documentação não lista preço por token. O último commit do app desktop open source é de {{desktopDate}}.",
    why: "Por que as pessoas procuram outra coisa: querem saber o que um mês compra de verdade, querem um app offline que ainda receba manutenção ou querem uma política de privacidade que mantenha os chats fora de um servidor.",
    sourceHome: "Página inicial do FreedomGPT",
    sourcePricing: "Preços do FreedomGPT",
    sourcePrivacy: "Política de privacidade do FreedomGPT",
    sourceTerms: "Termos de serviço do FreedomGPT",
    sourceApi: "Documentação da API do FreedomGPT",
    sourceRepo: "Repositório do app desktop do FreedomGPT",
  },
  credits: {
    title: "O que {{proPrice}} por mês compra no FreedomGPT",
    intro:
      "{{proCredits}} créditos divididos pelas estimativas do próprio FreedomGPT. Escolha uma opção ou misture.",
    replies:
      "Cerca de {{replies}} respostas premium, a {{replyCost}} créditos cada.",
    images: "Ou cerca de {{images}} imagens, a {{imageCost}} créditos cada.",
    videos:
      "Ou {{videos}} vídeos de cinco segundos, a {{videoCost}} créditos cada.",
    us: "No {{appName}}, a página de cada modelo mostra o preço atual por mensagem antes de você enviar, e os planos começam em {{subPrice}} por mês por {{subCredits}} créditos. Modelos baratos rendem muito num plano, modelos de ponta rendem menos. Você vê qual é qual.",
  },
  criteria: {
    title: "O que comparar antes de trocar",
    intro: "Cinco perguntas decidem.",
    models:
      "Modelos: quantos sem censura, de que tipo (abliterados ou realmente sem censura) e se Claude, GPT e Gemini estão no mesmo lugar.",
    filter:
      "Filtro: o que os termos proíbem de fato e se o rótulo sem censura significa que o modelo responde.",
    privacy:
      "Privacidade: onde seus chats ficam, quem mais recebe e por quanto tempo alguém guarda.",
    price:
      "Preço: o que um mês compra em respostas, imagens e vídeo. Não só o preço da etiqueta.",
    offline:
      "Offline: existe uma opção local com manutenção ativa ou só um app na nuvem?",
  },
  table: {
    title: "Todos eles, lado a lado",
  },
  us: {
    title: "{{appName}}: os modelos sem censura, com nome e preço",
    intro:
      "{{modelCount}} modelos num chat e num saldo só. Você escolhe o modelo a cada mensagem, e cada modelo tem a própria página.",
    models:
      "Modelos: {{uncensored}} sem censura ao lado de {{mainstream}} mainstream e {{open}} abertos. O {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    liberty:
      "O Liberty do próprio FreedomGPT também está aqui ({{freedomGptExamples}}), ao lado de versões abliteradas de GLM, DeepSeek e Kimi. Compare a resposta dele com a de outro modelo na mesma conversa.",
    libertyOff:
      "Versões abliteradas de GLM, DeepSeek e Kimi ao lado de Claude, GPT e Gemini. Compare as respostas na mesma conversa.",
    privacy:
      "Privacidade: chats anônimos ficam no armazenamento local do seu navegador, sem precisar de conta. Chats privados ficam salvos só na sua conta.",
    price:
      "Preço: {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta, {{maxCredits}} com a newsletter. Planos a partir de {{subPrice}} por mês. Os modelos sem censura são liberados depois de uma confirmação única de 18+.",
    open: "Open source: a plataforma inteira está no GitHub, em desenvolvimento ativo. Hospede você mesmo se quiser sua própria instância.",
    weak: "Onde somos mais fracos: não há plano fixo com tudo incluído, e vídeo também custa créditos de verdade aqui. O início grátis sem conta do FreedomGPT é tão fácil quanto o nosso.",
    hubLink:
      "IA sem censura: todos os modelos sem censura, com contexto e preço",
    abliteratedLink: "Modelos abliterados para conversar no navegador",
    libertyLink: "Ver o FreedomGPT Liberty no {{appName}}",
    ownLink: "Ver o {{ownModel}}",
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
    fg: "FreedomGPT: a política diz que os usuários não têm expectativa de privacidade e que ele pode guardar tudo que você fornecer. As mensagens vão para provedores de IA. Nenhum prazo de retenção informado. A própria página inicial diz para não contar com anonimato.",
    us: "{{appName}} anônimo: os chats ficam no armazenamento local do seu navegador, não nos nossos servidores. Limpe os dados do navegador e eles somem.",
    local:
      "LM Studio e Ollama: o modelo roda na sua máquina e o prompt nunca sai dela. O preço é o seu próprio hardware.",
    callout:
      "Todo modelo hospedado vê o prompt que responde. Histórico no seu dispositivo mantém os chats fora do servidor de uma empresa, não longe do modelo.",
  },
  faq: {
    title: "Perguntas frequentes",
    what: {
      q: "O que é o FreedomGPT?",
      a: "Um serviço de chat que vende uma assinatura única para o que diz serem mais de 400 modelos, opções sem censura incluídas, na web, no iPhone e no Android, além de uma API cujo modelo padrão é o Liberty. Dá para testar grátis sem cartão nem conta. O Pro custa {{proPrice}} por mês por {{proCredits}} créditos. A política de privacidade diz que os usuários não têm expectativa de privacidade.",
    },
    best: {
      q: "Qual é a melhor alternativa ao FreedomGPT?",
      a: "Depende do que você sente falta. Histórico de chat no seu dispositivo e catálogo grande: Venice. Pagar por uso sem assinatura: NanoGPT. Um modelo direto com visão de mundo própria: uncensored.ai. Totalmente offline: LM Studio ou Ollama. Modelos sem censura, abertos e mainstream com preço público por mensagem, num chat só: {{appName}}.",
    },
    free: {
      q: "Existe uma alternativa grátis ao FreedomGPT?",
      a: "Sim. O Ollama é grátis e open source no seu próprio hardware, o LM Studio é grátis para rodar localmente. O {{appName}} dá {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com conta e {{maxCredits}} com a newsletter, modelos sem censura incluídos depois de uma confirmação única de 18+.",
    },
    liberty: {
      q: "Ainda dá para usar o FreedomGPT Liberty em outro lugar?",
      a: "Sim. O {{appName}} oferece {{freedomGptExamples}} pela própria API do FreedomGPT, então você pode rodar o Liberty ao lado de {{uncensored}} outros modelos sem censura e comparar as respostas.",
      aOff: "O Liberty é o modelo próprio do FreedomGPT. No {{appName}} você tem {{uncensored}} outros modelos sem censura, abliterados e realmente sem censura, num chat só.",
    },
    desktop: {
      q: "O app desktop do FreedomGPT ainda recebe manutenção?",
      a: "O repositório open source no GitHub mostra o último commit em {{desktopDate}}. Para usar offline hoje, Ollama e LM Studio são as opções com manutenção ativa.",
    },
    private: {
      q: "Qual alternativa é a mais privada?",
      a: "Um runner local: Ollama ou LM Studio mantêm cada prompt no seu dispositivo. Entre as opções hospedadas, Venice e o modo anônimo do {{appName}} guardam o histórico no seu navegador. A política do FreedomGPT compartilha as mensagens com provedores de IA terceiros.",
    },
    api: {
      q: "Qual alternativa tem uma API sem censura?",
      a: "Venice, NanoGPT, uncensored.ai, Gab AI e {{appName}} oferecem APIs compatíveis com a OpenAI. O FreedomGPT também tem uma, com formato de resposta próprio e sem preços na documentação. Para pesos abliterados só via API, OpenUncensored, Refuseless e NEAR AI Cloud vendem a preço de provedor. No {{appName}}, qualquer plano a partir de {{apiSubPrice}} por mês libera a API.",
    },
    gabLink: "Alternativas ao Gab AI, comparadas",
    nofilterLink: "Alternativas ao NoFilterGPT, comparadas",
    noGpuLink: "Rode modelos sem censura sem GPU",
    openRouterLink: "Alternativas sem censura ao OpenRouter, comparadas",
    apiLink: "API de LLM sem censura: IDs de modelo, código e limites",
  },
  cta: {
    title: "Saiba pelo que você paga. Depois pergunte o que quiser.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece no modo anônimo e teste qualquer modelo.",
    start: "Começar um chat anônimo",
    models: "Ver os modelos sem censura",
  },
};
