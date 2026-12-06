import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Najlepšia AI bez cenzúry 2026: čet, obrázky aj video",
    description:
      "Najlepšia AI bez cenzúry na každú úlohu: čet, kód, roleplay, obrázky aj video. Výber zo živého katalógu s reálnymi cenami. Vyskúšaj zadarmo, bez účtu.",
    category: "AI bez cenzúry",
    imageAlt: "Najlepšie AI modely bez cenzúry, jeden na každú úlohu",
    keywords:
      "najlepšia AI bez cenzúry, najlepšia AI bez cenzúry 2026, top AI bez cenzúry, najlepší AI čet bez cenzúry, najlepší generátor obrázkov bez cenzúry, najlepší AI model bez cenzúry, AI nástroje bez cenzúry, najlepšia NSFW AI, best uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "AI bez cenzúry",
    readTime: "7 min čítania",
    title: "Najlepšia AI bez cenzúry podľa toho, čo tvoríš",
    subtitle:
      "Čet, kód, príbehy, obrázky, video: na každé jeden model so živými cenami. Všetko v jednom účte, {{guestCredits}} bezplatných kreditov mesačne.",
  },
  intro: {
    lead: "Najlepšia AI bez cenzúry závisí od toho, čo tvoríš: {{reasoningModel}} na ťažké otázky, {{everydayModel}} na bežný čet, {{fictionModel}} na roleplay a príbehy, {{imageModel}} na obrázky. Všetky bežia na {{appName}} v jednom účte, na začiatok s {{guestCredits}} bezplatnými kreditmi mesačne a bez registrácie.",
    p2: "Za týmto výberom stoja dva druhy modelov bez cenzúry. Abliterované modely sú bežné modely mierne upravené tak, aby sa nevykrúcali. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto má opačné politické názory.",
  },
  quick: {
    title: "Najlepšia AI bez cenzúry podľa úlohy",
    colJob: "Úloha",
    colPick: "Voľba",
    colPrice: "Cena",
    colOpen: "Otvoriť",
    open: "Použi {{model}}",
    perMessage: "{{price}} / správa",
    perImage: "{{price}} / obrázok",
    perClip: "{{price}} / klip {{seconds}} s",
    jobs: {
      reasoning: "Ťažké otázky, analýza",
      everyday: "Bežný čet",
      coding: "Kód a bezpečnosť",
      fiction: "Roleplay a temná fikcia",
      viewpoint: "Opačné politické názory",
      image: "Obrázky z textu",
      edit: "Úprava tvojich fotiek",
      video: "Video",
    },
  },
  method: {
    title: "Ako sme vyberali",
    intro: "Tri kontroly. Žiadne vymyslené skóre z benchmarkov.",
    tier: "Odpovie? Modely na čet a obrázky sú z našej úrovne bez cenzúry: zadanie spracujú, namiesto toho aby ho odmietli.",
    base: "Je základ silný? Abliterovaný vlajkový model si zachová inteligenciu svojho laboratória. Malý fine-tune za štýl časť z nej obetuje.",
    price:
      "Koľko to stojí? Ceny čítame naživo z nášho katalógu: za správu pri čete, za obrázok alebo klip pri médiách, vrátane našej marže.",
    callout:
      "Chceš dôkaz, že model odpovie? Index odmietnutí pošle rovnaké otázky všetkým modelom a spočíta, kto odmietne.",
    refusalLink: "Index odmietnutí: ktorá AI na čo odpovie",
  },
  chat: {
    title: "Najlepšia AI bez cenzúry na čet",
    intro:
      "Textové modely vedľa seba. Prepínaj medzi nimi v tom istom čete, história ide s tebou.",
    colModel: "Model",
    colStrengths: "Silné stránky",
    colContext: "Kontext",
    colPrice: "Za správu",
    colChat: "Vyskúšaj",
    chatLink: "Četuj s {{model}}",
    viewpoint:
      "Pri politike a histórii polož tú istú otázku modelom {{viewpointModel}} a {{reasoningModel}}. Trénovali sa na iných zdrojoch a práve rozdiel medzi ich odpoveďami ti povie najviac.",
    llmLink: "Celý rebríček: najlepší LLM bez cenzúry na každú úlohu",
    kindsLink: "Abliterovaný vs. bez cenzúry: čo tie označenia znamenajú",
  },
  images: {
    title: "Najlepšia AI bez cenzúry na obrázky a video",
    intro:
      "Obrazové modely v úrovni bez cenzúry: {{uncensoredImageCount}}, s cenou za obrázok. Niektoré tvoria z promptu, iné upravia fotku, ktorú nahráš.",
    colModel: "Model",
    colDoes: "Čo robí",
    colPrice: "Za obrázok",
    colOpen: "Otvoriť",
    creates: "Tvorí obrázky z textu",
    edits: "Upraví nahraný obrázok",
    videoUncensored:
      "Video: {{videoModel}} patrí do úrovne bez cenzúry, za {{videoPrice}} za klip dlhý {{videoSeconds}} s.",
    videoOpen:
      "Video: žiadny video model tu zatiaľ nepatrí do úrovne bez cenzúry. Najmenej filtrovaná je otvorená úroveň; {{videoModel}} stojí {{videoPrice}} za klip dlhý {{videoSeconds}} s. My žiadny filter nepridávame, moderácia poskytovateľa však môže explicitné prompty odmietnuť.",
    generatorLink: "Generátor obrázkov bez cenzúry: všetky modely a ceny",
    lustifyLink: "Lustify v8: prompty, limity, cena",
    videoLink: "Porovnanie AI generátorov videa",
  },
  platform: {
    title: "Najlepšia platforma s AI bez cenzúry: jedna appka alebo viac?",
    intro: "Výber modelu je polovica rozhodnutia. Druhá polovica je, kde beží.",
    one: "Jedna appka s výberom modelov: {{appName}} dáva {{modelCount}} modelov, z toho {{uncensored}} bez cenzúry, do jedného četu s jedným zostatkom kreditov. Meníš model, nie účet.",
    single:
      "Služby s jedným modelom: jeden vlastný model, často lacný. Keď odmietne alebo sa pomýli, druhý názor v tom istom okne nedostaneš.",
    local:
      "Lokálne appky: úplné súkromie a žiadna cena za správu, ale na domácu grafickú kartu sa zmestia len malé modely.",
    compareLink: "Porovnanie platforiem s AI bez cenzúry",
    alternativesLink: "Alternatívy s AI bez cenzúry, služba po službe",
    restrictionsLink: "AI bez obmedzení: čo naozaj zmizne",
  },
  faq: {
    title: "Časté otázky",
    best: {
      q: "Ktorá AI bez cenzúry je celkovo najlepšia?",
      a: "Na ťažké otázky {{reasoningModel}}: vlajkový model s odstráneným odmietaním. Na lacný bežný čet {{everydayModel}}. Na obrázky {{imageModel}}. Na {{appName}} majú všetky jeden účet a jeden zostatok.",
    },
    free: {
      q: "Ktorá AI bez cenzúry zadarmo je najlepšia?",
      a: "{{appName}} dáva {{guestCredits}} bezplatných kreditov mesačne bez účtu a {{freeCredits}} s bezplatným účtom, na všetky modely vrátane tých bez cenzúry. Modely bez cenzúry chcú jednorazové potvrdenie 18+.",
    },
    images: {
      q: "Ktorý generátor obrázkov bez cenzúry je najlepší?",
      a: "Na obrázky z promptu {{imageModel}}, za {{imagePrice}} za obrázok. Ak chceš zmeniť fotku, ktorú už máš, použi model na úpravy, napríklad {{editModel}}.",
    },
    video: {
      q: "Existuje AI generátor videa bez cenzúry?",
      a: "Áno: {{videoModel}} patrí do úrovne bez cenzúry a stojí {{videoPrice}} za klip dlhý {{videoSeconds}} s.",
      aOpen:
        "V našej úrovni bez cenzúry zatiaľ nie. {{videoModel}} v otvorenej úrovni stojí {{videoPrice}} za klip dlhý {{videoSeconds}} s. My žiadny filter nepridávame, moderácia poskytovateľa však môže explicitné prompty odmietnuť a odmietnutá úloha nestojí nič.",
    },
    api: {
      q: "Môžem tieto modely používať cez API?",
      a: "Áno. Akýkoľvek nákup ti odomkne API kľúče a textové modely odpovedajú cez endpointy kompatibilné s OpenAI a Anthropic.",
    },
    private: {
      q: "Kto vidí, na čo sa pýtam?",
      a: "Inkognito čety sa ukladajú v tvojom prehliadači, nie v účte. Poskytovateľ modelu prompt aj tak spracuje, aby mohol odpovedať, ako pri každej hostovanej AI.",
    },
    hubLink: "AI čet bez cenzúry: modely, ceny, začiatok",
    freeLink: "AI bez cenzúry zadarmo: preverené bezplatné plány",
    apiLink: "API pre LLM bez cenzúry: ID modelov a kód",
  },
  cta: {
    title: "Vyskúšaj si ich sám",
    subtitle:
      "{{guestCredits}} bezplatných kreditov mesačne, žiadny účet. Jedno potvrdenie 18+ a máš všetky modely bez cenzúry.",
    start: "Začni čet bez cenzúry",
    image: "Vytvor obrázok",
  },
};
