import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8: nastavenia, cena a limity | {{appName}}",
    description:
      "Čo je Lustify v8, ktoré nastavenia fungujú na {{appName}}, postup pre portrét, cena za obrázok a kedy sa viac hodí Chroma alebo Qwen Edit Uncensored.",
    category: "Sprievodca modelom",
    imageAlt: "{{appName}}: sprievodca obrazovým modelom Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, necenzurovaný obrazový model, necenzurovaný SDXL, Lustify vs Chroma, prompt Lustify, nastavenia Lustify, fotorealistický AI portrét, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca modelom",
    readTime: "7 min čítania",
    title: "Lustify v8: čo to je a ako ho dobre používať",
    subtitle:
      "Necenzurovaný obrazový model SDXL od Venice.ai, u nás za {{price}} za obrázok. Nastavenia, ktoré fungujú, postup pre portrét a kedy siahnuť po inom modeli.",
  },
  intro: {
    lead: "Lustify v8 je verzia 8 modelu LUSTIFY!, komunitného checkpointu SDXL zverejneného na Civitai a určeného na necenzurované fotorealistické obrázky pre dospelých. Na {{appName}} beží cez Venice.ai v našej necenzurovanej úrovni: žiadne rozmazanie a žiadna vrstva odmietnutí z našej strany, {{credits}} kreditov ({{price}}) za obrázok.",
    p2: "Tento sprievodca nie je o explicitnom obsahu. Ukazuje, čo je to za model, aké nastavenia tu naozaj máte, čistý postup pre portrét, obmedzenia a ako obstojí proti ostatným necenzurovaným obrazovým modelom na tom istom zostatku.",
    unavailable:
      "Lustify v8 teraz na tejto inštancii nie je dostupný. Fakty nižšie opisujú model, porovnanie ukazuje len dostupné modely.",
  },
  identity: {
    title: "Profil modelu: fakty",
    intro:
      "Overené 3. decembra 2026 v aktuálnom zozname modelov Venice, na stránke modelu na Civitai a v našom registri modelov.",
    base: "Základ: Stable Diffusion XL 1.0. Civitai uvádza v8 pod názvom APEX, zverejnenú v apríli 2026. Venice ponúka aj Lustify SDXL a Lustify v7 ako samostatné modely; {{appName}} poskytuje len v8.",
    provider:
      "Poskytovateľ: Venice.ai. Zoznam modelov Venice označuje Lustify v8 ako necenzurovaný a dáva mu vlastnosť most_uncensored.",
    input: "Vstup: iba text. Jeden obrázok na požiadavku, vo formáte WebP.",
    prompt:
      "Prompt: do 1 500 znakov. Tento limit určuje Venice. Dlhší prompt sa odmietne skôr, než sa čokoľvek strhne.",
    steps:
      "Kroky: Venice štandardne robí 30, najviac 50. Na {{appName}} sa nedajú meniť.",
    price:
      "Cena: {{credits}} kreditov ({{price}}) za obrázok, teda to, čo nám účtuje Venice, plus naša marža. 1 kredit = {{creditValue}}.",
    tier: "Úroveň: necenzurovaná. Odomkne ju jednorazové potvrdenie, že máte 18 rokov.",
    modelPage: "Stránka modelu Lustify v8: parametre a cena",
  },
  controls: {
    title: "Nastavenia, ktoré sa naozaj dostanú k modelu",
    intro:
      "Stránka generátora obrázkov ukazuje polia, ktoré používajú iné modely. Pri Lustify v8 prejde len toto.",
    colControl: "Nastavenie",
    colStatus: "Stav",
    colEffect: "Čo sa stane",
    status: {
      works: "Funguje",
      noEffect: "Bez účinku",
      notAvailable: "Nedostupné",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Všetko, čo model vidí. Do 1 500 znakov.",
      },
      aspect: {
        name: "Pomer strán",
        effect:
          "Prispôsobí sa najbližšej z piatich veľkostí: {{sizes}}. Funguje aj v chate: napíšte „na výšku“ alebo „2:3“.",
      },
      quality: {
        name: "Kvalita",
        effect:
          "Pri tomto modeli sa do Venice neposiela. Obrázok ani cena sa nezmenia.",
      },
      reference: {
        name: "Referenčný obrázok",
        effect:
          "Lustify prijíma len text. Priložený obrázok sa odmietne s jasnou správou, nikdy sa potichu nezahodí.",
      },
      negative: {
        name: "Negatívny prompt",
        effect:
          "Generátor obrázkov také pole nemá. Opíšte, čo chcete vidieť, nie čo má chýbať.",
      },
      seed: {
        name: "Seed, kroky, CFG, sampler",
        effect:
          "Pevne ich nastavuje poskytovateľ. Ten istý prompt dvakrát dá dva rôzne obrázky.",
      },
      upscale: {
        name: "Zväčšenie",
        effect:
          "Venice účtuje zväčšenie 2x a 4x vo vlastnom API. {{appName}} ho pre tento model neponúka.",
      },
    },
  },
  workflow: {
    title: "Postup: kreatívny portrét bez explicitného obsahu",
    intro:
      "Ukážková zákazka: redakčný portrét na obálku poviedky. Nič explicitné. Nižšie je to, čo napíšete vy. Výsledok sa pri každom pokuse líši, takže ho posúďte vlastnými očami.",
    steps: {
      open: {
        title: "Otvorte generátor s Lustify v8",
        body: "Odkaz nižšie otvorí generátor obrázkov s už vybraným Lustify v8. V ľubovoľnom chate stačí „použi Lustify v8“.",
      },
      prompt: {
        title: "Píšte prompt v pevnom poradí",
        body: "Postava, oblečenie, miesto, svetlo, kamera. Jedna myšlienka na frázu, oddelené čiarkami. Checkpointom SDXL sedia krátke opisné frázy lepšie než dlhé vety.",
      },
      ratio: {
        title: "Na obálku zvoľte 2:3",
        body: "2:3 zodpovedá 1024×1536 pixelom. Tapeta na mobil: 9:16, teda 1024×1792. Banner: 16:9, teda 1792×1024.",
      },
      iterate: {
        title: "Pri každom pokuse meňte len jednu vec",
        body: "Bez seedu je každý pokus nový obrázok. Meňte vždy jednu frázu (svetlo, objektív, farby) a budete vedieť, čo posunulo výsledok. {{runs}} pokusov stojí {{tenRuns}} kreditov ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Vybraný obrázok upravte modelom na úpravy",
        body: "Lustify váš obrázok späť neprijme. Ak chcete na vybranom obrázku zmeniť oblečenie alebo pozadie, priložte ho v chate a uveďte Qwen Edit Uncensored alebo FireRed Image Edit.",
      },
    },
    exampleLabel: "Ukážkový prompt (váš vstup, nie výstup modelu)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Približne 230 znakov, hlboko pod limitom 1 500. Pomer strán 2:3. Prompt zámerne nechávame v angličtine.",
    generatorLink: "Otvoriť generátor obrázkov s Lustify v8",
  },
  decide: {
    title: "Kedy sa Lustify v8 hodí a kedy nie",
    intro: "Vyberajte podľa úlohy, nie podľa nálepky.",
    useTitle: "Lustify v8 použite na",
    use: {
      people:
        "Fotorealistických ľudí: tváre, pleť, telá, prirodzené svetlo. Pre dospelých aj nie, bez vrstvy odmietnutí a bez rozmazania z našej strany.",
      volume:
        "Veľa variantov s malým rozpočtom: pri {{credits}} kreditoch za obrázok stojí {{runs}} pokusov {{tenRuns}} kreditov.",
    },
    skipTitle: "Iný model zvoľte na",
    skip: {
      styles:
        "Ilustráciu, maľbu, anime: Chroma pokrýva viac štýlov a Venice pre ňu prijíma prompty do 7 500 znakov.",
      edit: "Zmeny obrázka, ktorý už máte: Qwen Edit Uncensored a FireRed Image Edit prijímajú obrázok ako vstup.",
      text: "Nápisy, logá, plagáty: naše poznámky k modelu hodnotia Lustify pri texte v obrázku ako slabý. Otvorené a mainstreamové modely to zvládajú lepšie.",
      scenes:
        "Plné scény s mnohými ľuďmi: zložité scény sú v našich poznámkach tiež slabinou. Držte sa jednej alebo dvoch postáv na prompt.",
    },
  },
  compare: {
    title: "Necenzurované obrazové modely na tom istom zostatku",
    intro:
      "Naživo z nášho registra, od najlacnejšieho. Ceny vrátane našej prirážky {{markup}} %. 1 kredit = {{creditValue}}.",
    colModel: "Model",
    colInput: "Vstup",
    colCredits: "Kredity za obrázok",
    colBestFor: "Najlepší na",
    inputText: "Text",
    inputEdit: "Text alebo obrázok",
    bestFor: {
      lustify: "Fotorealistickí ľudia",
      chroma: "Umelecké štýly, dlhé prompty",
      qwenEdit: "Necenzurované úpravy vlastných obrázkov",
      fireRed: "Presné zmeny, zvyšok ostane nedotknutý",
      other: "Pozrite stránku modelu",
    },
    allLink: "Všetky obrazové modely s úrovňou filtra a cenou",
  },
  limits: {
    title: "Obmedzenia na rovinu",
    intro: "Poznajte ich skôr, než minete kredity.",
    textOnly:
      "Dnu text, von obrázok. Žiadny referenčný obrázok, žiadny inpainting, žiadne uzamknutie tváre.",
    noSeed:
      "Bez ovládania seedu. Presne rovnaký obrázok nezopakujete, tak si podarené ukladajte.",
    prompt:
      "1 500 znakov na prompt. Najprv škrtajte prídavné mená, nie postavu.",
    weak: "Naše poznámky k modelu ho hodnotia ako slabý pri texte v obrázku, zložitých scénach a umeleckých štýloch.",
    commercial:
      "Komerčné použitie: náš katalóg ho označuje ako obmedzené komunitnou licenciou a stránka na Civitai uvádza licenčné podmienky autora. Prečítajte si oboje, kým niečo z neho predáte.",
    law: "Bez cenzúry znamená, že za dodržanie zákona zodpovedáte vy. Sexuálne zobrazenia maloletých sú nezákonné všade. V mnohých krajinách aj sexuálne obrázky skutočnej osoby bez jej súhlasu.",
    callout:
      "Necenzurovaný znamená, že nepridávame filter. Neznamená, že model zvládne všetko. Používajte ho tam, kde je silný.",
  },
  faq: {
    title: "Časté otázky",
    what: {
      q: "Čo je Lustify v8?",
      a: "Verzia 8 checkpointu LUSTIFY!, na Civitai nazvaná APEX: komunitný fine-tune modelu Stable Diffusion XL na fotorealistické obrázky pre dospelých. Na {{appName}} beží cez Venice.ai za {{credits}} kreditov za obrázok.",
    },
    free: {
      q: "Môžem si Lustify v8 vyskúšať zadarmo?",
      a: "Áno, v rámci bezplatných kreditov. {{guestCredits}} kreditov mesačne bez účtu stačí na {{freeImages}} obrázkov z Lustify v8. Potom predplatné od {{subPrice}} mesačne.",
    },
    chroma: {
      q: "Lustify v8 alebo Chroma?",
      a: "Lustify v8 na fotorealistických ľudí. Chroma na šírku záberu: ilustrácia, maľba, fantasy a prompty do 7 500 znakov. Chroma tu stojí {{chromaCredits}} kreditov za obrázok, tak vyskúšajte jeden prompt na oboch.",
    },
    reference: {
      q: "Dokáže Lustify v8 použiť referenčnú fotku alebo udržať rovnakú tvár?",
      a: "Nie. Prijíma len text. Na prácu s vlastným obrázkom použite Qwen Edit Uncensored alebo FireRed Image Edit.",
    },
    negative: {
      q: "Podporuje Lustify v8 negatívne prompty alebo seedy?",
      a: "Na {{appName}} nie. Seed, kroky, sampler a CFG určuje poskytovateľ. Vy ovládate prompt a pomer strán.",
    },
    versions: {
      q: "Je Lustify v8 to isté ako Lustify SDXL alebo v7?",
      a: "Nie. Venice vedie Lustify SDXL, Lustify v7 a Lustify v8 ako samostatné modely. {{appName}} poskytuje len v8.",
    },
    commercial: {
      q: "Môžem predávať obrázky vytvorené v Lustify v8?",
      a: "Najprv overte dve veci: náš katalóg označuje použitie ako obmedzené komunitnou licenciou a stránka na Civitai uvádza podmienky autora. Ak si nie ste istí, nepredávajte.",
    },
    roleplayLink:
      "Postavy pre vaše príbehy: sprievodca necenzurovaným roleplayom",
    abliteratedLink: "Abliterované a necenzurované modely: rozdiel",
    faqLink: "Časté otázky o necenzurovanej AI: jasné odpovede",
    pricingLink: "Pozrieť predplatné a balíky kreditov",
  },
  sources: {
    title: "Zdroje",
    intro: "Primárne zdroje, overené 3. decembra 2026.",
    items: {
      veniceModels:
        "API Venice, aktuálny zoznam obrazových modelov: parametre Lustify v8, limit promptu, kroky, cena.",
      civitai:
        "Civitai, stránka modelu LUSTIFY!: verzie, základný model, licenčné podmienky.",
      registry:
        "Náš register modelov (open source): úroveň, vstupy, cena poskytovateľa.",
      integration:
        "Naše prepojenie s Venice (open source): veľkosti v pixeloch, kontrola limitu promptu, čo sa posiela.",
    },
  },
  cta: {
    title: "Napíšte prompt. Spustite.",
    subtitle:
      "Lustify v8 sa otvorí už vybraný. {{credits}} kreditov za obrázok, bez rozmazania z našej strany.",
    generate: "Otvoriť Lustify v8",
    models: "Porovnať obrazové modely",
  },
};
