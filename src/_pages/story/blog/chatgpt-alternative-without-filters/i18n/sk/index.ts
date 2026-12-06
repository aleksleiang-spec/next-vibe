import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatíva k ChatGPT bez cenzúry, čo odpovie | {{appName}}",
    description:
      "Alternatíva k ChatGPT bez cenzúry: modely bez cenzúry vedľa GPT v jednom čete. Na čo odpovedia, keď GPT odmietne, ako si stoja, kredity zadarmo.",
    category: "Príručka",
    imageAlt: "{{appName}}: alternatívy k ChatGPT bez obmedzení",
    keywords:
      "alternatíva k ChatGPT bez cenzúry, alternatívy k ChatGPT bez cenzúry, necenzurovaná alternatíva k ChatGPT, alternatíva k ChatGPT bez obmedzení, alternatíva k ChatGPT, ChatGPT bez filtrov, ChatGPT bez obmedzení, AI čet bez cenzúry, AI bez cenzúry, UncensoredLM, AI bez cenzúry pre politiku, {{appName}}, Claude, GPT, Gemini, DeepSeek, Venice",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Príručka",
    readTime: "Čítanie na 7 minút",
    title:
      "Alternatíva k ChatGPT bez cenzúry: modely, ktoré odpovedia, keď GPT odmietne",
    subtitle:
      "GPT si ochranné opatrenia nesie všade. Modely bez cenzúry odpovedia v tom istom čete. Porovnaj bežné, otvorené a necenzurované modely na {{appName}} aj ich ceny.",
  },
  intro: {
    lead: "Alternatíva k ChatGPT bez cenzúry, ktorá funguje, je iný model v rovnakom type četu: na {{appName}} je vedľa GPT {{uncensored}} modelov bez cenzúry a prepneš jedným klikom. Samotné GPT si ochranné opatrenia OpenAI ponecháva v aplikácii, cez API aj na {{appName}} a jailbreakové prompty po ďalšej aktualizácii prestanú fungovať.",
    p2: "Na {{appName}} môžeš vyberať z četovacích modelov ({{modelCount}}) v troch kategóriách obsahu. Všetky čerpajú z jedného zostatku.",
  },
  exists: {
    title: "Prečo si GPT ponecháva ochranné opatrenia všade",
    p1: "ChatGPT používa ochranné opatrenia OpenAI. Keď na {{appName}} vyberieš GPT, stále dostaneš model GPT s filtrami poskytovateľa.",
    p2: "Ak chceš vyskúšať menej obmedzený čet, vyber na {{appName}} iný model z kategórie bez cenzúry. Môžeš začať v prehliadači ako hosť.",
  },
  versus: {
    title: "ChatGPT vs. alternatíva bez cenzúry",
    intro: "Čo sa naozaj zmení, keď prepneš model, nie aplikáciu.",
    colTopic: "Čo sa mení",
    colChatgpt: "ChatGPT",
    colUs: "Modely bez cenzúry na {{appName}}",
    rows: {
      rules: {
        topic: "Kto rozhoduje, na čo model odpovie",
        chatgpt: "Pravidlá používania a ochranné opatrenia OpenAI.",
        us: "V úrovni bez cenzúry žiadna vrstva odmietania ani filter navyše.",
      },
      models: {
        topic: "Výber modelov",
        chatgpt: "Modely GPT od OpenAI.",
        us: "Modely spolu: {{modelCount}}, z toho bez cenzúry: {{uncensored}}, vrátane GPT.",
      },
      viewpoint: {
        topic: "Iný pohľad na svet",
        chatgpt: "Tréningové dáta a ladenie jedného laboratória.",
        us: "UncensoredLM, model s opačnými politickými názormi, vedľa abliterovaných modelov.",
      },
      switch: {
        topic: "Prepnutie uprostred četu",
        chatgpt: "Medzi verziami GPT.",
        us: "Na ďalšiu správu ľubovoľný model, história ide s tebou.",
      },
      api: {
        topic: "API",
        chatgpt: "OpenAI API, rovnaké ochranné opatrenia.",
        us: "Endpointy kompatibilné s OpenAI a Anthropic, kľúče s akýmkoľvek nákupom.",
      },
    },
    restrictionsLink: "AI bez obmedzení: čo zmizne a čo zostane",
  },
  tiers: {
    title: "Čo v skutočnosti znamená „bez cenzúry“?",
    intro: "Každý model má jednu z troch úrovní filtrov.",
    mainstream:
      "Bežné modely ({{count}}). Platia ochranné opatrenia poskytovateľa.",
    open: "Otvorené modely ({{count}}). Odmietanie závisí od modelu.",
    uncensored:
      "Modely bez cenzúry ({{count}}). Do tejto skupiny patria podľa toho, ako reagujú na citlivé témy.",
    vendorRefusals:
      "Keď na {{appName}} prepneš model, odpovie iný model. Jeho vlastné ochranné opatrenia stále platia.",
    twoKinds:
      "Niektoré modely bez cenzúry odmietajú menej vďaka abliterácii alebo doladeniu. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných v hlavnom prúde internetu, a preto má protichodné politické názory. Jeho faktické tvrdenia porovnaj so svojimi zdrojmi.",
    modelsLink: "Prehliadať modely podľa úrovne filtrov",
  },
  switch: {
    title: "Môžem zmeniť model uprostred četu?",
    intro: "Áno. Pre ďalšiu správu môžeš zvoliť iný model.",
    p1: "Zmeň model v existujúcej konverzácii a pokračuj v nej. Nový model využije len tú časť histórie, ktorá sa zmestí do jeho kontextového okna.",
    p2: "V jednom čete môžeš s jedným modelom napísať návrh a požiadať iný model o úpravu.",
    caveat:
      "Každý model uplatní vlastné ochranné opatrenia na návrh aj ďalšiu požiadavku.",
  },
  picks: {
    title: "Ktorý model použiť namiesto ChatGPT?",
    intro:
      "Začni tým, čo potrebuješ urobiť. Názov modelu otvorí stránku s cenou a parametrami.",
    builtUncensored: {
      title: "Politika a uhly pohľadu",
      body: "UncensoredLM môže ponúknuť iný pohľad na politické aj kontroverzné témy. Faktické tvrdenia si over vo svojich zdrojoch.",
    },
    everyday: {
      title: "Každodenná práca",
      body: "Vyskúšaj tieto bežné modely na písanie, programovanie a analýzu.",
    },
    open: {
      title: "Otvorené modely na programovanie a uvažovanie",
      body: "Vyskúšaj tieto otvorené modely na programovanie a uvažovanie. Porovnaj, ako zvládnu rovnaké zadanie.",
    },
    unfiltered: {
      title: "Modely bez cenzúry na analýzu",
      body: "Vyskúšaj tieto modely na analýzu, kód alebo dlhšie texty. Aj ony môžu zadanie odmietnuť.",
    },
    fiction: {
      title: "Hranie rolí a temná fikcia",
      body: "Pri dlhšom príbehu porovnaj veľkosť kontextových okien a skontroluj, či model prijíma obrázky.",
    },
    cheap: {
      title: "Lacnejšie modely",
      body: "Pozri si odhadovanú cenu na stránke modelu. Dlhšie vstupy a výstupy môžu spotrebovať viac kreditov.",
    },
    compare:
      "Porovnaj dostupné dvojice podľa ceny, kontextového okna a možností.",
    compareLink: "Porovnať {{a}} a {{b}}",
    guideLink: "Prečítať príručku ku všetkým modelom bez cenzúry",
  },
  privacy: {
    title: "Je čet s AI bez cenzúry súkromný?",
    intro: "Záleží na priečinku. Takto fungujú jednotlivé možnosti.",
    incognito:
      "Čety v režime inkognito zostávajú v miestnom úložisku prehliadača. Konverzácia sa neukladá na naše servery. Vygenerované médiá dočasne ukladáme z technických dôvodov. Vymazaním údajov prehliadača stratíš históriu.",
    transit:
      "Každá správa aj tak prejde naším serverom k poskytovateľovi modelu, ktorý pripraví odpoveď. Tak funguje hostovaná AI. Spotrebu kreditov zaznamenávame kvôli účtovaniu.",
    memory:
      "V režime inkognito je pamäť vypnutá. Na trvalú pamäť potrebuješ bezplatný účet a súkromný priečinok.",
    private:
      "Súkromné čety sa ukladajú na server a vidíš ich len vo svojom účte. Otvoríš ich na každom zariadení, kde sa prihlásiš.",
    callout:
      "Stručne: história z režimu inkognito sa na našich serveroch neukladá. Správy však dostáva model, ktorý na ne odpovedá.",
  },
  pricing: {
    title: "Koľko to stojí?",
    intro: "Za modely platíš kreditmi z jedného zostatku.",
    free: "Mesačne zdarma: {{guestCredits}} kr. bez účtu, {{freeCredits}} kr. s bezplatným účtom alebo {{maxCredits}} kr. s účtom a odberom noviniek. Stačí na vyskúšanie viacerých modelov s vlastnými zadaniami.",
    sub: "Štyri mesačné plány. Najnižší ponúka {{subCredits}} kr. za {{subPrice}}.",
    pack: "Balíky pre predplatiteľov: {{packCredits}} kr. za {{packPrice}}. Platnosť balíkov nekončí. Momentálne platíš {{payment}}.",
    oneBalance:
      "Rovnaký zostatok pokrýva tvorbu obrázkov, videa a hudby, hlasový vstup a výstup aj vyhľadávanie na webe.",
    metered:
      "Cena za správu v kreditoch závisí od modelu. Modely Flash stoja zlomok ceny špičkového modelu. Cenu nájdeš na stránke každého modelu.",
    link: "Pozrieť si predplatné a balíky kreditov",
  },
  chatgptBetter: {
    title: "Kedy je lepšou voľbou ChatGPT?",
    intro: "V týchto prípadoch.",
    oneVendor:
      "Používaš len modely OpenAI a nenarážaš na odmietnutia. Jeden poskytovateľ, aplikácia a predplatné sú jednoduchšie.",
    flatRate:
      "Chceš pevnú cenu bez počítania nákladov za správu. U nás sa spotreba účtuje v kreditoch a každodenné používanie špičkových modelov môže byť drahé.",
    firstFeatures:
      "Chceš nové funkcie od laboratória hneď v deň vydania. Laboratóriá ich často najprv sprístupnia vo vlastných aplikáciách.",
    wantFilter:
      "Chceš obsahový filter. Detský účet alebo pracovisko s prísnymi pravidlami potrebuje ochranné opatrenia. Aj tu môžeš zostať pri bežných modeloch, no pevne obmedzený produkt môže vyhovovať lepšie.",
  },
  limits: {
    title: "Aké sú nevýhody?",
    intro: "AI bez cenzúry má aj svoje nevýhody. Zváž ich pred prechodom.",
    smaller:
      "Väčšina modelov bez cenzúry je menšia než špičkové modely. Viaceré sú určené na čet a fikciu, preto sú slabšie pri ťažkej analýze. UncensoredLM je určený na priame odpovede a pri programovaní je slabší. Špičkové bežné modely sú stále vhodnejšie na najťažšie uvažovanie a dlhé programátorské úlohy.",
    tools:
      "Nie každý model bez cenzúry volá nástroje. Ak potrebuješ vyhľadávanie na webe alebo iné nástroje, skontroluj stránku modelu.",
    vendor:
      "Bežné modely si zachovávajú ochranné opatrenia poskytovateľov. Zadanie môže odmietnuť aj model bez cenzúry.",
    responsibility:
      "Dôležité tvrdenia si over a zváž následky, skôr než odpoveď zdieľaš alebo podľa nej konáš.",
  },
  faq: {
    filters: {
      q: "Môžem v alternatíve k ChatGPT vypnúť ochranné opatrenia GPT?",
      a: "Model GPT si na {{appName}} zachováva ochranné opatrenia poskytovateľa. Model bez cenzúry má vlastné pravidlá. Keď ho vyberieš, odpovie iný model.",
    },
    title: "Časté otázky",
    free: {
      q: "Je {{appName}} zadarmo?",
      a: "Bez účtu {{guestCredits}} kr. zdarma mesačne. S bezplatným účtom {{freeCredits}} kr. S účtom a odberom noviniek {{maxCredits}} kr. Na ďalšie používanie je predplatné od {{subPrice}} mesačne.",
    },
    account: {
      q: "Potrebujem účet?",
      a: "Čet v režime inkognito funguje bez účtu. Na pamäť a čety uložené na serveri potrebuješ účet.",
    },
    api: {
      q: "Môžem tieto modely používať vo vlastných nástrojoch?",
      a: "Áno. Každé platené predplatné zahŕňa API kompatibilné s OpenAI. Jeden kľúč pre všetky modely vrátane tých bez cenzúry.",
    },
    openSource: {
      q: "Má {{appName}} otvorený zdrojový kód?",
      a: "Áno. Kód je otvorený pod licenciami MIT a GPL v3. Môžeš si spustiť vlastnú inštanciu.",
    },
    apiLink: "Nastaviť API v programovacích nástrojoch",
    selfHostLink: "Spustiť vlastnú inštanciu",
  },
  partners: {
    body: "Máš kanál, odberový zoznam alebo komunitu o AI? Partnerský program {{appName}} vypláca opakovanú províziu z každej platby, ktorú prinesie tvoje odporúčanie.",
    link: "Pozrieť partnerský program",
  },
  cta: {
    title: "Vyber si model a začni četovať",
    subtitle:
      "Začni bez účtu s mesačným limitom až {{guestCredits}} kr. zdarma.",
    chat: "Vyskúšať AI čet bez cenzúry",
    models: "Porovnať všetky modely",
  },
};
