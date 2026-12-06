import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Tvorba pomocou AI",
    imageAlt: "{{appName}} {{title}}",
  },
  studio: "Media Studio",
  navName: "Štúdio",
  hub: {
    metaTitle: "AI Media Studio bez cenzúry: obraz, video, hlas a hudba",
    metaDescription:
      "Vytváraj AI obrázky, videá, hudbu, zvukové efekty, hlas aj prepisy zvuku v jednom štúdiu. Porovnaj modely bez cenzúry a mainstreamové modely s platbou iba za výsledok.",
    keywords:
      "multimediálne štúdio AI, necenzurovaný generátor obrázkov, generovanie videa pomocou AI, tvorba hudby s AI, prevod textu na reč, prepis reči",
    title: "Media Studio",
    subtitle:
      "Nástroje: {{count}}. Všetky hlavné modely vrátane necenzurovaných. Platíš za výsledok. Všetko, čo vytvoríš, ti zostane.",
    from: "Od {{price}}",
    free: "Zadarmo",
    models: "Počet modelov: {{count}}",
    voices: "Počet hlasov: {{count}}",
    open: "Otvoriť",
  },
  asyncProgress:
    "Spracúva sa. Video, hudba a zvukové efekty zvyčajne trvajú jednu až tri minúty. Priebeh uvidíš aj v histórii.",
  ooc: {
    title: "Nedostatok bezplatných kreditov",
    need: "Kredity potrebné na túto úlohu: {{amount}}.",
    description:
      "Mesačné kredity s bezplatným účtom: {{signedIn}}, s odberom noviniek {{max}}. Po registrácii sa vrátiš sem s rovnakými nastaveniami.",
    signUp: "Vytvoriť bezplatný účet",
    defaults: "Vyskúšať lacnejšie nastavenia",
    haveAccount: "Máš už účet?",
    logIn: "Prihlásiť sa",
  },
  moreOptions: "Ďalšie možnosti",
  modelDefault: "Automaticky",
  model: "Model",
  voice: "Hlas",
  estimate: "Odhadovaná cena",
  credits: "Kredity: {{amount}}",
  failed: "Generovanie zlyhalo",
  historyError: "Históriu štúdia sa nepodarilo otvoriť. Skús to znova.",
  unavailable:
    "Pre tento druh tvorby momentálne nie je k dispozícii žiadny model.",
  file: "Zvukový súbor",
  language: "Jazyk nahrávky",
  languageAuto: "Rozpoznať automaticky",
  needsImage: "Potrebuje vstupný obrázok",
  commercialUse: {
    compare: "Všetky modely podľa licencie",
    title: "Komerčné použitie podľa modelu",
    intro:
      "Licencia modelu určuje, čo smiete s výsledkom robiť, napríklad v reklame alebo v projekte pre klienta. Pred zverejnením si overte stav.",
    showAll:
      "Všetky modely podľa licencie: {{count}} (komerčné použitie povoľuje {{allowed}})",
  },
  referenceAudio: "URL referenčnej nahrávky",
  durationSeconds: "Dĺžka nahrávky v sekundách",
  duration: "Trvanie",
  ratio: "Pomer strán",
  size: "Veľkosť",
  quality: "Kvalita",
  reference: "URL referenčného obrázka",
  startImageRequired:
    "Tento model animuje obrázok. Pridaj úvodný obrázok, aby si mohol generovať.",
  lastFrame: "URL poslednej snímky",
  creating: "Generuje sa · {{seconds}} s",
  submitImage: "Vytvoriť obrázok",
  submitVideo: "Vytvoriť video",
  submitMusic: "Vytvoriť hudbu",
  submitSound: "Vytvoriť zvuk",
  submitEdit: "Upraviť obrázok",
  submitUpscale: "Zväčšiť obrázok",
  imageModes: {
    label: "Nástroje pre obrázky",
    generate: "Vytvoriť",
    edit: "Upraviť",
    upscale: "Zväčšiť",
  },
  editSource: "Obrázok na úpravu",
  upscaleSource: "Obrázok na zväčšenie",
  sourceHint:
    "Vlož priamy odkaz na súbor PNG, JPEG alebo WebP, alebo otvor výsledok v histórii a ťukni na Upraviť či Zväčšiť.",
  noEditModels: "Momentálne nie je dostupný žiadny model na úpravu obrázkov.",
  submitSpeech: "Vytvoriť hlasovú nahrávku",
  submitTranscribe: "Prepísať nahrávku",
  meteredCost: "Konečná cena vychádza zo spotreby, ktorú vykáže poskytovateľ.",
  estimatePending: "Pridaj nahrávku a zobrazí sa odhad ceny.",
  needsCredits: "Potrebné kredity: {{amount}}",
  units: {
    image: "Kredity za obrázok: {{amount}}",
    video: "Kredity za sekundu: {{amount}}",
    music: "Kredity za skladbu: {{amount}}",
    sound: "Kredity za sekundu: {{amount}}",
    speech: "Kredity za 1 000 znakov: {{amount}}",
    transcribe: "Kredity za minútu: {{amount}}",
    tokenImage: "Odhad kreditov za obrázok: {{amount}}",
  },
  kinds: {
    image: {
      label: "Obrázok",
      tab: "Obrázok",
      pitch:
        "Vytvor obrázok podľa zadania, uprav fotku alebo ju zväčši 4x. Fotorealizmus, anime či umelecká ilustrácia podľa tvojho opisu.",
      title: "Vytvoriť obrázok",
      metaTitle: "Generátor obrázkov AI bez cenzúry | {{appName}}",
      metaDescription:
        "Obrázky z textu aj úpravy fotiek. Modely bez cenzúry, otvorené aj bežné na jednom zostatku. Platíš za obrázok, na začiatok máš kredity zadarmo.",
      description:
        "Vytváraj obrázky z textu, upravuj fotky alebo ich zväčšuj. Modely bez cenzúry, otvorené aj bežné, všetky na jednom zostatku kreditov.",
      keywords:
        "generátor obrázkov AI bez cenzúry, necenzurovaný generátor obrázkov AI, umenie s AI, obrázok z textu",
    },
    video: {
      label: "Video",
      tab: "Video",
      pitch:
        "Vytvor klip zo zadania alebo z úvodnej snímky. Zvoľ si dĺžku, pomer strán a rozlíšenie.",
      title: "Vytvoriť video",
      metaTitle: "Generátor videa AI: živé modely | {{appName}}",
      metaDescription:
        "Video z opisu alebo z prvej snímky, s poprednými modelmi a bez vodoznaku od nás. Dĺžku, pomer strán a rozlíšenie nastavíš sám. Platíš za výsledok.",
      description:
        "Vytvor video z opisu alebo úvodnej snímky s plnou kontrolou nad dĺžkou, pomerom strán a rozlíšením.",
      keywords:
        "generátor videa AI, generátor videa AI bez cenzúry, video z textu, video z obrázka",
    },
    music: {
      label: "Hudba",
      tab: "Hudba",
      pitch:
        "Z opisu vznikne celá skladba. Urči náladu, žáner, nástroje aj dĺžku.",
      title: "Vytvoriť hudbu",
      metaTitle: "Generátor hudby s AI | {{appName}}",
      metaDescription:
        "Vytvor celú skladbu podľa nálady, žánru, nástrojov a dĺžky. V jednom štúdiu máš na výber viacero hudobných modelov. Platíš za výsledok.",
      description: "Opíš náladu, nástroje a dĺžku skladby.",
      keywords: "generátor hudby s AI, hudba z textu, skladba vytvorená AI",
    },
    sound: {
      label: "Zvuk",
      tab: "Zvuk",
      pitch:
        "Kroky, dážď, výbuchy, kliknutia v rozhraní. Opíš zvuk a dostaneš hotový klip.",
      title: "Vytvoriť zvukový efekt",
      metaTitle: "Generátor zvukových efektov AI | {{appName}}",
      metaDescription:
        "Opíš zvuk a klip máš za pár sekúnd: foley, atmosféry, nárazy, kliknutia v rozhraní. ElevenLabs a otvorené modely vedľa seba. Platíš za sekundu zvuku.",
      description: "Opíš zvuk, zvoľ dĺžku a stiahni klip.",
      keywords:
        "generátor zvukových efektov AI, zvukový efekt z textu, generátor SFX, foley",
    },
    speech: {
      label: "Hlas",
      tab: "Hlas",
      pitch: "Tvoj text prečítajú prirodzene znejúce hlasy v mnohých jazykoch.",
      title: "Prečítať text nahlas",
      metaTitle: "Prevod textu na reč pomocou AI | {{appName}}",
      metaDescription:
        "Vlož text, vyber si hlas a stiahni si nahrávku. Prirodzene znejúce hlasy vo viacerých jazykoch ponúka niekoľko poskytovateľov. Platíš za výsledok.",
      description: "Vyber si hlas, ktorý prečíta tvoj text.",
      keywords: "prevod textu na reč, hlas AI, TTS",
    },
    transcribe: {
      label: "Prepis",
      tab: "Prepis",
      pitch:
        "Nahraj zvuk a získaj prehľadný prepis. Môžeš si ho stiahnuť ako súbor.",
      title: "Prepísať nahrávku",
      metaTitle: "AI prepis audia na text online | {{appName}}",
      metaDescription:
        "Nahraj zvuk a prepíš reč na čistý text na stiahnutie v desiatkach jazykov. Porovnaj modely Whisper a Deepgram online a plať iba za hotový výsledok.",
      description: "Premeň nahrávku na prepis a stiahni si ho.",
      keywords:
        "prepis reči, automatický prepis pomocou AI, prevod zvuku na text",
    },
  },
  answer: {
    faqTitle: "Časté otázky",
    table: {
      colModel: "Model",
      colTier: "Úroveň filtra",
      colInput: "Vstup",
      colCost: "Cena",
      imageRequired: "Vyžaduje obrázok",
      textOrImage: "Textové zadanie",
    },
    links: {
      abliterated: "Abliterované modely online: vyskúšaj ich v prehliadači",
      noSignUp: "AI čet bez cenzúry a bez registrácie: kredity hostí",
      api: "AI API bez cenzúry: kompatibilné s OpenAI a Anthropic",
      faq: "FAQ o AI bez cenzúry: priame odpovede",
    },
    image: {
      heading: "Generátor obrázkov AI bez cenzúry: modely, úrovne a ceny",
      lead: "{{appName}} má obrazové modely bez cenzúry ({{uncensoredCount}}) popri otvorených a bežných, spolu {{modelCount}} modelov, od {{uncensoredPrice}} za obrázok bez cenzúry. Bez rozmazania. Začni ako hosť s {{guestCredits}} kreditmi zadarmo mesačne, bez registrácie, alebo používaj tie isté modely cez obrázkové API /v1 s akýmkoľvek plánom od {{subPrice}} mesačne. Čet na tom istom zostatku ponúka abliterované modely a UncensoredLM, trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete.",
      tableTitle:
        "Porovnanie všetkých {{modelCount}} dostupných obrazových modelov",
      guideLink:
        "Kompletný sprievodca: generátor obrázkov AI bez cenzúry a výber modelu podľa úlohy",
      faq: {
        uncensored: {
          q: "Ktoré obrazové modely sú naozaj bez cenzúry?",
          a: "Tie, ktoré sú v tabuľke vyššie označené ako bez cenzúry ({{uncensoredCount}}). Najlacnejší je {{uncensoredName}}: {{uncensoredPrice}} za obrázok. Odomkneš ich jednorazovým potvrdením 18+.",
        },
        free: {
          q: "Môžem používať generátor obrázkov bez cenzúry bez registrácie?",
          a: "Áno. Hostia dostávajú každý mesiac {{guestCredits}} kreditov zadarmo, bez účtu. S bezplatným účtom je to až {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}.",
        },
        api: {
          q: "Sú tieto obrazové modely dostupné cez API?",
          a: "Áno. Tie isté obrazové modely bežia na našich koncových bodoch /v1/images/generations a /v1/images/edits kompatibilných s OpenAI. Kľúče API odomkne akýkoľvek nákup, plány od {{subPrice}} mesačne.",
        },
      },
    },
    video: {
      heading: "Je tu generátor videa AI bez cenzúry?",
      lead: "Áno, pokiaľ ide o nahotu a zmyselné scény. Seedance 2.5 Uncensored a jeho rýchlejšia verzia Flash ukážu to, čo bežné video modely odmietnu, po jednorazovom potvrdení, že máte 18 rokov. Explicitný sex stále vychádza zjemnený. Všetky ostatné video modely bežia za filtrami svojich vývojárov a poskytovateľov. Video stojí od {{cheapestPrice}} za sekundu s {{cheapestName}}, bez nášho vodoznaku. Na úplne explicitný obsah z rovnakého zostatku použite obrázkové modely bez cenzúry alebo chat bez cenzúry: abliterované modely a UncensoredLM, trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete.",
      tableTitle: "Porovnanie všetkých {{modelCount}} dostupných video modelov",
      guideLink:
        "Kompletné porovnanie generátorov videa AI: dĺžka klipu, zvuk a snímky",
      faq: {
        uncensored: {
          q: "Je na {{appName}} necenzurovaný generátor videa AI?",
          a: "Áno. Seedance 2.5 Uncensored a Seedance 2.5 Flash Uncensored ukážu nahotu a zmyselné scény po jednorazovom potvrdení, že máte 18 rokov. Explicitný sex vychádza zjemnený. Každý iný video model beží za filtrami svojho poskytovateľa a odmietnuté úlohy nič nestoja.",
        },
        free: {
          q: "Môžem vyskúšať generovanie videa AI bez účtu?",
          a: "Áno. Hostia majú {{guestCredits}} kreditov zadarmo mesačne, s bezplatným účtom {{freeCredits}}, s newsletterom {{maxCredits}}. Najlacnejší model je teraz {{cheapestName}}: {{cheapestCredits}} kreditov za sekundu.",
        },
        api: {
          q: "Môžem generovať videá cez API?",
          a: "Áno. Tie isté video modely bežia asynchrónne cez POST /v1/videos a platíš ich z rovnakého zostatku. Kľúče API odomkne akýkoľvek nákup, plány od {{subPrice}} mesačne.",
        },
      },
    },
  },
};
