import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: aký checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: aké váhy sa skrývajú za názvom, čo dokladá karta, hostované fp8 oproti lokálnemu GGUF a formát chatu na príklade.",
    category: "Sprievodca modelmi",
    imageAlt: "GLM 4.7 Flash Heretic: základný model, váhy Heretic a GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash bez cenzúry, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, abliterácia heretic, šablóna chatu glm 4.7 flash, formát promptu glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca modelmi",
    readTime: "8 min čítania",
    title: "GLM 4.7 Flash Heretic online. Vedz, aký checkpoint dostaneš.",
    subtitle:
      "Jeden názov, niekoľko rôznych modelov na Hugging Face. Tu je presný reťazec váh, čo je o nich zdokumentované, ako sa hostovaná verzia líši od lokálneho súboru a formát promptu.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic je necenzurovaná, abliterovaná verzia modelu GLM-4.7-Flash od Z.ai. Keď ten názov zadáš na Hugging Face, dostaneš dlhý zoznam repozitárov s rovnakým menom. Len niektoré z nich sú model, ktorý hostingová služba naozaj prevádzkuje.",
    p2: "Tento návod určí presný checkpoint, oddelí to, čo karta dokladá, od toho, čo nikto nemeral, a ukáže formát chatu na nevinnom príklade. Každý údaj odkazuje na primárny zdroj na konci stránky.",
  },
  checkpoint: {
    title: "Presný checkpoint",
    intro:
      "Reťazec tvoria tri repozitáre. Dátumy sú dátumy vytvorenia na Hugging Face, overené {{checked}}.",
    colStep: "Krok",
    colRepo: "Repozitár",
    colCreated: "Vytvorené",
    colWhat: "Čo to je",
    base: {
      step: "Základ",
      what: "Originál od Z.ai. Karta ho opisuje ako model mixture of experts 30B-A3B s licenciou MIT.",
    },
    heretic: {
      step: "Váhy Heretic",
      what: "Abliterovaná verzia vytvorená nástrojom Heretic v1.1.0. Safetensors v BF16.",
    },
    gguf: {
      step: "Súbory GGUF",
      what: "Tie isté váhy ako GGUF z toho istého účtu: od Q4_K_M po BF16.",
    },
    params:
      "Detail, ktorý sa oplatí poznať: Hugging Face počíta 31,22 miliardy parametrov pre základný repozitár a 29,94 miliardy pre repozitár Heretic. Karta rozdiel nevysvetľuje. Ak ti záleží na presnej zhode so základom, spýtaj sa autora skôr, než sa na to spoľahneš.",
    lookalikesTitle: "Rovnaké názvy, iné modely",
    lookalikes: {
      sameName:
        "Ďalšie repozitáre s názvom GLM-4.7-Flash-heretic na iných účtoch. Rovnaký názov, možno iné parametre abliterácie. Skontroluj tabuľku parametrov na každej karte.",
      expanded:
        'Variant "Grande" uvedený ako 42B-A3B. Iný, väčší model od iného autora.',
      distill:
        'Modely Gemma 3 a Qwen3-VL s "GLM-4.7-Flash-Heretic" v názve. Úplne iné základné modely, označené ako destiláty GLM 4.7 Flash.',
    },
    callout:
      "Spoľahlivým identifikátorom je repozitár, nie názov: Olafangensan/GLM-4.7-Flash-heretic. Poskytovateľ, ktorý uvádza zdroj, odkazuje na tento repozitár, inak ponúka niečo iné.",
  },
  online: {
    title: 'Čo pri tomto modeli znamená "online"',
    intro:
      "Venice uvádza model vo svojom verejnom API modelov aj s jeho zdrojom. Údaje z tohto API k {{checked}}:",
    veniceId:
      "ID modelu olafangensan-glm-4.7-flash-heretic so zdrojom huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. To je checkpoint vyššie.",
    venicePrecision:
      "Uvedená kvantizácia: fp8. Hostovaný model beží v 8-bitovej pohyblivej desatinnej čiarke, nie v BF16 z repozitára ani v Q4_K_M, ktoré by načítala domáca GPU.",
    veniceContext: "Kontext: 200 000 tokenov, do 24 000 tokenov na odpoveď.",
    veniceReasoning:
      "Uvažovanie podporované, s úrovňami none, low, medium a high. Predvolené: low.",
    oursTitle: "Na {{appName}}",
    oursName:
      "Uvedený ako {{name}}, v našom katalógu označený ako abliterovaný.",
    oursContext: "Kontextové okno v našom registri: {{tokens}} tokenov.",
    oursProviders: "Trasy: {{providers}}.",
    oursLegacy:
      "Označený ako legacy: stále beží, ale už nepatrí medzi naše aktuálne odporúčania.",
    oursLegacySuccessor:
      "Označený ako legacy: stále beží, ale naším aktuálnym odporúčaním v tejto línii je {{successor}}.",
    oursCurrent: "Aktuálny model v našom katalógu.",
    unavailable:
      "Tento model teraz nie je na tejto inštancii {{appName}} dostupný.",
    modelLink: "{{name}}: kontext, cena za správu a poskytovatelia",
    compareLink: "{{name}} a {{successor}} vedľa seba",
  },
  documented: {
    title: "Čo je zdokumentované a čo nie",
    intro: "Rozdiel medzi tvrdením so zdrojom a tvrdením bez neho.",
    yesTitle: "Zdokumentované na karte modelu",
    yes: {
      base: "Základný model: zai-org/GLM-4.7-Flash, s odkazom.",
      tool: "Nástroj a verzia: Heretic v1.1.0, open source nástroj na abliteráciu. Jeho repozitár na GitHube je už archivovaný.",
      params: "Parametre abliterácie v tabuľke, takže sa dá porovnať iný beh.",
      evals:
        "Odmietnutia: 15 zo 100 testovacích promptov oproti 50 pri origináli. KL divergencia voči originálu: 0,0039. Oboje merané vlastnými hodnotiacimi nástrojmi Heretic, nie nezávislým benchmarkom.",
      license: "Licencia: MIT, rovnako ako základ.",
    },
    noTitle: "Nikde zdokumentované, pokiaľ sme našli",
    no: {
      benchmarks:
        "Benchmarky verzie Heretic. Karta pod vlastnou časťou opakuje kartu originálu, takže čísla AIME, GPQA a SWE-bench, ktoré tam vidíš, patria originálu.",
      creative:
        "Kvalita písania. Venice opisuje model ako optimalizovaný na tvorivú voľnosť. To je popis poskytovateľa, nie meranie.",
      hosted:
        "Či hosting v fp8 mení odpovede oproti BF16. Porovnanie pre tento model nikto nezverejnil.",
    },
  },
  format: {
    title: "Formát promptu na nevinnom príklade",
    intro:
      "Online posielaš zoznam správ. Lokálne z neho runner pomocou šablóny chatu urobí jeden reťazec. Rovnaký vstup, dva pohľady.",
    input: "Daj mi tri názvy poviedky o strážcovi majáka.",
    inputLabel: 'Ukážkový vstup (v kóde nižšie po anglicky): "{{input}}"',
    codeMessages: "Čo posielaš hostovanému API (správy v štýle OpenAI)",
    messagesNote:
      "Šablónu za teba použije poskytovateľ. Špeciálne tokeny nikdy nepíšeš sám.",
    codeRendered: "Čo šablóna vytvorí lokálne (uvažovanie zapnuté)",
    codeRenderedNoThink: "S vypnutým uvažovaním",
    prefix:
      "[gMASK]<sop> otvára každý prompt. Runner ho pridá zo šablóny, preto ho do správy nepíš.",
    roles:
      "<|system|>, <|user|> a <|assistant|> označujú jednotlivé role. Medzi nimi nie sú zalomenia riadkov ani koncové tokeny.",
    think:
      "Šablóna ukončí prompt značkou <think>, aby model najprv uvažoval, alebo </think>, keď je uvažovanie vypnuté.",
    same: "chat_template.jinja v repozitári Heretic je bajt po bajte zhodná so šablónou základného modelu (po 3 120 bajtov) a metadáta GGUF nesú tú istú šablónu. Abliterácia formát nezmenila.",
    noOutput:
      "Odpoveď modelu tu zámerne neukazujeme. Vlož vstup do hostovaného modelu alebo svojho lokálneho buildu a porovnaj sám.",
  },
  choose: {
    title: "Hostovaný alebo lokálny: ako sa rozhodnúť",
    intro: "Rozhodne päť otázok.",
    hardware:
      "Hardvér: najmenší GGUF v repozitári, Q4_K_M, je súbor s 18,1 GB. Bez GPU s 24 GB alebo Macu s podobnou zdieľanou pamäťou je praktickou cestou hosting.",
    context:
      "Kontext: hostovaná verzia dáva 200 000 tokenov. Lokálne stojí každý ďalší token kontextu pamäť navyše k 18,1 GB.",
    precision:
      "Presnosť: hostovaná verzia beží v fp8, bežné lokálne nastavenie v 4 bitoch. Odpovede sa môžu líšiť aj pri rovnakých váhach.",
    privacy:
      "Súkromie: lokálne zostane každý prompt na tvojom počítači. Pri hostingu idú prompty k poskytovateľovi, ktorý model prevádzkuje.",
    legacy:
      "Aktuálnosť: existujú novšie abliterované modely GLM. Ak nemáš dôvod chcieť práve tento checkpoint, najprv ho porovnaj s aktuálnym.",
  },
  next: {
    title: "Súvisiace návody",
    intro: "Každý odpovedá na inú otázku.",
    gguf: "Výber kvantizácie GGUF a kontrola karty modelu",
    ollama: "Model bez cenzúry v Ollama krok za krokom",
    methods: "Abliterované modely vs bez cenzúry: čo abliterácia zmení v LLM",
    hosted: "Abliterovaný AI čet zadarmo online: modely s kontextom a cenou",
  },
  faq: {
    title: "Časté otázky",
    what: {
      q: "Čo je GLM 4.7 Flash Heretic?",
      a: "Abliterovaná verzia GLM-4.7-Flash od Z.ai, vytvorená nástrojom Heretic (v1.1.0) a zverejnená ako Olafangensan/GLM-4.7-Flash-heretic. Odmietnutí je menej, formát chatu sa nezmenil a karta uvádza KL divergenciu 0,0039 voči originálu.",
    },
    online: {
      q: "Kde môžem GLM 4.7 Flash Heretic používať online?",
      a: "Venice ho uvádza s týmto repozitárom ako zdrojom a {{appName}} ho ponúka v chate po jednorazovom potvrdení veku 18+, bez sťahovania.",
    },
    same: {
      q: "Je hostovaná verzia rovnaká ako GGUF na stiahnutie?",
      a: "Rovnaký checkpoint, iná presnosť. Venice uvádza fp8, súbory GGUF sú od Q4_K_M po BF16. Počítaj s malými rozdielmi v odpovediach.",
    },
    format: {
      q: "Akú šablónu chatu používa GLM 4.7 Flash Heretic?",
      a: "Šablónu GLM-4.7-Flash bez zmien: [gMASK]<sop>, potom role <|system|>, <|user|> a <|assistant|>, s <think> alebo </think> za poslednou značkou asistenta.",
    },
    refusals: {
      q: "Odmieta GLM 4.7 Flash Heretic ešte niečo?",
      a: "Karta uvádza 15 odmietnutí zo 100 testovacích promptov, meraných vlastným nástrojom Heretic. Menej než 50 pri origináli, ale nie nula. Sami sme to netestovali.",
    },
    successor: {
      q: "Existuje novší model, ktorý použiť namiesto neho?",
      a: "Na {{appName}} je aktuálnym odporúčaním v tejto línii {{successor}}. Pred prechodom porovnaj oba vedľa seba.",
    },
  },
  sources: {
    title: "Zdroje",
    intro:
      "Len primárne zdroje. Každý odkaz sme otvorili a každé číslo odčítali {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: karta základného modelu, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: karta, parametre abliterácie, odmietnutia, KL divergencia",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: súbory a poznámky",
    tool: "Heretic na GitHube: nástroj na abliteráciu a jeho hodnotiace nástroje",
    venice: "Dokumentácia Venice: zoznam textových modelov",
    veniceApi:
      "Verejné API modelov Venice: ID, zdroj, fp8, kontext, nastavenia uvažovania",
    template: "chat_template.jinja v repozitári Heretic",
    search: "Výsledky hľadania GLM-4.7-Flash-heretic na Hugging Face",
  },
  cta: {
    title: "Vyskúšaj presný checkpoint v prehliadači",
    subtitle:
      "Ukážkový vstup je už vyplnený. Jednorazové potvrdenie 18+ na {{appName}}, nič nesťahuješ.",
    start: "Otvoriť chat s príkladom",
    successor: "Pozri {{successor}}",
    models: "Porovnať všetky modely",
  },
};
