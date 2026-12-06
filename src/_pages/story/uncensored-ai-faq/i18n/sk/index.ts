import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ AI bez cenzúry: modely, ceny a API | {{appName}}",
    description:
      "AI bez cenzúry priamo k veci: najlepšie modely, abliterácia vs fine-tuning, kredity zadarmo bez registrácie, reálne ceny, súkromie, API a vlastný hosting.",
    category: "Časté otázky",
    imageAlt: "Otázky o AI bez cenzúry s priamymi odpoveďami",
    keywords:
      "AI bez cenzúry otázky, najlepšia AI bez cenzúry, najlepší AI čet bez cenzúry, chatbot bez cenzúry, necenzurovaná AI, ChatGPT bez obmedzení, ChatGPT bez cenzúry, abliterovaný vs bez cenzúry, čo je abliterácia, AI bez cenzúry zadarmo, API AI bez cenzúry, AI bez cenzúry na vlastnom serveri, UncensoredLM, uncensored AI, {{appName}}",
  },
  breadcrumb: "Časté otázky",
  card: "Najlepšia AI bez cenzúry, ChatGPT bez obmedzení, abliterované modely verzus modely bez cenzúry, ceny a API. Na každú otázku odpovedáme jednou vetou.",
  linkLabel: "Časté otázky o AI bez cenzúry: priame odpovede",
  footerLabel: "Časté otázky o AI bez cenzúry",
  back: "AI bez cenzúry",
  hero: {
    category: "Časté otázky",
    readTime: "5 min čítania",
    updated: "Aktualizované {{date}}",
    title: "AI bez cenzúry: priame odpovede",
    subtitle:
      "Otázky, ktoré ľudia kladú o čete s AI bez cenzúry, s odpoveďou hneď v prvej vete. Všetky čísla na tejto stránke sa načítavajú priamo z nášho katalógu modelov a cenníka.",
  },
  lead: "{{appName}} je platforma na čet s AI bez cenzúry: {{modelCount}} četových modelov od {{labCount}} vývojárskych tímov, z toho {{uncensored}} v úrovni bez cenzúry. Hostia dostanú každý mesiac {{guestCredits}} kreditov zadarmo, bez účtu. Platené programy začínajú na {{subPrice}} mesačne.",
  disclosure:
    "Upozornenie: toto je naša vlastná stránka. Ak sa na nejakú úlohu hodí lepšie iná platforma, povieme to. Údaje o platformách pochádzajú z nášho porovnania so zdrojmi.",
  toc: "Na tejto stránke",
  readMore: "Čítať ďalej",
  best: {
    q: "Ktorá AI bez cenzúry je najlepšia?",
    a: "Závisí od úlohy. Veľa modelov bez cenzúry aj bežných modelov v jednom čete v prehliadači, s kreditmi zadarmo a bez registrácie: {{appName}}. Aplikácia zameraná na súkromie s vlastnými modelmi bez cenzúry: Venice.ai. Platba podľa spotreby v obrovskom katalógu: NanoGPT. Hranie rolí s postavami: Janitor AI alebo SillyTavern. Úplné súkromie na vlastnom hardvéri: Ollama alebo LM Studio.",
    tableIntro:
      "Najčastejšie porovnávané platformy s cenami a filtrami z ich vlastných stránok. Úplné porovnanie zahŕňa {{platformCount}} platforiem.",
    link: "Úplné porovnanie {{platformCount}} platforiem AI bez cenzúry so zdrojmi",
  },
  different: {
    q: "Čím je {{appName}} iný?",
    a: "Bežné, abliterované aj skutočne necenzurované modely v jednom účte a úroveň filtra si vyberáš pri každom čete. {{modelCount}} četových modelov od {{labCount}} tímov, tie isté modely cez API kompatibilné s OpenAI a Anthropic a celá platforma má otvorený kód, takže si ju spustíš aj sám.",
    link: "{{appName}} v porovnaní s {{platformCount}} ďalšími platformami",
  },
  chatgpt: {
    q: "Existuje ChatGPT bez obmedzení?",
    a: "Nie. OpenAI ponecháva rovnaký bezpečnostný tréning v každom modeli GPT, v ChatGPT, cez API aj na {{appName}}. Jailbreakové prompty po ďalšej aktualizácii prestanú fungovať. Funguje iný model: abliterovaný model, teda bežný model s odstráneným odmietaním, alebo skutočne necenzurovaný model ako UncensoredLM.",
    tableIntro: "Čo sa zmení, keď prejdeš z GPT na iný model.",
    colOption: "Možnosť",
    colRefusals: "Odmietanie",
    colWorldview: "Pohľad na svet",
    colExamples: "Vyskúšaj na {{appName}}",
    gpt: {
      name: "ChatGPT / modely GPT",
      refusals: "Pri citlivých témach odmieta alebo sa vykrúca",
      worldview: "Hlavný prúd",
    },
    abliterated: {
      name: "Abliterované modely",
      refusals: "Odmietanie odstránené z váh",
      worldview: "Rovnaký ako pri základnom modeli",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Trénovaný odpovedať",
      worldview: "Protichodné politické názory",
    },
    gptExamples: "Všetky modely GPT aj s filtrami",
    link: "ChatGPT bez obmedzení: alternatívy, ktoré fungujú",
    jailbreakLink: "Prečo jailbreaky ChatGPT stále prestávajú fungovať",
  },
  abliterated: {
    q: "Abliterovaný model alebo model bez cenzúry: aký je rozdiel?",
    a: "Abliterácia je jeden zo spôsobov, ako odstrániť cenzúru z modelu. Upraví váhy bežného modelu a odstráni smer, ktorý spúšťa odmietanie, takže znalosti, štýl aj pohľad na svet zostanú rovnaké. „Bez cenzúry“ je zastrešujúci pojem: patria sem aj doladené modely trénované na voľné odpovede a modely trénované na inom materiáli. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných v hlavnom prúde internetu, a preto má protichodné politické názory.",
    tableIntro:
      "Tri spôsoby, ako model stratí cenzúru, od najmenšej zmeny po najväčšiu.",
    colMethod: "Metóda",
    colChanges: "Čo sa mení",
    colStays: "Čo zostáva",
    colExamples: "Príklady na {{appName}}",
    rows: {
      abliterated: {
        method: "Abliterácia",
        changes: "Odmietanie vystrihnuté z váh",
        stays: "Znalosti, štýl písania, pohľad na svet",
      },
      fineTuned: {
        method: "Doladenie",
        changes: "Odmietanie a často aj hlas modelu",
        stays: "Väčšina znalostí základného modelu",
      },
      ownWorldview: {
        method: "Vlastný pohľad na svet",
        changes: "Tréningový materiál aj samotné odpovede",
        stays: "Nič z rámcovania bežného modelu",
      },
    },
    none: "Momentálne žiadny dostupný",
    link: "Abliterované modely a modely bez cenzúry, podrobne vysvetlené",
    hubLink: "Vyskúšaj abliterované modely v čete",
  },
  models: {
    q: "Ktoré modely bez cenzúry môžem používať?",
    a: "Práve je dostupných {{count}} četových modelov bez cenzúry, od {{cheapestCredits}} kreditov za správu. Každý odkazuje na svoju stránku s veľkosťou kontextu, cenou a metódou, ktorá za ním stojí.",
    empty:
      "Na tejto inštancii momentálne nie je dostupný žiadny četový model bez cenzúry.",
    colModel: "Model",
    colKind: "Druh",
    colContext: "Kontext",
    colCredits: "Kredity za správu",
    footnote:
      "Kredity za správu zahŕňajú {{input}} vstupných a {{output}} výstupných tokenov na najlacnejšej trase. 1 kredit = {{creditValue}}.",
    link: "Všetky modely bez cenzúry so živým četom",
  },
  free: {
    q: "Existuje AI bez cenzúry zadarmo?",
    a: "Áno. Hostia dostanú každý mesiac {{guestCredits}} kreditov zadarmo, bez účtu a bez karty. Bezplatný účet s potvrdeným e-mailom dostane až {{freeCredits}} kreditov mesačne, s odberom noviniek {{maxCredits}}. Najlacnejší model bez cenzúry stojí {{cheapestCredits}} kreditov za správu.",
    link: "AI bez cenzúry zadarmo: čo jednotlivé platformy naozaj ponúkajú",
    noSignUpLink: "AI čet bez cenzúry a bez registrácie: kredity hostí",
  },
  noSignUp: {
    q: "Môžem používať AI bez cenzúry bez registrácie?",
    a: "Áno. Otvor {{appName}} v prehliadači ako hosť: dostaneš {{guestCredits}} kreditov mesačne zadarmo bez účtu, e-mailu a karty. Raz potvrdíš, že máš aspoň 18 rokov, vyberieš model bez cenzúry a hneď píšeš.",
  },
  price: {
    q: "Koľko stojí čet s AI bez cenzúry?",
    a: "Programy začínajú na {{subPrice}} mesačne: {{planList}}. 1 kredit má hodnotu {{creditValue}} a každá stránka modelu uvádza cenu za správu. Predplatitelia si môžu dokúpiť balíky kreditov ({{packPrice}} za {{packCredits}} kreditov), ktoré neprepadnú.",
    colPlan: "Program",
    colPrice: "Cena",
    colCredits: "Kredity",
    link: "Cenník a programy",
  },
  payment: {
    q: "Ako môžem zaplatiť?",
    a: "Momentálne platíš {{payment}}. Programy sa platia mesačne alebo ročne. Balíky kreditov dopĺňajú aktívne predplatné a nikdy neprepadnú.",
    link: "Programy a platba",
  },
  api: {
    q: "Existuje API pre AI bez cenzúry?",
    a: "Áno. Rovnaké modely bez cenzúry odpovedajú cez koncové body kompatibilné s OpenAI a Anthropic na adrese {{apiBaseUrl}}. Kľúče API odomkne akýkoľvek nákup, od {{apiSubPrice}}. Kredity zadarmo API neodomknú.",
    link: "API pre LLM bez cenzúry: ID modelov, ceny a kód",
    docsLink: "Dokumentácia API",
  },
  selfHost: {
    q: "Môžem si to prevádzkovať sám?",
    a: "Áno. {{appName}} má otvorený kód: aplikácia je pod licenciou MIT, jadro frameworku next-vibe pod GPL-3.0. Naklonuj repozitár, nainštaluj ho cez Bun a spusti. Nastavenie prebehne v prehliadači.",
    link: "Návod na vlastnú inštaláciu",
    repoLink: "Zdrojový kód na GitHube",
  },
  privacy: {
    q: "Sú čety s AI bez cenzúry súkromné?",
    a: "Účty, čety a súbory sú uložené na našich vlastných serveroch v Nemecku. Čety v režime inkognito zostávajú v tvojom prehliadači, nie na našich serveroch. Poskytovateľ AI dostane každý prompt, aby naň mohol odpovedať. Žiadne sledovače tretích strán, žiadne reklamné pixely. S účtom si môžeš v nastaveniach exportovať údaje alebo účet zmazať.",
    link: "Ochrana osobných údajov",
  },
  legal: {
    q: "Je AI bez cenzúry legálna? Musím mať 18 rokov?",
    a: "Používať model, ktorý menej odmieta, je legálne. Na to, čo s odpoveďami urobíš, sa vzťahujú rovnaké zákony ako na akýkoľvek iný text. Pred prvým modelom bez cenzúry raz potvrdíš, že máš aspoň 18 rokov.",
  },
  nsfw: {
    q: "Napíše AI bez cenzúry príbehy pre dospelých a temné témy?",
    a: "Áno, po jednorazovom potvrdení veku 18+. Modely z úrovne bez cenzúry píšu násilie, zloduchov aj scény pre dospelých, ktoré bežné modely zjemnia alebo odmietnu. Na dlhé príbehy vyber model s veľkým kontextom.",
    link: "AI na písanie bez cenzúry: modely a postup pri próze",
    roleplayLink: "Hranie rolí s AI na modeloch bez cenzúry",
    imageLink: "Generátor obrázkov AI bez cenzúry: modely a ceny",
    videoLink: "Generátor videa AI bez cenzúry? Porovnanie všetkých modelov",
  },
  gpu: {
    q: "Potrebujem GPU na modely bez cenzúry?",
    a: "Nie. Každý model beží v prehliadači na počítači aj v mobile, bez inštalácie. GPU je dôležitá iba vtedy, ak chceš model prevádzkovať úplne na vlastnom hardvéri.",
    link: "LLM bez cenzúry online, bez GPU",
  },
  cta: {
    title: "Polož vlastnú otázku",
    subtitle:
      "{{guestCredits}} kreditov zadarmo, bez registrácie. Raz potvrď, že máš aspoň 18 rokov, a vyber si model z úrovne bez cenzúry.",
    try: "Začať čet bez cenzúry",
    models: "Porovnať modely bez cenzúry",
  },
};
