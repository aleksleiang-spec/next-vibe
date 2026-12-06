import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 a NSFW: čo dovolí a čo použiť namiesto",
    description:
      "Je Seedream bez cenzúry? Ako Seedream 4.5 a 5.5 zvládajú NSFW prompty, prečo ich vedieme ako Otvorené a ktoré obrazové modely bez cenzúry na explicitnú tvorbu.",
    category: "Obrazové modely",
    imageAlt: "Obrazové modely Seedream vedľa obrazových modelov bez cenzúry",
    keywords:
      "Seedream 4.5 NSFW, Seedream bez cenzúry, necenzurovaný Seedream, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternatíva k Seedream NSFW, generátor obrázkov bez cenzúry, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Obrazové modely",
    readTime: "6 min čítania",
    title: "Seedream bez cenzúry? Čo dovolí 4.5 a 5.5 a čo použiť namiesto",
    subtitle:
      "Seedream je silný editor, nie model bez cenzúry. Živé úrovne a ceny za obrázok plus modely, ktoré explicitné prompty naozaj berú.",
  },
  intro: {
    lead: "Seedream nie je bez cenzúry. {{newName}} a {{oldName}} sú obrazové modely od ByteDance s miernymi filtrami. Na explicitné obrázky má {{appName}} v tej istej appke obrazové modely bez cenzúry.",
    p2: "Pre tvorcov obsahu pre dospelých tým Seedream nekončí. Výborne zvláda úpravy, tváre a skladanie viacerých referenčných obrázkov do jedného. Používaj ho na to, v čom je dobrý, a na zvyšok prepni model.",
  },
  answer: {
    title: "Stručne",
    tier: "Oba modely Seedream sú v našej úrovni Otvorené: menej obmedzení než bežné modely, no nie bez cenzúry. Explicitné prompty môže odmietnuť už poskytovateľ.",
    instead:
      "Na NSFW obrázky použi {{lustifyName}} (asi {{lustifyPrice}} za obrázok) alebo {{chromaName}} (asi {{chromaPrice}}). Oba sú v úrovni Bez cenzúry.",
    edit: "Na úpravu existujúceho obrázka bez cenzúry použi {{editName}}. Tvoj obrázok berie ako vstup.",
  },
  models: {
    title: "Modely so živými cenami",
    intro:
      "Úroveň, podpora úprav a cena za obrázok načítané z nášho registra médií pri otvorení stránky.",
    colModel: "Model",
    colTier: "Úroveň",
    colEdits: "Berie obrázky",
    colPrice: "Za obrázok",
    colTry: "Vyskúšať",
    yes: "Áno",
    no: "Nie",
    legacy: "Legacy: nahradil ho novší model",
    tryLink: "Otvoriť v Create",
    footnote:
      "Názvy modelov vedú na stránku s úplnými parametrami. Ceny sú za vygenerovaný obrázok v predvolenej veľkosti.",
  },
  seedream: {
    title: "V čom je Seedream dobrý",
    intro:
      "Použi Seedream tam, kde je silný: {{newName}} stojí asi {{newPrice}} za obrázok.",
    edit: "Úpravy, pri ktorých postava zostane rovnaká: zmeníš pozadie, svetlo alebo oblečenie a tvár ostane.",
    refs: "{{newName}} vezme naraz viac referenčných obrázkov a zloží z nich jeden: produkt, modelku a miesto.",
    old: "{{oldName}} je staršia verzia. Nechávame ju kvôli existujúcim postupom. {{newName}} ju nahradil a stojí menej.",
    weak: "Kde končí: explicitná nahota a sexuálny obsah. Takéto prompty sa môžu vrátiť odmietnuté.",
  },
  tiers: {
    title: "Otvorené vs Bez cenzúry: čo tie označenia znamenajú",
    intro:
      "Každý model v našom katalógu má jednu z troch úrovní. Seedream a NSFW modely patria do rôznych.",
    openTitle: "Otvorené (Seedream)",
    open: "Mierne filtre. Zvládne väčšinu odvážnych tém, no ByteDance aj hostiteľ, cez ktorého smerujeme, majú vlastné pravidlá obsahu. My nepridávame nič a ich pravidlá vypnúť nevieme.",
    uncensoredTitle:
      "Bez cenzúry ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Žiadne obsahové obmedzenia zo strany modelu. Tieto modely sú trénované alebo vyladené na tvorbu pre dospelých a po jednorazovom potvrdení veku 18+ berú explicitné prompty tak, ako ich napíšeš.",
    callout:
      "Nikdy nepridávame obsahový filter ani vrstvu odmietania. Keď model z úrovne Otvorené odmietne, je to poskytovateľ modelu alebo hostiteľ, nie my. Namiesto prepisovania promptu prepni na model bez cenzúry.",
  },
  workflow: {
    title: "Postup, ktorý využije oba",
    intro:
      "Veľa tvorcov spája silný editor s generátorom bez cenzúry. Štyri kroky.",
    oneTitle: "Vygeneruj scénu",
    one: "Na explicitný obrázok použi {{lustifyName}} alebo {{chromaName}}. Pózu, svetlo a štýl opíš obyčajnými slovami.",
    twoTitle: "Dolaď detaily bez cenzúry",
    two: "Treba na obrázku niečo zmeniť? Pošli ho do {{editName}}: upraví tvoj obrázok namiesto toho, aby začínal odznova.",
    threeTitle: "Na bezpečné časti Seedream",
    three:
      "Produktové fotky, obálky, teasery a všetko, čo musí prejsť na bežných platformách: {{newName}} je lacný a drží tváre konzistentné.",
    fourTitle: "Pri každom behu zmeň jednu vec",
    four: "Obrazové modely sú náhodné. Nechaj prompt, zmeň jeden detail, porovnaj. To je lepšie než prepisovať všetko.",
    createLink: "Otvoriť {{lustifyName}} v Create",
    chatLink: "Alebo si obrázky vypýtaj priamo v čete",
  },
  price: {
    title: "Koľko to stojí",
    intro:
      "Obrázky platíš z tých istých kreditov ako čet. {{newName}} stojí asi {{newPrice}}, {{lustifyName}} asi {{lustifyPrice}} za obrázok.",
    guest:
      "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne, dosť na pár testovacích obrázkov.",
    free: "Bezplatný účet: {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}.",
    plans:
      "Plány: {{planList}} mesačne. Každý plán obsahuje všetky obrazové modely.",
    consent:
      "Modely bez cenzúry si pred prvým použitím raz vypýtajú potvrdenie veku 18+.",
    pricingLink: "Plány a ceny kreditov",
    modelLink: "{{model}}: parametre a živá cena",
  },
  faq: {
    title: "Časté otázky",
    nsfw: {
      q: "Vie Seedream 4.5 robiť NSFW obrázky?",
      a: "Spoľahlivo nie. {{oldName}} a {{newName}} vedieme v úrovni Otvorené: mierne filtre a poskytovateľ modelu aj hostiteľ majú vlastné pravidlá obsahu. Na explicitné obrázky použi {{lustifyName}} alebo {{chromaName}}.",
    },
    filter: {
      q: "Pridáva {{appName}} k Seedream filter?",
      a: "Nie. K žiadnemu modelu nepridávame obsahový filter. Odmietnutia pri Seedream pochádzajú od modelu alebo hostiteľa za ním.",
    },
    which: {
      q: "Ktorý obrazový model je bez cenzúry?",
      a: "{{lustifyName}} a {{chromaName}} na nové obrázky, {{editName}} na úpravy. Všetky tri sú v našej úrovni Bez cenzúry.",
    },
    legacy: {
      q: "Seedream 4.5 alebo 5.5?",
      a: "{{newName}}. Nahradil {{oldName}}, berie viac referenčných obrázkov a za obrázok stojí menej.",
    },
    edit: {
      q: "Môžem upraviť vlastnú fotku bez cenzúry?",
      a: "Áno, s {{editName}}. Nahraj obrázok a napíš, čo zmeniť. Najprv si raz vypýta potvrdenie veku 18+.",
    },
    free: {
      q: "Môžem to vyskúšať zadarmo?",
      a: "Áno. {{guestCredits}} bezplatných kreditov mesačne bez účtu, {{freeCredits}} s účtom. To pokryje niekoľko testovacích obrázkov na lacnejších modeloch.",
    },
    lustifyLink: "Sprievodca Lustify v8: ovládanie, cena, limity",
    imageLink: "Generátory obrázkov bez cenzúry s cenami",
    videoLink: "Seedance 2.5 vs Wan 3.0 na video",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Odkiaľ pochádzajú fakty na tejto stránke. Úrovne a ceny načítavame naživo z nášho registra.",
    registry:
      "Náš register obrazových modelov (open source): úrovne, stav legacy, limity referenčných obrázkov a trasy.",
    openrouter:
      "API modelov OpenRouter: modely Seedream a ich cenníkové ceny za obrázok.",
    veniceModels:
      "Zoznam obrazových modelov Venice: Lustify v8, Chroma a model na úpravy bez cenzúry.",
  },
  cta: {
    title: "Vytvor obrázok, ktorý Seedream odmietne",
    subtitle:
      "{{lustifyName}} a {{chromaName}} berú explicitné prompty. {{guestCredits}} bezplatných kreditov mesačne, účet netreba.",
    start: "Otvoriť {{lustifyName}}",
    chat: "Začať čet",
  },
};
