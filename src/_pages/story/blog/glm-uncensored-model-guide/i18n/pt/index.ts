import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 sem censura: Flash ou completo? | {{appName}}",
    description:
      "GLM 5.3 Uncensored vs GLM 5.3 Flash Uncensored: velocidade, preço por mensagem, contexto e entrada de imagem, com os IDs de modelo conferidos para chat e API.",
    category: "Guia de modelos",
    imageAlt:
      "GLM 5.3 Flash Uncensored e GLM 5.3 Uncensored comparados em velocidade, custo e contexto",
    keywords:
      "GLM 5.3 uncensored, GLM 5.3 sem censura, GLM 5.3 Flash uncensored, GLM 5.3 abliterated, glm-5.3-uncensored, glm-5.3-flash-uncensored, GLM sem censura, API GLM 5.3 sem censura, ID do modelo GLM 5.3, Z.ai GLM 5.3, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "7 min de leitura",
    title: "GLM 5.3 sem censura: Flash ou o modelo completo?",
    subtitle:
      "{{count}} versões sem censura do GLM 5.3. Uma é rápida e barata, a outra é a mais forte. Escolha por velocidade, preço e contexto, e chame pelo ID certo.",
  },
  intro: {
    lead: "O GLM 5.3 é o modelo de raciocínio da Z.ai, e as versões sem censura respondem o que o modelo original recusa. São duas, e cada uma resolve um problema diferente.",
    p2: "O GLM 5.3 Flash Uncensored é a escolha do dia a dia: {{flashPrice}} por mensagem de referência, e lê imagens. O GLM 5.3 Uncensored é o modelo completo, por {{fullPrice}}: só texto, mais lento e mais forte em trabalho pesado. A seguir: os números ao vivo, uma tabela de decisão, um exemplo prático e os identificadores que funcionam de verdade na Z.ai, no Hugging Face e no {{appName}}.",
  },
  models: {
    title: "Modelos GLM 5.3 no {{appName}}",
    intro:
      "Primeiro as versões sem censura, depois os modelos originais de onde elas vêm. Direto do nosso catálogo.",
    colModel: "Modelo",
    colId: "ID do modelo",
    colParams: "Parâmetros",
    colContext: "Contexto",
    colTools: "Chamadas de ferramentas",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com {{model}}",
    yes: "Sim",
    no: "Não",
    unknown: "Fora do catálogo",
    paramsValue: "{{count}}B",
    footnote:
      "Preço de uma mensagem de referência, com a nossa margem de {{markup}}% incluída. A etiqueta abaixo de cada nome mostra como a versão ficou sem censura. Parâmetros são o total de pesos; o Flash usa só uma fração deles por token.",
  },
  decide: {
    title: "Qual escolher: velocidade, custo, contexto",
    intro:
      "Seis critérios. A maioria fica no Flash e troca só nas tarefas difíceis.",
    colCriterion: "Critério",
    speed: {
      label: "Velocidade",
      flash:
        "Mais rápido. O GLM-5.3-Flash da Z.ai tem 320B de pesos, mas ativa 18B por token.",
      full: "Mais lento. A Z.ai não informa quantos parâmetros o modelo completo ativa por token.",
    },
    cost: {
      label: "Custo",
      flash: "{{flashPrice}} por mensagem de referência.",
      full: "{{fullPrice}} por mensagem de referência.",
    },
    context: {
      label: "Contexto",
      flash:
        "1M de tokens. A Z.ai informa até 128K de saída para o modelo base.",
      full: "1M de tokens. A Z.ai informa até 128K de saída para o modelo base.",
    },
    images: {
      label: "Imagens",
      flash: "Lê imagens.",
      full: "Só texto.",
    },
    reasoning: {
      label: "Raciocínio",
      flash:
        "Sempre ligado. A Z.ai oferece esforço low, high e max; o modo de pensamento não pode ser desligado.",
      full: "Sempre ligado, com os mesmos níveis de esforço. Conte com uma pausa maior antes da resposta.",
    },
    bestFor: {
      label: "Melhor para",
      flash:
        "Chat diário, alto volume, capturas de tela, loops de ferramentas, rascunhos.",
      full: "Código difícil, análises longas, textos longos em que qualidade vale mais que velocidade.",
    },
    callout:
      "Não publicamos medições de latência. Cronometre os dois com o seu próprio prompt: mesma entrada, os dois IDs, e compare a espera e o resultado.",
  },
  example: {
    title: "Exemplo prático: uma tarefa para cada",
    intro:
      "Duas tarefas ilustrativas. Elas mostram qual variante serve, não o que o modelo vai responder.",
    flashTitle: "Captura de tela mais config: {{flashName}}",
    flashTask:
      'Entrada de exemplo: uma captura de tela de uma janela de erro e um docker-compose.yml colado, com a pergunta "Qual linha causa esse erro e como eu corrijo?"',
    flashWhy:
      "A tarefa precisa de entrada de imagem, e o modelo completo é só texto. O Flash ainda responde mais rápido e custa {{flashPrice}} por mensagem de referência.",
    fullTitle: "Três contratos longos: {{fullName}}",
    fullTask:
      'Entrada de exemplo: três contratos de fornecedores colados, cerca de 150 páginas no total, com a instrução "Liste todas as cláusulas em que esses contratos se contradizem, com os números das seções."',
    fullWhy:
      "Só texto, longo e exigente: o caso para o modelo completo. Os dois leem 1M de tokens, mas é no modelo maior que você confia uma análise longa e cuidadosa.",
    chatLink: "Conversar com {{model}}",
    apiTitle: "Rode os dois pela API",
    apiIntro:
      "Mesmo prompt para os dois IDs, depois compare a resposta e o consumo de tokens. A primeira compra libera as chaves de API, e os planos começam em {{apiSubPrice}} por mês.",
    apiPrompt:
      "Explique em cinco tópicos como um resolvedor DNS descobre o endereço IP de um domínio e depois cite um erro de configuração comum.",
    docsLink: "Documentação da API: endpoints, chaves, parâmetros",
  },
  identifiers: {
    title: "Identificadores conferidos",
    intro:
      "Três lugares, três formas de nomear. Cada ID abaixo foi conferido na fonte.",
    colVariant: "Variante",
    colZai: "API da Z.ai (original)",
    colHf: "Hugging Face (pesos originais)",
    colOurs: "{{appName}} (sem censura)",
    flash: "GLM 5.3 Flash",
    full: "GLM 5.3",
    none: "Não disponível",
    base: "Os IDs da Z.ai e os repositórios do Hugging Face são os modelos originais, com recusas. A página do Flash na Z.ai também lista glm-5.3-flashx e glm-5.3-flashx-legal; esses também são originais. O Hugging Face publica os pesos do Flash sob licença MIT.",
    local:
      "Para rodar por conta própria: existem versões GGUF abliterated dos dois feitas pela comunidade no Hugging Face, por exemplo da huihui-ai. Só o Flash precisa de cerca de {{flashQ4}} GB para os pesos em 4 bits, muito além de um PC gamer.",
    noGpuLink: "Rode um LLM sem censura online, sem GPU",
  },
  builds: {
    title: "Um nome, versões diferentes",
    intro:
      '"GLM 5.3 Uncensored" não é um arquivo só. Cada provedor serve a sua própria versão.',
    venice:
      "A Venice descreve o seu GLM 5.3 Flash Uncensored como uma variante abliterated do GLM-5.3 Flash que lê imagens e texto.",
    nano: "A NanoGPT descreve a sua versão Flash como um fine-tune sem censura e chama o seu GLM 5.3 Uncensored completo de experimental, com possível comportamento estranho ou qualidade irregular.",
    ours: "O {{appName}} pode servir um mesmo ID de modelo por mais de um provedor. O nosso catálogo classifica os dois IDs como abliterated.",
    callout:
      "O tamanho máximo da resposta depende do provedor que atende a requisição. A janela de contexto continua em 1M de tokens.",
    explainerLink: "Modelos abliterados vs sem censura, explicado",
  },
  compare: {
    title: "Lado a lado",
    intro: "Flash contra o completo, e cada um contra o seu modelo original.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "O que o GLM sem censura não resolve",
    intro: "As recusas somem. O resto continua igual.",
    experimental:
      "A versão completa é experimental. Conte com uma resposta estranha de vez em quando e rode de novo quando algo parecer errado.",
    thinking:
      "O modo de pensamento não desliga. Até perguntas curtas passam antes por uma pausa de raciocínio.",
    worldview:
      "A visão de mundo continua. A abliteração remove recusas, não as tendências dos dados de treino. Para outra perspectiva: o {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    facts:
      "Pode errar fatos. Tirar as recusas não acrescenta conhecimento. Confira o que for importante.",
    callout:
      "Os modelos sem censura são liberados depois de uma confirmação única de maioridade (18+). O que você faz com as respostas é decisão sua.",
  },
  faq: {
    title: "Perguntas frequentes",
    which: {
      q: "Qual variante do GLM 5.3 sem censura devo usar?",
      a: "Comece com o {{flashName}}: mais rápido, mais barato e lê imagens. Troque para o {{fullName}} em trabalhos de texto longos e exigentes, como revisão de código ou análise de contratos.",
    },
    ids: {
      q: "Quais são os IDs de modelo do GLM 5.3 sem censura?",
      a: "No {{appName}}: {{flashId}} e {{fullId}}, no chat e pela API. Os IDs da própria Z.ai, glm-5.3-flash e glm-5.3, são os modelos originais, com recusas.",
    },
    abliterated: {
      q: "O GLM 5.3 Uncensored é abliterated?",
      a: "O nosso catálogo classifica as duas versões como abliterated. Os provedores descrevem as suas versões de formas diferentes: a Venice chama a sua versão Flash de abliterated, a NanoGPT chama a sua de fine-tune.",
    },
    local: {
      q: "Posso rodar o GLM 5.3 sem censura localmente?",
      a: "Existem versões GGUF abliterated da comunidade no Hugging Face, mas só o Flash precisa de cerca de {{flashQ4}} GB de pesos em 4 bits. As versões hospedadas dispensam o hardware.",
    },
    api: {
      q: "Existe uma API do GLM 5.3 sem censura?",
      a: "Sim. Os dois IDs rodam em endpoints compatíveis com OpenAI e Anthropic no {{appName}}. A primeira compra libera as chaves de API, e os planos começam em {{apiSubPrice}} por mês.",
    },
    free: {
      q: "Dá para testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta gratuita e {{maxCredits}} com a newsletter.",
    },
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
    apiLink: "API de LLM sem censura: modelos, chaves, código",
    deepseekLink: "DeepSeek sem censura: as versões comparadas",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fontes primárias, conferidas em {{checked}}. Preços e IDs no {{appName}} vêm do nosso catálogo ao vivo.",
    zaiFull: "Documentação da Z.ai: GLM-5.3 (contexto, saída, raciocínio)",
    zaiFlash: "Documentação da Z.ai: GLM-5.3-Flash (parâmetros, entradas, IDs)",
    hfFull: "Hugging Face: pesos do zai-org/GLM-5.3",
    hfFlash: "Hugging Face: pesos e licença do zai-org/GLM-5.3-Flash",
    veniceFlash: "Venice.ai: página do modelo GLM 5.3 Flash Uncensored",
    nanoFull: "NanoGPT: página do GLM 5.3 Uncensored",
    nanoFlash: "NanoGPT: página do GLM 5.3 Flash Uncensored",
    hfSearch:
      "Hugging Face: versões abliterated do GLM 5.3 feitas pela comunidade",
  },
  cta: {
    title: "GLM 5.3. Sem as recusas.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece com o {{flashName}}.",
    start: "Conversar com o GLM 5.3 Flash Uncensored",
    models: "Comparar todos os modelos",
  },
};
