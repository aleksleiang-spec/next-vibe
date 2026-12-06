import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Home" },
  meta: {
    defaultTitle: "Chat IA senza censura | unbottled.ai",
    category: "AI piattaforma di chat",
    description:
      "Chat IA senza censura con {{modelCount}} modelli mainstream, aperti e abliterati su unbottled.ai. Scegli tu il filtro in ogni chat. Crediti gratis al via.",
    imageAlt: "unbottled.ai: Piattaforma di Chat non censurata AI",
    keywords:
      "uncensored AI, AI chat, GPT-4, Claude, Gemini, AI modelli, senza filtri, onesto AI, conversazioni AI",
  },
  structuredData: {
    app: {
      description:
        "chat AI con modelli {{modelCount}} da laboratori {{providerCount}}: mainstream, aperto e non censurato. Scegli il livello di filtro per chat. Paga per uso con crediti. Open source e self-hostable.",
      freeOffer:
        "{{guest}} crediti gratuiti al mese senza un account, {{signedIn}} con un account gratuito, {{max}} con un account gratuito e la newsletter. Non c'e' bisogno di una carta.",
      yearlyName: "{{plan}} annuale",
      yearlyDescription:
        "Crediti {{subCredits}} al mese, fatturati annualmente",
      features: {
        models:
          "Modelli AI mainstream, abliterati e senza censura in un solo account",
        filter:
          "Livello di filtro scelto dall'utente a ogni chat; modelli senza censura dopo una conferma una tantum di maggiore età (18+)",
        media:
          "Modelli di immagini, video, musica, voce e trascrizione con gli stessi crediti",
        api: "API compatibile con OpenAI e Anthropic",
        openSource:
          "Open source (MIT per l'app, GPL-3.0 per il core del framework) e self-hostable",
        privacy:
          "Dati sui nostri server in Germania; le chat in incognito restano nel browser",
      },
    },
    pricing: {
      name: "Piani e crediti {{appName}}",
      description:
        "Crediti gratuiti ogni mese, {{planCount}} piani mensili e pacchetti per ricaricare. Un solo saldo per {{modelCount}} modelli di chat e per i modelli di immagini, video, musica e voce.",
    },
    organization: {
      types: {
        organization: "Organizzazione",
        contactPoint: "Punto di contatto",
      },
      contactPoint: {
        contactType: "Servizio clienti",
      },
    },
  },
  constants: {
    languages: {
      it: "Italiano",
      es: "Spagnolo",
      sk: "Slovacco",
      hi: "Hindi",
      pt: "Portoghese",
      id: "Indonesiano",
      en: "Inglese",
      de: "Tedesco",
      pl: "Polacco",
      fr: "Francese",
    },
  },
};
