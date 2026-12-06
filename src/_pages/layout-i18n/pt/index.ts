import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Início" },
  meta: {
    defaultTitle: "Chat de IA sem censura | unbottled.ai",
    category: "Plataforma de chat com IA",
    description:
      "Chat de IA sem censura com {{modelCount}} modelos populares, abertos e abliterados no unbottled.ai. Você define o filtro em cada chat. Créditos grátis no início.",
    imageAlt: "unbottled.ai: plataforma de chat com IA sem censura",
    keywords:
      "IA sem censura, chat de IA, GPT-4, Claude, Gemini, modelos de IA, sem censura, IA honesta, conversas com IA",
  },
  structuredData: {
    app: {
      description:
        "Chat de IA com {{modelCount}} modelos de {{providerCount}} laboratórios: populares, abertos e sem censura. Você escolhe o nível de filtro em cada chat. Pague pelo uso com créditos. Código aberto e pronto para hospedar no seu servidor.",
      freeOffer:
        "{{guest}} créditos grátis por mês sem conta, {{signedIn}} com uma conta gratuita, {{max}} com conta gratuita e newsletter. Sem cartão.",
      yearlyName: "{{plan}} anual",
      yearlyDescription: "{{subCredits}} créditos por mês, cobrança anual",
      features: {
        models:
          "Modelos de IA populares, abliterados e sem censura em uma só conta",
        filter:
          "O usuário escolhe o nível de filtro em cada chat; modelos sem censura após uma confirmação única de 18+",
        media:
          "Modelos de imagem, vídeo, música, voz e transcrição com os mesmos créditos",
        api: "API compatível com OpenAI e Anthropic",
        openSource:
          "Código aberto (app MIT, núcleo do framework GPL-3.0) e auto-hospedável",
        privacy:
          "Dados guardados em servidores próprios na Alemanha; chats anônimos ficam no navegador",
      },
    },
    pricing: {
      name: "Planos e créditos do {{appName}}",
      description:
        "Créditos grátis todo mês, {{planCount}} planos mensais e pacotes de créditos para recarregar. Um saldo para {{modelCount}} modelos de chat e modelos de imagem, vídeo, música e voz.",
    },
    organization: {
      types: {
        organization: "Organization",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "Atendimento ao cliente",
      },
    },
  },
  constants: {
    languages: {
      it: "Italiano",
      es: "Espanhol",
      sk: "Eslovaco",
      hi: "Hindi",
      pt: "Português",
      id: "Indonésio",
      en: "Inglês",
      de: "Alemão",
      pl: "Polonês",
      fr: "Francês",
    },
  },
};
