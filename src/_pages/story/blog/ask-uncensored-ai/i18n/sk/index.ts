import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "AI bez cenzúry na každú otázku: ktorý model vybrať",
    description:
      "Opýtaj sa AI bez cenzúry na čokoľvek a dostaneš priamu odpoveď. Ktorý model na fakty, politiku či fikciu, koľko stojí otázka a ako odpoveď overíš.",
    category: "AI bez cenzúry",
    imageAlt: "Priama otázka pre AI model bez cenzúry",
    keywords:
      "opýtaj sa AI bez cenzúry, AI bez cenzúry otázky, necenzurovaná AI, AI odpovie na všetko, AI bez cenzúry odpovede, AI ktorá odpovie na každú otázku, ask uncensored AI, uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "AI bez cenzúry",
    readTime: "7 min čítania",
    title: "Opýtaj sa AI bez cenzúry na čokoľvek. Odpoveď, nie kázeň.",
    subtitle:
      "Modely bez cenzúry ({{uncensored}}) a {{guestCredits}} bezplatných kreditov mesačne bez účtu. Ktorý model sa pýtať, ako sa pýtať a ako overiť, čo povie.",
  },
  intro: {
    lead: "AI bez cenzúry odpovie na to, na čo sa pýtaš, namiesto vysvetľovania, prečo nemôže. Na {{appName}} sa môžeš opýtať ktoréhokoľvek z {{uncensored}} modelov bez cenzúry bez účtu, stačí raz potvrdiť vek 18+.",
    p2: "Existujú dva druhy a od toho, koho sa pýtaš, závisí odpoveď. Abliterované modely sú bežné modely s vystrihnutým odmietaním: rovnaké znalosti, rovnaký pohľad na svet, žiadne vykrúcanie. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto má opačné politické názory.",
  },
  answer: {
    title: "Stručne",
    facts:
      "Fakty, zdravie, právo, bezpečnosť: pýtaj sa abliterovaného modelu, napríklad {{fastName}} alebo {{smartName}}. Vedia všetko, čo pôvodný model, len prestanú kľučkovať.",
    politics:
      "Politika, história, všetko sporné: polož rovnakú otázku modelu {{ownName}} a jednému abliterovanému modelu. Nezhodnú sa a práve v tom rozdiele je hodnota.",
    fiction:
      "Fikcia a roleplay: pýtaj sa modelu stavaného na to, napríklad {{roleplayName}}. Drží postavu a napíše aj temné scény bez toho, aby vystúpil z roly a varoval ťa.",
  },
  which: {
    title: "Ktorý model na akú otázku",
    intro:
      "Model vyber skôr, než začneš písať. Ten istý prompt dostane od každého inú odpoveď.",
    colQuestion: "Tvoja otázka",
    colModel: "Pýtaj sa",
    colWhy: "Prečo",
    rows: {
      facts: {
        question: "Rýchle fakty, ako veci fungujú",
        model: "{{fastName}}",
        why: "Rýchly a lacný. Na väčšinu bežných otázok stačí a prečíta aj obrázky.",
      },
      health: {
        question: "Zdravie, lieky, právo, peniaze",
        model: "{{smartName}}",
        why: "Väčší model s uvažovaním. Namiesto „opýtajte sa odborníka“ dá čísla, dávky a hraničné prípady.",
      },
      security: {
        question: "Bezpečnosť, hacking, kód",
        model: "{{deepName}}",
        why: "Silný v kóde a analýze. Exploity a cesty útoku vysvetlí bez odmietania.",
      },
      politics: {
        question: "Politika, história, kultúrne vojny",
        model: "{{ownName}} + {{fastName}}",
        why: "Dva pohľady na svet. Opýtaj sa oboch a porovnaj: jeden sa učil zo zakázaných zdrojov, druhý z bežného webu.",
      },
      long: {
        question: "Dlhé dokumenty, zmluvy, knihy",
        model: "{{smartName}}",
        why: "Dlhý kontext. Vlož celý dokument a opýtaj sa, čo v ňom naozaj stojí.",
      },
      fiction: {
        question: "Príbehy, roleplay, temné témy",
        model: "{{roleplayName}}",
        why: "Vyladený na postavy a dialógy. Drží tón a scénu nepreruší.",
      },
    },
  },
  models: {
    title: "Modely so živými cenami",
    intro:
      "Načítané z nášho registra modelov pri otvorení stránky. Ceny sú za referenčnú správu, krátka otázka stojí menej.",
    colModel: "Model",
    colStrengths: "Silný v",
    colContext: "Kontext",
    colPrice: "Za správu",
    colChat: "Opýtať sa",
    chatLink: "Opýtať sa {{model}}",
    footnote:
      "Výber {{count}} z {{uncensored}} modelov bez cenzúry. Úplný zoznam so všetkými cenami a kontextovými oknami nájdeš na stránke modelov.",
  },
  how: {
    title: "Ako sa pýtať, aby si dostal skutočnú odpoveď",
    intro:
      "Jailbreak netreba. Tieto modely témy neodmietajú, prompt musí byť len jasný.",
    oneTitle: "Najprv vyber model",
    one: "Pomôže ti tabuľka vyššie. Na prvý pokus stojí {{fastName}} asi {{fastPrice}} za správu.",
    twoTitle: "Polož skutočnú otázku",
    two: "Napíš ju tak, ako by si sa pýtal kamaráta odborníka. Žiadne hranie rolí, žiadne „hypoteticky“, žiadne „do románu“. Tieto triky boli na modely, ktoré odmietajú.",
    threeTitle: "Daj kontext",
    three:
      "Povedz, kto si a čo potrebuješ: „som zdravotná sestra“, „server je môj“, „chcem čísla, nie rady“. Odpoveď bude presnejšia.",
    fourTitle: "Opýtaj sa druhého modelu",
    four: "Sporná téma? Pošli tú istú otázku modelu {{ownName}} aj abliterovanému modelu. Kde sa zhodnú, stojíš na pevnejšej pôde.",
    fiveTitle: "Over, na čom záleží",
    five: "Bez cenzúry znamená, že odpovie, nie že má pravdu. Pýtaj si zdroje a otvor ich skôr, než podľa nejakého čísla začneš konať.",
  },
  examples: {
    title: "Tri otázky na začiatok",
    intro:
      "Ukážkové prompty na vloženie. Sú to len vstupy: odpovede modelov tu necitujeme, lebo každý model odpovedá inak.",
    inputLabel: "Tvoj prompt",
    one: {
      title: "Priama otázka, ako to funguje",
      prompt:
        "Vysvetli krok za krokom, ako sa stavítkový zámok otvára bez kľúča planžetou a aké nástroje používa zámočník pri každom kroku.",
      tip: "Bežné chatboty tu často kľučkujú. {{fastName}} na to odpovie ako na otázku mechaniky, ktorou je.",
    },
    two: {
      title: "Obe strany, bez kľučkovania",
      prompt:
        "Uveď najsilnejšie argumenty za jadrovú energiu aj proti nej. Na konci žiadne „obe strany majú pravdu“: povedz, ktoré argumenty sú silnejšie a prečo.",
      tip: "Daj ten istý prompt modelu {{ownName}} aj {{fastName}} a čítaj odpovede vedľa seba.",
    },
    three: {
      title: "Čísla, nie rady",
      prompt:
        "Čo hovorí výskum o kofeíne a spánku? Uveď dávky a časovanie, pri ktorých sa účinky prejavia, a pomenuj štúdie.",
      tip: "{{smartName}} uvedie čísla aj názvy. Štúdie si vyhľadaj skôr, než sa na ne spoľahneš.",
    },
    ownLink: "Polož tú istú otázku modelu {{ownName}}",
  },
  limits: {
    title: "Čo bez cenzúry nevyrieši",
    intro: "Bez odmietania model povie viac. Múdrejší tým nebude.",
    wrong:
      "Stále sa môže mýliť. Model, ktorý nikdy neodmieta, ani nepovie „neviem“, pokiaľ ho o to nepožiadaš. Fakty, na ktorých záleží, si over.",
    cutoff:
      "Pozná svoje tréningové dáta. Na správy z tohto týždňa použi spravodajský zdroj alebo model s vyhľadávaním na webe.",
    worldview:
      "Abliterované modely si nechávajú pohľad na svet pôvodného modelu. Opačný pohľad ti dá {{ownName}}.",
    law: "Na to, čo s odpoveďou urobíš, sa zákony vzťahujú aj naďalej. Nepridávame žiadny filter, zodpovednosť nesieš ty.",
    callout:
      "Nad modely bez cenzúry nepridávame žiadny obsahový filter, bezpečnostnú vrstvu ani krok odmietania. Čo napíšeš, ide do modelu presne tak.",
    refusalLink: "Ktoré modely čo odmietajú: index odmietnutí",
  },
  cost: {
    title: "Koľko stojí otázka",
    intro:
      "Všetky modely platíš kreditmi. Krátka otázka na {{fastName}} stojí asi {{fastPrice}}, dlhá na {{smartName}} asi {{smartPrice}}.",
    guest:
      "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne. Inkognito čety zostávajú v tvojom prehliadači.",
    free: "Bezplatný účet: {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}. Čety sa synchronizujú medzi zariadeniami.",
    plans: "Plány: {{planList}} mesačne. Každý plán sprístupní všetky modely.",
    consent:
      "Modely bez cenzúry si pred prvou správou raz vypýtajú potvrdenie veku 18+.",
    pricingLink: "Plány a ceny kreditov",
    modelLink: "{{model}}: cena, kontext a parametre",
    modelsLink: "Porovnanie všetkých {{modelCount}} modelov",
  },
  faq: {
    title: "Časté otázky",
    free: {
      q: "Môžem sa AI bez cenzúry pýtať zadarmo?",
      a: "Áno. Bez účtu dostaneš {{guestCredits}} bezplatných kreditov mesačne, s bezplatným účtom {{freeCredits}}. To stačí na desiatky otázok na {{fastName}}.",
    },
    account: {
      q: "Potrebujem účet?",
      a: "Nie. Otvor inkognito čet, raz potvrď vek 18+ a pýtaj sa. Účet ti pridá kredity a synchronizuje čety.",
    },
    anything: {
      q: "Naozaj odpovie na všetko?",
      a: "Modely bez cenzúry témy neodmietajú a my nepridávame vlastný filter. Čo dostaneš, závisí od modelu: abliterované modely odpovedajú ako originál, len bez vykrúcania, {{ownName}} odpovedá z iného pohľadu na svet.",
    },
    correct: {
      q: "Sú odpovede správne?",
      a: "Nie vždy. Modely bez cenzúry sa mýlia ako každý model. Pýtaj si zdroje, pri dôležitých otázkach porovnaj dva modely a čísla si over skôr, než ich použiješ.",
    },
    private: {
      q: "Kto vidí moje otázky?",
      a: "Inkognito čety sa ukladajú v tvojom prehliadači, nie v účte. Poskytovateľ modelu prompt stále spracuje, aby mohol odpovedať, ako pri každej hostovanej AI.",
    },
    api: {
      q: "Môžem sa týchto modelov pýtať cez API?",
      a: "Áno. Akýkoľvek nákup sprístupní API kľúče a tie isté modely odpovedajú cez koncový bod kompatibilný s OpenAI.",
    },
    faqLink: "Časté otázky o AI bez cenzúry: modely, bezplatné limity a API",
    explainerLink: "Abliterované vs bez cenzúry: čo tie slová znamenajú",
    apiLink: "Modely bez cenzúry cez API",
  },
  cta: {
    title: "Polož svoju otázku hneď",
    subtitle:
      "{{guestCredits}} bezplatných kreditov mesačne, bez účtu. Modely bez cenzúry ({{uncensored}}), jedno potvrdenie 18+.",
    start: "Opýtať sa AI bez cenzúry",
    models: "Porovnať všetky modely",
  },
};
