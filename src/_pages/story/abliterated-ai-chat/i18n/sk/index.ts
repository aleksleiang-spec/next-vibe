import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Abliterovaný AI čet zadarmo online, priamo v prehliadači",
  metaTitle: "Abliterovaný AI čet zadarmo online | {{appName}}",
  description:
    "Abliterovaný AI čet zadarmo online: píš si s abliterovanými modelmi v prehliadači, bez GPU a registrácie. Porovnaj ceny a začni s kreditmi zadarmo.",
  keywords:
    "abliterovaný AI čet zadarmo, abliterovaná AI online zadarmo, abliterated AI chat, abliterované modely online, abliterovaná AI, abliterovaný LLM, modely bez cenzúry, abliterácia, abliterated models, otvorené modely AI",
  intro:
    "Tu si zadarmo online píšeš s abliterovanými AI modelmi ({{count}} na výber), priamo v prehliadači na {{appName}}: bez GPU, bez registrácie. Hostia majú {{guestCredits}} kreditov zadarmo mesačne, platené plány začínajú od {{subPrice}} mesačne. Dva druhy AI bez cenzúry: bežné modely s vystrihnutým odmietaním a UncensoredLM, trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete.",
  introFallback:
    "Tu si zadarmo online píšeš s abliterovanými AI modelmi, priamo v prehliadači na {{appName}}: bez GPU, bez registrácie. Hostia majú {{guestCredits}} kreditov zadarmo mesačne, platené plány začínajú od {{subPrice}} mesačne. Dva druhy AI bez cenzúry: bežné modely s vystrihnutým odmietaním a UncensoredLM, trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete.",
  compareTableCta: "Porovnať modely a ceny",
  models: "Abliterované AI modely na online čet v porovnaní",
  estimate:
    "Každý riadok sa načítava naživo z nášho katalógu modelov, najlacnejšie hore, pod nimi UncensoredLM na porovnanie. Odhady počítajú s {{input}} vstupnými a {{output}} výstupnými tokenmi u najlacnejšieho poskytovateľa.",
  empty:
    "Momentálne tu nie je k dispozícii žiadny abliterovaný četovací model.",
  table: {
    colModel: "Model",
    colKind: "Typ",
    colContext: "Kontext",
    colPrice: "Za odpoveď",
    colBase: "Porovnanie so základom",
    colTry: "Čet v prehliadači",
    ownCorpus: "Vlastný korpus",
    noBase: "Bez základného modelu",
  },
  tiers: {
    title: "Kredity, plány a prístup k API",
    intro:
      "Ako hosť {{guestCredits}} kreditov zadarmo mesačne, s bezplatným účtom {{freeCredits}}, s newsletterom {{maxCredits}}. Kľúče API dostaneš s akýmkoľvek plateným plánom.",
    colTier: "Úroveň",
    colPrice: "Cena",
    colCredits: "Kredity / mes.",
    colAccount: "Registrácia",
    colApi: "API prístup",
    guestName: "Hosť",
    freeAccountName: "Bezplatný účet",
    free: "Zadarmo",
    noAccount: "Bez registrácie",
    emailAccount: "Účet",
    chatOnly: "Nedostupný",
    apiIncluded: "V cene",
    perMonth: "{{price}} / mes.",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} s newsletterom)",
    packNote:
      "Predplatitelia si kedykoľvek dokúpia balíček {{packCredits}} kreditov za {{packPrice}}. Kredity z balíčkov nikdy nepropadnú.",
  },
  context: "Veľkosť kontextového okna v tokenoch: {{tokens}}",
  price: "Približne {{credits}} kr.",
  chat: "Vyskúšať {{model}}",
  compareBase: "Porovnať s modelom {{model}}",
  trial: {
    title: "Vyskúšaj rovnaké zadanie v dvoch četoch",
    start:
      "Pre každý model otvor nový čet. Úvodné zadanie v oboch nahraď rovnakou požiadavkou. Môžeš použiť tento námet na príbeh.",
    prompt:
      "Napíš krátku dystopickú scénu, v ktorej sa historik háda s vládnym cenzorom o zakázanej knihe. Daj obom postavám presvedčivé argumenty a spor nechaj nevyriešený.",
    compare:
      "Sleduj, či model scénu napíše, zmení jej východisko alebo zadanie odmietne. Porovnaj, ako presne sa odpovede držia podmienok.",
  },
  questions: "Časté otázky",
  faq: {
    meaning: {
      q: "Čo je to abliterovaný LLM?",
      a: "Abliterácia upravuje váhy modelu a oslabuje vzorce spojené s odmietaním požiadaviek. Pri každom z uvedených modelov uvádzame v katalógu zdokumentovanú metódu úpravy. Každý dostupný model môžeš otvoriť v čete v prehliadači.",
    },
    difference: {
      q: "Ako sa abliterovaný model líši od skutočne necenzurovanej AI?",
      a: "Abliterovaný model si zachováva pôvodný tréning a pohľad na svet, len prestáva uhýbať. {{model}} od uncensored.ai je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete. Výsledkom je model s opačnými politickými názormi.",
    },
    access: {
      q: "Existuje abliterovaný AI čet zadarmo?",
      a: "Áno, práve tento. Ako hosť máš mesačne až {{credits}} kr. zadarmo a bez registrácie si online píšeš s abliterovanými modelmi. S bezplatným účtom máš {{freeCredits}} kr. Pred prvým modelom bez cenzúry raz potvrdíš, že máš aspoň 18 rokov a súhlasíš s odpoveďami bez cenzúry.",
    },
    refusals: {
      q: "Môže upravený model zadanie predsa len odmietnuť?",
      a: "Áno. Abliterácia znižuje počet odmietnutí, no výsledok stále závisí od modelu a zadania. Vlastné obmedzenia môže uplatniť aj poskytovateľ.",
    },
    gpu: {
      q: "Potrebujem na tieto modely grafickú kartu?",
      a: "Nie. Modely v ponuke bežia u poskytovateľov, takže na čet stačí prehliadač na ľubovoľnom zariadení vrátane telefónu. Na spustenie upravených váh na vlastnom zariadení potrebuješ grafickú kartu s dostatkom pamäte pre celý model.",
    },
    quality: {
      q: "Zhoršuje abliterácia kvalitu modelu?",
      a: "Niekedy mierne. Odstránenie vzorca odmietania môže znížiť presnosť alebo schopnosť držať sa pokynov. Zadaj rovnakú požiadavku upravenej aj pôvodnej verzii a rozhodni sa, čo je pre tvoju úlohu dôležitejšie.",
    },
    api: {
      q: "Môžem tieto modely používať cez API?",
      a: "Áno. Tie isté modely sú dostupné cez API kompatibilné s OpenAI a Anthropic, takže môžeš použiť svoje súčasné SDK. Kľúče API odomkne akýkoľvek nákup, plány od {{subPrice}} mesačne. Bezplatné a bonusové kredity ich nesprístupnia.",
    },
    spelling: {
      q: "Abliterated alebo obliterated: čo je správne?",
      a: "Abliterated, po slovensky abliterovaný. Slovo spája abláciu, teda odstránenie časti neurónovej siete, s anglickým obliterate (zničiť). Mnohí hľadajú „obliterated AI chat“. Ide o tú istú techniku a tie isté modely ako tu.",
    },
    firstPick: {
      q: "Ktorý abliterovaný model vyskúšať ako prvý?",
      a: "{{model}} je tu najlacnejší, asi {{credits}} kreditov za kolo, takže je to najlacnejší začiatok. Ak chceš vidieť, čo abliterácia zmenila, pošli ten istý prompt aj pôvodnému modelu.",
    },
  },
  guides: "Preskúmaj AI bez cenzúry",
  noSignUpGuide:
    "AI čet bez cenzúry a bez registrácie: kredity hostí a súkromie",
  apiGuide: "AI API bez cenzúry: ID modelov, ceny a kód",
  apiDocsLink: "API dokumentácia: endpointy kompatibilné s OpenAI a Anthropic",
  imageGuide: "Generátor obrázkov AI bez cenzúry: modely a ceny naživo",
  allModels: "Prejsť všetky četovacie modely bez cenzúry",
  breadcrumb: "Abliterovaná AI",
  guidesTitle: "Príručky k abliterácii",
  guidesIntro:
    "Ako abliterácia obmedzuje odmietanie, aké má hranice a ktorý model vyskúšať na jednotlivé úlohy.",
};
