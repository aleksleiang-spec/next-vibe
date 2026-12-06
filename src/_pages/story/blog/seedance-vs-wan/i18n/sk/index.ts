import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 alebo Wan 3.0: ktorý model? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash alebo Wan 3.0? Rovnaké úlohy nacenené vedľa seba, dĺžky, rozlíšenia, snímky, pravidlá poskytovateľov a výber pre váš záber.",
    category: "Porovnanie modelov",
    imageAlt: "{{appName}}: porovnanie Seedance 2.5 a Wan 3.0",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 necenzurovaný, Wan 3 uncensored, najlepší AI videomodel pre tvorcov, cena AI videa za sekundu, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Porovnanie modelov",
    readTime: "8 min čítania",
    title: "Seedance 2.5 alebo Wan 3.0: ktorý na váš záber",
    subtitle:
      "Dve rodiny videomodelov, tri trasy, jeden zostatok. Ceny rovnakých úloh, parametre dôležité pre tvorcov a kto čo filtruje.",
  },
  intro: {
    lead: "Stručne. Najlacnejšia skica: {{cheapSketch}}. Najvyššie rozlíšenie tu: {{hiResPick}}. Pevná posledná snímka: {{endFramePick}}. Všetky {{count}} bežia v našej otvorenej úrovni s filtrami svojich poskytovateľov, takže žiadny nie je na {{appName}} necenzurovaný.",
    p2: "Nižšie: parametre vedľa seba z nášho registra, rovnaké štyri úlohy nacenené na každom modeli, odporúčania pre bežné tvorivé úlohy, pravidlá poskytovateľov za vyhľadávaniami „uncensored“ a obmedzenia.",
    unavailable:
      "Niektoré z týchto modelov teraz na tejto inštancii nie sú dostupné. Tabuľky ukazujú len dostupné.",
  },
  specs: {
    title: "Vedľa seba",
    intro:
      "Naživo z nášho registra modelov. Sadzby vrátane našej prirážky {{markup}} %. 1 kredit = {{creditValue}}.",
    colSpec: "Parameter",
    rows: {
      provider: "Beží cez",
      tier: "Úroveň filtra tu",
      input: "Vstup",
      frames: "Ovládanie snímok",
      length: "Dĺžka",
      resolution: "Rozlíšenie",
      aspect: "Pomery strán",
      audio: "Zvuk",
      negative: "Negatívny prompt",
      rateLow: "Kredity za sekundu, najnižšie rozlíšenie",
      rateHigh: "Kredity za sekundu, najvyššie rozlíšenie",
    },
    inputText: "Text",
    inputImage: "Text alebo úvodný obrázok",
    framesBoth: "Prvá aj posledná snímka",
    framesFirst: "Len prvá snímka",
    framesNone: "Žiadne",
    seconds: "{{min}} až {{max}} s",
    audioYes: "Vlastný, pri každom klipe",
    audioNo: "Bez zvuku",
    negativeYes: "Posiela sa",
    negativeNo: "Neposiela sa",
    higherTiers:
      "OpenRouter uvádza pre Seedance 2.5 aj 1080p a 4K. Naša trasa ich zatiaľ neponúka, preto v tabuľke nie sú.",
  },
  jobs: {
    title: "Rovnaké štyri úlohy, nacenené na každom modeli",
    intro:
      "Cenníková cena za klip vrátane prirážky. Dĺžky sa prispôsobia tomu, čo daný model podporuje.",
    colJob: "Úloha",
    sketch: "Skica: {{seconds}} s v {{resolution}}",
    social: "Klip na sociálne siete: {{seconds}} s v {{resolution}}",
    long: "Dlhý záber: {{seconds}} s v {{resolution}}",
    top: "Maximum tejto trasy: najdlhší klip, najvyššie rozlíšenie",
    topCell: "{{seconds}} s v {{resolution}}",
    note: "Trasy cez OpenRouter účtujú skutočné náklady hlásené poskytovateľom plus našu prirážku; trasa cez Venice účtuje svoju cenníkovú sadzbu. Konečná suma sa môže od týchto čísel mierne líšiť. Neúspešné alebo odmietnuté úlohy nič nestoja.",
  },
  test: {
    title: "Vyskúšajte si to skôr, než sa rozhodnete",
    intro:
      "Parametre vám nepovedia, ktorý vzhľad sa vám páči. Spustite jeden prompt na každom modeli s nastaveniami skice a porovnajte.",
    label: "Ukážkový testovací prompt (váš vstup, nie výstup modelu)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Jedna skica na každom z {{count}} modelov stojí spolu {{testTotal}} kreditov ({{testTotalPrice}}).",
    generatorLink: "Otvoriť videogenerátor",
  },
  picks: {
    title: "Ktorý model na akú úlohu",
    intro:
      "Pravidlá namiesto vkusu. Každé odporúčanie sa vypočíta z parametrov vyššie, takže platí aj vtedy, keď sa ponuka zmení.",
    pickLine: "Výber: {{names}}",
    none: "Dnes žiadny z troch na našich trasách.",
    hiRes: {
      title: "Dielo do portfólia v najvyššom rozlíšení",
      body: "Keď je klip finálny výstup a rozlíšenie rozhoduje najviac.",
    },
    endFrame: {
      title: "Záber, ktorý musí skončiť na presnej snímke",
      body: "Slučky, odhalenia, prechody do ďalšieho záberu. Potrebujete ovládať poslednú snímku.",
    },
    wide: {
      title: "Cinemascope 21:9",
      body: "Filmový formát s pruhmi, bez dodatočného orezávania.",
    },
    sketch: {
      title: "Najlacnejšie skice",
      body: "Testovanie pohybu a kompozície vo veľkom pred skutočným renderom.",
    },
    longCheap: {
      title: "Dlhý záber s malým rozpočtom",
      body: "Najnižšia cenníková cena za dlhý záber v 720p.",
    },
    negative: {
      title: "Spoliehate sa na negatívny prompt",
      body: "Len trasy, ktoré pole negatívneho promptu posielajú poskytovateľovi.",
    },
  },
  claims: {
    title: "Čo sľubujú laboratóriá a čo sprístupňujú naše trasy",
    intro:
      "Opisy výrobcov, overené 3. decembra 2026. Opisujú modely, nie to, čo dostanete v každej službe.",
    seedance:
      "ByteDance Seed opisuje Seedance 2.5 ako model na rozprávanie príbehov v 30 sekundách, s ovládaním cez referencie, úpravami a možnosťou dvakrát predĺžiť klip.",
    wan: "OpenRouter opisuje Wan 3.0 ako text na video, obrázok na video a video vedené referenciami, 2 až 30 sekúnd, 480p až 1080p.",
    ours: "Na {{appName}} všetky tri trasy prijímajú text a úvodný obrázok; Seedance 2.5 a Wan 3.0 aj záverečný obrázok. Úpravy videa, predlžovanie klipov a referenčné videá tu nie sú dostupné.",
  },
  policy: {
    title: "„Seedance uncensored“, „Wan 3 uncensored“: pravidlá poskytovateľov",
    intro: "Filtruje služba, ktorá úlohu vykonáva. Overené 3. decembra 2026:",
    ours: "Na {{appName}}: všetky {{count}} modely sú v našej otvorenej úrovni. My sami necenzurujeme, platí moderácia poskytovateľa a odmietnutá úloha nič nestojí.",
    openrouter:
      "OpenRouter (Seedance 2.5 cez ByteDance Seed, Wan 3.0 cez Alibabu): jeho podmienky vyžadujú dodržiavať podmienky modelu a poskytovateľa a dovoľujú mu kontrolovať vstupy.",
    venice:
      "Venice.ai (naša trasa pre Seedance 2.5 Flash): jeho verejný zoznam modelov označuje vlastné varianty Wan 3.0 ako necenzurované, varianty Seedance nie. Wan 3.0 cez Venice nesmerujeme, takže toto označenie na {{appName}} neplatí.",
    takeaway:
      "Necenzurované výsledky na {{appName}} dnes znamenajú necenzurované chatové modely a vyhradené necenzurované obrazové modely. Explicitné video neponúkame.",
    lustifyLink: "Sprievodca Lustify v8: necenzurované fotorealistické obrázky",
  },
  limits: {
    title: "Obmedzenia na rovinu",
    intro: "Poznajte ich skôr, než minete kredity.",
    chat: "V chate ostáva dĺžka, rozlíšenie a pomer strán predvolené ({{chatSeconds}} sekúnd). Vo videogenerátore nastavíte všetko.",
    time: "Klip trvá približne minútu až niekoľko minút. Vypršaný čas nič nestojí.",
    stitch: "Jeden klip na požiadavku. Dlhšie filmy strihate sami.",
    taste:
      "Vizuálnu kvalitu nehodnotíme. Spustite testovací prompt a posúďte sami.",
  },
  faq: {
    title: "Časté otázky",
    which: {
      q: "Seedance 2.5 alebo Wan 3.0: ktorý je lepší?",
      a: "Závisí od záberu. Najvyššie rozlíšenie tu: {{hiResPick}}. Pevná posledná snímka: {{endFramePick}}. Najlacnejšia skica: {{cheapSketch}}. Spustite rovnaký prompt na každom s nastaveniami skice, spolu za {{testTotal}} kreditov, a rozhodnite podľa oka.",
    },
    uncensored: {
      q: "Je Seedance 2.5 alebo Wan 3.0 necenzurovaný?",
      a: "Na {{appName}} nie. Všetky {{count}} trasy sú v našej otvorenej úrovni s filtrami svojich poskytovateľov. Venice.ai označuje vlastné varianty Wan 3.0 ako necenzurované, ale {{appName}} Wan 3.0 cez Venice nesmeruje.",
    },
    flash: {
      q: "Aký je rozdiel medzi Seedance 2.5 a Seedance 2.5 Flash?",
      a: "Tu beží Flash cez Venice.ai, prijíma len prvú snímku a posiela negatívny prompt. Seedance 2.5 beží cez OpenRouter a prijíma prvú aj poslednú snímku. Sadzby porovnáte v tabuľke vyššie.",
    },
    length: {
      q: "Ktorý robí najdlhšie klipy?",
      a: "Všetky tri zvládnu na našich trasách {{longest}} sekúnd na klip. Dĺžku nastavíte vo videogenerátore; chat žiada {{chatSeconds}} sekúnd.",
    },
    artist: {
      q: "Môžem klipy použiť komerčne?",
      a: "Naše stránky modelov označujú komerčné použitie všetkých troch ako nejasné, pretože podmienky nie sú potvrdené alebo ich obmedzuje hostiteľ. Pred predajom diel z nich si prečítajte podmienky poskytovateľov.",
    },
    wanLink: "Sprievodca Wan 3.0: od storyboardu k videu",
    imageLink:
      "Generátor obrázkov AI bez cenzúry: všetky modely a cena za obrázok",
    allLink: "Všetky videomodely v porovnaní, s cenami",
    faqLink: "Časté otázky o necenzurovanej AI: jasné odpovede",
  },
  sources: {
    title: "Zdroje",
    intro: "Primárne zdroje, overené 3. decembra 2026.",
    items: {
      seed: "ByteDance Seed, stránka Seedance 2.5: opis výrobcu, 30-sekundové klipy, predlžovanie.",
      openrouterSeedance:
        "OpenRouter, stránka modelu Seedance 2.5: poskytovateľ, vstupy, úrovne rozlíšenia, cenníková cena.",
      openrouterWan:
        "OpenRouter, stránka modelu Wan 3.0: poskytovateľ, vstupy, dĺžky, cenníková cena.",
      openrouterTerms:
        "Podmienky služby OpenRouter: platia podmienky modelu a poskytovateľa, kontrola vstupov.",
      veniceModels:
        "API Venice, aktuálny zoznam videomodelov: parametre Seedance 2.5 Flash, označenia uncensored.",
      registry:
        "Náš register videomodelov (open source): trasy, úrovne, dĺžky, sadzby.",
    },
  },
  cta: {
    title: "Najprv test. Potom výber.",
    subtitle:
      "Všetky tri modely na jednom zostatku, s plnou kontrolou vo videogenerátore.",
    generate: "Otvoriť videogenerátor",
    wan: "Prečítať sprievodcu Wan 3.0",
  },
};
