import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek V4 sem censura: builds abliterados online, sem GPU",
    description:
      "DeepSeek V4.1 Flash sem censura online, sem GPU nem cadastro: quais builds do V4 tiram as recusas, como fica o V4 Pro e preços ao vivo. Teste grátis.",
    category: "Guia de modelos",
    imageAlt:
      "DeepSeek sem censura: o DeepSeek original ao lado das versões abliteradas",
    keywords:
      "DeepSeek sem censura, DeepSeek uncensored, DeepSeek V4 sem censura, DeepSeek V4 Pro sem censura, DeepSeek V4.1 sem censura, DeepSeek Flash sem censura, DeepSeek abliterated, DeepSeek V4.1 Flash Uncensored, censura do DeepSeek, DeepSeek Tiananmen, DeepSeek sem censura online, alternativa ao jailbreak do DeepSeek, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "7 min de leitura",
    title: "DeepSeek sem censura: quais versões do V4 tiram o filtro",
    subtitle:
      "{{count}} versões sem censura do DeepSeek, lado a lado com o DeepSeek original. A partir de {{buildPrice}} por mensagem, no navegador.",
  },
  intro: {
    lead: "Hoje, DeepSeek sem censura quer dizer DeepSeek V4.1 Flash: {{count}} versões com as recusas removidas, a partir do {{buildName}} a {{buildPrice}} por mensagem, no seu navegador. O {{proName}} ainda não tem versão sem censura; roda original, com as recusas do treino incluídas.",
    leadNone:
      "O DeepSeek é rápido, barato e afiado em código. Pergunte sobre o assunto errado e ele trava, muda de assunto ou apaga a própria resposta.",
    p2: "Esse comportamento tem duas origens, e a maioria das soluções só mexe em uma. Abaixo: onde a censura fica, as três formas de contornar e as versões sem censura do DeepSeek que rodam no {{appName}} agora, com preços ao vivo.",
  },
  versions: {
    title: "Qual DeepSeek tem versão sem censura?",
    intro: "Em resumo, modelo por modelo.",
    flash:
      "{{flashName}}: sim. {{count}} versões sem censura, listadas abaixo com preços ao vivo. Mesma janela de contexto do original, recusas removidas.",
    pro: "{{proName}}: ainda não existe versão sem censura. Ele roda original no nosso nível {{proTier}}: não colocamos filtro, mas as recusas treinadas no modelo continuam.",
    proUnlisted:
      "{{proName}}: ainda não existe versão sem censura. Use uma versão sem censura do V4.1 Flash no lugar.",
    r1: "DeepSeek R1: hoje um modelo legado. Modelos DeepSeek mais novos assumiram o trabalho de raciocínio dele, e as versões sem censura acima são baseadas neles.",
    api: "Por API: envie o ID de modelo {{buildId}} para um endpoint compatível com OpenAI. As chaves são liberadas com qualquer compra.",
    r1Link: "DeepSeek R1 em 2026: ainda vale a pena?",
    apiLink:
      "API do DeepSeek sem censura: a primeira requisição em cinco minutos",
    glmLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash sem censura",
  },
  where: {
    title: "Onde fica a censura do DeepSeek",
    intro: "Duas camadas. Cada uma sai de um jeito.",
    app: "A camada do app. O app e o site de chat do próprio DeepSeek rodam uma camada de moderação por cima do modelo. Respostas sobre temas sensíveis na China são cortadas no meio da frase ou trocadas por uma resposta pronta.",
    weights:
      "Os pesos. O próprio modelo foi treinado para desviar de alguns temas e recusar outros, como todo modelo mainstream. Isso vai junto com o modelo para onde ele rodar.",
    hosts:
      "Hosts de terceiros. Como o DeepSeek publica os pesos, outras empresas rodam o mesmo modelo sem a camada do app. As exclusões ao vivo param. As recusas treinadas continuam.",
    callout:
      "Rodar o DeepSeek em outro lugar tira o filtro do app. Só uma versão modificada tira as recusas treinadas no modelo.",
  },
  ways: {
    title: "Três formas de ter o DeepSeek sem censura",
    intro: "Da que dá mais trabalho para a que dá menos.",
    localTitle: "1. Rode os pesos abertos você mesmo",
    local:
      "Os modelos DeepSeek completos são grandes demais para uma GPU doméstica. A maioria dos downloads pequenos com o nome DeepSeek são distills: uma base Qwen ou Llama treinada com saídas do DeepSeek. Úteis, mas é outro modelo, com outras recusas.",
    hostedTitle: "2. Use o DeepSeek original em outro host",
    hosted:
      "Acaba com as exclusões ao vivo, mantém os desvios treinados. Serve para código e trabalho do dia a dia. Não resolve se o seu problema são as recusas.",
    buildTitle: "3. Use uma versão sem censura",
    build:
      "Alguém pegou os pesos do DeepSeek e removeu o comportamento de recusa, normalmente por abliteração. Mesmo modelo, mesma velocidade, mesma janela de contexto. Ele para de fugir das perguntas. Hospedado, então não há nada para instalar.",
    noGpuLink: "Rode um LLM sem censura online, sem GPU",
  },
  models: {
    title: "Modelos DeepSeek nesta plataforma",
    intro:
      "Primeiro as versões sem censura, depois os modelos originais de onde elas vêm. Ao vivo do nosso catálogo.",
    colModel: "Modelo",
    colContext: "Contexto",
    colStrengths: "Bom em",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com {{model}}",
    footnote:
      "Preço de uma mensagem de referência, com nossa margem de {{markup}}% incluída. O rótulo embaixo de cada nome mostra como a versão foi feita.",
  },
  builds: {
    title: "As {{count}} versões sem censura do DeepSeek",
    intro: "Mesma família de base, mãos diferentes.",
    venice:
      "Servida pela Venice.ai, sem as recusas e com as chamadas de ferramentas intactas. Marcada para {{strengths}}. Uma mensagem de referência custa {{price}}.",
    csf: "Uma versão abliterada do desenvolvedor independente jcartu, com raciocínio e chamadas de ferramentas. Marcada para {{strengths}}. Uma mensagem de referência custa {{price}}.",
    chatLink: "Conversar com {{model}}",
    abliteration:
      "A abliteração encontra a direção nas ativações do modelo que dispara uma recusa e remove essa direção dos pesos. O resto do que o modelo aprendeu fica onde estava. Por isso um DeepSeek abliterado ainda programa como o DeepSeek.",
    explainerLink: "Modelos abliterados vs sem censura, explicado",
  },
  compare: {
    title: "Original vs sem censura, lado a lado",
    intro:
      "Contexto, preço, pontos fortes e comportamento de recusa numa página. Depois mande o mesmo prompt para os dois.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "O que uma versão sem censura não muda",
    intro: "Remover recusas é uma correção. Não todas.",
    knowledge:
      "Conhecimento. O modelo sabe o que estava nos dados de treino. Tirar uma recusa não acrescenta fatos que ele nunca viu.",
    slant:
      "Viés. A abliteração remove recusas, não as inclinações dos dados de treino. Se você quer um modelo que discorde do mainstream de propósito: o {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    mistakes:
      "Erros. Um modelo sem censura erra tanto quanto o original. Confira os fatos que importam.",
    callout:
      "Os modelos sem censura são liberados após uma confirmação 18+ feita uma única vez. O que você faz com as respostas é decisão sua.",
  },
  faq: {
    title: "Perguntas frequentes",
    censored: {
      q: "O DeepSeek tem censura?",
      a: "Sim, em duas camadas. O app do próprio DeepSeek modera respostas sobre temas sensíveis na China, e o modelo foi treinado para desviar e recusar alguns pedidos. Outros hosts tiram a primeira camada. Só uma versão sem censura tira a segunda.",
    },
    exists: {
      q: "Existe um DeepSeek sem censura?",
      a: "Sim. O {{appName}} roda {{count}} versões sem censura do DeepSeek, a começar pelo {{buildName}}. Elas mantêm as habilidades e a janela de contexto do DeepSeek e param de fugir das perguntas.",
    },
    local: {
      q: "Dá para rodar o DeepSeek sem censura localmente?",
      a: "Só com hardware pesado. Os modelos completos precisam de muito mais memória do que um PC gamer tem. Os downloads pequenos do DeepSeek são, na maioria, distills em outras bases. As versões hospedadas eliminam a questão do hardware.",
    },
    china: {
      q: "O DeepSeek sem censura responde perguntas sobre a China?",
      a: "Os desvios treinados nesses temas são exatamente o tipo de recusa que a abliteração remove. A qualidade da resposta ainda depende do que o modelo aprendeu. Faça a mesma pergunta ao {{stockName}} e a uma versão sem censura e compare.",
    },
    api: {
      q: "Posso usar o DeepSeek sem censura via API?",
      a: "Sim. As mesmas versões rodam em endpoints compatíveis com OpenAI e Anthropic. Sua primeira compra libera as chaves de API, os planos começam em {{apiSubPrice}} por mês.",
    },
    free: {
      q: "Dá para testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta grátis, {{maxCredits}} com a newsletter. Dá para muitas mensagens nas versões mais baratas.",
    },
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
    bestLink: "O melhor LLM sem censura para cada tarefa",
    refusalLink: "Refusal Index: quem responde, quem recusa",
  },
  cta: {
    title: "O cérebro do DeepSeek. Sem as esquivas.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece com o {{buildName}}.",
    start: "Conversar com o DeepSeek sem censura",
    models: "Comparar todos os modelos",
  },
};
