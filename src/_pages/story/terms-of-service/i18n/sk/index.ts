import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Podmienky používania | {{appName}}",
    category: "Právne informácie",
    description:
      "Podmienky používania služby {{appName}}: predplatné, balíky kreditov bez expirácie, 14-dňové právo na odstúpenie a platné nemecké právo.",
    imageAlt: "Podmienky používania",
    keywords:
      "podmienky používania, zmluvné podmienky, podmienky služby {{appName}}",
    ogTitle: "Podmienky používania | {{appName}}",
    ogDescription:
      "Podmienky používania služby {{appName}}: predplatné, balíky kreditov bez expirácie, 14-dňové právo na odstúpenie a platné nemecké právo.",
    twitterTitle: "Podmienky používania | {{appName}}",
    twitterDescription:
      "Podmienky používania služby {{appName}}: predplatné, balíky kreditov bez expirácie, 14-dňové právo na odstúpenie a platné nemecké právo.",
  },
  printAriaLabel: "Vytlačiť podmienky používania",
  onThisPage: "Na tejto stránke",
  printButton: "Vytlačiť",
  title: "Podmienky používania",
  lastUpdated: "Posledná aktualizácia: 8. decembra 2026",
  bindingVersionNotice:
    "Preklad je určený na uľahčenie porozumenia. Právne záväzné je nemecké znenie tohto dokumentu.",
  introduction:
    "Tieto podmienky upravujú používanie platformy na chat s umelou inteligenciou {{appName}}. Prevádzkovateľom je {{operator}} v Nemecku.",
  sections: {
    agreement: {
      title: "Súhlas s podmienkami",
      content:
        "Registráciou vyjadrujete súhlas s týmito podmienkami. Ak používate {{appName}} bez účtu, odkaz na podmienky nájdete priamo pri poli na písanie správ. Odoslaním správy s nimi vyjadrujete súhlas.",
    },
    description: {
      title: "Opis služby",
      content:
        "Služba {{appName}} poskytuje prístup k četovacím modelom AI bez cenzúry od rôznych poskytovateľov. Ponúkame bezplatné aj platené plány s rôznymi funkciami a limitmi používania. Modely AI môžu dávať nesprávne alebo neúplné odpovede. Dôležité informácie si pred použitím overte sami.",
    },
    age: {
      title: "Minimálny vek a maloletí",
      content:
        "Na používanie služby {{appName}} musíte mať aspoň 13 rokov. Modely bez cenzúry vrátane abliterovaných modelov a obsah pre dospelých sú len pre plnoleté osoby (od 18 rokov). Pred prvým použitím modelu bez cenzúry jednorazovo potvrdíte, že máte aspoň 18 rokov. Ak ste mladší, toto potvrdenie nesmiete dať ani žiadať obsah pre dospelých.",
      minors:
        "Ak ste mladší ako 18 rokov, platené zmluvy (predplatné a balíky kreditov) môžete uzavrieť len so súhlasom rodičov alebo iného zákonného zástupcu (§ 106 a nasl. nemeckého Občianskeho zákonníka, BGB). Ak ste mladší ako 16 rokov, súhlas so spracúvaním vašich údajov, napríklad pre newsletter, je platný len vtedy, ak ho udelí alebo schváli nositeľ rodičovských práv a povinností (čl. 8 GDPR). Podrobnosti nájdete v zásadách ochrany osobných údajov.",
    },
    subscriptions: {
      title: "Predplatné a platby",
      plans: {
        title: "Plány predplatného",
        content:
          "Ponúkame predplatné v niekoľkých úrovniach a balíky kreditov. Balíky kreditov nemajú obmedzenú platnosť a zachovajú sa aj po skončení predplatného.",
      },
      billing: {
        title: "Vyúčtovanie",
        content:
          "Predplatné účtujeme mesačne alebo ročne. Pri ročnom predplatnom pripisujeme mesačné kredity každý mesiac. Balíky kreditov si môžu jednorazovo dokúpiť predplatitelia s aktívnym predplatným. Platnosť balíkov nekončí. Nové platby kartou spracúva Whop, platby kryptomenami NOWPayments. Predplatné uzavreté skôr cez Stripe naďalej účtuje Stripe, kým neskončí alebo kým nebude prevedené na Whop.",
      },
      cancellation: {
        title: "Zrušenie predplatného",
        content:
          "Predplatné môžete kedykoľvek zrušiť. Zrušenie nadobudne účinnosť na konci aktuálneho fakturačného obdobia. Platby za balíky kreditov sa nevracajú, pokiaľ sa neuplatní zákonné právo na odstúpenie od zmluvy. Pozri časť Právo spotrebiteľa na odstúpenie od zmluvy. Zákonné práva pri vadách zostávajú v platnosti. Na podnikateľov sa vzťahuje aj časť o zodpovednosti a nárokoch z vád v zmluvách s podnikateľmi.",
      },
    },
    withdrawal: {
      title: "Právo spotrebiteľa na odstúpenie od zmluvy",
      intro:
        "Ak ste spotrebiteľom podľa § 13 nemeckého Občianskeho zákonníka (BGB), máte zákonné právo odstúpiť od zmlúv o balíkoch kreditov a predplatnom, ktoré s nami uzatvoríte cez službu {{appName}}. Podmienky upravuje nasledujúce poučenie.",
      notice: {
        title: "Poučenie o práve na odstúpenie od zmluvy",
        right:
          "Máte právo odstúpiť od tejto zmluvy do štrnástich dní bez uvedenia dôvodu. Lehota na odstúpenie od zmluvy je štrnásť dní odo dňa uzavretia zmluvy.",
        exercise:
          "Ak chcete uplatniť právo na odstúpenie od zmluvy, musíte nám ({{operator}}, {{address}}, e-mail: {{email}}) oznámiť svoje rozhodnutie odstúpiť od tejto zmluvy jednoznačným vyhlásením, napríklad listom zaslaným poštou alebo e-mailom. Môžete použiť vzorový formulár uvedený nižšie. Jeho použitie je dobrovoľné. Stačí obyčajný e-mail.",
        deadline:
          "Na dodržanie lehoty na odstúpenie od zmluvy stačí, ak oznámenie o uplatnení práva na odstúpenie odošlete pred uplynutím tejto lehoty.",
      },
      effects: {
        title: "Dôsledky odstúpenia od zmluvy",
        refund:
          "Ak odstúpite od tejto zmluvy, vrátime vám všetky platby, ktoré sme od vás prijali, bez zbytočného odkladu, najneskôr do štrnástich dní odo dňa, keď dostaneme vaše oznámenie o odstúpení od zmluvy. Platbu vrátime rovnakým spôsobom, aký ste použili pri pôvodnej transakcii, pokiaľ sme sa s vami výslovne nedohodli inak. Za vrátenie platby vám nebudeme účtovať žiadne poplatky.",
        compensation:
          "Ak ste požiadali, aby sa služby začali poskytovať počas lehoty na odstúpenie od zmluvy, zaplatíte nám primeranú sumu. Tá zodpovedá pomeru služieb poskytnutých do okamihu, keď nám oznámite uplatnenie práva na odstúpenie od tejto zmluvy, k celkovému rozsahu služieb dohodnutých v zmluve.",
        end: "Koniec poučenia o práve na odstúpenie od zmluvy",
      },
      expiry: {
        title: "Predčasný zánik práva na odstúpenie od zmluvy",
        digitalContent:
          "Pri zmluve o dodaní digitálneho obsahu bez hmotného nosiča právo na odstúpenie podľa § 356 ods. 5 BGB zaniká, ak sme začali plniť zmluvu po tom, čo ste výslovne súhlasili so začatím plnenia pred uplynutím lehoty na odstúpenie, potvrdili ste, že beriete na vedomie stratu práva na odstúpenie začatím plnenia na základe tohto súhlasu, a my sme vám poskytli potvrdenie o zmluve.",
        services:
          "Pri zmluve o poskytovaní služieb právo na odstúpenie podľa § 356 ods. 4 BGB zaniká, ak sme službu poskytli v plnom rozsahu a začali sme ju poskytovať až po tom, čo ste na to dali výslovný súhlas a zároveň potvrdili, že beriete na vedomie zánik práva na odstúpenie po úplnom splnení zmluvy z našej strany.",
        credits:
          "Ak vaše právo na odstúpenie podľa týchto ustanovení nezaniklo, pri kreditoch platí nasledujúce. V plnej výške vrátime časť ceny pripadajúcu na nevyužité kredity nadobudnuté podľa zmluvy, od ktorej odstupujete. Tieto kredity sa po odstúpení odoberú z účtu. Za už využité kredity účtujeme v rozsahu povolenom zákonom pomernú sumu podľa podielu využitých kreditov na všetkých kreditoch nadobudnutých podľa zmluvy. Odstúpením od zmluvy o predplatnom sa končí aj predplatné.",
      },
      form: {
        title: "Vzorový formulár na odstúpenie od zmluvy",
        intro:
          "(Ak chcete odstúpiť od zmluvy, vyplňte a zašlite tento formulár.)",
        recipient: "Adresát: {{operator}}, {{address}}, e-mail: {{email}}",
        statement:
          "Týmto oznamujem/oznamujeme (*), že odstupujem/odstupujeme (*) od zmluvy, ktorú som uzavrel/ktorú sme uzavreli (*) na dodanie tohto digitálneho obsahu (*)/poskytnutie tejto služby (*):",
        orderedOn: "Dátum objednania (*)/dátum prijatia (*)",
        name: "Meno spotrebiteľa alebo spotrebiteľov",
        address: "Adresa spotrebiteľa alebo spotrebiteľov",
        signature:
          "Podpis spotrebiteľa alebo spotrebiteľov (len pri podaní v listinnej podobe)",
        date: "Dátum",
        footnote: "(*) Nehodiace sa prečiarknite.",
        accountHint:
          "Na rýchle priradenie nákupu uveďte e-mailovú adresu svojho účtu. Platnosť odstúpenia od zmluvy od uvedenia tejto adresy nezávisí.",
      },
    },
    userAccounts: {
      title: "Používateľské účty",
      creation: {
        title: "Vytvorenie účtu",
        content:
          "Pri vytváraní účtu musíte uviesť správne údaje. Zodpovedáte za bezpečnosť prihlasovacích údajov k účtu.",
      },
      responsibilities: {
        title: "Povinnosti používateľa",
        content:
          "Za činnosť na svojom účte zodpovedáte, ak ste ju zavinili, napríklad ak ste prezradili prihlasovacie údaje alebo ste ich dostatočne nechránili. Účet nesmiete zdieľať s inými osobami ani službu používať na nezákonné účely.",
      },
    },
    userContent: {
      title: "Obsah používateľa",
      ownership: {
        title: "Práva k obsahu",
        content:
          "Všetky práva k vašim konverzáciám a údajom vám zostávajú. Na váš obsah si nenárokujeme vlastnícke práva. Prístup k vašim súkromným priečinkom máte iba vy.",
      },
      guidelines: {
        title: "Pravidlá pre obsah",
        intro:
          "Poskytujeme prístup k AI bez cenzúry. Službu nesmiete používať na tieto činnosti:",
        items: {
          item1: "Vykonávanie nezákonných činností",
          item2: "Obťažovanie, vyhrážanie alebo ubližovanie iným osobám",
          item3: "Porušovanie práv duševného vlastníctva",
          item4:
            "Pokusy o neoprávnený prístup k platforme alebo o narušenie jej bezpečnosti",
        },
      },
    },
    illegalUse: {
      title: "Nezákonné použitie a skutočné osoby",
      stance:
        "Nepridávame žiadne vlastné obsahové filtre ani vrstvy odmietania. Sami rozhodujete, na čo sa pýtate, čo čítate a čo vytvárate, v rámci vekových pravidiel z časti Minimálny vek a maloletí. Obsah, ktorý je urážlivý, provokatívny alebo kontroverzný, no zákonný, je povolený. Za to, čo vygenerujete a čo s tým urobíte, zodpovedáte vy, najmä ak to zverejníte.",
      intro:
        "Niektoré spôsoby použitia sú nezákonné bez ohľadu na to, ako sa model správa. V službe {{appName}} sú zakázané:",
      items: {
        csam: "Sexuálne zobrazenia maloletých v akejkoľvek forme vrátane kreslených, fiktívnych alebo vytvorených pomocou AI.",
        intimate:
          "Intímne alebo sexuálne obrázky, videá alebo zvukové záznamy skutočnej, identifikovateľnej osoby bez jej súhlasu vrátane deepfakov.",
        deepfakes:
          "Deepfaky alebo klony hlasu skutočných osôb, ktoré sa vydávajú za pravé s cieľom klamať, ohovárať, obťažovať alebo vydierať.",
        impersonation:
          "Vydávanie sa za skutočné osoby, spoločnosti alebo orgány verejnej moci s cieľom podvodu, phishingu alebo iného klamania.",
        otherLaw:
          "Akékoľvek iné použitie, ktoré porušuje právo uplatniteľné na vás alebo na nás, napríklad podnecovanie k násiliu.",
      },
      labelling:
        "Ak zverejníte realistické obrázky, videá alebo zvukové záznamy skutočných osôb, miest alebo udalostí vytvorené alebo upravené pomocou AI, označte ich ako vytvorené pomocou AI tam, kde to vyžaduje zákon (napríklad podľa článku 50 Aktu EÚ o umelej inteligencii).",
      enforcement:
        "Ak sa o takom použití dozvieme, môžeme obsah odstrániť a účet bez upozornenia zrušiť. Ak to vyžaduje zákon, najmä pri materiáli zobrazujúcom sexuálne zneužívanie detí, oznámime to orgánom.",
    },
    aiOutput: {
      title: "Výstupy vytvorené AI",
      ownership:
        "Nenárokujeme si vlastnícke práva k textu, obrázkom, videu, zvuku ani iným výstupom, ktoré vytvoríte v službe {{appName}}. Všetky práva, ktoré k týmto výstupom existujú, patria vám.",
      licenses:
        "Výstupy vytvárajú modely tretích strán. Okrem týchto podmienok platí licencia príslušného modelu a podmienky jeho poskytovateľa. Niektoré modely povoľujú len nekomerčné použitie alebo obmedzujú určité spôsoby použitia. Takéto modely v aplikácii označujeme.",
      copyright:
        "Výstupy AI nemusia byť chránené autorským právom a môžu sa podobať na existujúce diela alebo výstupy vytvorené pre iných používateľov. Pred použitím výstupu zodpovedáte za overenie licencie príslušného modelu, najmä pri komerčnom použití.",
    },
    providerPolicies: {
      title: "Pravidlá poskytovateľov modelov",
      compliance:
        "Keď používate modely tretích strán, v chate alebo cez API, musíte dodržiavať aj pravidlá používania poskytovateľa daného modelu (napríklad Anthropic, OpenAI alebo Google).",
      training:
        "Výstupy nesmiete použiť na vývoj ani trénovanie modelov, ktoré konkurujú týmto poskytovateľom.",
    },
    intellectualProperty: {
      title: "Duševné vlastníctvo",
      content:
        "Platforma {{appName}} vrátane jej dizajnu, funkcií a kódu je chránená predpismi o duševnom vlastníctve. Bez nášho súhlasu ju nesmiete kopírovať, upravovať ani šíriť.",
    },
    limitation: {
      title: "Obmedzenie zodpovednosti",
      content:
        "Bez obmedzenia zodpovedáme za úmysel a hrubú nedbanlivosť, za ujmu na živote, tele alebo zdraví, podľa nemeckého zákona o zodpovednosti za výrobok (Produkthaftungsgesetz), pri úmyselne zatajených vadách a v rozsahu, v akom sme poskytli záruku. Pri ľahkej nedbanlivosti zodpovedáme len za porušenie podstatných zmluvných povinností. Sú to povinnosti, ktorých splnenie vôbec umožňuje riadne plnenie zmluvy a na ktorých dodržanie sa môžete bežne spoliehať. V takom prípade je naša zodpovednosť obmedzená na škodu, ktorá bola predvídateľná pri uzavretí zmluvy a je pre tento druh zmluvy typická. Inak za ľahkú nedbanlivosť nezodpovedáme. Tieto pravidlá platia aj pre našich zákonných zástupcov a osoby, ktoré používame na plnenie zmluvy. Zákonné práva pri vadách zostávajú v platnosti. Na podnikateľov sa vzťahuje aj nasledujúci odsek.",
      businessTitle: "Zodpovednosť a nároky z vád v zmluvách s podnikateľmi",
      businessLiability:
        "Vyššie uvedené pravidlá zodpovednosti platia aj voči podnikateľom podľa § 14 nemeckého Občianskeho zákonníka (BGB). Pri ľahkej nedbanlivosti zodpovedáme len za porušenie podstatnej zmluvnej povinnosti a len do výšky škody typickej pre danú zmluvu a predvídateľnej pri jej uzavretí. Vyššie uvedené prípady neobmedzenej zodpovednosti zostávajú v platnosti.",
      businessWarranty:
        "Nároky podnikateľa z vád sa premlčujú za jeden rok odo dňa, keď podľa zákona začína plynúť premlčacia doba. Skrátená doba sa nevzťahuje na úmyselne zatajené vady, na záruky, ktoré sme poskytli, ani na nároky na náhradu škody vo vyššie uvedených prípadoch neobmedzenej zodpovednosti. Dlhšie záväzné zákonné doby zostávajú v platnosti.",
    },
    indemnification: {
      title: "Oslobodenie od nárokov tretích osôb",
      content:
        "Ak voči nám tretia osoba uplatní nárok, pretože ste zavinene porušili tieto podmienky alebo platné právo, napríklad obsahom, ktorý ste zverejnili, odškodníte nás v rozsahu tohto nároku. Zahŕňa to aj primerané náklady našej právnej obrany.",
    },
    termination: {
      title: "Ukončenie účtu",
      content:
        "Ak porušíte tieto podmienky, môžeme váš účet dočasne zablokovať alebo zmluvu z dôležitého dôvodu vypovedať bez výpovednej lehoty. Pri menej závažných porušeniach vás najprv upozorníme. Svoj účet môžete kedykoľvek zrušiť v nastaveniach. Vaše zákonné práva zostávajú nedotknuté.",
    },
    changes: {
      title: "Zmeny podmienok",
      content:
        "Tieto podmienky používania môžeme do budúcnosti meniť. Na zmluvy, ktoré ste s nami už uzavreli, sa zmeny vzťahujú len vtedy, ak s nimi súhlasíte. Dovtedy sa na tieto zmluvy vzťahujú doterajšie podmienky.",
    },
    governingLaw: {
      title: "Rozhodné právo a príslušnosť súdu",
      content:
        "Tieto podmienky sa riadia právom Spolkovej republiky Nemecko. Ak ste spotrebiteľom, táto voľba práva vás nezbavuje ochrany podľa kogentných ustanovení práva krajiny vášho obvyklého pobytu. Ak ste obchodníkom (Kaufmann podľa nemeckého Obchodného zákonníka, HGB), právnickou osobou verejného práva alebo osobitným fondom verejného práva, súdne príslušným miestom pre všetky spory z týchto podmienok je sídlo prevádzkovateľa v meste Simbach am Inn v Nemecku. V ostatných prípadoch sa príslušnosť súdu určuje podľa zákona.",
    },
  },
  post: {
    title: "Podmienky používania",
    description: "Koncový bod podmienok používania",
    form: {
      title: "Nastavenie podmienok používania",
      description: "Nastavte parametre podmienok používania",
    },
    response: {
      title: "Odpoveď",
      description: "Údaje odpovede podmienok používania",
    },
    errors: {
      unauthorized: {
        title: "Vyžaduje sa prihlásenie",
        description: "Vyžaduje sa prihlásenie",
      },
      validation: {
        title: "Chyba kontroly údajov",
        description: "Neplatné parametre požiadavky",
      },
      server: {
        title: "Chyba servera",
        description: "Nastala interná chyba servera",
      },
      unknown: {
        title: "Neznáma chyba",
        description: "Nastala neznáma chyba",
      },
      network: {
        title: "Chyba siete",
        description: "Nastala chyba siete",
      },
      forbidden: {
        title: "Prístup zamietnutý",
        description: "Prístup zamietnutý",
      },
      notFound: {
        title: "Nenájdené",
        description: "Zdroj sa nenašiel",
      },
      conflict: {
        title: "Konflikt",
        description: "Došlo ku konfliktu údajov",
      },
    },
    success: {
      title: "Hotovo",
      description: "Operácia sa dokončila",
    },
  },
};
