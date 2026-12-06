import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternativa ao Grok: chat e busca sem censura | {{appName}}",
    description:
      "Alternativas ao Grok para busca, mídia e chat com menos recusas: modelos sem censura no {{appName}} e na Venice, mais Perplexity, Gemini e apps locais.",
    category: "Comparação",
    imageAlt: "O Grok ao lado de alternativas ao Grok sem censura",
    keywords:
      "alternativa ao Grok, alternativas ao Grok, Grok sem censura, o Grok tem censura, Grok uncensored, Grok sem conta no X, Grok vs IA sem censura, sites parecidos com Grok, alternativa ao Grok unhinged, Grok Imagine, {{appName}}",
  },
  hero: {
    backToBlog: "Voltar ao blog",
    category: "Comparação",
    readTime: "7 min de leitura",
    title: "Alternativas ao Grok para busca, mídia e chat",
    subtitle:
      "Compare o Grok com assistentes de pesquisa, apps criativos e modelos ajustados para recusar menos.",
  },
  intro: {
    lead: "O Grok pesquisa no X e na web, conversa por voz e gera imagens e vídeos. A política de uso publicada impõe limites. A alternativa certa depende da parte do Grok que você mais usa.",
    p2: "Aqui: o que o Grok faz e o que não faz, as alternativas organizadas pelo que você realmente quer e como manter o {{grokName}} e somar modelos sem as recusas, na mesma conversa. O {{appName}} roda o {{grokName}} ao lado de {{uncensored}} modelos sem censura.",
  },
  honest: {
    title: "Recursos e limites do Grok",
    intro: "Um estilo de conversa e uma política de uso.",
    looser:
      "Estilo. O Grok oferece chat por texto e por voz. O tom depende do modelo e do modo que você escolhe.",
    filtered:
      "Continua filtrado. A xAI mantém uma política de uso e treino de segurança. Alguns pedidos ainda são recusados, suavizados ou desviados.",
    shifts:
      "Atualizações de política e de modelo podem mudar como ele responde. Teste os recursos de que você depende com os seus prompts do dia a dia.",
    catalog:
      "Listamos o {{grokName}} na categoria {{grokTier}}. A política de uso do provedor continua valendo.",
    callout:
      "Confira os recursos do produto, a política do provedor e o modelo que você realmente pretende usar.",
  },
  why: {
    title: "Por que as pessoas procuram uma alternativa ao Grok",
    intro: "Três motivos aparecem sempre.",
    policy:
      "A política. A ousadia do Grok depende das configurações atuais da xAI. Quem precisa de comportamento consistente quer um modelo com as recusas removidas dos pesos, não afrouxadas num prompt.",
    account:
      "A conta. Os apps do próprio Grok funcionam com uma conta do X ou da xAI. Nem todo mundo quer seus chats ligados a ela.",
    voice:
      "Uma voz só. O Grok tem personalidade. Ótimo para zoeira, errado para uma resposta técnica seca, para o vilão de um romance ou para uma visão que ele foi ajustado para evitar.",
  },
  alternatives: {
    title: "{{count}} alternativas ao Grok, pelo que você quer",
    intro:
      "Todas rodam no mesmo chat que o Grok. Preços por mensagem de referência, ao vivo do nosso catálogo.",
    edge: {
      title: "Mais ousadia, mesmo cérebro: {{model}}",
      body: "Um modelo mainstream levemente alterado para parar de fugir das perguntas: abliterado. Forte em raciocínio e código, encara o que o Grok recusa. {{price}} por mensagem.",
    },
    reasoning: {
      title: "Raciocínio pesado, sem sermão: {{model}}",
      body: "O Kimi, carro-chefe da Moonshot AI, abliterado. Respostas longas e cuidadosas para problemas difíceis, sem recusas. {{price}} por mensagem.",
    },
    cheap: {
      title: "Rápido e barato: {{model}}",
      body: "DeepSeek sem as recusas. Rápido, bom em código e análise, custa muito pouco. {{price}} por mensagem.",
    },
    contrary: {
      title: "Opiniões contrárias de propósito: {{model}}",
      body: "O {{model}} é treinado com livros e documentos banidos da internet mainstream, o que resulta num modelo com opiniões políticas contrárias. Não foi ajustado para provocar. Foi feito para discordar. {{price}} por mensagem.",
    },
    roleplay: {
      title: "Personagens e ficção sombria: {{model}}",
      body: "Fine-tuned para roleplay. Fica no personagem, encara cenas pesadas e não quebra a quarta parede para te dar avisos. {{price}} por mensagem.",
    },
    chatLink: "Conversar com {{model}}",
    directoryLink: "Todos os modelos abliterados, com contexto e preço",
  },
  models: {
    title: "O Grok e as alternativas, lado a lado",
    intro: "Categoria de conteúdo ou método sem censura embaixo de cada nome.",
    colModel: "Modelo",
    colContext: "Contexto",
    colStrengths: "Bom em",
    colPrice: "Por mensagem",
    colChat: "Testar",
    chatLink: "Conversar com {{model}}",
    footnote:
      "Preço de uma mensagem de referência, com nossa margem de {{markup}}% incluída.",
  },
  keep: {
    title: "Fique com o Grok. Junte o resto.",
    intro:
      "Não precisa escolher um só. O {{grokName}} e os modelos sem censura dividem um chat e um saldo.",
    steps: {
      ask: {
        title: "Comece com o Grok",
        body: "Abra um chat com o {{grokName}}. Zoeira, opinião sobre notícias, respostas rápidas.",
      },
      switch: {
        title: "Troque quando ele enrolar",
        body: "Escolha um modelo sem censura para a próxima mensagem. A conversa inteira vai junto, então ele responde dentro do contexto.",
      },
      compare: {
        title: "Compare com o mesmo prompt",
        body: "Mande um prompt para os dois e leia as respostas lado a lado. As páginas de comparação abaixo mostram as especificações.",
      },
    },
    compareLink: "{{a}} vs {{b}}",
  },
  imagine: {
    title: "O Grok Imagine também roda aqui",
    intro:
      "{{imagineNames}}: os modelos de imagem e vídeo da xAI, com os mesmos créditos. Sem conta no X.",
    link: "Criar com {{model}}",
  },
  faq: {
    title: "Perguntas frequentes",
    uncensored: {
      q: "O Grok é sem censura?",
      a: "Não. O Grok é mais solto que o ChatGPT ou o Claude, mas a xAI mantém uma política de uso e treino de segurança, e muda o comportamento dele com frequência. Nos modelos sem censura, o comportamento de recusa foi removido dos pesos.",
    },
    best: {
      q: "Qual é a melhor alternativa ao Grok?",
      a: "Depende da tarefa. Mesma inteligência com menos recusas: um modelo abliterado como o {{firstName}}. Visões contra o mainstream: {{ownModel}}. Roleplay: um fine-tune de roleplay. Todos rodam ao lado do Grok num só chat no {{appName}}.",
    },
    account: {
      q: "Dá para usar o Grok sem conta no X?",
      a: "Sim, aqui. O {{grokName}} roda no chat anônimo do {{appName}}, sem conta nenhuma. {{guestCredits}} créditos grátis por mês para começar.",
    },
    price: {
      q: "Quanto custa o Grok aqui?",
      a: "Sem assinatura separada. Você paga por mensagem com um único saldo de créditos. Uma mensagem de referência no {{grokName}} custa {{grokPrice}}.",
    },
    api: {
      q: "Posso usar o Grok e modelos sem censura numa só API?",
      a: "Sim. Endpoints compatíveis com OpenAI e Anthropic, uma chave para Grok, Claude, GPT e os modelos sem censura. Sua primeira compra libera as chaves de API, os planos começam em {{apiSubPrice}} por mês.",
    },
    imagine: {
      q: "Dá para criar imagens e vídeos com o Grok Imagine aqui?",
      a: "Sim. {{imagineNames}} rodam nas páginas de criação e em qualquer chat, cobrados dos mesmos créditos.",
    },
    chatLink: "Chat de IA sem censura: escolha um modelo e comece",
    chatgptLink: "Alternativa ao ChatGPT sem censura",
    refusalLink: "Refusal Index: quem responde, quem recusa",
  },
  cta: {
    title: "A atitude do Grok foi o começo. Não o limite.",
    subtitle:
      "{{guestCredits}} créditos grátis por mês, sem precisar de conta. Comece com o {{firstName}}.",
    start: "Começar um chat sem censura",
    models: "Comparar todos os modelos",
  },
};
