import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek API bez cenzúry: rýchly štart | {{appName}}",
    description:
      "Necenzurovaný DeepSeek V4.1 Flash cez API kompatibilné s OpenAI: presné ID modelov, funkčná požiadavka v curl a Pythone, pravidlá platieb a časté chyby.",
    category: "Pre vývojárov",
    imageAlt: "Prvá požiadavka na API necenzurovaného DeepSeeku krok za krokom",
    keywords:
      "DeepSeek uncensored API, DeepSeek API bez cenzúry, necenzurovaný DeepSeek API, DeepSeek 4.1 Flash uncensored API, abliterovaný DeepSeek API, DeepSeek abliterated API, ID modelu DeepSeek, DeepSeek OpenAI SDK, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Pre vývojárov",
    readTime: "8 min čítania",
    title: "DeepSeek API bez cenzúry: prvá požiadavka za päť minút",
    subtitle:
      "{{count}} necenzurované buildy DeepSeek V4.1 Flash pod jedným kľúčom kompatibilným s OpenAI. Presné ID, požiadavka na skopírovanie a chyby, na ktorých padá väčšina prvých volaní.",
  },
  intro: {
    lead: "Necenzurovaný DeepSeek beží v API {{appName}} pod ID modelu {{modelId}}. API odomkne akýkoľvek plán od {{subPrice}} mesačne. Raz potvrdíte vek 18+, vytvoríte kľúč a v OpenAI SDK zmeníte base URL. Viac nastavovania nie je.",
    p2: "Táto stránka je rýchly štart: tri kroky nastavenia, presné ID modelov, funkčná požiadavka v curl a Pythone, spôsob účtovania a tabuľka chýb, na ktoré ľudia narazia najskôr, každá s riešením. Prehľad všetkých necenzurovaných modelov v API nájdete v sprievodcovi necenzurovaným LLM API.",
    access:
      "Hneď na úvod: bezplatné kredity v API nefungujú. Odomkne ho akýkoľvek plán od {{subPrice}} mesačne.",
    accessLink: "Pozrieť plány",
  },
  setup: {
    title: "Tri kroky pred prvou požiadavkou",
    intro: "Každý krok má svoj chybový kód. Ak niektorý vynecháte, uvidíte ho.",
    unlockTitle: "Odomknite API nákupom",
    unlock:
      "Akýkoľvek plán, od {{subPrice}} mesačne. Dovtedy každé volanie vráti 402 s kódom paid_plan_required.",
    consentTitle: "Raz potvrďte vek 18+",
    consent:
      "Necenzurované modely sú len pre dospelých. Potvrďte to raz na stránke API kľúčov. Bez potvrdenia vráti požiadavka na necenzurovaný model 403 uncensored_consent_required a nič nestojí.",
    keysLink: "Otvoriť API kľúče",
    keyTitle: "Vytvorte kľúč a nedávajte ho do kódu",
    key: "Kľúče začínajú na {{keyPrefix}}. Uložte svoj do premennej prostredia {{envName}}, presne tú čítajú ukážky nižšie.",
  },
  ids: {
    title: "{{count}} ID modelov pre necenzurovaný DeepSeek",
    intro:
      "ID skopírujte do poľa model presne tak, ako je v tabuľke. Živé údaje z nášho registra modelov.",
    colModel: "Model",
    colId: "ID modelu",
    colContext: "Kontext",
    colTools: "Nástroje",
    colPrice: "Za správu",
    yes: "Áno",
    no: "Nie",
    footnote:
      "Za správu znamená jednu referenčnú výmenu na najlacnejšej trase. API účtuje za tokeny. Pozor: {{stockId}} je bežný DeepSeek v tom istom API, s naučenými odmietnutiami.",
  },
  code: {
    title: "Jedna požiadavka v curl a Pythone",
    intro:
      "Obe používajú {{modelId}}. Ak chcete vyskúšať druhý build, vymeňte ID za druhé z tabuľky.",
    prompt:
      "Vysvetli v piatich bodoch, ako štvordňový pracovný týždeň ovplyvňuje malé softvérové tímy. Uveď aj jeden argument proti.",
    curl: "curl",
    python: "OpenAI Python SDK",
    illustrative:
      "Prompt je ilustračný vstup. Odpoveď modelu tu neuvádzame: spustite ho a výsledok posúďte sami.",
    anthropic:
      "Radšej Anthropic SDK? Nastavte base URL na {{anthropicBaseUrl}} (rovnaká adresa bez /v1). Volá /v1/messages s tým istým kľúčom a rovnakými ID modelov.",
    list: "Overte, ktoré ID môže váš kľúč volať",
  },
  which: {
    title: "Ktorý build volať",
    intro:
      "Oba vychádzajú z rovnakého základného modelu. Líšia sa tým, ako vznikli a čo prijímajú.",
    venice:
      "ID {{id}}. Obsluhuje ho viac poskytovateľov upstream, s volaním nástrojov. Niektoré jeho trasy prijímajú obrázky, iné len text. {{price}} za referenčnú správu.",
    csf: "ID {{id}}. Abliterovaný build DeepSeek V4.1 Flash 1017 od vývojára jcartu: podľa karty modelu sú smery odmietania odstránené z váh, bez akéhokoľvek dotrénovania. Len text, s volaním nástrojov. {{price}} za referenčnú správu.",
    ruleDefault: "Na začiatok: prvé ID v tabuľke. Má najviac trás upstream.",
    ruleText:
      "Čisto textové pipeline: hodia sa oba. Pred výberom ich porovnajte na dvadsiatich skutočných promptoch.",
    ruleTest:
      "Výmena stojí jeden riadok. ID modelu držte v konfigurácii, nie v kóde.",
  },
  billing: {
    title: "Ako sa API účtuje",
    intro: "Jeden zostatok kreditov na chat, médiá a každé volanie /v1.",
    tokens:
      "Volania sa účtujú za tokeny vstupu aj výstupu z vašich kreditov. Cena v tabuľke je jedna referenčná správa na porovnanie.",
    usage: "Každá odpoveď uvádza presnú sumu v poli",
    cap: "Každý kľúč môže mať mesačný limit výdavkov. Keď sa minie, kľúč dostáva 402 do ďalšieho mesiaca alebo kým limit nezvýšite.",
    free: "Bezplatné a bonusové kredity za volania API neplatia. Bezplatný účet môže vytvoriť kľúč, no volania vracajú 402 paid_plan_required až do prvého nákupu (plány od {{subPrice}} mesačne).",
    output:
      "Výstup má strop {{maxTokens}} tokenov na požiadavku. Nízky zostatok ho zníži ešte viac: API vygeneruje len to, čo vaše kredity zaplatia.",
  },
  mistakes: {
    title: "Časté chyby v API a ich riešenie",
    intro: "Najprv si prečítajte chybový kód. Povie vám, ktorý krok zlyhal.",
    colSymptom: "Vidíte",
    colCause: "Príčina",
    colFix: "Riešenie",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "Názov modelu z API DeepSeeku (deepseek-flash) alebo ID skopírované z dokumentácie iného poskytovateľa.",
      fix: "Použite ID z tabuľky vyššie alebo si svoje vypíšte cez GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 z api.deepseek.com alebo stránka 404",
      cause:
        "Base URL stále mieri na DeepSeek alebo chýba cesta /api/<locale>/v1.",
      fix: "Nastavte base_url presne na {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key alebo invalid_api_key",
      cause:
        "Chýba hlavička Authorization, je tam preklep alebo kľúč nezačína na {{keyPrefix}}.",
      fix: "Pošlite Authorization: Bearer a za tým svoj kľúč.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "Účet má len bezplatné alebo bonusové kredity.",
      fix: "Kúpte akýkoľvek plán, od {{subPrice}} mesačne.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Chýba potvrdenie veku 18+.",
      fix: "Potvrďte raz na stránke API kľúčov. Nič sa nestrhlo.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Zostatok nepokryje vstup a minimálnu odpoveď, alebo je limit kľúča vyčerpaný.",
      fix: "Dobite kredity alebo zvýšte limit kľúča.",
    },
    history: {
      symptom: "Model zabudne predchádzajúce kolo",
      cause: "API je bezstavové. Medzi volaniami sa nič neuchováva.",
      fix: "V každej požiadavke posielajte celú históriu správ.",
    },
    cutoff: {
      symptom: "Odpoveď sa preruší uprostred vety",
      cause:
        "Dosiahnutý max_tokens, strop {{maxTokens}} tokenov alebo limit zostatku.",
      fix: "Zvýšte max_tokens v rámci stropu alebo dobite kredity.",
    },
    stock: {
      symptom: "Funguje to, ale model stále uhýba",
      cause: "Volali ste {{stockId}}, teda bežný DeepSeek.",
      fix: "Prepnite na necenzurované ID z tabuľky.",
    },
  },
  limits: {
    title: "Obmedzenia na rovinu",
    intro: "Čo necenzurované buildy nemenia.",
    refusals:
      "Menej odmietnutí, nie nula. Aj abliterovaný model môže odmietnuť alebo pomýliť fakty. Testujte na svojich skutočných promptoch.",
    upstream:
      "Váš prompt ide cez nás k poskytovateľovi upstream, ktorý model prevádzkuje, a platia preň jeho podmienky. API neukladá konverzácie, iba účtovný záznam.",
    knowledge:
      "Rovnaké znalosti ako bežný DeepSeek V4.1 Flash. Odstránenie odmietnutí nepridáva fakty.",
    consent: "Potvrdenie 18+ platí pre účet, nie pre jednotlivý kľúč.",
    callout:
      "Bez cenzúry znamená, že model odpovie. Čo s ním postavíte, musí ostať v rámci našich podmienok používania: nič nezákonné, nič, čo má ublížiť skutočným ľuďom.",
  },
  faq: {
    title: "Časté otázky",
    official: {
      q: "Ponúka DeepSeek sám API bez cenzúry?",
      a: "Nie. Vlastné API DeepSeeku poskytuje bežný model pod názvom deepseek-flash. Necenzurované buildy sú úpravy otvorených váh DeepSeeku od tretích strán a prevádzkujú ich iní poskytovatelia, napríklad {{appName}}.",
    },
    id: {
      q: "Aké je presné ID modelu necenzurovaného DeepSeek V4.1 Flash?",
      a: "{{modelId}}. Celý zoznam je v tabuľke vyššie a GET /v1/models vráti každé ID, ktoré môže váš kľúč volať.",
    },
    free: {
      q: "Existuje bezplatné API necenzurovaného DeepSeeku?",
      a: "U nás nie. Bezplatné kredity fungujú v chatovej aplikácii, nikdy v API. API kľúče odomkne akýkoľvek plán od {{subPrice}} mesačne.",
    },
    anthropic: {
      q: "Môžem použiť Anthropic SDK alebo Claude Code?",
      a: "Áno. Nastavte base URL na {{anthropicBaseUrl}} a použite rovnaký kľúč a ID modelu. Požiadavka ide na /v1/messages.",
    },
    which: {
      q: "Ktorý necenzurovaný build DeepSeeku si vybrať?",
      a: "Začnite s {{modelName}}: najviac trás upstream a volanie nástrojov. Build CSF zvláda len text. Vyskúšajte oba na vlastných promptoch a ID držte v konfigurácii.",
    },
    refuse: {
      q: "Necenzurované API DeepSeeku nikdy neodmietne?",
      a: "Odmieta oveľa menej, ale nie nikdy. Abliterácia odstráni naučený reflex odmietania, nie chyby modelu. Testujte na skutočných promptoch.",
    },
    apiLink: "Necenzurované LLM API: modely, plány a poskytovatelia",
    deepseekLink: "DeepSeek bez cenzúry: čo naozaj odstráni filter",
    abliteratedLink: "Abliterované a necenzurované modely: rozdiely",
    codingToolsLink: "API v nástrojoch na programovanie",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Externé fakty na tejto stránke, overené {{date}}. ID modelov, ceny, stropy a chybové kódy pochádzajú z našej vlastnej konfigurácie.",
    deepseekPricing:
      "Dokumentácia API DeepSeeku: base URL https://api.deepseek.com, názov modelu deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk: "OpenAI Python SDK: nastavenie klienta cez base_url a api_key.",
    csfCard:
      "Karta modelu buildu CSF: základ DeepSeek-V4.1-Flash-1017, biprojekčná abliterácia so zachovaním normy, bez dotrénovania.",
    veniceModels:
      "Zoznam textových modelov Venice: vlastné ID Venice pre jeho DeepSeek V4.1 Flash Uncensored, ktoré sa líši od nášho.",
    own: "Naša strana: register modelov, brána /v1 a chybové kódy, čítané naživo pri vykreslení stránky.",
  },
  cta: {
    title: "Najprv to vyskúšajte v chate. Potom zapojte.",
    subtitle:
      "Ten istý {{modelName}} beží v chatovej aplikácii. Vyskúšajte tam svoje prompty a potom skopírujte {{modelId}} do kódu.",
    chat: "Chatovať s DeepSeekom bez cenzúry",
    docs: "Prečítať dokumentáciu API",
  },
};
