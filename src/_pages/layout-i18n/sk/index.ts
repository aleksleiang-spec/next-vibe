import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Domov" },
  meta: {
    defaultTitle: "AI chat bez cenzúry | unbottled.ai",
    category: "Platforma na čet s AI",
    description:
      "AI chat bez cenzúry s {{modelCount}} bežnými, otvorenými aj abliterovanými modelmi na unbottled.ai. Filter si nastavuješ pre každý čet. Kredity zadarmo na štart.",
    imageAlt: "unbottled.ai: Platforma na necenzurovaný čet s AI",
    keywords:
      "necenzurovaná AI, čet s AI, GPT-4, Claude, Gemini, modely AI, bez filtrov, priame odpovede AI, rozhovory s AI",
  },
  structuredData: {
    app: {
      description:
        "V čete nájdeš {{modelCount}} modelov od {{providerCount}} tímov. Vybrať si môžeš aj otvorené a necenzurované modely. Úroveň filtrovania si vyberáš pre každý čet zvlášť. Kreditmi platíš podľa spotreby. Kód je otvorený a platformu môžeš prevádzkovať aj u seba.",
      freeOffer:
        "Každý mesiac dostaneš kredity zadarmo: {{guest}} bez účtu, {{signedIn}} s bezplatným účtom a {{max}} s bezplatným účtom a odberom noviniek. Kartu nepotrebuješ.",
      yearlyName: "{{plan}} s ročnou platbou",
      yearlyDescription: "{{subCredits}} kreditov mesačne pri ročnej platbe",
      features: {
        models: "Bežné, abliterované a necenzurované modely AI v jednom účte",
        filter:
          "Úroveň filtra si používateľ volí pri každom čete; modely bez cenzúry po jednorazovom potvrdení veku 18+",
        media:
          "Modely na obrázky, video, hudbu, reč a prepis na tých istých kreditoch",
        api: "API kompatibilné s OpenAI a Anthropic",
        openSource:
          "Otvorený kód (MIT pre aplikáciu, GPL-3.0 pre jadro frameworku) s možnosťou vlastnej inštalácie",
        privacy:
          "Údaje na našich vlastných serveroch v Nemecku; čety v režime inkognito zostávajú v prehliadači",
      },
    },
    pricing: {
      name: "Predplatné a kredity na {{appName}}",
      description:
        "Bezplatné mesačné kredity, programy predplatného ({{planCount}}) a balíky na doplnenie kreditu. Jeden zostatok pre {{modelCount}} četových modelov aj modely na tvorbu obrázkov, videa, hudby a hlasu.",
    },
    organization: {
      types: {
        organization: "Organization",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "Zákaznícka podpora",
      },
    },
  },
  constants: {
    languages: {
      it: "Taliančina",
      es: "Španielčina",
      sk: "Slovenčina",
      hi: "Hindčina",
      pt: "Portugalčina",
      id: "Indonézština",
      en: "Angličtina",
      de: "Nemčina",
      pl: "Poľština",
      fr: "Francúzština",
    },
  },
};
