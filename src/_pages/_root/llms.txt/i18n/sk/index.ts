import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "Na {{appName}} si môžeš vybrať z {{modelCountClaim}} četových modelov od {{providerCount}} vývojárskych tímov. V ponuke sú bežné, otvorené aj necenzurované modely. Filter nastavuješ pre každý čet zvlášť a kreditmi platíš podľa spotreby. Kód je otvorený a platformu si môžeš spustiť na vlastnom serveri.",
  intro:
    "Na čet, obrázky, video, hudbu, hlas aj prepis reči používaš tie isté kredity. K modelom sa dostaneš cez prehliadač, príkazový riadok, server MCP alebo API kompatibilné s OpenAI aj Anthropic. Platforma beží na otvorenom frameworku next-vibe v jazyku TypeScript. Z jednej definície koncového bodu vznikne webové rozhranie, príkaz CLI aj nástroj pre AI a MCP.",
  facts: {
    heading: "Podrobnosti",
    models:
      "Modely: {{modelCount}} četových modelov od {{providerCount}} tímov (aktuálne: {{currentCount}}, z toho bežné: {{mainstream}}, otvorené: {{open}}, necenzurované: {{uncensored}}; staršie: {{legacyCount}}). Ďalších {{mediaCount}} modelov slúži na obrázky, video, hudbu, hlas a prepis reči.",
    free: "Kredity zadarmo každý mesiac: {{guest}} bez účtu, {{signedIn}} s bezplatným účtom a {{max}} po potvrdení odberu noviniek s bezplatným účtom. Platobnú kartu nepotrebuješ.",
    paid: "Platené programy: {{plans}}. Pri ročnej platbe zaplatíš v každom programe len za {{yearMonths}} mesiacov (Starter stojí {{subYearPrice}} ročne). Predplatitelia si môžu dokúpiť balík kreditov za {{packPrice}}. Počet kreditov v balíku: {{packCredits}}. Kredity z balíka neprepadnú.",
    planItem: "{{name}} za {{price}} mesačne zahŕňa {{credits}} kreditov",
    credit:
      "1 kredit = {{creditValue}}. Cenu za správu nájdeš na stránke každého modelu.",
    api: "API: OpenAI Chat Completions, OpenAI Responses a Anthropic Messages používajú spoločnú základnú adresu {{apiBaseUrl}}. S rovnakým kľúčom máš prístup k {{mediaCount}} multimediálnym modelom cez koncové body vo formáte OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos a /v1/music. Video a hudba sa spracúvajú asynchrónne. Textové embeddingy pre vyhľadávanie a RAG: /v1/embeddings. Prístup odomkne platený plán od {{subPrice}} mesačne alebo nákup kreditov. Pri pokuse použiť iba bezplatné kredity vráti API stav HTTP 402. Bez pevného limitu požiadaviek: spotreba sa účtuje za každé volanie z kreditov, s veľkorysou ochranou proti zneužitiu.",
    uncensored:
      "Úroveň bez cenzúry zahŕňa dva druhy modelov. Abliterované modely sú bežné modely, ktorým odmietanie vystrihli priamo z váh, takže odpovedajú namiesto vykrúcania. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných v hlavnom prúde internetu, a preto má protichodné politické názory. Na vstup do tejto úrovne stačí raz potvrdiť vek 18+.",
    consent:
      "Potvrdenie 18+ a filtre: pri prvom modeli bez cenzúry sa {{appName}} raz opýta, či má používateľ aspoň 18 rokov a súhlasí s tým, že tieto modely môžu písať urážlivý alebo nepravdivý obsah. Odpoveď sa uloží do účtu (u hosťa do relácie, kým sa nezaregistruje) a platí pre chat, generovanie obrázkov aj API. Bežné a otvorené modely potvrdenie nepotrebujú. {{appName}} na modely bez cenzúry nedáva žiadnu vlastnú vrstvu odmietania ani filter obsahu.",
    uncensoredLineup:
      "Modely bez cenzúry dostupné práve teraz ({{count}}, od najlacnejšieho): {{models}}.",
    lineupItem: "{{name}} ({{credits}} kreditov za správu)",
    selfHost:
      "Vlastná inštalácia: naklonuj repozitár, nainštaluj ho cez Bun a spusti. Nastavenie prebehne v prehliadači. Návod: {{url}}",
    openSource:
      "Otvorený kód: aplikácia používa licenciu MIT a jadro frameworku next-vibe licenciu GPL-3.0. Zdrojový kód: {{repoUrl}}",
    referral:
      "Program odporúčaní: za platby odporučených používateľov pravidelne získavaš províziu {{direct}} %. Ďalších {{upline}} % sa rozdeľuje medzi {{levels}} úrovní sprostredkovateľov. Odmenu si môžeš vybrať v kreditoch, BTC alebo USDC. Minimálna suma na výplatu je {{minPayout}}.",
    languages:
      "Jazyky webu: angličtina ({{en}}), nemčina ({{de}}), poľština ({{pl}}), francúzština ({{fr}}), taliančina ({{it}}), španielčina ({{es}}), slovenčina ({{sk}}), hindčina ({{hi}}), portugalčina ({{pt}}) a indonézština ({{id}}).",
    founded:
      "Rok založenia: {{foundedYear}}. Postavené na otvorenom frameworku next-vibe.",
  },
  languages: {
    heading: "Jazyky a lokálne prehľady",
    uncensoredHub: "AI bez cenzúry",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Angličtina",
      de: "Nemčina",
      pl: "Poľština",
      fr: "Francúzština",
      it: "Taliančina",
      es: "Španielčina",
      sk: "Slovenčina",
      hi: "Hindčina",
      pt: "Portugalčina",
      id: "Indonézština",
    },
  },
  pages: {
    heading: "Hlavné stránky",
    home: "Domov",
    homeDesc:
      "čet s AI bez cenzúry: bežné, otvorené aj necenzurované modely v jednom kreditovom účte",
    models: "Modely",
    modelsDesc:
      "pri každom modeli nájdeš cenu za správu, veľkosť kontextu, úroveň filtrovania aj priame porovnania",
    modelsCompare: "Porovnania modelov",
    modelsCompareDesc:
      "priame porovnanie ceny, kontextu a úrovne obsahu medzi dvoma četovými modelmi",
    modelsChangelog: "Changelog modelov",
    modelsChangelogDesc:
      "datovaný prehľad nových, vyradených a precenených modelov",
    pricing: "Cenník",
    pricingDesc:
      "bezplatné kredity, programy predplatného ({{planCount}}) a jednorazové doplnenie kreditov",
    api: "Dokumentácia API",
    apiDesc:
      "základná adresa URL, autentifikácia, koncové body pre čet a médiá aj ukážky kódu",
    blog: "Blog",
    blogDesc: "návody, porovnania modelov a poznámky z vývoja",
    partners: "Partneri",
    partnersDesc:
      "program pre tvorcov, vydavateľov newsletterov a správcov katalógov",
    earn: "Program odporúčaní",
    earnDesc: "ako sa počítajú provízie a vyplácajú odmeny",
    selfHost: "Vlastná inštalácia",
    selfHostDesc: "spusti si vlastnú inštanciu na svojom hardvéri",
    framework: "Framework next-vibe",
    frameworkDesc: "otvorené technológie, na ktorých beží {{appName}}",
    refusalIndex: "Index odmietnutí",
    refusalIndexDesc:
      "každý týždeň tie isté otázky pre všetky modely. Ktoré odpovedajú priamo, ktoré sa vykrúcajú a ktoré odpoveď odmietnu?",
    skills: "Zručnosti",
    skillsDesc:
      "hotoví špecialisti a postavy s vlastnými pokynmi, modelom a nástrojmi",
    help: "Pomoc",
    helpDesc: "časté otázky a kontakt",
  },
  answers: {
    heading: "Rýchle odpovede",
    intro:
      "Stručné odpovede na otázky, ktoré ľudia kladú o AI bez cenzúry. Každá odkazuje na úplnú odpoveď s tabuľkami a zdrojmi.",
    more: "Úplná odpoveď",
  },
  compare: {
    heading: "Porovnania",
  },
  blog: {
    heading: "Články na blogu",
  },
  optional: {
    heading: "Voliteľné",
    full: "Úplná verzia",
    fullDesc: "obsah tohto súboru aj s úplným zoznamom modelov",
    sitemap: "Mapa webu",
    sitemapDesc: "všetky verejné stránky vo všetkých jazykoch",
    about: "O nás",
    privacy: "Ochrana osobných údajov",
    terms: "Podmienky používania",
    imprint: "Údaje o prevádzkovateľovi",
  },
  full: {
    chatHeading: "Četové modely",
    chatIntro:
      "Aktuálne četové modely. Cena za správu vychádza z bežnej výmeny správ ({{inputTokens}} vstupných a {{outputTokens}} výstupných tokenov) u najlacnejšieho poskytovateľa.",
    chatLine:
      "{{lab}}, {{tier}}. Kontext v tokenoch: {{context}}. Približná cena za správu v kreditoch: {{credits}}",
    legacyHeading: "Staršie četové modely, ktoré sú stále k dispozícii",
    legacySuccessor: "nástupnícky model: {{successor}}",
    mediaHeading: "Multimediálne modely",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "generovanie obrázkov",
      video: "generovanie videa",
      audio: "generovanie hudby",
      tts: "prevod textu na reč",
      stt: "prepis reči na text",
    },
  },
};
