import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0: vstupy, cena a limity | {{appName}}",
    description:
      "Wan 3.0 na {{appName}}: od storyboardu ku klipu, ktoré vstupy fungujú, cena za sekundu aj za klip a prečo filter závisí od poskytovateľa, ktorý ho prevádzkuje.",
    category: "Sprievodca modelom",
    imageAlt: "{{appName}}: sprievodca videomodelom Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 necenzurovaný, Wan 3 uncensored, Wan video, Alibaba Wan 3.0, Wan 3.0 obrázok na video, Wan 3.0 cena, Wan 3.0 dĺžka, Wan 3.0 prvá a posledná snímka, AI storyboard na video, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca modelom",
    readTime: "8 min čítania",
    title: "Wan 3.0: od storyboardu k videu",
    subtitle:
      "Videomodel od Alibaby na jednom zostatku: čo prijíma na vstupe, koľko stojí klip a prečo otázka filtra závisí od toho, kto ho prevádzkuje.",
  },
  intro: {
    lead: "Wan 3.0 je videomodel od Alibaby. Na {{appName}} beží cez {{provider}} v našej otvorenej úrovni: dnu text alebo úvodný obrázok, von {{minSeconds}} až {{maxSeconds}} sekúnd, {{resolutions}}, s vlastným zvukom. Od {{lowRate}} kreditov za sekundu.",
    p2: "Priama odpoveď na vyhľadávanie, ktoré sem privádza najviac ľudí: na {{appName}} nie je Wan 3.0 necenzurovaný. Ten istý model prevádzkujú rôzni poskytovatelia podľa rôznych pravidiel. Nižšie: tie pravidlá, neškodný storyboard krok za krokom premenený na klipy, každý vstup, skutočné ceny a obmedzenia.",
    unavailable:
      "Wan 3.0 teraz na tejto inštancii nie je dostupný. Fakty o pravidlách poskytovateľov platia ďalej; ceny ukazujeme len pri dostupných modeloch.",
  },
  policy: {
    title: "Je Wan 3.0 necenzurovaný? Závisí od poskytovateľa",
    intro:
      "Váhy modelu sú jedna vec. Pravidlá služby, ktorá ich spúšťa, druhá. Overené 3. decembra 2026:",
    ours: "Na {{appName}}: Wan 3.0 beží cez {{provider}} a patrí do našej otvorenej úrovne. Nepridávame vlastný filter, ale platí moderácia poskytovateľa. Odmietnutá úloha vás nič nestojí.",
    openrouter:
      "OpenRouter: jeho podmienky vyžadujú dodržiavať podmienky modelu a poskytovateľa, ktorého používate, a dovoľujú mu kontrolovať vstupy. Pre Wan 3.0 uvádza OpenRouter ako poskytovateľa Alibabu.",
    venice:
      "Venice.ai: jeho verejný zoznam modelov označuje vlastné varianty Wan 3.0 ako necenzurované. {{appName}} dnes Wan 3.0 cez Venice nesmeruje, takže toto označenie tu neplatí.",
    takeaway:
      "„Wan 3.0 necenzurovaný“ je teda vlastnosť služby, nie názvu modelu. Overte si, kto vašu úlohu naozaj spracúva.",
    uncensoredHere:
      "Potrebujete dnes necenzurované výsledky na {{appName}}? Použite necenzurované obrazové modely (Lustify v8, Chroma) a necenzurované chatové modely. Explicitné video neponúkame.",
    lustifyLink: "Sprievodca Lustify v8: necenzurované fotorealistické obrázky",
  },
  inputs: {
    title: "Vstupy a nastavenia jeden po druhom",
    intro:
      "Čo videogenerátor na tejto trase posiela do Wan 3.0. V chate môže AI odovzdať prompt, model a obrázky; dĺžka, rozlíšenie a pomer strán ostávajú predvolené.",
    colInput: "Vstup",
    colStatus: "Stav",
    colNote: "Čo vedieť",
    status: {
      works: "Funguje",
      notAvailable: "Nedostupné",
      generatorOnly: "Len vo videogenerátore",
      notForwarded: "Neposiela sa",
      notCovered: "Mimo tohto sprievodcu",
      alwaysOn: "Vždy zapnuté",
      off: "Vypnuté",
    },
    rows: {
      prompt: {
        name: "Textový prompt",
        note: "Do 2 000 znakov. Postava, dej, kamera, svetlo, zvuk.",
      },
      firstFrame: {
        name: "Úvodný obrázok",
        note: "Stane sa prvou snímkou. To je obrázok na video.",
      },
      lastFrame: {
        name: "Záverečný obrázok",
        note: "Určí poslednú snímku. Model animuje od začiatku po koniec.",
      },
      references: {
        name: "Referenčné video alebo zvuk",
        note: "OpenRouter uvádza pre Wan 3.0 video a zvukové vstupy. Na tejto trase sme ich neoverili, preto s nimi tento sprievodca nepočíta.",
      },
      negative: {
        name: "Negatívny prompt",
        note: "Pole vo videogenerátore je, ale na tejto trase sa neposiela. Radšej opíšte, čo chcete vidieť.",
      },
      duration: {
        name: "Dĺžka",
        note: "{{minSeconds}} až {{maxSeconds}} sekúnd. Chat žiada {{chatSeconds}} sekúnd.",
      },
      resolution: {
        name: "Rozlíšenie",
        note: "{{resolutions}}. Vyššie stojí viac za sekundu.",
      },
      aspect: {
        name: "Pomer strán",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Zvuk",
        note: "Na tejto trase dostane každý klip vlastný zvuk vytvorený spolu s obrazom.",
      },
    },
  },
  workflow: {
    title: "Postup: z neškodného storyboardu sú tri klipy",
    intro:
      "Ukážkový projekt: úvod z troch záberov ku krátkemu filmu o strážcovi majáka. Nič drastické. Zoznam záberov nižšie je ukážkový vstup; výsledok neukazujeme, lebo každé spustenie je iné.",
    storyboardLabel: "Ukážkový storyboard (váš vstup)",
    shots: {
      one: "Záber 1, celok: biely maják na skalnatom výbežku za súmraku, vlny pod ním, pomalý nájazd kamery, vietor a čajky.",
      two: "Záber 2, detail: zodraté ruky škrtnú zápalkou a zapália petrolejovú lampu, teplé blikanie, syčanie plameňa.",
      three:
        "Záber 3, celok: lúč svetla prechádza po tmavom mori, statická kamera, tiché hučanie a vzdialený príboj.",
    },
    steps: {
      write: {
        title: "Jeden záber, jeden prompt",
        body: "Každý záber napíšte ako samostatný klip: postava, dej, pohyb kamery, svetlo, zvuk. Wan 3.0 robí zvuk, tak pomenujte ten, ktorý chcete.",
      },
      frames: {
        title: "Voliteľne: úvodný obrázok pre každý záber",
        body: "Ku každému záberu vytvorte obrazovým modelom statickú snímku a priložte ju ako úvodný obrázok. Rovnaká farebnosť v každej snímke drží zábery pokope. Záverečný obrázok pridajte, keď musí posledná snímka sedieť presne.",
      },
      draft: {
        title: "Skicujte lacno",
        body: "Najprv spustite všetky tri zábery v {{lowRes}} a {{draftSeconds}} sekundách. Celá sada stojí {{draftTotal}} kreditov ({{draftTotalPrice}}). Prompty opravujte tu, nie vo finálnom rendri.",
      },
      final: {
        title: "Vyrenderujte tie dobré",
        body: "Schválené prompty spustite znova vo videogenerátore v {{finalRes}} a {{finalSeconds}} sekundách: {{finalTotal}} kreditov ({{finalTotalPrice}}) za tri zábery.",
      },
      edit: {
        title: "Zostrihajte vo svojom programe",
        body: "Stiahnite klipy a zostrihajte ich v ľubovoľnom video editore. {{appName}} klipy nespája.",
      },
    },
    generatorLink: "Otvoriť videogenerátor s Wan 3.0",
  },
  cost: {
    title: "Koľko tu stojí Wan 3.0",
    intro:
      "Kredity za sekundu krát sekundy. Sadzby nižšie obsahujú našu prirážku {{markup}} %. 1 kredit = {{creditValue}}.",
    colResolution: "Rozlíšenie",
    colRate: "Kredity za sekundu",
    colChat: "Klip {{chatSeconds}} s",
    colLong: "Klip {{maxSeconds}} s",
    defaultResolution: "Predvolené poskytovateľom",
    reported:
      "Wan 3.0 beží cez OpenRouter, ktorý pri každej úlohe hlási skutočné náklady poskytovateľa. Účtujeme tieto náklady plus našu prirážku, takže konečná suma môže byť nižšia aj vyššia než tieto sadzby.",
    failed:
      "Kredity sa strhnú až po doručení klipu. Neúspešná úloha, odmietnutý prompt, vypršaný čas: nič neplatíte.",
    plans:
      "Predplatné od {{subPrice}} mesačne. Balíky kreditov dobijú akékoľvek predplatné.",
    pricingLink: "Pozrieť predplatné a balíky kreditov",
  },
  decide: {
    title: "Wan 3.0 alebo iný videomodel?",
    intro: "Vyberajte podľa parametrov, ktoré potrebujete, nie podľa humbuku.",
    use: "Wan 3.0 použite na dlhé zábery do {{maxSeconds}} sekúnd, úvodný aj záverečný obrázok, zvuk v tom istom prechode a {{highRes}} ako strop.",
    compare:
      "Zvažujete ho oproti Seedance 2.5? Priame porovnanie ukazuje oba vedľa seba s rovnakými úlohami nacenenými.",
    compareLink: "Seedance alebo Wan: sprievodca výberom",
    allLink: "Všetky videomodely v porovnaní, s cenami",
  },
  limits: {
    title: "Obmedzenia na rovinu",
    intro: "Poznajte ich skôr, než minete kredity.",
    filter:
      "Otvorená úroveň: my sami necenzurujeme, ale platí moderácia poskytovateľa. Explicitný obsah môže byť odmietnutý už u zdroja.",
    chat: "V chate ostáva dĺžka, rozlíšenie a pomer strán predvolené. Plnú kontrolu dáva videogenerátor.",
    time: "Klip trvá približne minútu až niekoľko minút.",
    references:
      "Pokrývame tu len úvodný a záverečný obrázok. Ďalšie referenčné vstupy, ktoré poskytovatelia uvádzajú, na tejto trase overené nie sú.",
    legacy:
      "Staršie verzie Wan ({{legacyNames}}) sú označené ako zastarané a v tomto sprievodcovi chýbajú.",
    stitch:
      "Jeden klip na požiadavku. Filmy z viacerých záberov strihate sami.",
    callout:
      "Necenzurovanosť je náš sľub pre chat a pre vyhradené necenzurované obrazové modely. Video na {{appName}} beží na modeloch veľkých laboratórií s filtrami ich poskytovateľov.",
  },
  faq: {
    title: "Časté otázky",
    uncensored: {
      q: "Je Wan 3.0 necenzurovaný?",
      a: "Na {{appName}} nie. Tu beží cez {{provider}} v našej otvorenej úrovni, s moderáciou poskytovateľa. Venice.ai označuje vlastné varianty Wan 3.0 ako necenzurované, ale {{appName}} túto trasu nepoužíva. Na necenzurované výsledky tu použite necenzurované obrazové a chatové modely.",
    },
    length: {
      q: "Aký dlhý môže byť klip z Wan 3.0?",
      a: "{{minSeconds}} až {{maxSeconds}} sekúnd na klip na tejto trase. Požiadavka z chatu žiada {{chatSeconds}} sekúnd; dlhší klip nastavíte vo videogenerátore.",
    },
    cost: {
      q: "Koľko stojí Wan 3.0?",
      a: "Od {{lowRate}} kreditov za sekundu v {{lowRes}} po {{highRate}} v {{highRes}}, vrátane prirážky. Klip s {{chatSeconds}} sekundami v {{lowRes}} stojí {{chatLowCredits}} kreditov ({{chatLowPrice}}).",
    },
    image: {
      q: "Dokáže Wan 3.0 rozpohybovať môj obrázok?",
      a: "Áno. Priložte obrázok v chate alebo ho nastavte ako úvodný obrázok vo videogenerátore. Druhý obrázok ako záverečný určí koniec.",
    },
    audio: {
      q: "Robí Wan 3.0 zvuk?",
      a: "Áno. Táto trasa vytvára vlastný zvuk pri každom klipe. Zvuk opíšte v prompte.",
    },
    negative: {
      q: "Funguje negatívny prompt s Wan 3.0?",
      a: "Na tejto trase nie: pole sa neposiela. Namiesto toho opíšte, čo chcete vidieť.",
    },
    older: {
      q: "Čo sa stalo s Wan 2.x?",
      a: "Staršie verzie Wan sú na {{appName}} označené ako zastarané. V aktuálnej ponuke ich nahradil Wan 3.0.",
    },
    imageLink: "Necenzurovaný AI generátor obrázkov: modely a ceny naživo",
    faqLink: "Časté otázky o necenzurovanej AI: jasné odpovede",
  },
  sources: {
    title: "Zdroje",
    intro: "Primárne zdroje, overené 3. decembra 2026.",
    items: {
      openrouterModel:
        "OpenRouter, stránka modelu Wan 3.0: poskytovateľ, vstupy, dĺžky, rozlíšenia, cenníková cena.",
      openrouterTerms:
        "Podmienky služby OpenRouter: platia podmienky modelu a poskytovateľa, kontrola vstupov.",
      veniceModels:
        "API Venice, aktuálny zoznam videomodelov: označenie uncensored pri vlastných variantoch Wan 3.0.",
      registry:
        "Náš register videomodelov (open source): trasa, úroveň, dĺžky, sadzby, zvuk.",
    },
  },
  cta: {
    title: "Najprv storyboard. Potom render.",
    subtitle:
      "Wan 3.0 je vo videogenerátore už vybraný. Skica v {{lowRes}}, finál v {{highRes}}.",
    generate: "Otvoriť Wan 3.0",
    compare: "Seedance alebo Wan",
  },
};
