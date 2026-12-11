import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Účet",

  widget: {
    adminOverview:
      "Spravujte kľúče svojho účtu. V dokumentácii API nájdete postup pripojenia aplikácie.",
    loadFailed: "Vaše kľúče API sa nepodarilo načítať",
    retry: "Skúste znova",
    revokeNamed: "Zrušiť kľúč {{name}}",
    revokeConfirm: "Aplikácie používajúce tento kľúč okamžite stratia prístup.",
    cancel: "Zrušiť",
    upgradeTitle: "Prístup k API máš pri každom pláne od {{subPrice}} mesačne",
    upgradeBody:
      "Kľúče API odomkne každý plán. Bezplatné a bonusové kredity prístup neodomykajú.",
    upgradeCta: "Odomknúť API",
    createInactiveHint: "Vyber si plán a vytvor kľúče.",
    docsLink: "Prečítať dokumentáciu API",
    back: "Späť",
    loading: "Načítavajú sa kľúče API…",
    intro:
      "Volaj modely ({{modelCount}}) zo svojho kódu alebo programovacieho agenta. Použi formát OpenAI či Anthropic. Z kreditov sa odpočíta rovnaká cena ako v chate.",
    baseUrlTitle: "Základná adresa URL",
    baseUrlHint: "SDK od OpenAI, Codex, OpenCode, Continue, Aider a Cline.",
    anthropicBaseUrlTitle: "Základná adresa URL pre Anthropic",
    anthropicBaseUrlHint:
      "Pre Claude Code a SDK od Anthropic. Použi rovnakú adresu URL bez /v1. Klienti si /v1/messages doplnia sami.",
    setupTitle: "Pripojiť nástroj",
    setupKeyFilled:
      "Nový kľúč je už v každej ukážke. Skopíruj ju, vlož a spusti. Po zatvorení sa v ukážkach znova zobrazí zástupná hodnota.",
    setupKeyMissing:
      "V ukážkach je zatiaľ {{placeholder}}. Po vytvorení kľúča sa doplní automaticky.",
    copy: "Kopírovať",
    copied: "Skopírované",
    keysTitle: "Tvoje kľúče",
    empty: "Zatiaľ nemáš žiadne kľúče API",
    emptyHint: "Vytvor kľúč a začni volať API.",
    nameLabel: "Názov kľúča",
    namePlaceholder: "napríklad Claude Code na notebooku",
    create: "Vytvoriť kľúč",
    creating: "Vytvára sa kľúč…",
    createFailed: "Kľúč sa nepodarilo vytvoriť. Skús znova.",
    newKeyTitle: "Skopíruj si kľúč",
    newKeyHint:
      "Celý kľúč sa zobrazuje iba teraz. Ukladáme iba jeho odtlačok (hash). Ak ho stratíš, vytvor si nový.",
    dismiss: "Kľúč mám uložený",
    lastUsed: "Posledné použitie",
    neverUsed: "Nikdy nepoužitý",
    created: "Vytvorené",
    revoke: "Zrušiť platnosť",
    revoking: "Platnosť sa ruší…",
    revokeFailed: "Platnosť kľúča sa nepodarilo zrušiť. Skús znova.",
    maskedKey: "{{prefix}}…",
    meta: "{{lastUsed}} · Vytvorené {{created}}",
    uncensoredLabel: "Povoliť modely bez cenzúry pre moje kľúče",
    uncensoredHint:
      "Mám aspoň 18 rokov a beriem na vedomie, že modely bez cenzúry môžu vytvárať urážlivý, nepravdivý, nebezpečný, nezákonný alebo škodlivý obsah. Zodpovedám za jeho použitie. Bez potvrdenia vrátia ID modelov bez cenzúry HTTP 403.",
    uncensoredFailed: "Uloženie zlyhalo. Skús znova.",
    spendCapped: "Tento mesiac: {{spent}} z {{limit}} kreditov",
    spendUncapped: "Tento mesiac: {{spent}} kreditov · bez limitu",
    spendTotal: "{{total}} kreditov od vytvorenia",
    spendResets: "Vynuluje sa {{date}}",
    spendCapReached: "Limit dosiahnutý. Volania vracajú HTTP 402 do {{date}}.",
    limitSet: "Nastaviť limit",
    limitEdit: "Zmeniť limit",
    limitLabel: "Mesačný limit v kreditoch",
    limitPlaceholder: "Bez limitu",
    limitSave: "Uložiť",
    limitSaving: "Ukladá sa…",
    limitRemove: "Zrušiť limit",
    limitFailed: "Limit sa nepodarilo uložiť. Skús to znova.",
    limitHint:
      "Na limite sa volania zastavia s HTTP 402. Počítadlo sa nuluje 1. dňa každého mesiaca (UTC). Tvoj zostatok zostáva pevnou hranicou.",
    limitMoney: "{{money}} v cene balíka",
    limitNamed: "Limit výdavkov pre {{name}}",
    createLimitLabel: "Mesačný limit (voliteľné)",
    capNote:
      "Daj každej aplikácii vlastný kľúč s mesačným limitom. Zacyklený skript sa zastaví na limite, nie až pri prázdnom zostatku.",
    billingNote:
      "Bez pevného limitu požiadaviek. Platíš za každé volanie zo svojich kreditov, s veľkorysou ochranou proti zneužitiu. Ak nemáš kredity, API vráti HTTP 402. Streamovanie funguje vo všetkých koncových bodoch.",
  },

  codingTools: {
    blocks: {
      oneCommand: "Jeden príkaz",
      config: "Trvalé nastavenie",
      run: "Potom ho spusti",
      fields: "Nastavenia",
      check: "Over kľúč",
      request: "Prvá požiadavka",
    },
    tested: "Otestované s {{name}} {{version}}",
    anyModel:
      "Nahraď {{model}} ľubovoľným ID z GET /v1/models, napríklad {{examples}}.",
    tools: {
      codex: {
        hint: "Vlož príkaz a Codex sa pripojí k unbottled.ai. Ak chceš nastavenie ponechať, pridaj blok na koniec ~/.codex/config.toml a spúšťaj Codex s --profile unbottled.",
      },
      claudeCode: {
        hint: "Vlož príkaz a Claude Code sa pripojí k unbottled.ai. Ak chceš nastavenie ponechať, pridaj tie isté hodnoty do existujúceho bloku env v ~/.claude/settings.json. Ak vynecháš riadky s modelmi, Claude Code použije naše modely Claude pod názvami, ktoré už pozná.",
      },
      opencode: {
        hint: "Ulož ako opencode.json v projekte alebo ako ~/.config/opencode/opencode.json pre všetky projekty. Do mapy models môžeš pridať ľubovoľné ID modelu.",
      },
      continue: {
        hint: "Príkaz spustí Continue CLI. Rozšírenie IDE číta ~/.continue/config.yaml. Pridaj doň rovnaký záznam modelu.",
      },
      aider: {
        hint: "Stačí jeden príkaz. Aider očakáva pred ID modelu openai/. Na koniec príkazu uveď súbory na úpravu ako zvyčajne.",
      },
      cline: {
        hint: "Dva príkazy pre Cline CLI. Raz ulož poskytovateľa a potom spusti cline.",
      },
      openaiCompatible: {
        hint: "Funguje každý nástroj alebo SDK s poľom pre základnú adresu URL. Nástroje vo formáte OpenAI používajú URL s /v1. Nástroje vo formáte Anthropic používajú URL bez /v1. Kľúč aj modely ostávajú rovnaké.",
      },
      curl: {
        hint: "Over, či kľúč funguje, a vypíš ID všetkých dostupných modelov. Potom pošli prvú požiadavku.",
      },
    },
  },

  list: {
    title: "Kľúče API",
    titleShort: "Kľúče API",
    description:
      "Vytváraj kľúče API a ruš ich platnosť. K dispozícii sú základné adresy URL, hotové nastavenia programovacích nástrojov aj zoznam tvojich kľúčov.",
    tag: "API",
    response: {
      baseUrl: "Základná adresa URL",
      isPaid: "Platený plán",
      keys: "Kľúče",
      spendResetsAt: "Nulovanie limitov výdavkov",
      apiUnlock: "Stav odomknutia API",
    },
    success: {
      title: "Kľúče API načítané",
      description: "Tvoje kľúče API sa načítali",
    },
  },

  create: {
    title: "Vytvoriť kľúč API",
    titleShort: "Nový kľúč",
    description:
      "Vytvor kľúč API pre klientov OpenAI a Anthropic. Celý kľúč dostaneš iba raz.",
    tag: "API",
    form: {
      name: "Názov kľúča",
      namePlaceholder: "Na čo budeš kľúč používať?",
      monthlySpendLimit: "Mesačný limit výdavkov (kredity)",
      monthlySpendLimitDescription:
        "Voliteľné. Keď kľúč v aktuálnom mesiaci (UTC) minie túto sumu, volania vracajú HTTP 402. Prázdne pole znamená bez limitu.",
      acceptProviderPolicies:
        "Budem dodržiavať pravidlá používania poskytovateľa každého modelu a výstupy nepoužijem na trénovanie konkurenčných modelov.",
      acceptProviderPoliciesDescription:
        "Povinné, nastavte na true. Potvrdzuje, že dodržiavate pravidlá poskytovateľov modelov a výstupy nepoužívate na trénovanie konkurenčných modelov.",
      acceptProviderPoliciesRequired:
        "Na vytvorenie kľúča prijmite pravidlá používania poskytovateľov modelov.",
      providerPoliciesLink: "Prečítať podmienky",
    },
    response: {
      key: "Kľúč API (zobrazí sa iba raz)",
      id: "ID kľúča",
      keyPrefix: "Prefix kľúča",
    },
    success: {
      title: "Kľúč vytvorený",
      description: "Skopíruj si kľúč. Znova sa nezobrazí.",
    },
    errors: {
      limit:
        "Už máš maximálny počet aktívnych kľúčov ({{max}}). Najprv zruš platnosť jedného z nich.",
      paidRequired:
        "Kľúče API odomkne akýkoľvek nákup od {{subPrice}} mesačne alebo kredity pridelené naším tímom. Odomkni ich na {{url}}.",
    },
  },

  revoke: {
    title: "Zrušiť platnosť kľúča API",
    titleShort: "Zrušiť platnosť",
    description:
      "Natrvalo vypne kľúč API. Požiadavky s týmto kľúčom ihneď zlyhajú.",
    tag: "API",
    response: {
      message:
        "Platnosť kľúča sa zrušila. Požiadavky s týmto kľúčom už zlyhajú.",
    },
    success: {
      title: "Platnosť kľúča zrušená",
      description: "Kľúč API sa už nedá použiť",
    },
    errors: {
      notFound: {
        detail: "Na tvojom účte sa nenašiel aktívny kľúč s týmto ID.",
      },
    },
  },

  limit: {
    title: "Limit výdavkov API kľúča",
    titleShort: "Limit výdavkov",
    description:
      "Nastav alebo zruš mesačný limit výdavkov kľúča v kreditoch. Na limite volania vracajú HTTP 402 do 1. dňa nasledujúceho mesiaca (UTC).",
    tag: "API",
    form: {
      id: "ID kľúča",
      idDescription: "Kľúč, ktorý dostane limit",
      monthlySpendLimit: "Mesačný limit (kredity)",
      monthlySpendLimitDescription:
        "Kredity za mesiac (UTC). Pošli null na zrušenie limitu.",
    },
    response: {
      message: "Výsledok",
      set: "Limit výdavkov uložený.",
      cleared:
        "Limit výdavkov zrušený. Kľúč môže míňať až do výšky tvojho zostatku.",
    },
    success: {
      title: "Limit výdavkov uložený",
      description: "Mesačný limit kľúča je aktualizovaný",
    },
    errors: {
      notFound: {
        detail: "V tvojom účte nie je aktívny kľúč s týmto ID.",
      },
    },
  },

  errors: {
    validation: {
      title: "Chyba overenia údajov",
      description: "Neplatná požiadavka",
    },
    unauthorized: {
      title: "Vyžaduje sa prihlásenie",
      description: "Vyžaduje sa prihlásenie",
    },
    server: {
      title: "Chyba servera",
      description: "Interná chyba servera",
      detail: "Požiadavka pre kľúč API zlyhala: {{error}}",
    },
    unknown: {
      title: "Neznáma chyba",
      description: "Vyskytla sa neznáma chyba",
    },
    network: { title: "Chyba siete", description: "Vyskytla sa chyba siete" },
    forbidden: {
      title: "Prístup zamietnutý",
      description: "Nemáš oprávnenie na prístup",
    },
    notFound: { title: "Nenašlo sa", description: "Kľúč API sa nenašiel" },
    conflict: {
      title: "Konflikt",
      description: "Požiadavka je v rozpore s aktuálnym stavom",
    },
  },
};
