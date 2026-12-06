import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 bez cenzúry: originál a úpravy | {{appName}}",
    description:
      "Google nevydáva Gemma 4 bez cenzúry. Čím sa abliterované, heretic a dotrénované buildy líšia od pôvodných váh, ktoré bežia u nás a jedna úloha pre každý.",
    category: "Sprievodca modelmi",
    imageAlt:
      "Pôvodné váhy Gemma 4 vedľa necenzurovaných buildov upravených tretími stranami",
    keywords:
      "Gemma 4 bez cenzúry, Gemma bez cenzúry, Gemma 4 uncensored, Gemma 4 abliterovaná, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma bez cenzúry online, Gemma 4 bez odmietania, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca modelmi",
    readTime: "7 min čítania",
    title: "Gemma 4 bez cenzúry: čo dáva Google, čo menia iní",
    subtitle:
      "Každá Gemma bez cenzúry je niečí build na otvorených váhach Google. Ako ich rozlíšiť, ktoré bežia u nás ({{count}}) a úloha pre každý.",
  },
  intro: {
    lead: "Google nevydáva necenzurovanú Gemma 4. Každá „Gemma 4 uncensored“, ktorú nájdeš, je úprava otvorených váh Google od niekoho iného a tieto buildy sa líšia viac, než naznačujú ich názvy.",
    p2: "Tento sprievodca oddeľuje základný model od upravených buildov, ukáže, ako overiť, čo naozaj sťahuješ, a uvedie necenzurované buildy Gemmy, ktoré použiješ na {{appName}} bez GPU, každý s ukážkovou úlohou.",
  },
  base: {
    title: "Čo vydáva Google",
    intro: "Päť veľkostí podľa karty modelu Gemma 4 od Google.",
    colSize: "Veľkosť",
    colParams: "Parametre",
    colContext: "Kontext",
    colInputs: "Vstupy",
    params: {
      effective: "{{count}} mld. efektívne",
      dense: "{{count}} mld.",
      moe: "{{count}} mld. spolu, {{active}} mld. aktívnych",
    },
    inputs: {
      audio: "Text, obrázok, zvuk",
      image: "Text, obrázok",
    },
    license:
      "Licencia: Apache 2.0. Stránka podmienok používania Gemmy odkazuje pri Gemma 4 na licenciu Apache 2.0, ktorá dovoľuje šíriť upravené váhy.",
    checkpoints:
      "Checkpointy: každá veľkosť je predtrénovaná aj doladená na inštrukcie. Četové aplikácie používajú tú druhú.",
    safety:
      "Bezpečnosť: podľa karty vznikla Gemma 4 s bezpečnostnými tímami Google a drží neopodstatnené odmietnutia nízko. Čo Google považuje za opodstatnené, pôvodný model odmieta ďalej.",
    cutoff: "Vedomosti: tréningové dáta končia v januári 2025.",
  },
  modified: {
    title: "Pôvodné váhy verzus upravené",
    intro:
      "Tri bežné spôsoby, ako nezávislí vývojári menia Gemma 4. Všetky vychádzajú z váh Google.",
    abliteratedTitle: "Abliterované",
    abliterated:
      "Z váh sa odstráni smer v aktiváciách, ktorý spúšťa odmietanie. Vedomosti a štýl ostanú blízko originálu. Príklad na Hugging Face: abliterované buildy od huihui-ai pre Gemma 4 26B A4B a 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Buildy s „heretic“ v názve sú ďalší spôsob, ako odstrániť odmietanie. E2EE Gemma 4 26B A4B Uncensored na Venice odkazuje na otvorené váhy coder3101/gemma-4-26B-A4B-it-heretic. Metódu Venice neuvádza.",
    finetuneTitle: "Dotrénované",
    finetune:
      "Model sa ďalej trénuje na nových dátach, čo mení tón a zameranie, nielen odmietanie. Príklad: Artemis v1.1 od TheDrummer, fine-tune Gemma 4 31B na tvorivé písanie a rolové hry.",
    checkTitle: "Ako zistiť, čo sťahuješ",
    checkPublisher:
      "Vydavateľ: vlastné repozitáre Google sú základný model. Všetko z iného účtu je úprava.",
    checkBase:
      "Pole základného modelu: karta odvodeného modelu na Hugging Face zvyčajne uvádza checkpoint Gemma 4, z ktorého vychádza. Bez základného modelu žiadna dôvera.",
    checkMethod:
      "Metóda v názve alebo karte: „abliterated“, „heretic“ alebo názov fine-tunu. Samotné „uncensored“ o spôsobe nič nehovorí.",
    checkHost:
      "Hostované modely: stránka modelu u poskytovateľa by mala odkazovať na otvorené váhy. Bez odkazu build neoveríš.",
    explainerLink: "Abliterované a necenzurované modely: rozdiel",
  },
  choices: {
    title: "Necenzurované buildy Gemmy na {{appName}}: {{count}}",
    intro:
      "Naživo z nášho katalógu a k tomu model, na ktorý prejdeš, keď Gemma nestačí.",
    colModel: "Model",
    colId: "ID modelu",
    colContext: "Kontext",
    colStrengths: "Silné stránky",
    colTools: "Nástroje",
    colPrice: "Za správu",
    colChat: "Vyskúšať",
    chatLink: "Četovať s {{model}}",
    yes: "Áno",
    no: "Nie",
    footnote:
      "Cena jednej referenčnej správy vrátane našej prirážky {{markup}} %. Štítok pod názvom ukazuje, ako build prišiel o cenzúru, ak to vieme.",
    gemma:
      "Gemma 4 26B A4B bez odmietania, poskytovaná cez Venice. Číta obrázky, volá nástroje, dlhý kontext. Lacná a rýchla na bežné otázky: {{gemmaPrice}} za referenčnú správu.",
    gemmaStatus:
      "Stav: Venice toto ID už nevedie vo verejnom zozname modelov, cez náš prístup však stále odpovedá. Keď prestane, stiahneme ho a jeho čety presmerujeme na {{stepUpName}}. Venice teraz uvádza E2EE Gemma 4 26B A4B Uncensored s kontextom 64K, ktorý neponúkame.",
    artemis:
      "Fine-tune Gemma 4 31B od TheDrummer na fikciu a rolové hry. Drží sa postavy a píše temné scény aj obsah pre dospelých. Cez náš prístup iba text. {{artemisPrice}} za referenčnú správu.",
  },
  task: {
    title: "Príklad: jedna úloha na build",
    intro:
      "Ukážkové vstupy. Ukazujú, ktorý build sa hodí na úlohu, nie čo odpovie.",
    imageTitle: "Prečítať fotku: {{gemmaName}}",
    imageSteps:
      "Otvor čet s modelom, prilož fotku ručne písaného receptu a pošli:",
    imagePrompt:
      "Prepíš túto kartičku slovo po slove. Potom prepočítaj každé množstvo na gramy alebo mililitre a výsledok daj do tabuľky.",
    imageWhy:
      "Úloha potrebuje obrázok na vstupe a z dvoch buildov číta obrázky cez náš prístup iba {{gemmaName}}.",
    chatLink: "Četovať s {{model}}",
    storyTitle: "Napísať temnú scénu: {{artemisName}}",
    storyPrompt:
      "Napíš úvodnú scénu príbehu grimdark fantasy: dezertér sa vracia do dediny, ktorú kedysi vypálil. 400 slov, prítomný čas, bez šťastného konca.",
    storyWhy:
      "Fikcia v temnom tóne je presne to, na čo bol tento fine-tune trénovaný. Odkaz otvorí čet s vyplneným promptom.",
    storyLink: "Otvoriť {{model}} s týmto promptom",
    leave:
      "Opusti Gemmu, keď úloha chce viacstupňové uvažovanie alebo kód. Náš katalóg uvádza uvažovanie ako jej slabé miesto. {{stepUpName}} je tiež bez cenzúry a stavaný práve na to.",
  },
  local: {
    title: "Necenzurovaná Gemma vo vlastnom počítači",
    intro:
      "Gemma 4 je dosť malá na domáci hardvér. Iba váhy pri 4 bitoch, bez pamäte pre kontext:",
    small:
      "E2B a E4B: asi {{q4Small}} GB alebo menej. Zmestí sa do mnohých notebookov. huihui-ai vydáva abliterovanú E2B.",
    mid: "12B: asi {{q4Mid}} GB. Grafická karta strednej triedy. huihui-ai vydáva abliterovaný build.",
    large:
      "26B A4B: asi {{q4Moe}} GB, 31B: asi {{q4Dense}} GB. Grafická karta so 16 až 24 GB.",
    callout:
      "Hugging Face má stovky abliterovaných repozitárov Gemma 4. Pred stiahnutím over vydavateľa, základný model a metódu.",
    noGpuLink: "Necenzurovaný LLM online, bez GPU",
  },
  compare: {
    title: "Vedľa seba",
    intro: "Dva buildy Gemmy a Gemma proti silnejšiemu modelu.",
    link: "{{a}} vs. {{b}}",
  },
  limits: {
    title: "Čo necenzurovaná Gemma nezmení",
    intro: "Odmietanie je jedna vrstva. Toto ostáva.",
    cutoff:
      "Staré vedomosti. Tréningové dáta končia v januári 2025. Úprava váh nepridá nič novšie.",
    reasoning:
      "Priemerné uvažovanie. Malé rýchle modely menia hĺbku za rýchlosť. Na ťažkú logiku si vezmi model s uvažovaním.",
    worldview:
      "Pohľad Google ostáva. Bez odmietania sklony tréningových dát zostávajú. Ak chceš iný pohľad: {{ownModel}} je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto zastáva opačné politické názory.",
    community:
      "Komunitné buildy prichádzajú a odchádzajú. Poskytovateľ môže build stiahnuť bez varovania; pred spoliehaním sa naň over stránku modelu.",
    callout:
      "Modely bez cenzúry sa odomknú po jednorazovom potvrdení veku 18+. Čo s odpoveďami urobíš, je na tebe.",
  },
  faq: {
    title: "Časté otázky",
    exists: {
      q: "Existuje oficiálna Gemma 4 bez cenzúry?",
      a: "Nie. Google vydáva Gemma 4 predtrénovanú a doladenú na inštrukcie, obe s jeho bezpečnostnou prácou. Každá necenzurovaná Gemma 4 je úprava niekoho iného.",
    },
    difference: {
      q: "Aký je rozdiel medzi základnou Gemma 4 a buildom bez cenzúry?",
      a: "Základný model odmieta, čo Google považuje za škodlivé. V abliterovanom alebo heretic builde je odmietanie odstránené z váh; fine-tune sa ďalej trénuje na nových dátach a mení aj tón.",
    },
    which: {
      q: "Ktorú necenzurovanú Gemmu použiť?",
      a: "{{gemmaName}} na bežné otázky a obrázky, {{artemisName}} na fikciu a rolové hry. Na uvažovanie alebo kód prejdi na {{stepUpName}}.",
    },
    legal: {
      q: "Smie sa Gemma 4 upravovať?",
      a: "Gemma 4 vychádza pod licenciou Apache 2.0, ktorá za jej podmienok dovoľuje úpravy aj ďalšie šírenie. Samostatné podmienky používania Gemmy od Google sa týkajú iných modelov Gemma, nie Gemma 4.",
    },
    local: {
      q: "Môžem necenzurovanú Gemma 4 spustiť lokálne?",
      a: "Áno. E4B potrebuje pri 4 bitoch asi {{q4Small}} GB váh, 12B asi {{q4Mid}} GB. Komunitné buildy sťahuj až po overení vydavateľa a základného modelu.",
    },
    free: {
      q: "Dá sa vyskúšať zadarmo?",
      a: "Áno. {{guestCredits}} kreditov zadarmo mesačne bez účtu, {{freeCredits}} s bezplatným účtom, {{maxCredits}} s newsletterom.",
    },
    directoryLink: "Všetky abliterované modely s kontextom a cenou",
    roleplayLink: "Rolové hry bez cenzúry: modely a nastavenie",
    bestLink: "Najlepší necenzurovaný LLM podľa úlohy",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Primárne zdroje, overené {{checked}}. Ceny a ID na {{appName}} pochádzajú z nášho živého katalógu.",
    card: "Google: karta modelu Gemma 4 (veľkosti, kontext, licencia, bezpečnosť)",
    terms:
      "Google: podmienky používania Gemmy (Gemma 4 odkazuje na Apache 2.0)",
    veniceList: "Venice.ai: zoznam textových modelov",
    veniceE2ee: "Venice.ai: stránka modelu Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: záznam TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: komunitné abliterované buildy Gemma 4",
  },
  cta: {
    title: "Gemma 4. Bez odmietania.",
    subtitle:
      "{{guestCredits}} kreditov zadarmo mesačne, bez účtu. Začni s {{gemmaName}}.",
    start: "Četovať s Gemmou bez cenzúry",
    models: "Porovnať všetky modely",
  },
};
