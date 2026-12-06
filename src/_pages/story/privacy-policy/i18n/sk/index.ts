import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Zásady ochrany osobných údajov | {{appName}}",
    category: "Právne informácie",
    description:
      "Ako {{appName}} chráni vaše súkromie, spracúva čety, inkognito relácie a akých poskytovateľov AI a platobných služieb využíva.",
    imageAlt: "Zásady ochrany osobných údajov",
    keywords:
      "ochrana osobných údajov, súkromie používateľov, spracúvanie údajov, súkromie v službe {{appName}}",
    ogTitle: "Zásady ochrany osobných údajov | {{appName}}",
    ogDescription:
      "Ako {{appName}} chráni vaše súkromie, spracúva čety, inkognito relácie a akých poskytovateľov AI a platobných služieb využíva.",
    twitterTitle: "Zásady ochrany osobných údajov | {{appName}}",
    twitterDescription:
      "Ako {{appName}} chráni vaše súkromie, spracúva čety, inkognito relácie a akých poskytovateľov AI a platobných služieb využíva.",
  },
  printAriaLabel: "Vytlačiť zásady ochrany osobných údajov",
  onThisPage: "Na tejto stránke",
  printButton: "Vytlačiť",
  title: "Zásady ochrany osobných údajov",
  lastUpdated: "Posledná aktualizácia: 5. decembra 2026",
  bindingVersionNotice:
    "Preklad je určený na uľahčenie porozumenia. Právne záväzné je nemecké znenie tohto dokumentu.",
  introduction:
    "V službe {{appName}} berieme vaše súkromie vážne. Tieto zásady vysvetľujú, ako zhromažďujeme, používame a chránime vaše osobné údaje pri používaní našej platformy na četovanie s AI bez cenzúry.",
  sections: {
    informationCollect: {
      title: "Aké údaje zhromažďujeme",
      description:
        "Zhromažďujeme údaje, ktoré nám poskytnete priamo, aj údaje, ktoré sa automaticky zbierajú pri používaní služby.",
    },
    personalData: {
      title: "Osobné údaje",
      description: "Môžeme zhromažďovať tieto osobné údaje:",
      items: {
        name: "Meno a kontaktné údaje",
        email: "E-mailová adresa",
        phone: "Telefónne číslo (nepovinné)",
        company: "Názov spoločnosti (nepovinný)",
        billing: "Fakturačné a platobné údaje",
        payment: "Spôsob platby a údaje o transakcii",
        idDocument:
          "Fotografia dokladu totožnosti a selfie s týmto dokladom (len ak zvolíte overenie totožnosti pre API; mažú sa hneď po rozhodnutí)",
      },
    },
    socialMediaData: {
      title: "Údaje zo sociálnych sietí",
      description:
        "Ak pripojíte účty zo sociálnych sietí, môžeme zhromažďovať údaje z vašich profilov a súvisiace údaje v rozsahu, ktorý tieto platformy umožňujú.",
    },
    derivativeData: {
      title: "Odvodené údaje",
      description:
        "Z údajov o používaní služby môžeme vytvárať anonymizované súhrnné údaje, aby sme svoje služby zlepšovali.",
    },
    useOfInformation: {
      title: "Ako používame vaše údaje",
      description: "Zhromaždené údaje používame okrem iného na tieto účely:",
      items: {
        provide: "Poskytovanie a údržba služieb četu s AI",
        process: "Spracovanie transakcií a správa vášho účtu",
        send: "Zasielanie aktualít, noviniek a marketingových oznámení",
        respond:
          "Odpovedanie na vaše otázky a poskytovanie zákazníckej podpory",
        monitor:
          "Sledovanie a analýza spôsobu používania na zlepšovanie platformy",
        personalize:
          "Prispôsobenie služby vašim potrebám a poskytovanie relevantného obsahu",
        fraud:
          "Na predchádzanie platobným podvodom a spätným zúčtovaniam vrátane limitu API pre nové platby kartou a dobrovoľného overenia totožnosti, ktoré posudzuje naša AI asistentka",
      },
    },
    hosting: {
      title: "Kde sú vaše údaje uložené",
      servers:
        "Váš účet, chaty, spomienky, súbory a záznamy o platbách ukladáme na virtuálnych serveroch, ktoré si prenajímame od spoločnosti Hostinger v dátových centrách v Nemecku. Databáza (PostgreSQL), úložisko súborov (MinIO) a cache (Redis) bežia na týchto serveroch a prevádzkujeme ich sami. Žiadne iné cloudové úložisko nepoužívame.",
      replica:
        "Denná záloha sa uchováva na hardvéri, ktorý má prevádzkovateľ pod kontrolou v Nemecku.",
      email:
        "Náš poštový server beží na virtuálnom serveri vo Švajčiarsku. Európska komisia uznáva, že Švajčiarsko zaručuje primeranú úroveň ochrany údajov.",
    },
    disclosure: {
      title: "Poskytovanie údajov",
      description:
        "Vaše údaje môžeme poskytnúť, ak to vyžaduje zákon alebo ak je to potrebné na ochranu našich práv a bezpečnosti.",
    },
    businessTransfers: {
      title: "Zmena prevádzkovateľa",
      description:
        "Pri prevode služby na nového prevádzkovateľa mu môžeme odovzdať vaše údaje.",
    },
    thirdParty: {
      title: "Služby tretích strán",
      description:
        "Okrem vyššie opísaných prípadov poskytnutia údajov zo zákona alebo pri zmene prevádzkovateľa odovzdávame osobné údaje výlučne poskytovateľom uvedeným nižšie a v rozsahu potrebnom na ich služby. Váš účet, chaty a súbory sú uložené na našich vlastných serveroch v Nemecku.",
      aiNotice:
        "Keď chatujete alebo vytvárate médiá, požiadavka ide k poskytovateľovi zvoleného modelu. Obsahuje to, čo model potrebuje na odpoveď: vašu správu, predchádzajúce správy konverzácie, prílohy, pokyny a spomienky, ktoré AI používa, a zobrazované meno z vášho profilu. Vašu e-mailovú adresu ani ID vášho účtu neposielame. Smerovacie služby ako OpenRouter, NanoGPT a Venice odovzdajú požiadavku firme, ktorá model prevádzkuje, napríklad OpenAI, Anthropic, Google, xAI, DeepSeek alebo Mistral. Ako dlho poskytovateľ požiadavku uchováva a čo s ňou smie robiť, určujú jeho vlastné podmienky. Na vašich chatoch netrénujeme žiadne modely AI (pozri časť o trénovaní AI).",
      transfers:
        "Pri prenose údajov spoločnosti hosttech GmbH do Švajčiarska a spoločnosti Mojeek Limited do Spojeného kráľovstva sa opierame o rozhodnutia Európskej komisie o primeranosti (čl. 45 GDPR). Stripe Payments Europe, Ltd. má sídlo v Írsku. Pri následnom prenose údajov certifikovanej americkej spoločnosti Stripe, LLC sa Stripe opiera o rozhodnutie o primeranosti rámca ochrany osobných údajov medzi EÚ a USA v rozsahu certifikácie. Google LLC môže ako prevádzkovateľ modelu dostať požiadavku od sprostredkovateľa AI. Google LLC je tiež certifikovaná v rámci tohto mechanizmu.",
      transferClauses:
        "Verejné podmienky spracúvania údajov spoločností OpenRouter, Inc., Brave Search API (Brave Software, Inc.) a Yep (Ahrefs Pte. Ltd.) obsahujú štandardné zmluvné doložky Európskej komisie pre prenosy do tretích krajín v rozsahu, v akom sa tieto podmienky uplatňujú (čl. 46 ods. 2 písm. c) GDPR). Eden AI SAS má sídlo vo Francúzsku. Jej zmluva o spracúvaní údajov pri nevyhnutných následných prenosoch mimo EHP počíta okrem iného s týmito doložkami. Záruky pri následnom prenose závisia od príjemcu a spôsobu prenosu. O kópiu príslušných doložiek a informácie o použitých zárukách môžete požiadať na adrese {{email}}.",
      transferExceptions:
        "NanoGPT LLC uvádza, že neponúka štandardné zmluvné doložky. Verejné dokumenty spoločností Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. a NOWPayments (FD Transfers LLC) nepotvrdzujú certifikáciu ani primeranú záruku pre naše prenosy. Whop, Inc. uvádza štandardné zmluvné doložky ako možnú záruku. Zo zásad ochrany osobných údajov spoločnosti Whop nevyplýva, či sa uplatňujú na tieto platby. Ak neexistuje rozhodnutie o primeranosti ani primerané záruky, čl. 49 ods. 1 písm. b) GDPR sa môže výnimočne použiť len na príležitostný prenos potrebný na plnenie vašej zmluvy s nami alebo na predzmluvné opatrenia, o ktoré ste požiadali. Výnimka sa nevzťahuje na pravidelné prenosy. Orgány v USA, Indii a na Svätom Vincente a Grenadínach môžu získať prístup k údajom podľa miestneho práva. Vaše práva a prostriedky nápravy tam môžu byť obmedzené.",
      labels: {
        purpose: "Účel",
        data: "Poskytnuté údaje",
        privacyPolicy: "Zásady ochrany súkromia",
        training: "Uchovávanie a trénovanie",
      },
      groups: {
        hosting: "Hosting a úložisko",
        email: "E-mail",
        payments: "Platby",
        ai: "Modely AI",
        web: "Vyhľadávanie na webe a načítanie stránok",
      },
      providers: {
        hostinger: {
          purpose:
            "Prenajíma nám virtuálne servery, na ktorých platforma beží. Databázu, úložisko súborov (MinIO) a cache (Redis) na týchto serveroch prevádzkujeme sami. Žiadna samostatná cloudová služba úložiska sa na tom nepodieľa.",
          data: "Všetko, čo je uložené na platforme: údaje účtu, chaty, spomienky, nahrané a vytvorené súbory, záznamy o platbách.",
          location: "Servery v Nemecku, spoločnosť v Litve (EÚ)",
        },
        hosttech: {
          purpose:
            "Prenajíma nám virtuálny server, na ktorom prevádzkujeme vlastný poštový server (mailcow). Ten posiela registračné kódy, potvrdenia a newslettery a prijíma e-maily, ktoré nám píšete.",
          data: "E-mailová adresa, meno, obsah e-mailov. Pri overení totožnosti pre API aj fotografiu dokladu a selfie až do rozhodnutia.",
          location: "Švajčiarsko (rozhodnutie EÚ o primeranosti)",
        },
        whop: {
          purpose:
            "Platby kartou za predplatné a balíky kreditov a faktúry k nim. Na overenie totožnosti pre API získavame meno držiteľa karty a údaje o karte, ktoré Whop zaznamenal k vašim platbám.",
          data: "Meno, e-mailová adresa, fakturačná adresa, platobné údaje, sumy, ID vášho účtu. Celé číslo vašej karty nikdy nevidíme.",
          location: "USA",
        },
        stripe: {
          purpose:
            "Platby kartou za predplatné uzavreté cez Stripe. Nové objednávky momentálne prebiehajú cez Whop.",
          data: "Meno, e-mailová adresa, fakturačná adresa, platobné údaje, sumy, ID vášho účtu. Celé číslo vašej karty nikdy nevidíme.",
          location:
            "Stripe Payments Europe, Ltd., Írsko (EÚ); materská spoločnosť v USA",
        },
        paypal: {
          purpose: "Len ak ste v platbe cez Stripe zaplatili cez PayPal.",
          data: "Meno, e-mailová adresa, platobné údaje, sumy.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxembursko (EÚ)",
        },
        nowpayments: {
          purpose: "Platby kryptomenami.",
          data: "ID vášho účtu v čísle objednávky, produkt a suma, údaje o peňaženke a transakcii. Pri opakovaných kryptoplatbách aj vaša e-mailová adresa.",
          location: "Svätý Vincent a Grenadíny",
        },
        anthropic: {
          purpose:
            "Naša AI asistentka Thea beží na modeloch Claude od spoločnosti Anthropic. Thea vykonáva overenia totožnosti pre API a rozhoduje o nich.",
          data: "Pri overení: fotografia dokladu, selfie, údaje o účte a platbách kartou, ako je opísané v časti Overenie totožnosti pre API.",
          location: "USA",
          training:
            "Anthropic uvádza, že na údajoch zo svojho komerčného API netrénuje AI modely a po obmedzenej lehote uchovávania ich maže.",
        },
        openrouter: {
          purpose:
            "Odovzdáva väčšinu chatovacích modelov (napríklad od OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral a Qwen) a niektoré obrazové a video modely firme, ktorá ich prevádzkuje.",
          data: "Obsah požiadavky na AI, ako je opísaný vyššie. Firma, ktorá model prevádzkuje, dostane rovnaký obsah.",
          location: "USA",
          training:
            "OpenRouter uvádza, že na požiadavkách netrénuje. Firma, ktorá model prevádzkuje, môže požiadavky uchovávať a pri niektorých modeloch ich podľa svojich podmienok používať na trénovanie. Smerovanie momentálne neobmedzujeme na poskytovateľov, ktorí uchovávanie alebo trénovanie vylučujú.",
        },
        nanogpt: {
          purpose: "Chatovacie, obrazové a video modely, prevod textu na reč.",
          data: "Obsah požiadavky na AI, text, ktorý si dáte prečítať.",
          location: "USA",
          training:
            "NanoGPT uvádza, že na požiadavkách netrénuje a obsah promptov predvolene neuchováva. Podľa NanoGPT tvorí výnimku niekoľko osobitne označených modelov a trás.",
        },
        venice: {
          purpose: "Necenzurované chatovacie, obrazové a video modely.",
          data: "Obsah požiadavky na AI.",
          location: "USA",
          training:
            "Venice uvádza, že neuchováva obsah promptov ani výstupov. Pri niektorých modeloch odovzdáva požiadavky iným poskytovateľom, ktorí ich môžu uchovávať podľa svojich podmienok.",
        },
        uncensoredAi: {
          purpose: "Chatovací model UncensoredLM.",
          data: "Obsah požiadavky na AI.",
          location: "USA",
          training:
            "uncensored.ai uvádza, že vaše údaje sa nepoužívajú na trénovanie modelov AI. Požiadavky odovzdáva svojmu poskytovateľovi výpočtového výkonu Parasail AI, ktorý môže údaje dočasne uchovávať.",
        },
        openuncensored: {
          purpose: "Abliterované a necenzurované chatovacie modely.",
          data: "Obsah požiadavky na AI.",
          location: "USA",
          training:
            "OpenUncensored uvádza, že nezaznamenáva text promptov ani odpovedí, len metaúdaje požiadavky, ako čas, model a počet tokenov. Jeho zásady sa trénovaniu nevenujú; hostitelia, ku ktorým požiadavky smeruje, uplatňujú vlastné podmienky.",
        },
        freedomgpt: {
          purpose: "Chatovacie modely FreedomGPT.",
          data: "Obsah požiadavky na AI.",
          location: "USA",
          training:
            "Zásady FreedomGPT neuvádzajú, či sa požiadavky cez API uchovávajú alebo používajú na trénovanie. Uvádzajú, že údaje používa na zlepšovanie svojej služby.",
        },
        gabAi: {
          purpose: "Chatovacie modely Gab AI.",
          data: "Obsah požiadavky na AI.",
          location: "USA",
          training:
            "Gab AI uvádza, že údaje z konverzácií využíva na zlepšovanie svojich modelov. V zásadách ochrany osobných údajov neuvádza konkrétnu dobu uchovávania požiadaviek API.",
        },
        modelslab: {
          purpose: "Obrazové, video a hudobné modely.",
          data: "Váš prompt a priložené obrázky.",
          location: "India",
          training:
            "Zásady ModelsLab sa uchovávaniu požiadaviek ani trénovaniu na nich nevenujú.",
        },
        edenAi: {
          purpose:
            "Prevod reči na text a textu na reč. Odovzdáva zvuk alebo text rečovému nástroju, ktorý používa.",
          data: "Hlasové nahrávky, ktoré prepisujete, text, ktorý si dáte prečítať.",
          location: "Francúzsko (EÚ)",
          training:
            "Eden AI uvádza, že údaje zákazníkov sa nikdy nepoužívajú na trénovanie modelov AI a obsah požiadaviek sa predvolene neuchováva. Má certifikáciu podľa ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Vyhľadávanie na webe, keď AI hľadá na internete.",
          data: "Vyhľadávací dopyt, ktorý napíše AI. Žiadne údaje účtu.",
          location: "USA",
          training:
            "Brave uchováva vyhľadávacie dopyty najviac 90 dní. Jeho zásady sa trénovaniu nevenujú.",
        },
        mojeekSearch: {
          purpose: "Vyhľadávanie na webe, keď AI hľadá na internete.",
          data: "Vyhľadávací dopyt, ktorý napíše AI. Žiadne údaje účtu.",
          location: "Spojené kráľovstvo",
          training:
            "Mojeek uvádza, že dopyty cez API nepoužíva na vlastné účely a uchováva ich najviac 90 dní na odstraňovanie chýb.",
        },
        yepSearch: {
          purpose: "Vyhľadávanie na webe, keď AI hľadá na internete.",
          data: "Vyhľadávací dopyt, ktorý napíše AI. Žiadne údaje účtu.",
          location: "Singapur",
          training:
            "Nepodarilo sa nám overiť, čo Yep zverejňuje o uchovávaní dopytov; platia jeho vlastné podmienky.",
        },
        kagi: {
          purpose:
            "Vyhľadávanie na webe a krátke odpovede z webu, keď AI hľadá na internete.",
          data: "Vyhľadávací dopyt, ktorý napíše AI. Žiadne údaje účtu.",
          location: "USA",
          training:
            "Kagi uvádza, že dopyty cez API zaznamenáva len dočasne a bez prepojenia s účtom. Jeho zásady sa trénovaniu nevenujú.",
        },
        scrappey: {
          purpose: "Načíta webovú stránku, keď AI číta odkaz.",
          data: "Adresa stránky. Žiadne údaje účtu.",
          location: "EÚ",
          training:
            "Scrappey spracúva adresu stránky ako sprostredkovateľ v EÚ. Jeho zásady sa trénovaniu nevenujú.",
        },
      },
    },
    training: {
      title: "Trénovanie AI na vašom obsahu",
      ours: "Na vašich chatoch, súboroch, hlasových nahrávkach ani inom obsahu netrénujeme ani nedolaďujeme žiadne modely AI a váš obsah nikomu nepredávame ani nelicencujeme na trénovanie. Váš obsah používame výlučne na vybavenie vašich požiadaviek.",
      providers:
        "Každá požiadavka ide k poskytovateľovi modelu, ktorý si zvolíte. Čo smie tento poskytovateľ uchovávať alebo na čom smie trénovať, určujú jeho vlastné podmienky. V zozname poskytovateľov služieb vyššie je pri každom poskytovateľovi AI a vyhľadávania uvedené, čo zverejňuje o uchovávaní požiadaviek a trénovaní na nich, spolu s odkazom na jeho zásady.",
      optOut:
        "Z našej strany sa nie je z čoho odhlásiť, pretože netrénujeme. Ak nechcete, aby sa požiadavka dostala k určitému poskytovateľovi, zvoľte model od iného poskytovateľa: pri výbere modelu vidíte, kto ktorý model prevádzkuje. Nezadávajte údaje, ktoré by ste nezdieľali s poskytovateľom používaného modelu.",
    },
    retention: {
      title: "Doba uchovávania a vymazanie",
      description: "Ako dlho čo uchovávame:",
      items: {
        account:
          "Údaje účtu, chaty, spomienky a súbory: počas trvania vášho účtu. Jednotlivé chaty, priečinky a spomienky môžete kedykoľvek vymazať.",
        deletion:
          "Odstránenie účtu v nastaveniach má okamžitý účinok. Vymaže sa váš profil, chaty, spomienky, adresy, predplatné, údaje o odporúčaniach a odber noviniek. Súbory, ktoré ste nahrali alebo vytvorili, sa automaticky vymažú do jednej hodiny. Z prepojených záznamov o návštevách a z kontaktných žiadostí sa odstránia osobné údaje. Evidencia kreditov zostáva zachovaná bez akéhokoľvek prepojenia s vami. Faktúry a záznamy o platbách uchovávame 8 rokov bez prepojenia s vaším účtom, pretože to vyžaduje daňové právo.",
        backups: "Zálohy: vymazané údaje zmiznú zo všetkých záloh do 35 dní.",
        guestMedia:
          "Médiá vytvorené bez účtu: vymažú sa 4 mesiace po vytvorení, ak si účet nikdy nevytvoríte.",
        leads:
          "Záznamy o návštevníkoch bez účtu (identifikátor prehliadača, údaje o meraní návštev, jazyk a údaje z kontaktného formulára, ak ste ho použili): lehota na automatické vymazanie zatiaľ nie je stanovená. Ak ich chcete vymazať, napíšte nám e-mail.",
        logs: "Záznamy o chybách, ktoré môžu obsahovať ID vášho účtu: 180 dní. Keď odstránite účet, vaše ID v nich nahradíme náhodným pseudonymom.",
        billing:
          "Faktúry a záznamy o platbách: uchovávajú ich naši poskytovatelia platobných služieb a naše účtovníctvo počas lehoty, ktorú vyžaduje daňové a obchodné právo. My ich uchovávame 8 rokov, po odstránení účtu bez akéhokoľvek prepojenia s ním.",
        idCheck:
          "Overenie totožnosti pre API: e-mail s obrázkami dokladu zmažeme z kontrolnej schránky hneď po rozhodnutí. Rozhodnutie, jeho dátumy, dôkaz o súhlase a hash súboru uchovávame, kým existuje váš účet.",
      },
    },
    legal: {
      title: "Právny základ spracúvania",
      description:
        "Vaše osobné údaje spracúvame na týchto právnych základoch podľa GDPR:",
      items: {
        contract:
          "Zmluva (čl. 6 ods. 1 písm. b) GDPR): váš účet, chaty, súbory a spomienky, používanie služby bez účtu vrátane kreditov pre hostí, odosielanie požiadaviek poskytovateľovi zvoleného modelu, platby, zákaznícka podpora a otázky týkajúce sa zmluvy a uloženie potvrdenia veku 18+ pre modely bez cenzúry.",
        consent:
          "Súhlas (čl. 6 ods. 1 písm. a) GDPR): newsletter. Súhlas môžete kedykoľvek odvolať s účinkom do budúcnosti.",
        legalObligation:
          "Zákonná povinnosť (čl. 6 ods. 1 písm. c) GDPR): uchovávanie faktúr a platobných dokladov podľa daňových a obchodných predpisov a poskytovanie informácií úradom, ak to vyžaduje zákon.",
        legitimateInterests:
          "Oprávnené záujmy (čl. 6 ods. 1 písm. f) GDPR): bezpečnosť platformy, predchádzanie zneužitiu a podvodom, protokoly chýb, zlepšovanie služby podľa súhrnných údajov o používaní a zúčtovanie odporúčaní, ak pri registrácii uvediete odporúčací kód.",
        idCheck:
          "Výslovný súhlas (čl. 6 ods. 1 písm. a), čl. 9 ods. 2 písm. a) a čl. 22 ods. 2 písm. c) GDPR): overenie totožnosti pre API vrátane automatizovanej kontroly našou AI asistentkou a porovnania tváre. Oprávnené záujmy (čl. 6 ods. 1 písm. f) GDPR): limit API pre nové platby kartou a uchovávanie výsledku, dôkazu o súhlase a hashu súboru z overenia.",
      },
    },
    security: {
      title: "Bezpečnostné opatrenia",
      description:
        "Zavádzame primerané technické a organizačné opatrenia na ochranu osobných údajov pred neoprávneným prístupom, zmenou, sprístupnením alebo zničením. Žiadny spôsob prenosu cez internet však nie je stopercentne bezpečný.",
      certificates:
        "K našim opatreniam patrí: administrátorský prístup k serverom len pomocou kľúčov SSH, databáza a úložisko súborov nie sú dostupné z internetu, HTTPS pri každom spojení a heslá uložené výlučne ako hashe Argon2id. Vlastnú certifikáciu, napríklad ISO 27001, nemáme. Náš poskytovateľ hostingu uvádza, že spoločnosť Hostinger Operations, UAB má certifikáciu podľa ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Vaše práva pri ochrane osobných údajov",
      description:
        "Právne predpisy o ochrane údajov vám vo vzťahu k vašim osobným údajom priznávajú tieto práva:",
      items: {
        access: "Právo na prístup k vašim osobným údajom",
        correction: "Právo na opravu nesprávnych a doplnenie neúplných údajov",
        deletion:
          "Právo na vymazanie. Pri odstránení účtu v nastaveniach sa vaše osobné údaje vymažú.",
        restriction: "Právo na obmedzenie spracúvania",
        portability:
          "Právo na prenosnosť údajov. V nastaveniach si môžete exportovať svoje údaje vo formáte JSON aj s odkazmi na stiahnutie nahraných a vytvorených súborov.",
        complaint:
          "Právo podať sťažnosť dozornému orgánu. Pre nás je príslušným dozorným orgánom Bavorský krajinský úrad pre dohľad nad ochranou údajov (BayLDA), Ansbach.",
      },
      objectionTitle: "Právo namietať",
      objection:
        "Z dôvodov týkajúcich sa vašej konkrétnej situácie môžete kedykoľvek namietať proti spracúvaniu založenému na oprávnených záujmoch (čl. 21 ods. 1 GDPR). Proti spracúvaniu na účely priameho marketingu môžete namietať kedykoľvek bez uvedenia dôvodu (čl. 21 ods. 2 GDPR).",
      request:
        "Na export údajov alebo odstránenie účtu použite nastavenia. Vo všetkých ostatných prípadoch, alebo ak uprednostňujete e-mail, nám napíšte. Odpovieme do jedného mesiaca.",
    },
    business: {
      title: "Firemní zákazníci",
      description:
        "Ak službu {{appName}} používate na podnikateľské účely a spracúvate pri tom osobné údaje iných osôb, uzatvoríme s vami zmluvu o spracúvaní osobných údajov podľa čl. 28 GDPR. Uvádza náš hosting, ďalších sprostredkovateľov a bezpečnostné opatrenia.",
      link: "Zmluva o spracúvaní osobných údajov (vzor)",
    },
    cookies: {
      title: "Súbory cookie a odporúčacie kódy",
      description:
        "Súbor cookie pre hostí obsahuje náhodne vytvorený identifikátor prehliadača. Pomocou neho priraďujeme k relácii prehliadača kredity pre hostí a vaše potvrdenie veku 18+ a chránime bezplatný prístup pred zneužitím. Tento súbor cookie nastavujeme najviac na 10 rokov. Prehliadač ho môže vymazať skôr. Ďalšie nevyhnutné súbory cookie vás udržujú prihlásených, zapamätajú si jazyk alebo chránia pred falšovaním požiadaviek (§ 25 ods. 2 bod 2 nemeckého zákona TDDDG). Pri meraní návštev používame tento identifikátor na priradenie vstupov k záznamu návštevníka v tomto prehliadači. Pri registrácii použijeme kód z odkazu alebo formulára na vyúčtovanie prípadnej odmeny za odporúčanie.",
    },
    visitMeasurement: {
      title: "Meranie návštev",
      details:
        "Keď bez prihlásenia prídete na niektorú z vybraných verejných stránok, na našich serveroch zaznamenáme čas, cestu vstupnej stránky, názov hostiteľa odkazujúceho webu a vybrané označenia kampane (parametre UTM) a odporúčací kód. Z odkazujúcej adresy uchovávame iba názov hostiteľa, napríklad google.com. Tieto údaje pridáme do vášho záznamu návštevníka, aby sme k návšteve mohli priradiť prípadnú neskoršiu registráciu.",
      purpose:
        "Naším oprávneným záujmom je zistiť, ktoré stránky a partneri nám privádzajú návštevníkov a registrácie (čl. 6 ods. 1 písm. f GDPR). Na meranie nepoužívame ďalšie súbory cookie, digitálny odtlačok prehliadača ani analytické služby tretích strán. Tieto údaje neposkytujeme odkazujúcim webom ani partnerom. Údaje o vstupe vymažeme spolu so záznamom návštevníka. Ako požiadať o vymazanie, uvádzame v časti o uchovávaní a vymazávaní údajov.",
      objection:
        "Proti meraniu návštev v tomto prehliadači môžete kedykoľvek namietať (čl. 21 GDPR). Vašu námietku uložíme do záznamu návštevníka a ďalšie vstupy doň už nezaznamenáme. Kredity pre hostí aj prístup vám zostanú. Ak prehliadač vymaže súbor cookie pre hostí, pri ďalšej návšteve už tento záznam nerozpoznáme.",
      action: "Nemerajte moje návštevy",
      saved: "Meranie návštev je v tomto prehliadači vypnuté.",
      error:
        "Námietku sa nepodarilo uložiť. Obnovte stránku a skúste to znova.",
    },
    apiIdCheck: {
      title: "Overenie totožnosti pre API",
      details:
        "Na ochranu pred podvodmi s kartami a spätnými zúčtovaniami možno kredity zaplatené kartou na novom účte počas prvých 7 dní po prvej platbe kartou používať cez API (/v1) len do denného limitu. Chatu sa to netýka a kredity zaplatené kryptomenou alebo pridelené nami nie sú obmedzené. Po vrátení platby alebo spätnom zúčtovaní plynú 7 dní odznova od vašej ďalšej platby kartou. Ak nechcete čakať, môžete API odomknúť skôr overením totožnosti na stránke API kľúčov. Overenie je dobrovoľné.",
      review:
        "Na overenie nahráte fotografiu cestovného pasu, občianskeho preukazu alebo vodičského preukazu a selfie, na ktorom držíte doklad vedľa jednorazového kódu, ktorý vám zobrazíme na obrazovke a vy ho ručne napíšete. Selfie preukazuje, že doklad držíte vy sami práve teraz a že fotografia vznikla pre toto overenie. Číslo dokladu a všetky ďalšie údaje okrem mena a fotografie môžete začierniť. Obrázky posielame e-mailom do našej vlastnej kontrolnej schránky na našom poštovom serveri vo Švajčiarsku spolu s vašou e-mailovou adresou, názvom účtu, dátumom jeho vytvorenia a ID používateľa, zobrazeným kódom, informáciou, či rovnaký súbor dokladu už prišiel z iného účtu, a údajmi, ktoré náš poskytovateľ platieb Whop zaznamenal k vašim platbám kartou: dátum, suma, stav, meno držiteľa karty, značka karty, posledné štyri číslice, krajina vydania a fakturačná krajina, výsledok 3-D Secure a upozornenia na spory.",
      aiReview:
        "Overenie robí naša AI asistentka Thea, nie človek. Thea prečíta meno na doklade a porovná ho s menom držiteľa karty z vašich platieb. Skontroluje, či súbor ukazuje čitateľný a platný cestovný pas, občiansky preukaz alebo vodičský preukaz, porovná tvár na selfie s fotografiou na doklade, skontroluje ručne napísaný kód a zohľadní uvedené platobné údaje. Potom Thea overenie sama schváli alebo zamietne. Zamietnutie uvádza jeden z týchto dôvodov: meno nesedí, fotografia je nečitateľná, súbor nie je doklad totožnosti, platnosť dokladu uplynula alebo sa overenie nepodarilo potvrdiť. Schválenie okamžite odomkne celé API; po zamietnutí denný limit zostáva. Ide o rozhodnutie založené výlučne na automatizovanom spracúvaní v zmysle čl. 22 GDPR. Nepoužívame žiadnu externú službu na overovanie totožnosti.",
      provider:
        "Thea beží na modeloch Claude nášho poskytovateľa AI modelov, spoločnosti Anthropic, PBC (USA). Na účely overenia sa e-mail s vašimi obrázkami a uvedenými údajmi odošle spoločnosti Anthropic, priamo alebo cez OpenRouter, Inc. (USA). Anthropic spracúva tento obsah len na vykonanie overenia a podľa svojich obchodných podmienok ho nepoužíva na trénovanie AI modelov. Obchodné podmienky spoločnosti Anthropic zahŕňajú zmluvu o spracúvaní údajov so štandardnými zmluvnými doložkami Európskej komisie (čl. 46 ods. 2 písm. c) GDPR); k OpenRouter pozri zoznam poskytovateľov služieb. Orgány v USA môžu podľa tamojšieho práva pristupovať k údajom. Obrázky neukladáme do našej databázy ani do nášho úložiska súborov.",
      purpose:
        "Právnym základom nahratia, prenosu nášmu poskytovateľovi AI modelov a kontroly vášho dokladu a platobných údajov je váš výslovný súhlas (čl. 6 ods. 1 písm. a) GDPR). Porovnanie tváre na selfie s fotografiou na doklade môže byť spracúvaním biometrických údajov (čl. 9 ods. 1 GDPR); na to žiadame samostatný výslovný súhlas (čl. 9 ods. 2 písm. a) GDPR). Automatizované rozhodnutie je prípustné, pretože s ním výslovne súhlasíte (čl. 22 ods. 2 písm. c) a ods. 4 GDPR). Oba súhlasy udeľujete zaškrtnutím dvoch samostatných políčok, ktoré nie sú vopred zaškrtnuté; bez oboch neprijmeme žiadne nahratie. Ukladáme, s ktorou verziou textu súhlasu ste súhlasili a kedy. Ak súhlas neudelíte, jediným následkom je, že počkáte, kým uplynie 7 dní.",
      rights:
        "Máte právo na ľudský zásah, právo vyjadriť svoje stanovisko a právo napadnúť rozhodnutie (čl. 22 ods. 3 GDPR). Ak Thea vaše overenie zamietne, dôvod vám pošleme e-mailom. Na stránke API kľúčov potom môžete požiadať o preskúmanie a vysvetliť, prečo je rozhodnutie nesprávne: človek, prevádzkovateľ služby, rozhodnutie osobne preskúma a výsledok vám pošle e-mailom. O preskúmanie človekom môžete požiadať aj e-mailom. Ostatné práva nájdete v časti „Vaše práva pri ochrane osobných údajov“.",
      withdrawal:
        "Svoje súhlasy môžete kedykoľvek odvolať s účinkom do budúcnosti, e-mailom alebo zrušením účtu. Ak ešte nepadlo rozhodnutie, e-mail s vašimi obrázkami potom zmažeme bez kontroly. Ak overenie už vaše API odomklo, odomknutie skončí a opäť platia bežné pravidlá: API sa odomkne 7 dní po vašej prvej platbe kartou. Odvolanie súhlasu nemá vplyv na zákonnosť spracúvania pred jeho odvolaním.",
      retention:
        "Hneď po rozhodnutí, schválení aj zamietnutí, zmažeme e-mail s vašimi obrázkami zo všetkých priečinkov kontrolnej schránky. Anthropic zmaže požiadavku na overenie po lehote uchovávania stanovenej v jeho obchodných podmienkach. Uchovávame len rozhodnutie, pri zamietnutí jeho dôvod, typ dokladu, či bolo priložené selfie, dátumy odoslania, rozhodnutia a zmazania, verziu a čas vašich súhlasov a SHA-256 hash súboru dokladu. Z hashu sa obrázok nedá obnoviť; používame ho len na rozpoznanie rovnakého súboru dokladu na viacerých účtoch. Tieto údaje uchovávame, kým existuje váš účet, a mažeme ich spolu s ním. Právnym základom ich uchovávania, denného limitu a uchovania dôkazu o vašom súhlase (čl. 7 ods. 1 GDPR) je náš oprávnený záujem predchádzať platobným podvodom a spätným zúčtovaniam (čl. 6 ods. 1 písm. f) GDPR). Proti tomu môžete namietať podľa čl. 21 GDPR.",
    },
    guestMedia: {
      title: "Médiá vytvorené bez účtu",
      description:
        "Obrázky, zvuk a videá vytvorené bez účtu vrátane režimu inkognito ukladáme na našich serveroch, aby sa dali zobraziť a stiahnuť. Ak si účet nevytvoríte, tieto súbory sa po 4 mesiacoch automaticky odstránia.",
    },
    thirdPartySites: {
      title: "Weby tretích strán",
      description:
        "Naša služba môže obsahovať odkazy na weby tretích strán. Za spôsob ochrany súkromia na týchto weboch nezodpovedáme. Odporúčame prečítať si ich zásady ochrany osobných údajov.",
    },
    children: {
      title: "Deti a mladiství",
      description:
        "Naša služba je určená osobám od 13 rokov. Údaje detí mladších ako 13 rokov vedome nezhromažďujeme. Ak zistíme, že sa to stalo, tieto údaje vymažeme.",
      consent:
        "Ak spracúvame údaje na základe súhlasu, napríklad pri newsletteri, súhlas osoby mladšej ako 16 rokov je platný len vtedy, ak ho udelí alebo schváli nositeľ rodičovských práv a povinností (čl. 8 GDPR).",
      adult:
        "Modely bez cenzúry sú len pre dospelých. Pred prvým použitím jednorazovo potvrdíte, že máte aspoň 18 rokov. Ukladáme, že a kedy ste to potvrdili a ktorú verziu potvrdzujúceho textu ste prijali, pri vašom účte alebo, ak účet nemáte, pri relácii vášho prehliadača. Potvrdenie môžete odvolať v nastaveniach.",
    },
    changes: {
      title: "Zmeny týchto zásad",
      description:
        "Tieto zásady ochrany osobných údajov môžeme priebežne aktualizovať. O podstatných zmenách vás informujeme.",
    },
    controller: {
      description:
        "Prevádzkovateľom zodpovedným za spracúvanie vašich údajov podľa GDPR je {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Ochrana údajov podľa GDPR",
      description:
        "Pri používateľoch v Európskej únii rešpektujeme práva podľa GDPR. Svoje údaje si môžete kedykoľvek exportovať z nastavení. Čo sa stane po odstránení účtu a ako dlho sa uchovávajú ostatné údaje, opisuje časť Doba uchovávania a vymazanie. Anonymné súhrnné štatistiky zostávajú zachované. Ak niektorú požiadavku neviete vybaviť v nastaveniach, kontaktujte nás.",
    },
  },
  post: {
    title: "Zásady ochrany osobných údajov",
    description: "Koncový bod zásad ochrany osobných údajov",
    form: {
      title: "Nastavenie zásad ochrany osobných údajov",
      description: "Nastavte parametre zásad ochrany osobných údajov",
    },
    response: {
      title: "Odpoveď",
      description: "Údaje v odpovedi zásad ochrany osobných údajov",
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
