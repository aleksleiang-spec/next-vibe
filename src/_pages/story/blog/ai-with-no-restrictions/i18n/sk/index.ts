import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI bez obmedzení 2026: modely bez cenzúry, čo odpovedia",
    description:
      "AI bez obmedzení existuje: modely bez cenzúry odpovedia aj tam, kde ChatGPT odmietne. Čo zmizne, čo zostane a kde to skúsiš zadarmo bez účtu.",
    category: "AI bez cenzúry",
    imageAlt: "AI čet bez obmedzení tém",
    keywords:
      "AI bez obmedzení, AI bez limitov, neobmedzená AI, AI bez cenzúry, AI bez obmedzení aplikácia, AI, ktorá nemá obmedzenia, alternatíva k ChatGPT bez obmedzení, AI s najmenšími obmedzeniami, AI with no restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "AI bez cenzúry",
    readTime: "7 min čítania",
    title: "AI bez obmedzení: ktoré modely naozaj odpovedia",
    subtitle:
      "Modely bez cenzúry ({{uncensored}}), žiadny účet, jedno potvrdenie 18+. Čo po prechode zmizne a čo zostane vždy.",
  },
  intro: {
    lead: "Áno, AI bez obmedzení existuje: modely bez cenzúry odpovedia na otázky, ktoré bežné četboty odmietnu, a nekážu pritom. Na {{appName}} ich máš v prehliadači {{uncensored}}, k tomu {{guestCredits}} bezplatných kreditov mesačne a žiadny účet.",
    p2: "Sú dvoch druhov. Abliterované modely sú bežné modely mierne upravené tak, aby sa nevykrúcali: rovnaké znalosti, žiadne odmietanie. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto má opačné politické názory.",
  },
  answer: {
    title: "Stručne",
    exists:
      "Žiadne zakázané témy: vyber model bez cenzúry, napríklad {{fastName}} alebo {{deepName}}. Žiadny vlastný filter obsahu nepridávame.",
    mainstream:
      "ChatGPT, Gemini a Claude si pravidlá svojich firiem nesú všade: v ich aplikáciách, cez API aj v každom inom čete, ktorý ich ponúka.",
    where:
      "Žiadne nároky na hardvér: hostované modely bežia v karte prehliadača. Lokálne modely potrebujú silnú grafickú kartu a tie veľké viac pamäte, než má domáce PC.",
  },
  restrictions: {
    title: "Ktoré obmedzenia zmiznú a ktoré zostanú",
    intro:
      "„Bez obmedzení“ môže znamenať veľa vecí. Tu je každá z nich, bez prikrášľovania.",
    colLimit: "Obmedzenie",
    colMainstream: "Bežný četbot",
    colUncensored: "Model bez cenzúry na {{appName}}",
    rows: {
      topics: {
        limit: "Odmietané témy",
        mainstream: "Drogy, zbrane, sex, bezpečnosť, politika: často odmietne.",
        uncensored: "Odpovie. Odmietanie je z modelu odstránené.",
      },
      lectures: {
        limit: "Varovania a kázne",
        mainstream: "Upozornenia pred odpoveďou alebo namiesto nej.",
        uncensored: "Priama odpoveď. Výhrady si vypýtaš, ak ich chceš.",
      },
      platform: {
        limit: "Filter platformy navyše",
        mainstream: "Moderačné vrstvy nad modelom.",
        uncensored:
          "Žiadny. Tvoj prompt dorazí k modelu tak, ako si ho napísal.",
      },
      account: {
        limit: "Účet a telefónne číslo",
        mainstream: "Veľa funkcií až po registrácii.",
        uncensored:
          "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne, čety zostávajú v tvojom prehliadači.",
      },
      usage: {
        limit: "Limity používania",
        mainstream: "Strop správ za deň alebo za hodinu.",
        uncensored:
          "Kredity, nie stropy. Bezplatné kredity sa obnovujú každý mesiac, plány od {{subPrice}} pridajú ďalšie.",
      },
      law: {
        limit: "Zákon",
        mainstream: "Platí.",
        uncensored: "Platí aj tu. Za to, čo s odpoveďou urobíš, zodpovedáš ty.",
      },
    },
  },
  models: {
    title: "Modely bez zakázaných tém",
    intro:
      "Naživo z nášho registra modelov. Vyber podľa úlohy, prepínať môžeš v tom istom čete.",
    colModel: "Model",
    colStrengths: "Silné stránky",
    colContext: "Kontext",
    colPrice: "Za správu",
    colChat: "Vyskúšaj",
    chatLink: "Četuj s {{model}}",
    footnote:
      "Výber {{count}} z {{uncensored}} modelov bez cenzúry. {{fastName}} stojí asi {{fastPrice}} za správu, {{deepName}} asi {{deepPrice}}.",
    bestLink: "Najlepšia AI bez cenzúry na každú úlohu",
    allLink: "Všetky modely ({{modelCount}}) s cenami",
  },
  ways: {
    title: "Tri cesty k AI bez obmedzení",
    intro: "Od najmenšej námahy po najväčšiu.",
    hosted:
      "Hostovaný model v prehliadači: otvor čet na {{appName}}, raz potvrď 18+, vyber model bez cenzúry. Nič neinštaluješ.",
    local:
      "Lokálne na vlastnom PC: Ollama alebo LM Studio a stiahnutý abliterovaný model. Úplné súkromie, ale malé modely sú slabšie a veľké chcú poriadny hardvér.",
    api: "Cez API: tie isté modely bez cenzúry cez endpointy kompatibilné s OpenAI a Anthropic, pre tvoje vlastné aplikácie a nástroje. Kľúče získaš s akýmkoľvek nákupom.",
    noGpuLink: "LLM bez cenzúry online, bez grafickej karty",
    ollamaLink: "Modely bez cenzúry v Ollame: čo stiahnuť",
    apiLink: "API pre LLM bez cenzúry: ID modelov a kód",
  },
  chatgpt: {
    title: "Existuje ChatGPT bez obmedzení?",
    intro: "Nie. A jailbreakové prompty to nevyriešia.",
    p1: "Modely GPT si pravidlá OpenAI nesú v každej aplikácii aj cez API. Jailbreaky prestanú fungovať s ďalšou aktualizáciou. Funguje iný model: na {{appName}} sú GPT a modely bez cenzúry v tom istom čete, takže meníš model, nie aplikáciu.",
    altLink: "Porovnanie alternatív k ChatGPT bez cenzúry",
    jailbreakLink: "Prečo jailbreaky zlyhávajú a čo funguje namiesto nich",
  },
  limits: {
    title: "Čo „bez obmedzení“ neznamená",
    intro: "Bez odmietania sa mení to, čo model povie. Nič iné.",
    wrong:
      "Môže sa mýliť. Model, ktorý nikdy neodmietne, len zriedka povie „neviem“. Fakty, na ktorých záleží, si over.",
    cutoff:
      "Vie to, čo bolo v trénovacích dátach. Na správy z tohto týždňa použi spravodajský web alebo vyhľadávanie.",
    cost: "Nie je neobmedzená. Bezplatné kredity pokryjú desiatky správ na {{fastName}} mesačne, na intenzívne používanie potrebuješ plán.",
    law: "Zákon nemení. Výstupy necenzurujeme, zodpovednosť za ich použitie nesieš ty.",
    callout:
      "Nad modely bez cenzúry nepridávame žiadny filter obsahu, bezpečnostnú vrstvu ani krok odmietania.",
    refusalLink: "Index odmietnutí: ktorá AI na čo odpovie",
  },
  faq: {
    title: "Časté otázky",
    exists: {
      q: "Existuje AI bez obmedzení?",
      a: "Áno. Modely bez cenzúry odpovedajú na témy, ktoré bežné četboty odmietajú. {{appName}} ich prevádzkuje {{uncensored}} a žiadny filter obsahu navyše nepridáva.",
    },
    free: {
      q: "Existuje AI bez obmedzení zadarmo?",
      a: "Áno, v rámci mesačného prídelu: {{guestCredits}} bezplatných kreditov bez účtu, {{freeCredits}} s bezplatným účtom a {{maxCredits}} s newsletterom. V cene sú všetky modely bez cenzúry.",
    },
    chatgpt: {
      q: "Dajú sa obmedzenia ChatGPT odstrániť?",
      a: "Spoľahlivo nie. GPT si pravidlá OpenAI nesie všade, kde beží, a jailbreaky sa záplatujú. Prepni radšej na model bez cenzúry, na {{appName}} je to jeden klik v tom istom čete.",
    },
    account: {
      q: "Potrebujem účet alebo telefónne číslo?",
      a: "Nie. Otvor inkognito čet, raz potvrď, že máš 18+, a pýtaj sa. Účet ti len pridá kredity a zosynchronizuje čety medzi zariadeniami.",
    },
    legal: {
      q: "Je používanie AI bez obmedzení legálne?",
      a: "Problémom býva zriedka otázka, skôr to, čo s odpoveďou urobíš. Na to sa vzťahuje zákon krajiny, kde žiješ, rovnako ako pri knihe či webe. Nejde o právne poradenstvo.",
    },
    api: {
      q: "Môžem tieto modely použiť vo vlastnej aplikácii?",
      a: "Áno. Akýkoľvek nákup ti odomkne API kľúče pre endpointy kompatibilné s OpenAI a Anthropic s tými istými modelmi bez cenzúry.",
    },
    hubLink: "AI čet bez cenzúry: modely, ceny, začiatok",
    modelsGuideLink: "Modely AI bez cenzúry: na čo sa hodí ktorý",
    freeLink: "AI bez cenzúry zadarmo: preverené bezplatné plány",
    faqLink: "Časté otázky o AI bez cenzúry: krátke odpovede",
  },
  cta: {
    title: "Opýtaj sa na to, čo iné AI odmietnu",
    subtitle:
      "{{guestCredits}} bezplatných kreditov mesačne, žiadny účet. Modely bez cenzúry ({{uncensored}}), jedno potvrdenie 18+.",
    start: "Začni čet bez cenzúry",
    models: "Porovnaj všetky modely",
  },
};
