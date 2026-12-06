import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI alebo Character.AI: kto pustí tvoje postavy ďalej?",
    description:
      "Chub používa otvorené polia kariet Tavern a povoľuje NSFW. Character.AI zakazuje porno a karty neexportuje. Formáty, zverejnenie, súkromie a presun postáv.",
    category: "Porovnanie",
    imageAlt:
      "Chub AI alebo Character.AI: prenos postáv, zverejnenie a súkromie",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI alebo Character.AI, export postavy Character.AI, stiahnutie dát Character.AI, karta postavy Chub, Tavern Card V2, presun postáv z Character.AI, necenzurovaný čet s postavami, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Porovnanie",
    readTime: "8 min čítania",
    title: "Chub AI alebo Character.AI: odkiaľ môžu tvoje postavy odísť",
    subtitle:
      "Formáty kariet, zverejnenie, pravidlá pre obsah pre dospelých a súkromie podľa dokumentácie a centra pomoci oboch platforiem k {{date}}.",
  },
  intro: {
    lead: "Do jednej postavy vieš vložiť mesiace práce. Skutočná otázka neznie, ktorá stránka dnes lepšie četuje. Znie, či ťa postava nasleduje, keď sa zmenia pravidlá alebo ceny.",
    p2: "Chub AI stavia postavy z tých istých polí ako otvorený formát kariet Tavern, ktorý čítajú SillyTavern a RisuAI. Character.AI má vlastný formát a drží ho u seba. Tento návod porovnáva obe platformy z hľadiska prenosnosti, zverejnenia, obsahu pre dospelých a súkromia, s jedným rozpísaným príkladom presunu postavy.",
  },
  answer: {
    title: "Stručne",
    a: "Chub AI, ak chceš hranie rolí pre dospelých a postavy na otvorených poliach kariet. Jeho modely Mars stoja {{mars}} mesačne, alebo pripojíš vlastný API kľúč.",
    b: "Character.AI, ak chceš veľkú populárnu appku s hlasmi a bez nastavovania a akceptuješ jej pravidlá: žiadny pornografický obsah a overenie veku pre každého.",
    c: "Ak ti záleží na prenosnosti, drž si vlastnú kópiu každej postavy v súbore, nech používaš ktorúkoľvek stránku.",
  },
  table: {
    title: "Vedľa seba",
    intro: "K {{date}}, z dokumentácie Chub a centra pomoci Character.AI.",
    colTopic: "Téma",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Čo to je",
        a: "Platforma postáv a rozhranie na čet. Sama sa označuje za necenzurovanú.",
        b: "Populárna appka na čet s postavami na webe, iOS a Androide.",
      },
      adult: {
        label: "Obsah pre dospelých",
        a: "Povolený. Každá postava má hodnotenie SFW alebo NSFW.",
        b: "Pornografický obsah porušuje podmienky a podľa Character.AI nebude podporovaný nikdy.",
      },
      age: {
        label: "Overenie veku",
        a: "Dokumentácia neuvádza minimálny vek.",
        b: "Každý používateľ prejde overením veku cez Persona. Mladší ako 18 rokov dostanú režim čítania bez četu s postavami.",
      },
      models: {
        label: "Modely",
        a: "Modely Mars od Chub, alebo tvoj kľúč k OpenAI, Anthropic, OpenRouter, Google či NovelAI, alebo lokálny backend Kobold či Ooba.",
        b: "Vlastné štýly četu Character.AI, napríklad PipSqueak 2 v každom pláne a DeepSqueak a LongSqueak v platených plánoch.",
      },
      price: {
        label: "Cena",
        a: "Zadarmo s vlastným backendom. Mars: {{mars}} mesačne, neobmedzené správy.",
        b: "Zadarmo s neobmedzenými správami a reklamami. lite a c.ai+ pridávajú prémiové štýly, pamäť a menej alebo žiadne reklamy. c.ai+ stojí {{caiPlus}} ročne.",
      },
      format: {
        label: "Formát postavy",
        a: "Polia kariet Tavern: popis, scenár, ukážkové dialógy, systémový prompt, character book. Polia V2 vyžadujú prepínač Use V2 Spec.",
        b: "Vlastný formát. Pole Definition má až {{definitionChars}} znakov a ty rozhoduješ, či ho vidia iní.",
      },
      publish: {
        label: "Zverejnenie",
        a: "Verejná, Nezaradená (len cez odkaz) alebo Súkromná.",
        b: "Verejná, Nezaradená (len cez odkaz) alebo Súkromná. Zmeniť sa dá kedykoľvek.",
      },
      export: {
        label: "Získanie dát",
        a: "Čety exportuješ ako JSONL pre SillyTavern, PNG alebo text.",
        b: "Požiadaš o export dát účtu. Trvá {{exportWeeks}} týždne a odkaz na stiahnutie platí {{linkDays}} dní.",
      },
      training: {
        label: "Tréning na četoch",
        a: "Zásady ochrany súkromia Chub sa nám nezobrazili, takže nič netvrdíme.",
        b: "Obsah četov slúži na tréning modelov. Používatelia z EHP a Spojeného kráľovstva to môžu vypnúť v nastaveniach.",
      },
    },
  },
  cost: {
    title: "Ako presunúť postavu preč",
    intro: "Na oboch platformách fungujú tie isté tri kroky. Líši sa iba prvý.",
    a: "Získaj surový text. Na Chub otvor editor postavy a skopíruj polia definície, alebo exportuj čet ako JSONL pre SillyTavern. Na Character.AI skopíruj vlastnú Definition, alebo požiadaj o export dát a počkaj {{exportWeeks}} týždne.",
    b: "Vlož ho do karty. Súbor Character Card V2 alebo V3 (JSON, alebo PNG s dátami vnútri) čítajú SillyTavern, RisuAI aj Chub. Meno, popis, osobnosť, scenár, prvá správa a ukážkový dialóg sa prenesú jedna k jednej.",
    c: "Súbor si nechaj. Karta na tvojom disku prežije zdražovanie, nové pravidlá aj zmazané účty.",
    math: "Character.AI importuje lorebooky ako JSON alebo obyčajný text do {{lorebookMb}} MB, no export postáv nepopisuje. Chub popisuje export četov, nie stiahnutie súboru karty, tak si to over na stránke postavy, kým sa na to spoľahneš.",
  },
  example: {
    title: "Príklad: jedna postava, dve platformy",
    intro:
      "Povedzme, že si napísal túto postavu a chceš ju na oboch stránkach plus zálohu:",
    inputLabel: "Ilustračný vstup používateľa, nie odpoveď modelu",
    input:
      "Sestra Ilse, mníška archivárka v zatopenom opátstve, mení zakázané knihy za klebety. Hovorí krátko a suchopárne. Pozdrav: Kvapkáš mi na rukopisy.",
    aTitle: "Na Chub AI",
    aOne: "Create Character, vyplníš popis, scenár, úvodnú správu a ukážkové dialógy a ohodnotíš SFW alebo NSFW.",
    aTwo: "Vyberieš Verejná, Nezaradená alebo Súkromná, potom Mars alebo vlastný API kľúč.",
    aThree:
      "Tvoje polia už zodpovedajú štruktúre karty Tavern, takže ten istý text pôjde rovno do SillyTavern či RisuAI.",
    bTitle: "Na Character.AI",
    bOne: "Vytvoríš postavu, napíšeš pozdrav a Definition, vyberieš hlas.",
    bTwo: "Definition musí byť bez sexuálneho obsahu: platforma ho nepovoľuje.",
    bThree:
      "Rozhodni, či je Definition viditeľná pre iných. Ak ju skryješ, neskôr ju skopíruješ len ty.",
    bFour: "Ten istý text vlož ako zálohu do vlastného súboru karty.",
  },
  criteria: {
    title: "Ako sa rozhodnúť",
    aTitle: "Chub AI sa hodí, ak",
    aOne: "píšeš fikciu pre dospelých alebo temné príbehy a nechceš filter obsahu na postavách.",
    aTwo: "už používaš SillyTavern alebo RisuAI a chceš všade tie isté polia kariet.",
    aThree: "chceš si vybrať model, aj cez vlastný API kľúč alebo lokálne.",
    bTitle: "Character.AI sa hodí, ak",
    bOne: "chceš vyladenú mobilnú appku, hlasy a obrovské publikum pre verejné postavy.",
    bTwo: "tvoje príbehy zostávajú v medziach pravidiel obsahu.",
    bThree: "ti nevadí, že postavy zostanú na Character.AI.",
  },
  limits: {
    title: "Čo toto porovnanie nepovie",
    intro: "Uvádzame len to, čo platformy zverejňujú. Niečo chýba.",
    one: "Zásady súkromia a podmienky Chub sa zobrazia iba cez skript v prehliadači a nevrátili nám žiadny text, takže uchovávanie četov na Chub tu nie je overené.",
    two: "Dokumentácia Chub nepopisuje stiahnutie súboru karty. Mnohí používatelia hlásia takú možnosť na stránkach postáv, my sme ju neoverili.",
    three:
      "Mesačné ceny a cena lite na Character.AI neboli na verejnej stránke plánov čitateľné. Uvádzame len ročnú cenu c.ai+.",
    four: "Kopírovanie cudzej verejnej postavy na inú stránku závisí od súhlasu autora a podmienok stránok. Vlastné postavy presúvaj voľne.",
  },
  us: {
    title: "Kam zapadá {{appName}}",
    intro:
      "Prenosné zámerne. {{modelCount}} modelov v jednom čete, z toho {{uncensored}} necenzurovaných.",
    cards:
      "Karty dnu: importuj Character Card V1, V2 alebo V3 ako .json alebo .png. Lorebooky a skripty z karty sa neimportujú a nič z nej sa nespúšťa.",
    models:
      "Character.AI dnu: vlož verejný odkaz z Character.AI alebo Talkie. Skopírujeme, čo stránka verejne ukazuje (meno, avatar, pozdrav, popis, definíciu, tagy), a uvedieme pôvodného autora. Vyžaduje prihlásenie.",
    privacy:
      "Karty von: exportuj ktorúkoľvek svoju postavu ako Character Card V2 v PNG a JSON pre SillyTavern, RisuAI alebo Chub.",
    api: "Zverejnenie: Súkromná, Nezaradená alebo Verejná, ako na oboch platformách. Necenzurované modely potrebujú jednorazové potvrdenie 18+ a inkognito čety zostávajú v prehliadači.",
    weak: "Kde vyhrávajú iní: knižnica kariet Chub aj verejný katalóg Character.AI sú oveľa väčšie ako náš a Character.AI má vyladenejšiu mobilnú appku.",
    skillsLink: "Prezrieť postavy a skilly",
    buildLink: "Vytvor alebo importuj postavu",
    modelLink: "Návod: hranie rolí s AI bez cenzúry",
    versusLink: "{{appName}} vs Character.AI: celé porovnanie",
  },
  faq: {
    title: "Časté otázky",
    which: {
      q: "Čo je lepšie, Chub AI alebo Character.AI?",
      a: "Na hranie rolí pre dospelých a otvorené formáty kariet Chub AI. Na populárnu appku s hlasmi v prísnych pravidlách obsahu Character.AI. Každá rieši inú potrebu.",
    },
    export: {
      q: "Dá sa postava z Character.AI exportovať?",
      a: "Character.AI nepopisuje export do karty postavy. Môžeš požiadať o dáta účtu, čo trvá {{exportWeeks}} týždne, alebo ručne skopírovať Definition vlastnej postavy.",
    },
    move: {
      q: "Ako presuniem postavu z Character.AI do Chub alebo SillyTavern?",
      a: "Skopíruj meno, pozdrav a Definition do novej karty postavy. Pozdrav sa stane prvou správou, Definition popisom a ukážkovým dialógom. Potom kartu importuj, kam potrebuješ.",
    },
    adult: {
      q: "Povoľuje Character.AI NSFW?",
      a: "Nie. Centrum pomoci uvádza, že pornografický obsah porušuje podmienky a podporovaný nebude. Chub povoľuje NSFW postavy a každú hodnotí ako SFW alebo NSFW.",
    },
    private: {
      q: "Trénuje Character.AI na mojich četoch?",
      a: "Áno, podľa centra pomoci slúži obsah četov na tréning modelov. Používatelia z EHP a Spojeného kráľovstva môžu v nastaveniach vypnúť Improve the Model for Everyone.",
    },
  },
  sources: {
    title: "Zdroje",
    intro: "Iba primárne zdroje, každý prečítaný {{date}}.",
    items: {
      chubStart: "Dokumentácia Chub: začíname.",
      chubApi: "Dokumentácia Chub: API pripojenia a cena Mars.",
      chubCreate: "Dokumentácia Chub: tvorba postáv, viditeľnosť a polia V2.",
      chubLore: "Dokumentácia Chub: lorebooky.",
      chubChat: "Dokumentácia Chub: stránka četu a export.",
      chubThirdParty: "Dokumentácia Chub: modely Chub v iných rozhraniach.",
      caiNsfw: "Pomoc Character.AI: What about NSFW?",
      caiAge: "Pomoc Character.AI: overenie veku.",
      caiPlans: "Character.AI: stránka plánov.",
      caiLite: "Pomoc Character.AI: About (c.ai) lite.",
      caiDefinition: "Pomoc Character.AI: Character Definition.",
      caiSharing: "Pomoc Character.AI: zdieľanie a viditeľnosť.",
      caiDownload: "Pomoc Character.AI: stiahnutie dát.",
      caiLorebook: "Pomoc Character.AI: import lorebookov.",
      caiTraining: "Pomoc Character.AI: nastavenia tréningu modelov.",
      cardV2: "Špecifikácia Character Card V2.",
      cardV3: "Špecifikácia Character Card V3 (návrh).",
    },
  },
  cta: {
    title: "Tvoje postavy. Tvoje súbory.",
    subtitle:
      "Importuj kartu, vyber model, četuj. {{guestCredits}} kreditov zadarmo mesačne, na vyskúšanie bez účtu.",
    start: "Spusti hranie rolí",
    chat: "Otvor inkognito chat",
  },
};
