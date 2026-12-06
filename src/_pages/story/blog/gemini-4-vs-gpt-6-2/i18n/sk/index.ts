import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 vs GPT-6.2: Hydrogen, Argon, Carbon a Sol",
    description:
      "Gemini 4 Hydrogen, Argon a Carbon proti GPT-6.2 Sol a Astra: živé ceny za milión tokenov, vstupy, kontext a ktorý model sa hodí na akú prácu.",
    category: "Porovnanie",
    imageAlt: "Modely Gemini 4 a GPT-6.2 v porovnaní cien a vstupov",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, Gemini 4 Argon cena, koľko stojí Gemini 4 Argon, GPT-6.2 Astra cena, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Porovnanie",
    readTime: "8 min čítania",
    title: "Gemini 4 vs GPT-6.2: ktorý model na akú prácu",
    subtitle:
      "Hydrogen, Argon a Carbon proti Sol a Astra. Ceny naživo z nášho registra, cenníkové ceny výrobcov overené {{checked}}.",
  },
  intro: {
    lead: "Google predáva tri modely Gemini 4, OpenAI dva modely GPT-6.2 a z názvov nevyčítaš ani cenu, ani silu. Táto stránka dá všetkých päť do jednej tabuľky a povie ti, ktorý otvoriť na akú prácu.",
    p2: "Všetkých päť sú bežné modely s bezpečnostnými filtrami veľkých laboratórií. Keď niektorý odmietne, prepneš v tom istom čete na jeden z {{uncensored}} modelov bez cenzúry na {{appName}}. Stačí raz potvrdiť vek 18+.",
  },
  answer: {
    title: "Stručne",
    cheap:
      "Bežný čet a kód: {{hydrogen}} alebo {{sol}}. Najlacnejší z piatich je momentálne {{cheapestName}}.",
    media:
      "Video alebo zvuk v prompte: Gemini 4. Všetky tri modely Gemini 4 čítajú video aj zvuk, GPT-6.2 berie text a obrázky.",
    hard: "Najťažšie uvažovanie, kód a práca agentov: {{carbon}} alebo {{astra}}. {{priciestName}} je najdrahší z piatich.",
    refuse:
      "Odmietnuté alebo rozriedené: namiesto päťnásobného prepisovania promptu sa opýtaj modelu bez cenzúry, napríklad {{kimi}}.",
  },
  models: {
    title: "Všetkých päť so živými cenami",
    intro:
      "Načítané z nášho registra modelov pri otvorení stránky. Ceny za tokeny zahŕňajú našu prirážku, za správu znamená jednu referenčnú správu.",
    colModel: "Model",
    colInputs: "Číta",
    colContext: "Kontext",
    colTokens: "Za 1M tokenov",
    colMessage: "Za správu",
    tokensValue: "{{input}} vstup / {{output}} výstup",
    modality: {
      text: "text",
      image: "obrázky",
      video: "video",
      audio: "zvuk",
    },
    footnote:
      "Názvy modelov vedú na stránku s úplnými parametrami. Keď laboratóriá zmenia ceny, tabuľka ich nasleduje.",
    longPrompt:
      "Dlhé prompty sú pri GPT-6.2 drahšie: nad {{longPrompt}} tokenov promptu platí vyššia sadzba. Gemini 4 má jednu sadzbu v celom kontexte.",
  },
  families: {
    title: "Čo ktorý názov znamená",
    intro: "Stručne, ako každé laboratórium svoje modely stavia na trh.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}}: ťažný kôň. Rýchly kód a analýza, číta všetky typy médií, asi {{hydrogenPrice}} za správu.",
    argon:
      "{{argon}}: vlajková loď Googlu so špičkovým uvažovaním, asi {{argonPrice}} za správu.",
    carbon:
      "{{carbon}}: najsilnejší Gemini od Googlu na najťažší kód, agentov a uvažovanie, asi {{carbonPrice}} za správu.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}}: číta text a obrázky, píše kód a volá nástroje. Asi {{solPrice}} za správu.",
    astra:
      "{{astra}}: stavaný na zložité inžinierstvo a analýzu. Asi {{astraPrice}} za správu, vrchol ponuky OpenAI.",
  },
  jobs: {
    title: "Ktorý na akú prácu",
    intro: "Začni lacnejším modelom. Vyššie choď, až keď odpoveď nestačí.",
    colJob: "Práca",
    colPick: "Voľba",
    colWhy: "Prečo",
    rows: {
      everyday: {
        job: "Bežný čet, e-maily, zhrnutia",
        pick: "{{hydrogen}} alebo {{sol}}",
        why: "Najlacnejšie silné modely každého laboratória. Viac výkonu tu odpoveď málokedy zmení.",
      },
      media: {
        job: "Video, hlasové správy, nahrávky",
        pick: "{{hydrogen}}",
        why: "Gemini 4 číta video a zvuk priamo. GPT-6.2 berie iba text a obrázky.",
      },
      hardest: {
        job: "Ťažký kód, agenti, viackrokové uvažovanie",
        pick: "{{carbon}} alebo {{astra}}",
        why: "Najvyšší model každého laboratória. Oplatí sa, keď sa lacnejšie modely zaseknú.",
      },
      longDocs: {
        job: "Veľmi dlhé dokumenty",
        pick: "{{hydrogen}} alebo {{argon}}",
        why: "Gemini 4 má jednu sadzbu za tokeny v celom kontexte, GPT-6.2 si za dlhé prompty účtuje viac.",
      },
      budget: {
        job: "Tesný rozpočet, veľký objem",
        pick: "{{cheapestName}}",
        why: "Momentálne najlacnejší z piatich za správu.",
      },
      refused: {
        job: "Model odmietol alebo kľučkoval",
        pick: "{{kimi}}",
        why: "Abliterovaný model s uvažovaním: podobné schopnosti, odmietanie odstránené.",
      },
    },
  },
  refusals: {
    title: "Keď Gemini alebo GPT povie nie",
    intro:
      "Obe laboratóriá filtrujú: dávky liekov, bezpečnostný výskum, fikciu pre dospelých, politické hraničné prípady.",
    p1: "Jailbreak netreba. Prepni model v tom istom čete. {{kimi}} je model s uvažovaním bez odmietania, asi {{kimiPrice}} za správu. {{glm}} je väčší build GLM s rovnakou úpravou.",
    p2: "Chceš iný pohľad na svet, nielen menej odmietnutí? UncensoredLM je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto má opačné politické názory.",
    chatLink: "Opýtať sa {{model}} ({{price}} za správu)",
    indexLink: "Ktoré modely čo odmietajú: index odmietnutí",
    callout:
      "Nad modely bez cenzúry nepridávame žiadny filter. Modely bez cenzúry si raz vypýtajú potvrdenie veku 18+.",
  },
  price: {
    title: "Koľko to stojí na {{appName}}",
    intro:
      "Jeden zostatok kreditov platí všetkých päť aj každý ďalší model. Žiadne samostatné predplatné u Googlu či OpenAI.",
    guest:
      "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne, dosť na pár testov lacnejších modelov.",
    free: "Bezplatný účet: {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}.",
    plans: "Plány: {{planList}} mesačne. Každý plán obsahuje všetky modely.",
    api: "Akýkoľvek nákup sprístupní API kľúče: tie isté modely cez koncový bod kompatibilný s OpenAI.",
    pricingLink: "Plány a ceny kreditov",
    compareLink: "{{a}} vs {{b}}: vedľa seba",
  },
  faq: {
    title: "Časté otázky",
    better: {
      q: "Je lepší Gemini 4 alebo GPT-6.2?",
      a: "Ani jeden nevyhrá každú prácu. Gemini 4 číta video a zvuk a pri dlhých promptoch drží jednu cenu. GPT-6.2 je silný v kóde a volaní nástrojov. Pri ťažkých úlohách porovnaj {{carbon}} a {{astra}} na vlastnom prompte.",
    },
    argonCarbon: {
      q: "Aký je rozdiel medzi Gemini 4 Argon a Carbon?",
      a: "Google stavia {{argon}} ako vlajkovú loď so špičkovým uvažovaním a {{carbon}} ako najsilnejší model na najťažší kód a prácu agentov. Momentálne stoja asi {{argonPrice}} a {{carbonPrice}} za správu.",
    },
    solAstra: {
      q: "GPT-6.2 Sol alebo Astra?",
      a: "{{sol}} na bežný kód, analýzu a volanie nástrojov za asi {{solPrice}} za správu. {{astra}} na zložité inžinierstvo za asi {{astraPrice}}. Skús najprv Sol.",
    },
    price: {
      q: "Koľko stojí Gemini 4 Argon?",
      a: "U nás asi {{argonPrice}} za referenčnú správu, ceny za tokeny sú v tabuľke vyššie. Platíš z tých istých kreditov ako za každý iný model.",
    },
    video: {
      q: "Ktorý model si pozrie video?",
      a: "Modely Gemini 4: {{hydrogen}}, {{argon}} a {{carbon}} čítajú video aj zvuk. GPT-6.2 číta text a obrázky.",
    },
    refuse: {
      q: "Čo robiť, keď Gemini alebo GPT odmietne?",
      a: "Prepni v tom istom čete na model bez cenzúry, napríklad {{kimi}}. Po jednorazovom potvrdení veku 18+ odpovie bez odmietnutia.",
    },
    chatgptLink: "Alternatívy k ChatGPT bez cenzúry, ktoré fungujú",
    claudeLink: "Alternatívy ku Claude: bežné aj bez cenzúry",
    bestLink: "Najlepšie LLM bez cenzúry podľa úlohy a ceny",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Cenníkové ceny výrobcov overené {{checked}}. Naše ceny, vstupy a kontext berieme z registra modelov pri vykreslení stránky.",
    openrouter:
      "API modelov OpenRouter: cenníkové ceny, vstupy a kontext modelov Gemini 4 a GPT-6.2.",
    registry:
      "Náš register modelov (open source): trasy, vstupy, sadzby za dlhé prompty a zaradenie každého modelu.",
  },
  cta: {
    title: "Vyskúšaj všetkých päť v jednom čete",
    subtitle:
      "{{guestCredits}} bezplatných kreditov mesačne, bez účtu. Prepínaj modely uprostred rozhovoru a porovnávaj.",
    start: "Začni s {{hydrogen}}",
    models: "Porovnať všetky modely",
  },
};
