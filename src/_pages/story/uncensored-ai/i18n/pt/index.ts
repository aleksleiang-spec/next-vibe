import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "IA sem censura: modelos que respondem, no seu navegador",
  metaTitle: "Chat de IA sem censura: grátis, sem cadastro | {{appName}}",
  description:
    "Chat de IA sem censura no navegador, com créditos grátis e sem cadastro. Escolha modelos abliterados ou o UncensoredLM, compare o custo por mensagem e comece.",
  keywords:
    "IA sem censura, chat de IA sem censura, ChatGPT sem censura, chatbot sem censura, IA abliterada, IA sem restrições",
  intro:
    "Chat de IA sem censura significa modelos que respondem em vez de recusar. Converse com eles no navegador como visitante: créditos grátis, sem cadastro, uma confirmação de 18+. Escolha um modelo abaixo ou comece pelo mais barato.",
  tryModel: "Testar {{model}}",
  chooseModel: "Comparar modelos de chat",
  choose:
    "Para uma pergunta curta, comece pelo topo da lista e gaste menos. Para um documento ou conversa longa, escolha uma janela de contexto maior, para o modelo trabalhar com mais texto de uma vez.",
  start:
    "Abra o chat de um modelo, confirme que você tem 18 anos ou mais e aceite os termos quando pedido. Depois troque o prompt de exemplo pela sua própria pergunta.",
  models: "Escolha um modelo de chat",
  order:
    "Menor custo estimado primeiro. Cada estimativa considera {{input}} tokens de entrada e {{output}} tokens de saída na rota disponível mais barata. Conversas mais longas podem custar mais.",
  empty:
    "No momento não há modelos de chat sem censura disponíveis nesta instância.",
  context: "Janela de contexto: {{tokens}} tokens",
  price: "Créditos estimados por turno: {{credits}}",
  chat: "Conversar com {{model}}",
  questions: "Antes de começar",
  faq: {
    cost: {
      q: "Quanto custa o chat de IA sem censura?",
      a: "Primeiro vêm os créditos grátis de todo mês. Depois, os planos custam {{planList}} por mês, a partir de {{subCredits}} créditos. Pacotes de créditos ({{packPrice}} por {{packCredits}} créditos) recarregam um plano ativo e nunca expiram.",
      cheapest:
        "O modelo sem censura mais barato, {{model}}, custa cerca de {{credits}} créditos por mensagem, então o plano de {{subPrice}} rende umas {{messages}} mensagens.",
    },
    models: {
      q: "Quais modelos de IA sem censura posso usar?",
      a: "Modelos de chat sem censura no ar agora ({{count}}), do mais barato ao mais caro: {{models}}. A página de cada modelo mostra o preço por mensagem, a janela de contexto e que tipo de modelo sem censura ele é.",
    },
    ownFilter: {
      q: "O {{appName}} filtra os modelos sem censura?",
      a: "Não. Não colocamos nenhuma camada de recusa nem filtro de conteúdo próprio por cima dos modelos sem censura. Modelos populares como GPT e Claude mantêm os filtros do fabricante, e só o fabricante pode removê-los.",
    },
    consent: {
      q: "Como funciona a confirmação de 18+?",
      a: "Na primeira vez que você escolhe um modelo sem censura, o {{appName}} pergunta uma única vez: você tem 18 anos ou mais e aceita que esses modelos podem escrever conteúdo ofensivo ou falso? A resposta fica salva na sua conta ou, como visitante, na sua sessão até você se cadastrar. Ela vale para o chat, a geração de imagens e a API. Modelos populares e abertos não precisam dela. Você pode retirá-la quando quiser.",
    },
    access: {
      q: "Posso testar o chat de IA sem censura de graça?",
      a: "Visitantes podem receber até {{credits}} créditos grátis por mês. Quantas mensagens você consegue enviar depende do modelo e do tamanho da conversa.",
    },
    noSignUp: {
      q: "Posso usar IA sem censura sem criar conta?",
      a: "Sim. Como visitante, você recebe até {{credits}} créditos grátis por mês sem cadastro, sem e-mail e sem cartão. Confirme uma única vez que tem 18 anos ou mais, escolha um modelo sem censura e comece a conversar direto no navegador.",
    },
    outOfCredits: {
      q: "O que acontece quando meus créditos de visitante acabam?",
      a: "Você pode esperar a cota do mês seguinte ou criar uma conta grátis e confirmar seu e-mail. Uma conta confirmada pode receber até {{credits}} créditos grátis por mês. Os créditos de visitante que você já gastou no mês contam nesse total.",
    },
    chatgpt: {
      q: "Existe um ChatGPT sem censura?",
      a: "Não. Os modelos GPT da OpenAI mantêm seus filtros em todo lugar, aqui também. Prompts de jailbreak só duram até a próxima atualização. O caminho confiável é outro modelo: escolha um do nível sem censura e faça sua pergunta sem rodeios.",
    },
    kinds: {
      q: "Abliterado ou realmente sem censura: qual a diferença?",
      a: "Modelos abliterados são modelos populares com as recusas removidas. Mesmo treinamento, mesma visão de mundo, só que respondem. O {{model}} é do tipo realmente sem censura: treinado com livros e documentos banidos da internet convencional, o que resulta num modelo com opiniões políticas contrárias. O card de cada modelo mostra de que tipo ele é.",
    },
    filters: {
      q: "O que chat de IA sem censura significa aqui?",
      a: "Você escolhe um modelo do nível sem censura. Modelos populares como o GPT mantêm seus próprios filtros. Um modelo sem censura ainda pode recusar um pedido ou dar uma resposta errada.",
    },
    privacy: {
      q: "Meus chats são privados?",
      a: "Chats anônimos ficam no seu navegador, não nos nossos servidores. O provedor de IA recebe cada prompt para responder. Sem rastreadores de terceiros, sem pixels de anúncio. Com uma conta, você pode exportar seus dados em JSON ou apagar a conta nas Configurações.",
    },
    legal: {
      q: "IA sem censura é legal?",
      a: "Usar um modelo que recusa menos não é proibido. O que você faz com as respostas ou publica segue as mesmas leis de qualquer outro texto. Antes do seu primeiro modelo sem censura, você confirma uma vez que tem 18 anos ou mais.",
    },
    local: {
      q: "Preciso de uma GPU para rodar esses modelos?",
      a: "Você só precisa de um navegador e de internet. Um provedor processa o seu prompt. Rodar um modelo inteiramente no seu próprio hardware exige uma instalação local.",
    },
    askAnything: {
      q: "Posso perguntar qualquer coisa a uma IA sem censura?",
      a: "Você pode fazer qualquer pergunta. Os modelos do nível sem censura pulam os roteiros padrão de recusa, então a maioria das perguntas recebe uma resposta direta. Um modelo ainda pode recusar ou errar, então confira os fatos que importam. O que você faz com as respostas é responsabilidade sua.",
    },
    online: {
      q: "Funciona online, sem app?",
      a: "Sim. Todos os modelos rodam no navegador, no computador ou no celular. Nada para instalar, sem GPU. Depois de qualquer compra, os mesmos modelos também ficam disponíveis por uma API compatível com OpenAI.",
    },
    pick: {
      q: "Qual chatbot de IA sem censura devo escolher?",
      a: "Para uma pergunta rápida, comece pelo {{cheapest}}, o modelo mais barato da lista. Para documentos longos, escolha um modelo com janela de contexto de {{context}}.",
      aWorldview:
        "Para uma pergunta rápida, comece pelo {{cheapest}}, o modelo mais barato da lista. Para documentos longos, escolha um modelo com janela de contexto de {{context}}. Para respostas fora da opinião dominante, teste o {{model}}: treinado com livros e documentos banidos da internet convencional, o que resulta num modelo com opiniões políticas contrárias.",
    },
  },
  guides: "Compare modelos e plataformas",
  chatgptGuide: "Alternativa ao ChatGPT sem censura",
  abliteratedChat: "Teste um modelo de IA abliterado no chat",
  compare: "Compare plataformas de chat de IA sem censura",
  benchmark: "Veja quais modelos responderam às mesmas perguntas de teste",
  breadcrumb: "IA sem censura",
  guidesTitle: "Guias de IA sem censura",
  guidesIntro:
    "Qual modelo serve para cada tarefa, o que a abliteração muda num modelo e como conversar ou chamar uma API sem GPU e sem conta.",
  comparisons: "Comparações diretas",
  comparisonsIntro:
    "Dois modelos por página, lado a lado. Veja onde eles diferem antes de escolher.",
  versus: "{{a}} vs {{b}}",
};
