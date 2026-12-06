import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tag: "Prístup k API",
  enums: {
    unlockSource: {
      noCardPayment: "Bez platby kartou",
      waitingPeriod: "Čakacia doba uplynula",
      verified: "Doklad overený",
      admin: "Účet správcu",
      locked: "Obmedzené",
    },
    verificationStatus: {
      pending: "Čaká na kontrolu",
      approved: "Schválené",
      rejected: "Zamietnuté",
    },
    verificationKind: {
      idCheck: "Overenie dokladu",
      appeal: "Žiadosť o preskúmanie",
    },
    unlockHold: {
      rejectedCheck: "Overenie zamietnuté",
      awaitingCardPayment: "Po vrátení peňazí: čaká sa na novú platbu kartou",
    },
    documentType: {
      passport: "Cestovný pas",
      idCard: "Občiansky preukaz",
      drivingLicence: "Vodičský preukaz",
    },
    rejectReason: {
      nameMismatch: "meno sa nezhoduje s menom pri platbe kartou",
      unreadable: "fotka je rozmazaná alebo orezaná, nedá sa prečítať",
      notAnId: "súbor nie je cestovný pas, občiansky ani vodičský preukaz",
      expired: "platnosť dokladu už skončila",
      other: "z tejto fotky sme doklad nevedeli overiť",
    },
    decision: {
      approve: "Schváliť",
      reject: "Zamietnuť",
    },
  },
  errors: {
    validation: {
      title: "Skontroluj zadané údaje",
      description: "Niektoré polia chýbajú alebo sú nesprávne.",
    },
    unauthorized: {
      title: "Najprv sa prihlás",
      description:
        "Po prihlásení uvidíš stav prístupu k API a môžeš ho odomknúť.",
    },
    server: {
      title: "Chyba na našej strane",
      description: "Nepodarilo sa to dokončiť. Skús to znova o minútu.",
    },
    unknown: {
      title: "Neočakávaná chyba",
      description: "Niečo sa pokazilo. Skús to znova.",
    },
    network: {
      title: "Bez pripojenia",
      description: "Skontroluj pripojenie a skús to znova.",
    },
    forbidden: {
      title: "Nepovolené",
      description: "Tvoj účet na to nemá oprávnenie.",
    },
    notFound: {
      title: "Nenašlo sa",
      description: "Tento účet ani overenie dokladu sme nenašli.",
    },
    conflict: {
      title: "Teraz to nejde",
      description: "Nesedí to s aktuálnym stavom. Obnov stránku a skús znova.",
    },
    unsaved: {
      title: "Neuložené zmeny",
      description: "Najprv zmeny odošli alebo ich zahoď.",
    },
  },
  status: {
    title: "Odomknutie API",
    titleShort: "Odomknutie API",
    description:
      "Prečo je používanie API obmedzené, kedy sa odomkne a ako ho odomknúť hneď overením dokladu.",
    response: {
      status: "Stav odomknutia",
    },
    success: {
      title: "Stav načítaný",
      description: "Stav odomknutia API je aktuálny.",
    },
    widget: {
      lockedTitle: "Používanie API máš zatiaľ obmedzené",
      why: "Kradnuté karty sa zneužívajú na míňanie kreditov cez API a každá spätná platba nás navyše stojí poplatok. Preto sa kredity zaplatené kartou odomknú pre celé API {{days}} dní po tvojej prvej platbe kartou, alebo hneď, ako overíme tvoj doklad.",
      meanwhile:
        "V chate ti kredity fungujú ako doteraz. API môže denne minúť najviac {{cap}} kreditov, na otestovanie integrácie to stačí.",
      usedToday: "Dnes minuté kredity cez API: {{spent}} z {{cap}}",
      resets: "Denný limit sa obnovuje o polnoci UTC.",
      trusted:
        "K tomu máš {{credits}} kreditov z kryptoplatieb alebo darčekov, ktoré API môže využiť naplno.",
      unlocksAt: "Samo sa odomkne o {{remaining}}, {{date}}.",
      remainingDays: "{{count}} d.",
      remainingHours: "{{count}} h",
      whyNoId:
        "Kradnuté karty sa zneužívajú na míňanie kreditov cez API a každá spätná platba nás navyše stojí poplatok. Preto sa kredity zaplatené kartou odomknú pre celé API {{days}} dní po tvojej prvej platbe kartou.",
      afterRefund:
        "Platba na tomto účte bola vrátená alebo napadnutá. Celé API sa odomkne {{days}} dní po tvojej ďalšej platbe kartou. Platby kryptomenou fungujú v API hneď.",
      rejectedHold:
        "Tvoje overenie bolo zamietnuté, takže sa tento účet sám neodomkne. Môžeš nás požiadať, aby sme rozhodnutie preskúmali.",
      appealPending:
        "Žiadosť odoslaná {{date}}. Prečíta ju človek z nášho tímu, zvyčajne do jedného pracovného dňa. Výsledok ti pošleme e-mailom.",
      appealRejected: "Tvoju žiadosť sme preskúmali a API odomknúť nemôžeme.",
      appealRejectedReason:
        "Tvoju žiadosť sme preskúmali a API odomknúť nemôžeme: {{reason}}.",
      appealHint:
        "Myslíš si, že sme sa pomýlili? Napíš nám v pár vetách prečo. Každú žiadosť číta človek z nášho tímu.",
      appealCta: "Požiadať o preskúmanie",
      appealLater: "Ďalšiu žiadosť o preskúmanie môžeš poslať od {{date}}.",
      idCheckSoon: "Overenie dokladu už čoskoro.",
      code: "Tvoj kód na selfie:",
      codeHow:
        "Napíš tento kód rukou na papierik. Potom si urob selfie, na ktorom držíš doklad aj papierik, a tvár, doklad aj kód sú čitateľné. Príklad: papierik s nápisom {{example}} vedľa pasu.",
      codeExpires: "Platí do {{date}}. Potom dostaneš nový kód.",
      pending:
        "Overenie odoslané {{date}}. Skontroluje ho naša AI asistentka Thea, zvyčajne do jedného pracovného dňa. Výsledok ti pošleme e-mailom.",
      rejected: "Tvoje overenie dokladu bolo zamietnuté: {{reason}}.",
      verifyCta: "Odomknúť hneď overením dokladu",
      unlockedTitle: "Plný prístup k API",
      source: {
        noCardPayment:
          "Na tomto účte nie je žiadna platba kartou, takže nie je čo odomykať.",
        waitingPeriod:
          "Odomknuté: tvoja prvá platba kartou je staršia ako {{days}} dní.",
        verified: "Odomknuté vďaka schválenému overeniu dokladu.",
        appeal: "Odomknuté po preskúmaní tvojej žiadosti.",
        admin: "Účet správcu: bez obmedzení.",
      },
      loading: "Načítava sa stav API...",
    },
  },
  submit: {
    title: "Odomkni API overením dokladu",
    titleShort: "Overenie dokladu",
    description:
      "Pošli fotku cestovného pasu, občianskeho alebo vodičského preukazu. Porovnáme meno s menom pri platbe kartou a odomkneme API.",
    intro:
      "Pošli fotku cestovného pasu, občianskeho alebo vodičského preukazu. Porovnáme meno s menom pri platbe kartou. Ak sa zhodujú, celé API sa odomkne hneď.",
    privacy: {
      title: "Čo sa stane s tvojou fotkou",
      aiReview:
        "Kontroluje ju naša AI asistentka Thea, nie človek. Porovná meno s tvojou platbou kartou a tvoju tvár s fotkou na doklade, skontroluje ručne napísaný kód a rozhodne automaticky.",
      provider:
        "Na to idú obrázky k nášmu poskytovateľovi AI, spoločnosti Anthropic (USA). Žiadna externá služba na overovanie.",
      human:
        "Zamietnuté? Požiadaj tu o preskúmanie a rozhodnutie si pozrie človek.",
      noStorage:
        "Fotku nikdy neukladáme v aplikácii ani v databáze. Je iba v našej schránke na kontrolu, kým nerozhodneme.",
      deletion:
        "Zmažeme ich hneď, ako Thea rozhodne, či ich schváli alebo nie. Uchováme rozhodnutie, jeho dátum, tvoj súhlas a odtlačok (hash) súboru.",
      redact:
        "Číslo dokladu môžeš začierniť. Potrebujeme len čitateľné meno a fotku.",
      linkPrefix: "Všetky podrobnosti:",
      link: "Zásady ochrany osobných údajov, overenie totožnosti pre API",
    },
    fields: {
      documentType: {
        label: "Doklad",
        description: "Aký doklad je na fotke.",
      },
      document: {
        label: "Fotka dokladu",
        description:
          "JPG, PNG, WebP, HEIC alebo PDF, najviac 8 MB. Strana s menom a fotkou.",
        validation: {
          required: "Pridaj fotku dokladu.",
          tooLarge: "Súbor má viac ako 8 MB.",
        },
      },
      selfie: {
        label: "Selfie s dokladom a kódom",
        description:
          "Ty s dokladom vedľa papierika, na ktorom je rukou napísaný tvoj jednorazový kód zo stránky s API kľúčmi. JPG, PNG, WebP alebo HEIC, do 8 MB.",
        validation: {
          required: "Pridaj selfie s dokladom a kódom.",
        },
      },
      consent: {
        label:
          "Súhlasím, aby AI asistentka Thea skontrolovala fotku môjho dokladu a údaje o mojich platbách kartou a automaticky rozhodla, či odomkne môj prístup k API. Na to obrázky spracuje poskytovateľ AI Anthropic (USA). Môžem požiadať o preskúmanie človekom.",
        description:
          "Povinné (čl. 6 ods. 1 písm. a) a čl. 22 ods. 2 písm. c) GDPR). Maže sa hneď po rozhodnutí. Súhlas môžeš kedykoľvek odvolať.",
        validation: {
          required:
            "Zaškrtni políčko, aby Thea mohla skontrolovať tvoj doklad.",
        },
      },
      biometricConsent: {
        label:
          "Súhlasím, aby Thea porovnala moju tvár na selfie s fotkou na mojom doklade. Môže ísť o biometrické údaje.",
        description:
          "Povinné, samostatný súhlas (čl. 9 ods. 2 písm. a) GDPR). Selfie zmažeme hneď po rozhodnutí.",
        validation: {
          required:
            "Zaškrtni políčko, aby Thea mohla porovnať tvoje selfie s dokladom.",
        },
      },
    },
    response: {
      verificationId: "Overenie dokladu",
      status: "Stav",
    },
    backButton: "Späť",
    submitButton: {
      label: "Poslať na kontrolu",
      loading: "Odosiela sa...",
    },
    success: {
      title: "Doklad odoslaný",
      description:
        "Skontroluje ju naša AI asistentka, zvyčajne do jedného pracovného dňa. Výsledok ti pošleme e-mailom.",
    },
    done: "Prijaté. Naša AI asistentka doklad skontroluje, zvyčajne do jedného pracovného dňa, a výsledok ti pošleme e-mailom. Fotky zmažeme hneď, ako rozhodne.",
    errors: {
      alreadyUnlocked: "Prístup k API už máš odomknutý. Overenie netreba.",
      alreadyPending:
        "Doklad už čaká na overenie. Pred poslaním ďalšieho počkaj na výsledok.",
      badDocument:
        "Tento súbor sa nedá prečítať. Pošli JPG, PNG, WebP, HEIC alebo PDF do 8 MB.",
      badSelfie:
        "Selfie sa nedá prečítať. Pošli JPG, PNG, WebP alebo HEIC do 8 MB.",
      mailFailed:
        "Doklad sa nepodarilo odovzdať na kontrolu. Nič sme neuložili. Skús to znova o pár minút.",
      disabled:
        "Overenie dokladu bude čoskoro. Dovtedy sa API odomkne po čakacej lehote.",
      useAppeal:
        "Tvoje overenie bolo zamietnuté. Namiesto nového overenia požiadaj o preskúmanie.",
      selfieRequired:
        "Pridaj selfie s dokladom a rukou napísaným kódom. Potrebujeme obe fotky.",
      codeExpired:
        "Platnosť kódu vypršala. Obnov stránku, dostaneš nový kód, a urob selfie znova.",
    },
  },
  appeal: {
    title: "Požiadaj o preskúmanie overenia dokladu",
    titleShort: "Požiadať o preskúmanie",
    description:
      "Overenie zamietnuté? Napíš nám, prečo by sme sa mali pozrieť znova. Prečíta to človek z nášho tímu a výsledok ti pošle e-mailom.",
    intro:
      "Napíš nám, prečo by sme sa mali pozrieť znova, napríklad ak karta patrí niekomu z tvojej domácnosti. Prečíta to človek z nášho tímu, zvyčajne do jedného pracovného dňa.",
    privacy: {
      decision:
        "Tvoju žiadosť prečíta človek, prevádzkovateľ služby, a rozhodne. Thea môže pripraviť porovnanie; na to idú obrázky k nášmu poskytovateľovi AI, spoločnosti Anthropic (USA).",
      deletion:
        "Fotky zmažeme hneď po rozhodnutí. Uchováme rozhodnutie, jeho dátum, tvoj súhlas a odtlačok (hash) súboru.",
    },
    fields: {
      message: {
        label: "Tvoja správa",
        description: "10 až 1 000 znakov. Čo by sme mali vedieť?",
        placeholder: "Karta patrí mojej partnerke, tento účet zdieľame.",
        validation: {
          tooShort: "Napíš aspoň 10 znakov.",
          tooLong: "Zmesti sa do 1 000 znakov.",
        },
      },
      documentType: {
        label: "Doklad (nepovinné)",
        description: "Aký doklad je na novej fotke.",
      },
      document: {
        label: "Nová fotka dokladu (nepovinné)",
        description:
          "JPG, PNG, WebP, HEIC alebo PDF, do 8 MB. Len ak nová fotka pomôže.",
      },
      consent: {
        label:
          "Súhlasím, aby unbottled.ai skontrolovalo tento doklad a údaje o mojich platbách kartou pre moju žiadosť o preskúmanie. Rozhoduje človek; AI asistentka Thea môže pripraviť porovnanie, preto obrázky spracuje aj poskytovateľ AI Anthropic (USA).",
        description: "Povinné, len ak pridáš fotku.",
      },
    },
    response: {
      verificationId: "Žiadosť o preskúmanie",
      status: "Stav",
    },
    backButton: "Späť",
    submitButton: {
      label: "Odoslať žiadosť",
      loading: "Odosiela sa...",
    },
    success: {
      title: "Žiadosť odoslaná",
      description:
        "Prečíta ju človek z nášho tímu, zvyčajne do jedného pracovného dňa. Výsledok ti pošleme e-mailom.",
    },
    done: "Máme ju. Človek z nášho tímu prečíta tvoju žiadosť, zvyčajne do jedného pracovného dňa, a výsledok ti pošle e-mailom.",
    errors: {
      notRejected: "O preskúmanie môžeš požiadať len po zamietnutom overení.",
      alreadyPending:
        "Jednu žiadosť už máš otvorenú. Počkaj na výsledok, kým pošleš ďalšiu.",
      cooldown: "Ďalšiu žiadosť o preskúmanie môžeš poslať od {{date}}.",
      documentDisabled:
        "Nahrávanie fotiek zatiaľ nie je dostupné. Pošli správu bez fotky.",
      documentTypeRequired: "Vyber, aký doklad je na fotke.",
      mailFailed:
        "Tvoju žiadosť sa nepodarilo odovzdať. Nič sme si neuložili. Skús to znova o pár minút.",
    },
  },
  review: {
    list: {
      title: "Doklady na kontrolu",
      titleShort: "Overenia dokladov",
      description:
        "Overenia od zákazníkov, ktorí platili kartou a chcú celé API pred koncom čakacej doby. Obrázky sú v e-maile na kontrolu.",
      response: {
        pending: "Čaká na rozhodnutie",
      },
      success: {
        title: "Zoznam načítaný",
        description: "Tieto overenia čakajú na rozhodnutie.",
      },
      widget: {
        empty: "Žiadne overenia nečakajú.",
        submitted: "Odoslané {{date}}",
        selfie: "selfie priložené",
        sameDocument: "Presne tento súbor poslali aj iné účty: {{count}}",
        approve: "Schváliť",
        reject: "Zamietnuť",
        noDocument: "bez dokladu",
        message: "Správa: {{message}}",
        code: "kód {{code}}",
      },
    },
    decide: {
      title: "Rozhodnúť o overení",
      titleShort: "Rozhodnúť",
      description:
        "Schváľ alebo zamietni overenie dokladu. E-mail s obrázkami sa hneď potom zmaže.",
      fields: {
        verificationId: {
          label: "Overenie dokladu",
          description: "ID z predmetu e-mailu na kontrolu.",
        },
        decision: {
          label: "Rozhodnutie",
          description: "Schválenie odomkne API okamžite.",
        },
        rejectReason: {
          label: "Dôvod (pri zamietnutí)",
          description:
            "Povinný pri overení dokladu, nepovinný pri žiadosti o preskúmanie. Používateľ ho uvidí v e-maile s výsledkom.",
        },
      },
      response: {
        status: "Stav",
        decidedAt: "Rozhodnuté",
        documentDeleted: "E-mail na kontrolu zmazaný",
      },
      backButton: "Späť",
      submitButton: {
        label: "Uložiť rozhodnutie",
        loading: "Ukladá sa...",
      },
      success: {
        title: "Rozhodnutie uložené",
        description: "Používateľ dostane e-mail s výsledkom.",
      },
      widget: {
        deleted: "E-mail s obrázkami je zmazaný.",
        notDeleted:
          "E-mail na kontrolu sa nepodarilo zmazať. Zmaž ho zo schránky ručne, hneď teraz.",
      },
      errors: {
        reasonRequired: "Vyber dôvod zamietnutia.",
        notPending: "Toto overenie neexistuje alebo už bolo rozhodnuté.",
      },
    },
  },
  mail: {
    approved: {
      subject: "Prístup k API máš odomknutý",
      greeting: "Ahoj {{name}},",
      body: "overili sme tvoj doklad. Prístup k API je odomknutý: žiadny denný limit, kredity môžeš cez API využiť naplno.",
    },
    rejected: {
      subject: "Overenie dokladu neprešlo",
      greeting: "Ahoj {{name}},",
      body: "tvoje overenie dokladu sme nemohli schváliť: {{reason}}.",
      next: "Na stránke s API kľúčmi nás môžeš požiadať o preskúmanie tohto rozhodnutia. Kredity ti v chate fungujú ďalej a API si drží denný limit.",
    },
    appealApproved: {
      subject: "Tvoj prístup k API je odomknutý",
      greeting: "Ahoj {{name}},",
      body: "preskúmali sme tvoju žiadosť. Prístup k API je odomknutý: žiadny denný limit, kredity môžeš cez API využiť naplno.",
    },
    appealRejected: {
      subject: "Tvoja žiadosť o preskúmanie neprešla",
      greeting: "Ahoj {{name}},",
      body: "preskúmali sme tvoju žiadosť a prístup k API odomknúť nemôžeme.",
      reason: "Dôvod: {{reason}}.",
      next: "Ďalšiu žiadosť môžeš poslať od {{date}} na stránke s API kľúčmi. Kredity ti v chate fungujú ďalej a API si drží denný limit.",
    },
    deleted: "Fotku tvojho dokladu sme po rozhodnutí zmazali.",
    link: "Tvoje kľúče API: {{url}}",
  },
};
