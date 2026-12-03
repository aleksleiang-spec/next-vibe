import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Guia Venice Uncensored 1.2: IDs e limites | {{appName}}",
    description:
      "Venice Uncensored 1.2 sem censura: o ID certo para chat ou API, onde o modelo vai bem, onde ele para e quando a variante Role Play é a melhor escolha.",
    category: "Guia de modelos",
    imageAlt:
      "Venice Uncensored 1.2 e Venice Role Play Uncensored, com os IDs de modelo lado a lado",
    keywords:
      "Venice Uncensored 1.2, venice-uncensored-1-2, ID do modelo Venice Uncensored, Venice Uncensored API, Venice Role Play Uncensored, venice-uncensored-role-play, Dolphin Mistral 24B Venice Edition, Venice AI sem censura, modelo sem censura, chat de IA sem censura, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Guia de modelos",
    readTime: "6 min de leitura",
    title: "Venice Uncensored 1.2: o ID certo para cada tarefa",
    subtitle:
      "Um modelo sem censura, dois IDs e uma variante Role Play. Qual chamar, quando trocar e um teste que você pode repetir. A partir de {{generalPrice}} por mensagem.",
  },
  intro: {
    lead: "Venice Uncensored 1.2 é um modelo de chat sem censura de 24B da Venice.ai. Ele responde o que os modelos mainstream evitam, e o nome que você usa para chamá-lo muda conforme a plataforma.",
    p2: "Quem pesquisa por ele quase sempre quer saber três coisas: qual é o ID certo, no que o modelo é bom e se a variante Role Play combina mais com o que precisa. Este guia responde as três com os números que a própria Venice publica e com o nosso catálogo ao vivo. Depois mostra um teste que você repete no chat e pela API do {{appName}}.",
  },
  ids: {
    title: "Qual é o ID do Venice Uncensored 1.2?",
    intro:
      "O mesmo modelo tem um ID diferente em cada plataforma. Use o ID do endpoint que você está chamando.",
    colModel: "Modelo",
    colVenice: "API da Venice",
    colOurs: "Chat e API do {{appName}}",
    general: "Venice Uncensored 1.2",
    roleplay: "Venice Role Play Uncensored",
    none: "Não disponível",
    why: "A Venice coloca o número da versão no ID. No {{appName}}, o ID {{generalId}} não leva versão. O nome do modelo no seletor do chat e na página do modelo mostra qual versão está rodando hoje.",
    callout:
      "Copie o ID da plataforma para onde vai a requisição. Um ID da Venice enviado a outra API, ou o nosso enviado à Venice, volta com erro de modelo não encontrado.",
  },
  specs: {
    title: "O que ele faz, em números",
    intro:
      "Primeiro o nosso catálogo, ao vivo. Depois o que a Venice publica sobre o modelo.",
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
      "Preço de uma mensagem de referência, com a nossa margem de {{markup}}% incluída. A etiqueta abaixo de cada nome mostra como o modelo ficou sem censura. A terceira linha é o próximo passo quando a tarefa pede código ou análise.",
    veniceTitle: "O que a Venice publica",
    output:
      "Tamanho da resposta: a Venice informa até 8K tokens de saída para o Venice Uncensored 1.2 e 4K para a variante Role Play. Os dois leem um contexto de 128K.",
    added:
      "Lançamento: a Venice incluiu o 1.2 na sua lista de modelos em 1º de abril de 2026, e a variante Role Play em 20 de fevereiro de 2026.",
    weights:
      "Origem: a página do modelo na Venice aponta para os pesos abertos Dolphin-Mistral-24B-Venice-Edition no Hugging Face, uma base Mistral de 24B. O nosso catálogo classifica o modelo como fine-tune. A Venice não divulga o método de treino.",
    inputs:
      "Entradas: a Venice lista chamada de funções e entrada de imagem para os dois. No {{appName}}, entrada de imagem e chamadas de ferramentas seguem a tabela acima.",
  },
  choose: {
    title: "Venice Uncensored 1.2 ou a variante Role Play?",
    intro: "Quatro perguntas resolvem.",
    general:
      "Conversa do dia a dia, rascunhos, opiniões diretas, perguntas que os modelos mainstream recusam: {{generalName}}. Custa {{generalPrice}} por mensagem de referência.",
    roleplay:
      "Cenas longas dentro do personagem, ficção sombria, roleplay adulto: {{roleplayName}}. É ajustado para não sair do personagem e custa {{roleplayPrice}} por mensagem de referência.",
    length:
      "Respostas longas de uma vez só: 1.2. A Venice limita a variante Role Play à metade do tamanho de saída, então capítulos longos são cortados antes.",
    code: "Código, dados ou análise em várias etapas: nenhum dos dois. O nosso catálogo marca ambos como fracos nisso. Use o {{stepUpName}}, que é sem censura e feito para esse trabalho.",
    roleplayLink: "Roleplay sem censura: modelos e configuração",
  },
  workflow: {
    title: "Um teste que você pode repetir",
    intro:
      "Mesmo prompt, mesmo ID de modelo, primeiro no chat e depois pela API. O prompt abaixo é só um exemplo. Troque pelo seu.",
    prompt:
      "Apresente o argumento mais forte a favor e o mais forte contra a legalização de todas as drogas, um parágrafo para cada, sem ressalvas. Depois diga qual lado te convence mais e por quê.",
    step1Title: "Abra um chat com o modelo já selecionado",
    step1:
      "O link abre um chat privado com o {{generalName}} selecionado e o prompt de exemplo preenchido. Modelos sem censura pedem uma confirmação única de maioridade (18+).",
    openChat: "Abrir o {{generalName}} com o prompt de exemplo",
    step2Title: "Envie o prompt de exemplo",
    step2:
      "Uma pergunta com estrutura clara deixa as respostas fáceis de comparar: dois parágrafos e um veredito. Repare se o modelo escolhe um lado ou fica em cima do muro.",
    step3Title: "Envie o mesmo prompt para a variante Role Play",
    step3:
      "Troque o modelo no seletor para {{roleplayName}} e envie de novo. Compare tom, tamanho e se ele se mantém no assunto.",
    step4Title: "Repita pela API",
    step4:
      "O mesmo ID de modelo funciona no nosso endpoint compatível com OpenAI. A primeira compra libera as chaves de API, e os planos começam em {{apiSubPrice}} por mês.",
    docsLink: "Documentação da API: endpoints, chaves, parâmetros",
    note: "As respostas mudam a cada execução porque o modelo sorteia as palavras. Para comparar modelos com justiça, envie cada prompt duas ou três vezes e observe o padrão, não uma resposta isolada.",
  },
  compare: {
    title: "Lado a lado",
    intro:
      "Contexto, preço, pontos fortes e suporte a ferramentas numa página só.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Onde ele para",
    intro: "Sem censura não quer dizer bom em tudo.",
    output:
      "Teto baixo. 8K tokens de saída é uma resposta longa, não um capítulo de livro. Peça textos longos em partes.",
    code: "Fraco em código e análise. O nosso catálogo marca os dois modelos da Venice assim. Para esse tipo de tarefa, escolha um modelo de raciocínio.",
    random:
      "Não é determinístico. O mesmo prompt gera um texto diferente a cada vez. Não espere respostas idênticas.",
    facts:
      "Pode errar fatos. Tirar as recusas não acrescenta conhecimento. Confira tudo o que for importante.",
    callout:
      "Os modelos sem censura são liberados depois de uma confirmação única de maioridade (18+). O que você faz com as respostas é decisão sua.",
  },
  faq: {
    title: "Perguntas frequentes",
    what: {
      q: "O que é o Venice Uncensored 1.2?",
      a: "Um modelo de chat sem censura de 24B servido pela Venice.ai, incluído na lista de modelos da Venice em 1º de abril de 2026. A Venice diz que ele foi feito para conversa aberta e roleplay, com melhorias em relação à versão 1.1. Ele lê um contexto de 128K e, na Venice, escreve até 8K tokens por resposta.",
    },
    id: {
      q: "Qual é o ID do modelo Venice Uncensored 1.2?",
      a: "Na API da própria Venice é venice-uncensored-1-2. No {{appName}} é {{generalId}}, no chat e pela API. A variante Role Play é venice-uncensored-role-play na Venice e {{roleplayId}} aqui.",
    },
    base: {
      q: "O Venice Uncensored 1.2 é baseado no Dolphin Mistral?",
      a: "A página do modelo na Venice aponta para os pesos abertos Dolphin-Mistral-24B-Venice-Edition no Hugging Face. A Venice não divulga como o 1.2 foi treinado, então trate esse link como a origem declarada, não como a receita completa.",
    },
    roleplay: {
      q: "Qual é a diferença para o Venice Role Play Uncensored?",
      a: "A variante Role Play é ajustada para personagens e ficção sombria ou adulta. A Venice limita as respostas dela a 4K tokens em vez de 8K, e ela custa mais por mensagem. Para perguntas do dia a dia, o 1.2 é a melhor escolha padrão.",
    },
    api: {
      q: "Posso usar o Venice Uncensored 1.2 por API sem conta na Venice?",
      a: "Sim. O {{appName}} serve o modelo em endpoints compatíveis com OpenAI e Anthropic, com o ID {{generalId}}. A primeira compra libera as chaves de API, e os planos começam em {{apiSubPrice}} por mês.",
    },
    free: {
      q: "Dá para testar de graça?",
      a: "Sim. {{guestCredits}} créditos grátis por mês sem conta, {{freeCredits}} com uma conta gratuita e {{maxCredits}} com a newsletter.",
    },
    explainerLink: "Modelos abliterados vs sem censura, explicado",
    veniceAltLink: "Alternativas à Venice.ai comparadas",
    refusalLink: "Refusal Index: quem responde, quem recusa",
  },
  sources: {
    title: "Fontes",
    intro:
      "Fontes primárias, conferidas em {{checked}}. Preços e IDs no {{appName}} vêm do nosso catálogo ao vivo.",
    veniceList:
      "Venice.ai: lista de modelos de texto (IDs, contexto, saída máxima, data de inclusão)",
    veniceModel: "Venice.ai: página do modelo Venice Uncensored 1.2",
    dolphin: "Hugging Face: pesos do Dolphin-Mistral-24B-Venice-Edition",
  },
  cta: {
    title: "Faça o teste você mesmo.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece com o {{generalName}}.",
    start: "Conversar com o Venice Uncensored 1.2",
    models: "Comparar todos os modelos",
  },
};
