import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  nav: {
    home: "Início",
  },
  breadcrumb: "Ajuda",
  meta: {
    contact: {
      title: "Ajuda IA sem censura: créditos, modelos e API | {{appName}}",
      description:
        "Ajuda de IA sem censura no {{appName}}: respostas diretas sobre modelos abliterados, créditos grátis, planos, privacidade, API, self-hosting e suporte.",
      category: "Suporte",
      imageAlt: "Central de ajuda do {{appName}}",
      keywords:
        "ajuda {{appName}}, FAQ {{appName}}, suporte chat de IA, ajuda IA sem censura, créditos de IA, acesso à API de IA",
      ogTitle: "Central de ajuda IA sem censura | {{appName}}",
      ogDescription:
        "Respostas rápidas sobre modelos de IA sem censura, créditos grátis, privacidade, API e self-hosting.",
      twitterTitle: "Central de ajuda IA sem censura | {{appName}}",
      twitterDescription:
        "Respostas sobre IA sem censura, créditos grátis, API e suporte direto.",
    },
  },
  pages: {
    help: {
      title: "Como podemos ajudar?",
      subtitle:
        "Primeiro, respostas rápidas. Guias para ir a fundo. E uma pessoa de verdade quando você precisar.",
      topics: {
        title: "Encontre o caminho",
        models: {
          title: "Modelos",
          body: "Compare {{modelCount}} modelos de chat por preço, contexto e nível de censura.",
        },
        uncensored: {
          title: "Chat de IA sem censura",
          body: "Quais modelos sem censura respondem direto, e como começar.",
        },
        skills: {
          title: "Skills",
          body: "Especialistas e personagens prontos. Ou crie os seus.",
        },
        studio: {
          title: "Media Studio",
          body: "Imagens, vídeo, música, voz e transcrição em um só lugar.",
        },
        pricing: {
          title: "Planos e créditos",
          body: "O que cada plano inclui, como os créditos funcionam e como recarregar.",
        },
        api: {
          title: "Documentação da API",
          body: "Endpoints compatíveis com OpenAI e Anthropic, com exemplos prontos para copiar.",
        },
        selfHost: {
          title: "Self-hosting",
          body: "Rode sua própria instância a partir do código aberto.",
        },
      },
      info: {
        title: "Ainda com dúvida? Fale com a gente",
        intro:
          "Mande uma mensagem abaixo ou fale direto com a gente. Lemos cada pedido.",
        supportEmail: "E-mail de suporte",
        discord: "Discord",
        discordUrl: "Entre na nossa comunidade no Discord",
      },
      guides: {
        title: "Guias mais lidos",
      },
      faq: {
        title: "Perguntas frequentes",
        more: "Saiba mais",
        questions: {
          q1: {
            question: "O que é o {{appName}}?",
            answer:
              "O {{appName}} é uma plataforma de chat com IA com {{modelCount}} modelos: populares, abertos e sem censura. Você escolhe o modelo e, com ele, quanto filtro quer. E ainda tem skills, pastas, geração de mídia e uma API.",
          },
          q2: {
            question: "Quais formas de pagamento vocês aceitam?",
            answer:
              "Cartão via Whop e cripto (Bitcoin, Ethereum, stablecoins) via NOWPayments. Os planos começam em {{subscriptionPrice}} por mês. Pacotes de créditos são uma recarga para quem tem assinatura.",
          },
          q3: {
            question: "Como funciona o sistema de créditos?",
            answer:
              "Cada uso de um modelo custa créditos. Os créditos grátis servem para começar. Todo plano adiciona créditos todo mês: {{subscriptionPrice}} por {{subscriptionCredits}}, {{plusPrice}} por {{plusCredits}}, {{proPrice}} por {{proCredits}}, {{ultraPrice}} por {{ultraCredits}}. Precisa de mais? Assinantes recarregam com pacotes de créditos ({{packPrice}} por {{packCredits}} créditos). Créditos de pacote nunca expiram e valem para todos os {{modelCount}} modelos de IA.",
          },
          q4: {
            question: "Meus dados ficam privados e seguros?",
            answer:
              "Pastas privadas só você vê. O modo anônimo não guarda o histórico do chat nos nossos servidores, mas os arquivos de mídia gerados continuam salvos lá. Nas Configurações, você exporta todos os seus dados ou exclui sua conta e os dados pessoais ligados a ela. Nunca vendemos seus dados.",
          },
          q5: {
            question: "Posso testar sem criar conta?",
            answer:
              "Pode. Visitantes ganham até {{freeCreditsGuest}} créditos grátis por mês. Uma conta grátis e verificada aumenta isso para {{freeCreditsSignedIn}}, e uma inscrição confirmada na newsletter para {{freeCreditsMax}}.",
          },
          q6: {
            question:
              "Qual é a diferença entre modelos abliterados e sem censura?",
            answer:
              "Modelos abliterados são modelos populares sem o comportamento de recusa, então respondem em vez de desconversar. O Uncensored LM é diferente: ele foi treinado com livros e documentos banidos da internet mainstream, o que resulta em um modelo com opiniões políticas contrárias.",
          },
          q7: {
            question: "Como consigo acesso à API?",
            answer:
              "As chaves de API são liberadas com sua primeira compra, seja um plano ou um pacote de créditos. Créditos grátis não liberam a API. Depois, crie uma chave na sua conta e aponte qualquer cliente OpenAI ou Anthropic para a nossa URL base.",
          },
          q8: {
            question: "Posso rodar o {{appName}} no meu próprio servidor?",
            answer:
              "Pode. O código é aberto. Clone o repositório, rode bun i e vibe dev e conclua a configuração no navegador. Você pode conectar sua instância à sua conta {{appName}}.",
          },
          q9: {
            question: "A IA consegue trabalhar sozinha, como o Codex?",
            answer:
              "Consegue. No chat, ela executa até {{steps}} passos de ferramentas por turno sem parar para perguntar: pesquisa na web, lê páginas, salva nas suas memórias e documentos e gera imagens ou vídeos. Ajuste o limite de {{minSteps}} a {{maxSteps}} nas configurações do chat. O Autopilot roda sessões agendadas no seu trabalho em aberto enquanto você está fora. Para código, uma instância self-hosted repassa tarefas ao Claude Code, Codex ou OpenCode na sua própria máquina.",
          },
          q10: {
            question: "Por que às vezes a resposta demora?",
            answer:
              "Alguns modelos pensam antes de escrever, e modelos grandes em provedores lotados respondem mais devagar. Enquanto o modelo trabalha, o chat mostra “Pensando…” ou “Recebendo resposta…”, então você sabe que ele continua. Se um provedor estiver sobrecarregado ou sem cota, tentamos de novo automaticamente. Se a conexão com o provedor cair, você vê na hora uma mensagem clara e pode tentar de novo ou trocar de modelo. O que já foi feito fica salvo. Quer velocidade? Escolha um modelo menor.",
          },
        },
      },
    },
  },
};
