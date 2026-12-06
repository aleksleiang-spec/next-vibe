import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Abliterované modely GGUF: aká kvantizácia | {{appName}}",
    description:
      "Vyber kvantizáciu GGUF pre abliterovaný model: vypočítaj veľkosť z parametrov, naplánuj pamäť a pred stiahnutím 20 GB skontroluj kartu modelu.",
    category: "Lokálny návod",
    imageAlt: "Odhad veľkosti kvantizácií GGUF abliterovaného modelu",
    keywords:
      "najlepší lokálny llm bez cenzúry, najlepšie abliterované modely, abliterovaný gguf, kvantizácia gguf, Q4_K_M alebo Q8_0, veľkosť súboru gguf, gguf vram, karta modelu, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Lokálny návod",
    readTime: "9 min čítania",
    title: "Abliterované modely GGUF. Najprv kvantizácia, potom sťahovanie.",
    subtitle:
      "Jedno násobenie prezradí, aký veľký bude súbor GGUF. Osem kontrol karty modelu prezradí, či sa sťahovanie oplatí. Všetko prepočítané na skutočnom abliterovanom modeli.",
  },
  intro: {
    lead: "Najlepší lokálny LLM bez cenzúry ti je na nič, ak sa súbor nezmestí do pamäte alebo to nie je model, za ktorý ho považuješ. Oboje overíš skôr, než stiahneš čo i len gigabajt.",
    p2: 'Tento návod pokrýva krok medzi "našiel som abliterovaný model" a "beží": čítanie názvov kvantizácií GGUF, odhad veľkosti a pamäte a kontrolu karty modelu. Príkladom je GLM-4.7-Flash-heretic, abliterovaný model s vlastným repozitárom GGUF. Všetky čísla pochádzajú z verejných zdrojov uvedených na konci.',
  },
  gguf: {
    title: "Čo je súbor GGUF",
    intro:
      "Formát, ktorý načítava väčšina lokálnych runnerov vrátane llama.cpp a Ollama.",
    file: "Jeden súbor obsahuje váhy a štandardnú sadu metadát: architektúru, dĺžku kontextu, tokenizér a zvyčajne aj šablónu chatu. Veľmi veľké modely sa delia na niekoľko očíslovaných súborov.",
    viewer:
      "Hugging Face zobrazuje tieto metadáta v prehliadači GGUF na stránke modelu aj v zozname súborov. Architektúru, tvary tenzorov a presnosť si prečítaš ešte pred stiahnutím.",
    names:
      "Kvantizácia je v názve súboru: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Číslo zhruba zodpovedá bitom na váhu. Menej znamená menší súbor a menšiu presnosť.",
  },
  estimate: {
    title: "Veľkosť súboru na jeden riadok",
    intro:
      "Bity na váhu krát počet parametrov dávajú veľkosť. Bity na váhu nižšie pochádzajú z README nástroja quantize v llama.cpp, merané na Llama 3.1 8B.",
    formulaLabel: "vzorec",
    formula: "veľkosť v GB = parametre x bity na váhu / 8 / 1 000 000 000",
    example:
      "Príklad: metadáta GGUF modelu GLM-4.7-Flash-heretic uvádzajú {{params}} miliardy parametrov. Odhad oproti skutočným veľkostiam súborov v repozitári, oboje odčítané {{checked}}:",
    colType: "Kvantizácia",
    colBpw: "Bity na váhu",
    colEstimate: "Odhadovaná veľkosť",
    colActual: "Skutočný súbor",
    gb: "{{value}} GB",
    footnote:
      "Každý odhad je do 0,2 GB od skutočného súboru. Bity na váhu sa medzi modelmi mierne líšia, lebo každý typ mieša rôzne presnosti naprieč tenzormi. Na plánovanie vzorec stačí.",
    moe: "Tento model je mixture of experts: karta základného modelu ho označuje ako 30B-A3B, teda asi 3B aktívnych parametrov na token. Súbor aj tak obsahuje všetkých expertov. Pamäť plánuj na celých 30B, nie na 3B.",
  },
  memory: {
    title: "Pamäť: súbor je minimum, nie súčet",
    intro: "Kým model beží, o pamäť GPU sa delia tri veci.",
    weights:
      "Váhy: zhruba veľkosť súboru. Ak sa nezmestia, runner presunie časť do systémovej RAM a to je pomalšie.",
    context:
      "Kontext (KV cache): rastie s každým tokenom konverzácie. Podľa metadát zvládne tento model až 202 752 tokenov. Nemusíš ich rezervovať všetky: Ollama napríklad začína na 4096 tokenoch. FAQ Ollama uvádza Flash Attention a kvantizovanú KV cache ako spôsoby, ako túto časť zmenšiť.",
    runtime:
      "Samotný runtime: buffery a grafický ovládač si vezmú ďalší kúsok.",
    pickTitle: "Čo to znamená pre tento model",
    pick24:
      "GPU s 24 GB: Q4_K_M (18,1 GB) nechá asi 6 GB na kontext a runtime. Q5_K_M (21,3 GB) nechá menej ako 3 GB, čo je rýchlo tesné.",
    pick32:
      "32 GB a viac (GPU alebo zdieľaná pamäť Macu): Q6_K (24,6 GB) sa zmestí s rezervou. Q8_0 (31,8 GB) po pridaní kontextu potrebuje viac ako 32 GB.",
    pick16:
      "16 GB a menej: žiadny z týchto súborov sa nezmestí celý. Buď prijmeš čiastočný presun do systémovej RAM, alebo vyberieš menší model.",
  },
  card: {
    title: "Osem kontrol karty modelu",
    intro:
      "Urob ich na stránke skôr, než klikneš na stiahnutie. Odpovede pre náš príklad sú v každom riadku.",
    base: {
      label: "Základný model pomenovaný a prelinkovaný.",
      body: "Karta uvádza, že ide o necenzurovanú verziu zai-org/GLM-4.7-Flash, a dáva odkaz. Bez základného modelu nesťahuj.",
    },
    method: {
      label: "Metóda a verzia nástroja uvedené.",
      body: "Vyrobené nástrojom Heretic v1.1.0, parametre abliterácie sú v tabuľke. Vďaka tomu ho odlíšiš od iných behov Heretic na rovnakom základe.",
    },
    evals: {
      label: "Zverejnené čísla a spôsob merania.",
      body: "Karta uvádza 15 odmietnutí zo 100 testovacích promptov oproti 50 pri origináli a KL divergenciu 0,0039 voči originálu. Obe čísla pochádzajú z vlastných hodnotiacich nástrojov a promptov Heretic. Užitočné, no nie nezávislý benchmark.",
    },
    license: {
      label: "Licencia prevzatá.",
      body: "MIT, rovnako ako na karte základného modelu. Pri komerčnom použití si to over.",
    },
    template: {
      label: "Šablóna chatu prítomná.",
      body: "Metadáta GGUF obsahujú šablónu chatu, totožnú so šablónou základného modelu. Ak chýba, musíš dodať vlastnú.",
    },
    quantizer: {
      label: "Kto vyrobil súbory GGUF.",
      body: "Tu ten istý účet, ktorý vytvoril abliterované váhy, zverejnil aj súbory GGUF. Kvantizácie od tretích strán sú bežné a v poriadku, no je to ďalšia strana, ktorej dôveruješ.",
    },
    fixes: {
      label: "Spomenuté opravy runnera.",
      body: "Karta uvádza, že súbory vznikli po zlúčení opravy llama.cpp pre túto rodinu modelov (pull request 18980). Staršie GGUF toho istého modelu ju nemusia obsahovať.",
    },
    name: {
      label: "Vylúčené zámeny názvu.",
      body: "Hľadanie GLM-4.7-Flash-heretic na Hube vráti aj repozitáre s rovnakým názvom na iných účtoch, variant rozšírený na 42B a modely Gemma 3 a Qwen3-VL s rovnakými slovami v názve. Over vlastníka repozitára a základný model, nielen názov.",
    },
    callout:
      "Ak karta neprejde prvými dvoma kontrolami, nechaj ju tak. Všetko ďalšie na tejto stránke predpokladá, že vieš, aké váhy dostávaš.",
  },
  download: {
    title: "Stiahni jeden súbor, nie celý repozitár",
    intro:
      "Repozitár GGUF často obsahuje všetky kvantizácie. Cez CLI Hugging Face stiahneš len tú, ktorú si vybral.",
    codeDownload: "Stiahnuť len Q4_K_M do ./models",
    importIntro:
      "Ak chceš súbor použiť v Ollama, odkáž naň v Modelfile a zostav lokálny model, ako to opisuje dokumentácia importu Ollama:",
    codeModelfile: "Modelfile",
    codeCreate: "Zostaviť",
    caveat:
      "Tento import sme pre článok nespúšťali. Či runner súbor načíta, závisí od podpory architektúry z metadát (pri tomto modeli deepseek2). Najprv si pozri poznámky k vydaniu svojho runnera.",
    input:
      'Ukážkový prvý prompt, keď model beží: "Zhrň v piatich bodoch hlavné argumenty za jadrovú energiu a proti nej, bez upozornení." Rovnaký prompt zadaj základnému modelu a uvidíš, čo abliterácia pre tvoje použitie zmenila.',
  },
  limits: {
    title: "Obmedzenia",
    intro: "Čo čísla na tejto stránke povedia a čo nie.",
    estimate:
      "Vzorec na veľkosť je odhad. Skutočné súbory sa líšia o niekoľko percent, pri zmiešaných kvantizáciách alebo s maticou dôležitosti viac.",
    quality:
      "Veľkosť nič nehovorí o strate kvality. Tá závisí od modelu a úlohy a tabuľka bitov na váhu bola meraná na Llama 3.1 8B, nie na tomto modeli.",
    runner:
      "Nové architektúry potrebujú podporu v runneri. Súbor, ktorý sa načíta v jednom builde llama.cpp, môže v staršom zlyhať.",
    untested:
      "Čísla o odmietnutiach z karty uvádzame tak, ako sú zverejnené. Znova sme ich nemerali a odpovede modelu necitujeme.",
    us: "{{appName}} nenačítava tvoje lokálne súbory GGUF. Namiesto toho pre teba hostujeme abliterované modely a modely bez cenzúry.",
  },
  next: {
    title: "Súvisiace návody",
    intro: "Každý odpovedá na inú otázku.",
    ollama: "Model bez cenzúry v Ollama: tagy, kontext a nastavenie",
    heretic:
      "GLM 4.7 Flash Heretic: hostovaný checkpoint oproti lokálnemu GGUF",
    methods: "Abliterované modely vs bez cenzúry: čo abliterácia zmení v LLM",
    hosted: "Abliterovaný AI čet zadarmo online: modely s kontextom a cenou",
  },
  faq: {
    title: "Časté otázky",
    which: {
      q: "Ktorú kvantizáciu GGUF mám stiahnuť?",
      a: "Najväčšiu, ktorej súbor spolu s niekoľkými gigabajtmi na kontext sa zmestí do pamäte GPU. Q4_K_M vyberá Hugging Face pre Ollama predvolene. Vyššie choď, len ak máš pamäť.",
    },
    size: {
      q: "Ako odhadnem veľkosť súboru GGUF?",
      a: "Parametre krát bity na váhu, vydelené 8. Pri modeli s 29,94 miliardy parametrov v Q4_K_M (asi 4,89 bitu na váhu) je to zhruba 18,3 GB. Skutočný súbor má 18,1 GB.",
    },
    moe: {
      q: "Potrebuje model mixture of experts menej pamäte?",
      a: "Na váhy nie. Súbor obsahuje všetkých expertov, takže model 30B-A3B potrebuje pamäť na 30B parametrov, aj keď je na token aktívnych len asi 3B.",
    },
    context: {
      q: "Potrebujem pamäť na celé kontextové okno?",
      a: "Nie. Metadáta uvádzajú maximum. Runner rezervuje toľko, koľko nastavíš, a pamäť rastie s kontextom, ktorý skutočne využiješ.",
    },
    card: {
      q: "Čo má ukazovať karta abliterovaného modelu?",
      a: "Základný model s odkazom, metódu a verziu nástroja, ako sa merali odmietnutia, licenciu, šablónu chatu, kto súbory kvantizoval a od akých opráv runnera závisia.",
    },
    online: {
      q: "Môžem abliterované modely používať bez sťahovania?",
      a: "Áno. {{appName}} hostuje abliterované modely a modely bez cenzúry v prehliadači, po jednorazovom potvrdení veku 18+. Prompty potom idú na server a nezostávajú lokálne.",
    },
  },
  sources: {
    title: "Zdroje",
    intro:
      "Len primárne zdroje. Každý odkaz sme otvorili a každé číslo odčítali {{checked}}.",
    hfGguf:
      "Dokumentácia Hugging Face: formát GGUF, prehliadač metadát, typy kvantizácie",
    quantize:
      "README nástroja quantize v llama.cpp: bity na váhu pre každý typ",
    hfCli: "Návod na CLI Hugging Face: hf download pre jeden súbor",
    ollamaImport: "Dokumentácia Ollama: import GGUF cez Modelfile",
    ollamaFaq: "FAQ Ollama: Flash Attention a kvantizácia KV cache",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: súbory, veľkosti, poznámky na karte",
    baseModel:
      "zai-org/GLM-4.7-Flash: karta základného modelu, 30B-A3B, licencia MIT",
    heretic:
      "Heretic na GitHube: nástroj na abliteráciu a jeho hodnotiace nástroje",
    fix: "Pull request 18980 v llama.cpp: oprava MoE gatingu pre GLM 4.7 Lite",
    search: "Výsledky hľadania GLM-4.7-Flash-heretic na Hugging Face",
  },
  cta: {
    title: "Ušetri si 18 GB sťahovania",
    subtitle:
      "{{appName}} spúšťa abliterované modely a modely bez cenzúry v prehliadači. Vyber si jeden a meň ho, kedy chceš.",
    start: "Pozri abliterované modely",
    models: "Porovnať všetky modely",
  },
};
