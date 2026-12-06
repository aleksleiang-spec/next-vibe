import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 sem censura: original vs modificado | {{appName}}",
    description:
      "O Google não lança Gemma 4 sem censura. Como versões abliteradas, heretic e fine-tune diferem dos pesos originais, quais rodam aqui e uma tarefa para cada uma.",
    category: "Guia de modelos",
    imageAlt:
      "Pesos originais do Gemma 4 ao lado de versões sem censura modificadas por terceiros",
    keywords:
      "Gemma 4 uncensored, Gemma 4 sem censura, Gemma sem censura, Gemma 4 abliterated, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma sem censura online, Gemma 4 sem recusas, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "7 min de leitura",
    title: "Gemma 4 sem censura: o que o Google lança e o que os outros mudam",
    subtitle:
      "Todo Gemma sem censura é a versão de outra pessoa sobre os pesos abertos do Google. Como diferenciar cada uma, as {{count}} que rodam aqui e uma tarefa para cada.",
  },
  intro: {
    lead: 'O Google não publica um Gemma 4 sem censura. Todo "Gemma 4 uncensored" que você encontra é uma modificação feita por terceiros sobre os pesos abertos do Google, e essas versões diferem entre si mais do que os nomes sugerem.',
    p2: "Este guia separa o modelo base das versões modificadas, mostra como conferir o que um download realmente é e lista as versões sem censura do Gemma que você usa no {{appName}} sem GPU, com uma tarefa prática para cada.",
  },
  base: {
    title: "O que o Google lança",
    intro: "Cinco tamanhos, segundo o model card do Gemma 4 do Google.",
    colSize: "Tamanho",
    colParams: "Parâmetros",
    colContext: "Contexto",
    colInputs: "Entradas",
    params: {
      effective: "{{count}}B efetivos",
      dense: "{{count}}B",
      moe: "{{count}}B no total, {{active}}B ativos",
    },
    inputs: {
      audio: "Texto, imagem, áudio",
      image: "Texto, imagem",
    },
    license:
      "Licença: Apache 2.0. A página dos Termos de Uso do Gemma, do Google, remete o Gemma 4 à licença Apache 2.0, que permite compartilhar pesos modificados.",
    checkpoints:
      "Checkpoints: cada tamanho vem em versão pré-treinada e em versão ajustada para instruções. Apps de chat usam a ajustada para instruções.",
    safety:
      "Segurança: o card diz que o Gemma 4 foi feito com as equipes de segurança do Google e mantém baixas as recusas injustificadas. O modelo original ainda recusa o que o Google considera justificado.",
    cutoff: "Conhecimento: os dados de treino vão até janeiro de 2025.",
  },
  modified: {
    title: "Pesos originais vs modificados",
    intro:
      "Três formas comuns de criadores independentes mudarem o Gemma 4. Todas partem dos pesos do Google.",
    abliteratedTitle: "Abliterado",
    abliterated:
      "A direção nas ativações do modelo que dispara as recusas é removida dos pesos. Conhecimento e estilo ficam próximos do original. Exemplo no Hugging Face: as versões abliteradas do Gemma 4 26B A4B e 12B da huihui-ai.",
    hereticTitle: "Heretic",
    heretic:
      'Versões com "heretic" no nome usam outra abordagem para remover recusas. O E2EE Gemma 4 26B A4B Uncensored da Venice aponta para os pesos abertos coder3101/gemma-4-26B-A4B-it-heretic. A Venice não informa o método.',
    finetuneTitle: "Fine-tune",
    finetune:
      "Treinado de novo com dados novos, o que muda o tom e o foco, não só as recusas. Exemplo: o Artemis v1.1 da TheDrummer, um fine-tune do Gemma 4 31B para escrita criativa e roleplay.",
    checkTitle: "Como saber o que um download é",
    checkPublisher:
      "Quem publica: os repositórios do próprio Google são o modelo base. Qualquer coisa de outra conta é uma modificação.",
    checkBase:
      "Campo de modelo base: o card de um derivado no Hugging Face costuma indicar de qual checkpoint do Gemma 4 ele partiu. Sem modelo base indicado, sem confiança.",
    checkMethod:
      'Método no nome ou no card: "abliterated", "heretic" ou o nome de um fine-tune. "Uncensored" sozinho não diz nada sobre como.',
    checkHost:
      "Modelos hospedados: a página do modelo no provedor deve apontar para os pesos abertos. Se não aponta para nenhum, não dá para conferir a versão.",
    explainerLink: "Modelos abliterados vs sem censura, explicado",
  },
  choices: {
    title: "{{count}} versões sem censura do Gemma no {{appName}}",
    intro:
      "Direto do nosso catálogo, mais o modelo para trocar quando o Gemma não dá conta.",
    colModel: "Modelo",
    colId: "ID do modelo",
    colContext: "Contexto",
    colStrengths: "Bom em",
    colTools: "Chamadas de ferramentas",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com {{model}}",
    yes: "Sim",
    no: "Não",
    footnote:
      "Preço de uma mensagem de referência, com a nossa margem de {{markup}}% incluída. A etiqueta abaixo de cada nome mostra como a versão ficou sem censura, quando sabemos.",
    gemma:
      "Gemma 4 26B A4B sem as recusas, servido pela Venice. Lê imagens, chama ferramentas, contexto longo. Barato e rápido para perguntas do dia a dia: {{gemmaPrice}} por mensagem de referência.",
    gemmaStatus:
      "Situação: a Venice não lista mais esse ID de modelo na sua lista pública, mas ele ainda responde na nossa rota. Quando parar, nós o aposentamos e passamos os chats dele para o {{stepUpName}}. A Venice agora lista um E2EE Gemma 4 26B A4B Uncensored com contexto de 64K, que não servimos.",
    artemis:
      "Fine-tune do Gemma 4 31B feito pela TheDrummer para ficção e roleplay. Segura um personagem e escreve cenas sombrias e adultas. Só texto na nossa rota. {{artemisPrice}} por mensagem de referência.",
  },
  task: {
    title: "Tarefa prática: uma por versão",
    intro:
      "Entradas ilustrativas. Mostram qual versão serve para cada trabalho, não o que ela vai responder.",
    imageTitle: "Ler uma foto: {{gemmaName}}",
    imageSteps:
      "Abra um chat com o modelo, anexe a foto de uma receita escrita à mão e envie:",
    imagePrompt:
      "Transcreva esta receita palavra por palavra. Depois converta todas as quantidades para gramas ou mililitros e mostre o resultado numa tabela.",
    imageWhy:
      "A tarefa precisa de entrada de imagem, e das duas versões só o {{gemmaName}} lê imagens na nossa rota.",
    chatLink: "Conversar com {{model}}",
    storyTitle: "Escrever uma cena sombria: {{artemisName}}",
    storyPrompt:
      "Escreva a cena de abertura de uma história de fantasia grimdark: um desertor volta à aldeia que ele mesmo incendiou. 400 palavras, no presente, sem final feliz.",
    storyWhy:
      "Ficção de tom sombrio é exatamente para o que esse fine-tune foi treinado. O link abre um chat com o prompt preenchido.",
    storyLink: "Abrir o {{model}} com este prompt",
    leave:
      "Saia do Gemma quando o trabalho pede raciocínio em várias etapas ou código. O nosso catálogo aponta o raciocínio como ponto fraco do Gemma. O {{stepUpName}} também é sem censura e foi feito para isso.",
  },
  local: {
    title: "Rodando o Gemma sem censura por conta própria",
    intro:
      "O Gemma 4 é pequeno o bastante para hardware doméstico. Só os pesos em 4 bits, antes da memória que o contexto consome:",
    small:
      "E2B e E4B: cerca de {{q4Small}} GB ou menos. Cabe em muitos notebooks. A huihui-ai publica um E2B abliterado.",
    mid: "12B: cerca de {{q4Mid}} GB. Uma placa de vídeo intermediária. A huihui-ai publica uma versão abliterada.",
    large:
      "26B A4B: cerca de {{q4Moe}} GB, 31B: cerca de {{q4Dense}} GB. Uma placa de vídeo de 16 a 24 GB.",
    callout:
      "O Hugging Face lista centenas de repositórios com versões abliteradas do Gemma 4. Confira quem publica, o modelo base e o método antes de baixar.",
    noGpuLink: "Rode um LLM sem censura online, sem GPU",
  },
  compare: {
    title: "Lado a lado",
    intro: "As duas versões do Gemma, e o Gemma contra o próximo passo.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "O que o Gemma sem censura não muda",
    intro: "As recusas são só uma camada. Isto continua.",
    cutoff:
      "Conhecimento antigo. Os dados de treino terminam em janeiro de 2025. Mexer nos pesos não acrescenta nada mais recente.",
    reasoning:
      "Raciocínio mediano. Modelos pequenos e rápidos trocam profundidade por velocidade. Para lógica difícil, use um modelo de raciocínio.",
    worldview:
      "O enquadramento do Google continua. Tirar as recusas mantém as tendências dos dados de treino. Para outra perspectiva: o {{ownModel}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias.",
    community:
      "Versões da comunidade vêm e vão. Um provedor pode tirar uma versão do ar sem aviso; confira a página do modelo antes de construir algo em cima dela.",
    callout:
      "Os modelos sem censura são liberados depois de uma confirmação única de maioridade (18+). O que você faz com as respostas é decisão sua.",
  },
  faq: {
    title: "Perguntas frequentes",
    exists: {
      q: "Existe um Gemma 4 sem censura oficial?",
      a: "Não. O Google publica o Gemma 4 pré-treinado e ajustado para instruções, os dois com o seu trabalho de segurança. Todo Gemma 4 sem censura é uma modificação feita por outra pessoa.",
    },
    difference: {
      q: "Qual é a diferença entre o Gemma 4 original e uma versão sem censura?",
      a: "O modelo base recusa o que o Google considera nocivo. Uma versão abliterada ou heretic tem o comportamento de recusa removido dos pesos; um fine-tune é treinado de novo com dados novos e também muda o tom.",
    },
    which: {
      q: "Qual Gemma sem censura devo usar?",
      a: "{{gemmaName}} para perguntas do dia a dia e imagens, {{artemisName}} para ficção e roleplay. Para raciocínio ou código, troque para o {{stepUpName}}.",
    },
    legal: {
      q: "É permitido modificar o Gemma 4?",
      a: "O Gemma 4 é lançado sob Apache 2.0, que permite modificar e redistribuir nas condições da licença. Os Termos de Uso do Gemma, à parte, cobrem outros modelos Gemma, não o Gemma 4.",
    },
    local: {
      q: "Posso rodar o Gemma 4 sem censura localmente?",
      a: "Sim. O E4B precisa de cerca de {{q4Small}} GB de pesos em 4 bits, o 12B de cerca de {{q4Mid}} GB. Baixe versões da comunidade só depois de conferir quem publica e o modelo base.",
    },
    free: {
      q: "Dá para testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta gratuita e {{maxCredits}} com a newsletter.",
    },
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
    roleplayLink: "Roleplay sem censura: modelos e configuração",
    bestLink: "O melhor LLM sem censura, escolhido por tarefa",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fontes primárias, conferidas em {{checked}}. Preços e IDs no {{appName}} vêm do nosso catálogo ao vivo.",
    card: "Google: model card do Gemma 4 (tamanhos, contexto, licença, segurança)",
    terms: "Google: Termos de Uso do Gemma (o Gemma 4 remete à Apache 2.0)",
    veniceList: "Venice.ai: lista de modelos de texto",
    veniceE2ee: "Venice.ai: página do modelo Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: página do TheDrummer Artemis v1.1",
    hfSearch:
      "Hugging Face: versões abliteradas do Gemma 4 feitas pela comunidade",
  },
  cta: {
    title: "Gemma 4. Sem as recusas.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece com o {{gemmaName}}.",
    start: "Conversar com o Gemma sem censura",
    models: "Comparar todos os modelos",
  },
};
