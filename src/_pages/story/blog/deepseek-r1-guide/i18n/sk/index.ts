import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 v roku 2026: oplatí sa ešte? Čo ho nahradilo",
    description:
      "DeepSeek R1 stále beží, no najlepší od DeepSeeku už nie je. Čo je R1, čo zmenili V4 Pro a V4.1 Flash a ktoré DeepSeek buildy bez cenzúry použiť namiesto neho.",
    category: "Sprievodca modelmi",
    imageAlt: "DeepSeek R1 vedľa aktuálnych modelov DeepSeek V4",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 bez cenzúry, alternatíva k DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek bez obmedzení, DeepSeek abliterovaný, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca modelmi",
    readTime: "6 min čítania",
    title: "DeepSeek R1 v roku 2026: držať sa ho, alebo prejsť ďalej?",
    subtitle:
      "Čo je R1, kde dnes stojí v našom katalógu a ktorý model DeepSeek otvoriť namiesto neho. Živé parametre a ceny všetkých piatich.",
  },
  intro: {
    lead: "DeepSeek R1 urobil z otvorených modelov s uvažovaním začiatkom roka 2025 hlavný prúd. Na {{appName}} stále beží, no vedieme ho ako legacy: novšie modely DeepSeek robia tú istú prácu s väčším kontextom a za nižšiu cenu.",
    p2: "Ak hľadáš DeepSeek bez cenzúry, R1 to nie je. Patrí do našej úrovne Otvorené: menej obmedzení než ChatGPT, no natrénované odmietanie zostalo. Buildy bez cenzúry nižšie ho majú odstránené.",
  },
  answer: {
    title: "Stručne",
    status:
      "{{r1Name}} stále funguje, asi {{r1Price}} za správu, kontext {{r1Context}} tokenov, iba text. Vedieme ho ako legacy.",
    instead:
      "Na ťažké uvažovanie použi {{proName}}. Na lacnú bežnú prácu {{flashName}} za asi {{flashPrice}} za správu.",
    uncensored:
      "DeepSeek bez odmietania: {{uncensoredName}} za asi {{uncensoredPrice}} za správu, po jednorazovom potvrdení veku 18+.",
  },
  what: {
    title: "Čo je R1",
    intro: "Podľa vlastných kariet modelov od DeepSeeku.",
    release:
      "DeepSeek ho vydal v januári 2025 ako model s uvažovaním s otvorenými váhami pod licenciou MIT.",
    size: "Model typu mixture-of-experts: celkovo 671B parametrov, na token asi 37B aktívnych.",
    update:
      "V máji 2025 prišla aktualizácia R1-0528, verzia, na ktorú dnes smerujeme.",
    thinking:
      "Pred odpoveďou vypíše svoje uvažovanie. Pri matematike a logike to pomáha, no pri každej odpovedi to stojí výstupné tokeny navyše.",
  },
  models: {
    title: "R1 a aktuálna línia DeepSeek",
    intro:
      "Úroveň, parametre, kontext, obrazový vstup a cena za správu, načítané naživo z nášho registra pri otvorení stránky.",
    colModel: "Model",
    colTier: "Úroveň",
    colParams: "Parametre",
    colContext: "Kontext",
    colImages: "Číta obrázky",
    colPrice: "Za správu",
    legacy: "Legacy: stále beží, nahradili ho novšie modely",
    reasoning: "Označený na uvažovanie",
    paramsValue: "{{count}}B",
    unknown: "Nezverejnené",
    yes: "Áno",
    no: "Nie",
    footnote:
      "Názvy modelov vedú na stránku s úplnými parametrami. Za správu znamená jednu referenčnú správu na najlacnejšej trase, ktorú obsluhujeme.",
  },
  switch: {
    title: "Na čo prejsť",
    intro: "Vyber podľa toho, na čo si R1 používal.",
    reasoning: {
      title: "Ťažké uvažovanie, matematika, dlhý kód: {{proName}}",
      body: "1,6T parametrov a kontext {{proContext}} tokenov, stavaný na analýzu celých kódových báz a viackrokovú prácu. Asi {{proPrice}} za správu.",
    },
    cheap: {
      title: "Bežné otázky a rýchly kód: {{flashName}}",
      body: "Označený ako rýchly, číta obrázky, asi {{flashPrice}} za správu: pri väčšine četov lacnejší než R1.",
    },
    uncensored: {
      title: "Bez odmietania: {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash s odstráneným odmietaním. Rovnaké znalosti, žiadne kázne. {{csfName}} je druhý abliterovaný build označený na uvažovanie.",
    },
    keep: {
      title: "Kedy má R1 ešte zmysel",
      body: "Máš prompty vyladené na R1 a chceš presne rovnaké správanie, alebo porovnávaš staré výsledky. Inak choď ďalej.",
    },
    callout:
      "Vlastné benchmarky medzi R1 a V4 sme nerobili. Odporúčanie vychádza zo značiek v registri, kontextu a ceny, nie z rebríčka.",
  },
  censorship: {
    title: "Je DeepSeek R1 cenzurovaný?",
    intro:
      "Áno, v dvoch vrstvách, a iba jedna z nich závisí od toho, kde ho spúšťaš.",
    app: "Vlastná appka DeepSeeku pridáva moderovanie pri témach citlivých v Číne. Iní hostitelia vrátane nás túto vrstvu nespúšťajú.",
    model:
      "Samotný model sa naučil niektoré požiadavky odmietať a obchádzať. Preto vedieme {{r1Name}} ako Otvorené, nie Bez cenzúry.",
    abliterated:
      "Abliterované buildy ako {{uncensoredName}} odstránia natrénované odmietanie z váh. Nič iné sa nemení.",
    worldview:
      "Abliterácia zachová pohľad na svet základného modelu. Opačné politické názory ti dá {{ownModel}}, trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete.",
    deepLink: "DeepSeek bez cenzúry online: obe vrstvy vysvetlené",
  },
  price: {
    title: "Koľko to stojí",
    intro:
      "Všetky modely DeepSeek platíš z tých istých kreditov ako každý iný model. {{r1Name}} stojí asi {{r1Price}} za správu.",
    guest:
      "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne, dosť na porovnanie R1 s jeho nástupcami.",
    free: "Bezplatný účet: {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}.",
    plans:
      "Plány: {{planList}} mesačne. Každý plán obsahuje všetky modely DeepSeek.",
    consent:
      "Buildy bez cenzúry si pred prvou správou raz vypýtajú potvrdenie veku 18+.",
    pricingLink: "Plány a ceny kreditov",
    modelLink: "{{model}}: parametre a živá cena",
  },
  faq: {
    title: "Časté otázky",
    still: {
      q: "Môžem ešte používať DeepSeek R1?",
      a: "Áno. {{r1Name}} beží na {{appName}} za asi {{r1Price}} za správu. Vedieme ho ako legacy, lebo ho nahradili novšie modely DeepSeek.",
    },
    replaced: {
      q: "Čo nahradilo DeepSeek R1?",
      a: "Náš katalóg uvádza ako nástupcu na bežnú prácu {{successor}}. Na najťažšie uvažovanie {{proName}}. Oba majú oveľa väčší kontext než R1.",
    },
    uncensored: {
      q: "Existuje DeepSeek R1 bez cenzúry?",
      a: "Namiesto neho ponúkame buildy bez cenzúry novšieho DeepSeek V4.1 Flash: {{uncensoredName}} a {{csfName}}. Sú abliterované, takže natrénované odmietanie zmizlo.",
    },
    free: {
      q: "Môžem DeepSeek používať zadarmo?",
      a: "Áno. {{guestCredits}} bezplatných kreditov mesačne bez účtu, {{freeCredits}} s bezplatným účtom. To pokryje veľa správ na {{flashName}}.",
    },
    local: {
      q: "Spustím R1 na vlastnom počítači?",
      a: "Plný model má 671B parametrov a potrebuje serverový hardvér. Malé destilované verzie bežia aj lokálne, ale sú to iné, slabšie modely. Náš sprievodca GGUF vysvetľuje, ako zvoliť veľkosť sťahovaného súboru.",
    },
    api: {
      q: "Môžem tieto modely volať cez API?",
      a: "Áno. Akýkoľvek nákup sprístupní API kľúče a každý model tu funguje cez náš koncový bod kompatibilný s OpenAI.",
    },
    apiLink: "Rýchly štart s API pre DeepSeek bez cenzúry",
    flashLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash bez cenzúry",
    ggufLink: "Abliterované GGUF modely: ako vybrať kvantizáciu",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Fakty o vydaní overené {{checked}}. Úrovne, parametre a ceny berieme z nášho registra pri vykreslení stránky.",
    r1Card:
      "Karta modelu DeepSeek-R1: vydanie v januári 2025, licencia MIT, 671B parametrov celkovo a 37B aktívnych.",
    r10528Card: "Karta modelu DeepSeek-R1-0528: aktualizácia z mája 2025.",
    deepseekDocs:
      "Dokumentácia API DeepSeek: modely, ktoré DeepSeek dnes ponúka pod vlastnými názvami.",
    registry:
      "Náš register modelov (open source): trasa R1, jej príznak legacy a aktuálne modely DeepSeek.",
  },
  cta: {
    title: "Vyskúšaj DeepSeek bez odmietania",
    subtitle:
      "{{uncensoredName}} vedľa R1 v tom istom čete. {{guestCredits}} bezplatných kreditov mesačne, účet netreba.",
    start: "Četovať s DeepSeek bez cenzúry",
    models: "Porovnať všetky modely",
  },
};
