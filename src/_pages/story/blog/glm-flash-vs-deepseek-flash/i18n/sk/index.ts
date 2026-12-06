import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash bez cenzúry",
    description:
      "Dva lacné Flash modely bez cenzúry vedľa seba: živá cena za správu aj za milión tokenov, kontext, obrázky, nástroje a ktorý vybrať na čet a ktorý na kód.",
    category: "Porovnanie",
    imageAlt:
      "GLM 5.3 Flash Uncensored a DeepSeek V4.1 Flash Uncensored v porovnaní",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash bez cenzúry, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash bez cenzúry, necenzurovaný DeepSeek Flash, GLM 5.3 abliterovaný, DeepSeek abliterovaný, lacné LLM bez cenzúry, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Porovnanie",
    readTime: "7 min čítania",
    title: "GLM 5.3 Flash vs DeepSeek V4.1 Flash: ktorý Flash bez cenzúry?",
    subtitle:
      "Dva najlacnejšie abliterované ťažné kone s cenami a parametrami naživo z nášho registra. Fakty o základných modeloch overené {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} a {{deepseekName}} sú dva modely bez cenzúry, ktoré väčšina ľudí skúsi ako prvé: lacné, rýchle, kontext 1M tokenov, bez odmietania. Pochádzajú z rôznych laboratórií a každý vyniká v niečom inom.",
    p2: "Oba sú abliterované: bežné modely, ktorým z váh vystrihli odmietanie, so zachovanými znalosťami aj pohľadom na svet. Ani jeden sa neučil na nových dátach. Ak chceš iný pohľad na svet, siahni po UncensoredLM, ktorý je trénovaný na knihách a dokumentoch zakázaných na mainstreamovom internete, a preto má opačné politické názory.",
  },
  answer: {
    title: "Stručne",
    glm: "{{glmName}} ber na rýchly čet, tvorivé písanie a otázky k obrázkom. Náš register ho označuje ako rýchly, na kód, tvorivý a s videním.",
    deepseek:
      "{{deepseekName}} ber na analýzu, dlhší kód a roleplay. Náš register ho označuje ako model na kód, analýzu, tvorbu a roleplay.",
    price:
      "Lacnejší z dvojice je momentálne {{cheaperName}}. Ceny nižšie sa aktualizujú pri načítaní stránky.",
  },
  table: {
    title: "Vedľa seba",
    intro:
      "Kontext, nástroje a ceny berieme z nášho registra modelov pri vykreslení stránky. Základný model a metóda pochádzajú zo zdrojov na konci.",
    colTopic: "",
    yes: "Áno",
    no: "Nie",
    unknown: "Neuvedené",
    contextValue: "{{tokens}} tokenov, asi {{pages}} strán",
    tokensValue: "{{input}} vstup / {{output}} výstup za 1M tokenov",
    footnote:
      "Za správu znamená jednu referenčnú správu na najlacnejšej trase, ktorú obsluhujeme. Krátke otázky stoja menej, dlhé dokumenty viac.",
    rows: {
      base: {
        label: "Základný model",
        glm: "GLM 5.3 Flash od Z.ai",
        deepseek: "DeepSeek V4.1 Flash od DeepSeek",
      },
      method: {
        label: "Ako prišiel o cenzúru",
        glm: "Abliterovaný. Venice svoj build nazýva abliterovaným, NanoGPT ten svoj fine-tunom.",
        deepseek: "Abliterovaný, poskytujú ho Venice a NanoGPT.",
      },
      params: {
        label: "Parametre",
        glm: "320B celkovo, 18B aktívnych (Z.ai)",
        deepseek: "Pre tento build nezverejnené",
      },
      context: { label: "Kontext" },
      inputs: {
        label: "Vstupy",
        glm: "Text a obrázky na hlavnej trase. Niektoré záložné trasy berú iba text.",
        deepseek:
          "Text a obrázky na hlavnej trase. Niektoré záložné trasy berú iba text.",
      },
      tools: { label: "Volanie nástrojov" },
      message: { label: "Za správu" },
      tokens: { label: "Za milión tokenov" },
      strengths: { label: "Silný v" },
    },
  },
  decide: {
    title: "Ako sa rozhodnúť",
    intro: "Tri situácie pokryjú takmer každú voľbu medzi nimi.",
    glm: {
      title: "{{glmName}}, keď",
      one: "Veľa četuješ a chceš, aby každá správa bola lacná a rýchla.",
      two: "Vkladáš snímky obrazovky, fotky či skeny a pýtaš sa na ne.",
      three:
        "Píšeš fikciu alebo marketingové texty a chceš model, ktorý necúvne pred temnými témami.",
    },
    deepseek: {
      title: "{{deepseekName}}, keď",
      one: "Analyzuješ dlhý materiál: logy, zmluvy, výskumné práce.",
      two: "Píšeš alebo kontroluješ kód a popri GLM chceš druhý silný názor.",
      three:
        "Hráš roleplay alebo dlhé rozhovory s postavami, kde musí tón vydržať celé hodiny.",
    },
    both: {
      title: "Oba, keď",
      one: "Na odpovedi záleží. Pošli rovnaký prompt každému a porovnaj.",
      two: "Jedna odpoveď nesedí. Druhý model odhalí sebavedomé chyby.",
      three:
        "Staviaš aplikáciu. Otestuj oba na svojich skutočných promptoch skôr, než ID modelu natvrdo zapíšeš do kódu.",
    },
    callout:
      "Rýchlostné benchmarky týchto dvoch sme nezverejnili. „Rýchly“ je tu značka z registra, nie meranie.",
  },
  example: {
    title: "Spusti rovnaký prompt na oboch",
    intro:
      "Najrýchlejšia cesta k voľbe: jeden prompt, dva modely, prečítaj obe odpovede. Ide len o ukážkový vstup, odpovede modelov necitujeme.",
    inputLabel: "Ukážkový prompt",
    prompt:
      "Skontroluj tento plán malého e-shopu: predávam ručne robené nože, posielam do EÚ a USA a beriem platby kartou. Vypíš právne a platobné riziká, ktoré mi unikajú, od najvážnejšieho.",
    stepOne: "Otvor {{glmName}} v čete a vlož prompt.",
    stepTwo: "Otvor {{deepseekName}} v druhom čete a vlož rovnaký prompt.",
    stepThree:
      "Porovnaj: ktorý pomenoval konkrétne riziká, ktorý zostal pri všeobecnostiach a ktorému by si veril.",
    chatLink: "Otvoriť {{model}} v čete",
    apiTitle: "Ten istý test cez API",
    apiIntro:
      "Jeden skript, obe ID modelov. Akýkoľvek nákup sprístupní API kľúče, používanie sa účtuje za tokeny z tých istých kreditov.",
    docsLink: "Dokumentácia API: koncové body, kľúče a limity",
  },
  limits: {
    title: "Na čo si dať pozor",
    intro: "Lacné a bez cenzúry, no s pár háčikmi.",
    routes:
      "Trasy sa líšia. Každý model obsluhujeme cez viacerých hostiteľov a záložná trasa nemusí brať obrázky. Četovacia appka vyberie trasu, ktorá tvoju správu zvládne.",
    builds:
      "Rovnaké meno, rôzne buildy. Každý hostiteľ si robí vlastný build bez cenzúry, preto sa odpovede medzi hostiteľmi môžu líšiť.",
    worldview:
      "Oba si nechávajú pohľad na svet svojho základného modelu. Opačný pohľad na politiku či históriu ti dá {{ownModel}}.",
    facts:
      "Bez cenzúry neznamená správne. Fakty, na ktorých záleží, si over, najmä čísla.",
  },
  price: {
    title: "Cena a ako začať",
    intro:
      "Momentálne stojí jedna správa asi {{glmPrice}} na {{glmName}} a asi {{deepseekPrice}} na {{deepseekName}}.",
    guest:
      "Bez účtu: {{guestCredits}} bezplatných kreditov mesačne, dosť na otestovanie oboch.",
    free: "Bezplatný účet: {{freeCredits}} kreditov mesačne, s newsletterom {{maxCredits}}.",
    plans: "Plány: {{planList}} mesačne. Každý plán obsahuje oba modely.",
    consent:
      "Modely bez cenzúry si pred prvou správou raz vypýtajú potvrdenie veku 18+.",
    pricingLink: "Plány a ceny kreditov",
    modelLink: "{{model}}: parametre a živá cena",
    compareLink: "{{a}} vs {{b}}: úplné porovnanie",
  },
  faq: {
    title: "Časté otázky",
    which: {
      q: "Ktorý je lepší, GLM 5.3 Flash alebo DeepSeek V4.1 Flash bez cenzúry?",
      a: "Ani jeden nevyhráva všade. {{glmName}} sa hodí na rýchly čet a obrázky, {{deepseekName}} na analýzu, kód a roleplay. Otestuj oba na vlastnom prompte: stačia na to dve správy.",
    },
    cheaper: {
      q: "Ktorý je lacnejší?",
      a: "Momentálne {{cheaperName}}. Oba stoja okolo centa alebo menej za správu, živé ceny sú v tabuľke vyššie.",
    },
    images: {
      q: "Prečítajú oba obrázky?",
      a: "Áno, na hlavných trasách. Pár záložných trás berie iba text. Četovacia appka posiela správy s obrázkami na trasu, ktorá obrázky prijíma.",
    },
    code: {
      q: "Ktorý je lepší na kód?",
      a: "V našom registri sú oba označené na kód. {{deepseekName}} pridáva analýzu, čo pomáha pri revíziách a ladení. {{glmName}} je lacnejšia voľba na rýchle úryvky.",
    },
    api: {
      q: "Aké sú ID modelov v API?",
      a: "{{glmId}} a {{deepseekId}}. Fungujú cez naše API kompatibilné s OpenAI, keď si čokoľvek kúpiš.",
    },
    free: {
      q: "Môžem ich vyskúšať zadarmo?",
      a: "Áno. {{guestCredits}} bezplatných kreditov mesačne bez účtu, {{freeCredits}} s účtom. Jedno potvrdenie 18+ sprístupní oba.",
    },
    glmLink: "GLM 5.3 bez cenzúry: Flash alebo plná verzia?",
    deepseekLink: "DeepSeek bez cenzúry online: abliterované buildy",
    quickstartLink: "Rýchly štart s API pre DeepSeek bez cenzúry",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Externé fakty na tejto stránke, overené {{checked}}. Ceny, kontext a podporu nástrojov berieme z vlastného registra.",
    zaiFlash:
      "Dokumentácia Z.ai ku GLM-5.3-Flash: 320B parametrov celkovo, 18B aktívnych, kontext 1M.",
    veniceGlm:
      "Stránka modelu na Venice: GLM 5.3 Flash Uncensored opísaný ako abliterovaný variant, vstup text aj obrázky.",
    nanoGlm:
      "Stránka modelu na NanoGPT: rovnaký názov modelu, opísaný ako fine-tune bez cenzúry.",
    deepseekDocs:
      "Dokumentácia API DeepSeek: deepseek-flash je snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Zoznam textových modelov Venice: vlastné ID Venice pre DeepSeek V4.1 Flash Uncensored.",
    own: "Naša strana: ID modelov, trasy, ceny a podpora nástrojov, načítané naživo z registra modelov pri vykreslení stránky.",
  },
  cta: {
    title: "Rozhodnú dve správy",
    subtitle:
      "Pošli jeden prompt každému. {{guestCredits}} bezplatných kreditov mesačne, účet netreba.",
    start: "Začni s {{cheaperName}}",
    models: "Porovnať všetky modely",
  },
};
