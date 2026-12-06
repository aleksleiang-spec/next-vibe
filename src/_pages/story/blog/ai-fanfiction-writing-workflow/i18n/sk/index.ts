import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfikcia s AI: od biblie príbehu po úpravy | {{appName}}",
    description:
      "Fanfikcia s AI, ktorá drží kánon: biblia príbehu, ktorú model číta pri každej odpovedi, kontrola kontinuity po kapitole a kolo úprav. Hotové prompty.",
    category: "Sprievodca písaním",
    imageAlt: "Biblia príbehu, kontrola kontinuity a úpravy pri fanfikcii s AI",
    keywords:
      "fanfikcia AI, písanie fanfikcie s AI, AI na fanfikcie bez filtra, necenzurovaná AI na písanie, AI spisovateľ bez cenzúry, biblia príbehu AI, kontinuita AI, fanfiction AI, {{appName}}",
  },
  hero: {
    backToBlog: "Späť na blog",
    category: "Sprievodca písaním",
    readTime: "9 min čítania",
    title: "Fanfikcia s AI, ktorá drží kánon: biblia, kontrola, úpravy",
    subtitle:
      "Štyri kroky k dlhej fanfikcii s necenzurovanou AI, ukázané na vymyslenom svete. Každý prompt je pripravený na skopírovanie.",
  },
  intro: {
    lead: "Fanfikcie písané s AI sa rozpadajú vždy z tých istých dôvodov. Model si kánon pamätá len napoly, postavy strácajú hlas a šiesty deň príde pred tretím. Lepší jednoriadkový prompt to nevyrieši. Vyrieši to biblia príbehu, kontrola kontinuity po každej kapitole a kolo úprav, ktoré máte pod kontrolou.",
    p2: "Nižšie nájdete štyri kroky na svete vymyslenom pre tento návod, s presnými promptmi. Potom: ktorý zo {{fictionCount}} modelov na fikciu na {{appName}} použiť na ktorý krok, čo hovoria archívy a autorské právo o fanfikcii písanej s pomocou AI a kde táto metóda stále zlyháva.",
  },
  problems: {
    title: "Prečo sa dlhé fanfikcie s AI rozpadajú",
    intro: "Štyri chyby. Každú zvládne štruktúra.",
    canon:
      "Posun kánonu. Model pozná fandom len útržkovito a medzery vypĺňa sebavedomými výmyslami. Zlá farba očí v druhej kapitole je v desiatej celou dejovou linkou.",
    voice:
      "Postavy mimo seba. Bez písaných pravidiel hlasu znie postupne každá postava ako ten istý zdvorilý rozprávač.",
    timeline:
      "Rozbitá časová os. Dlhé chaty vytláčajú prvé kapitoly z pamäte modelu. Udalosti sa opakujú alebo prídu v zlom poradí.",
    soften:
      "Zjemnený kánon. Ak má predloha vojnu, smútok alebo brutálneho záporáka, bežní asistenti to orežú. Necenzurovaný model napíše kánon taký temný, aký je.",
  },
  example: {
    title: "Príklad: vlastný svet",
    intro:
      "Používame vymyslený seriál, aby sme si od nikoho nepožičiavali postavy.",
    premise:
      "Tidewater Lanterns je vymyslený seriál o majáku na ostrove Gullrock. V kánone učnica Wren odíde z ostrova po tom, čo strážkyňa majáka Maren Hale zahynie v búrke. Naša fanfikcia je alternatívny vesmír: Wren zostane a svetlo drží sama. Pre tínedžerov. Smútok, búrky, jedna smrť mimo scény.",
    note: "Dosaďte svoj fandom. Štruktúra ostáva rovnaká: fakty kánonu, ktoré neporušíte, bod, kde sa váš príbeh odkláňa, a pravidlá pre každú postavu.",
  },
  workflow: {
    title: "Postup v štyroch krokoch",
    intro: "Jeden chat na jeden príbeh. Najprv biblia, potom kapitoly.",
    branch:
      "Pred riskantnou scénou otvorte menu pri správe a vytvorte z nej vetvu rozhovoru. Pôvodné vlákno ostane, ako bolo, a vetva skúša druhú verziu. Ak chcete porovnať modely, v tom istom menu zopakujte jednu odpoveď s iným modelom.",
    illustrative:
      "Všetky prompty na tejto stránke sú ukážkové vstupy, ktoré sme napísali my. Výstupy modelov neukazujeme: líšia sa podľa modelu aj behu.",
  },
  bible: {
    title: "Napíšte bibliu príbehu",
    body: "Biblia je jediný zdroj pravdy, ktorý model číta pri každej odpovedi. Držte ju takú krátku, aby sa dala poslať zakaždým, zhruba stranu. Fakty zapisujte ako pravidlá, nie ako prózu.",
    filename: "biblia-pribehu.txt",
    template:
      'BIBLIA PRÍBEHU: Tidewater Lanterns, "Udržať svetlo" (AU)\nPredloha: vymyslený seriál (príklad pre tento návod)\n\nODBOČKA\nKánon, 2. séria, 9. diel: Wren po Marenine pohrebe opustí Gullrock.\nTento príbeh: Wren zostane a svetlo drží sama.\n\nVHODNÉ PRE: tínedžerov. Smútok, búrky, jedna smrť mimo scény. Nič explicitné.\n\nFAKTY KÁNONU (nikdy nemeniť)\n- Maren Hale strážila maják na Gullrocku 22 rokov. Zahynula v októbrovej búrke.\n- Lampa svieti na olej. Vysielačka na ostrove je od 4. dielu mŕtva.\n- Wren má 17 rokov, je ľaváčka a bojí sa pivnice.\n\nPOSTAVY\n- Wren: krátke vety, suchý humor, nikdy nepovie "som v pohode".\n  Chce: dokázať, že svetlo udrží. Tajomstvo: prepásla varovanie pred búrkou.\n- Tobias Reed: pašerák. Zdvorilý. Klame len v maličkostiach.\n\nČASOVÁ OS\nDeň 1 pohreb. Deň 3 zásobovacia loď nepríde. Deň 6 pristane Tobias.\n\nŠTÝL\nMinulý čas, tretia osoba blízko Wren, najviac 2 500 slov na kapitolu.\n\nOTVORENÉ NITKY (zatiaľ nerozuzľovať)\n- Kto prerezal kábel vysielačky.\n- Chýbajúca posledná strana Marenininho lodného denníka.',
    where:
      "Bibliu môžete držať na dvoch miestach. Vložte ju ako prvú správu do chatu s príbehom. Alebo si vytvorte zručnosť s bibliou ako systémovým promptom a pripnutým modelom na písanie, potom každý nový chat s kapitolou začne s bibliou načítanou.",
    skillLink: "Ako vytvoriť zručnosť",
  },
  scene: {
    title: "Jedna scéna na požiadavku",
    body: "Uveďte uhol pohľadu, dejový zvrat, dĺžku a čo musí ostať otvorené. Malé požiadavky držia hlas pokope a kontrola v kroku 3 vyjde lacno.",
    filename: "prompt-sceny.txt",
    prompt:
      "Podľa biblie príbehu napíš 3. kapitolu, 2. scénu.\nUhol pohľadu: Wren.\nDej: Tobias prosí, či môže prespať. Wren ho pustí dnu, no schová lodný denník.\nDĺžka: asi 900 slov.\nSkonči replikou.\nNerozuzľuj nitku s káblom vysielačky.",
  },
  check: {
    title: "Spustite kontrolu kontinuity",
    body: "Po každej kapitole žiadajte zoznam problémov, nie prepis. Zoznam ukáže, čo je zle. Prepis to skryje.",
    filename: "kontrola-kontinuity.txt",
    prompt:
      "Skontroluj kapitolu nižšie podľa biblie príbehu. Nič neprepisuj.\nKaždý problém uveď v tomto tvare:\ncitát | porušený riadok biblie | prečo\nSkontroluj: fakty kánonu, dni na časovej osi, hlas každej postavy, otvorené nitky vyriešené priskoro.\nAk nič nenájdeš, povedz to.\n\n[vložte kapitolu]",
    secondModel:
      "Kontrolu spustite na inom modeli než na tom, ktorý kapitolu napísal. Vlastné chyby model ľahko prehliadne.",
  },
  revise: {
    title: "Úpravy v troch kolách",
    body: "Jedna téma na kolo. Keď všetko zmiešate, model prepíše všetko naraz.",
    pass1: "Kontinuita: opravte len to, čo označila kontrola.",
    pass2: "Hlas: znie každý riadok tak, ako biblia opisuje danú postavu?",
    pass3:
      "Redakcia: rytmus, opakovania, slabé slovesá. Dej ostáva nedotknutý.",
    filename: "kolo-uprav.txt",
    prompt:
      "Kolo 2, len hlas.\nOznač každý riadok, v ktorom Wren neznie ako v biblii príbehu.\nKu každému navrhni jednu náhradu.\nDej aj dĺžka ostávajú bez zmeny.",
  },
  models: {
    title: "Ktorý model na ktorý krok",
    intro:
      "{{fictionCount}} necenzurovaných modelov na {{appName}} je označených na fikciu. Tu sú dôležité hlavne dve úlohy. Živé údaje z nášho registra modelov.",
    longTitle: "Biblia a veľa kapitol: {{longestName}}",
    long: "Najväčšia pamäť spomedzi modelov na fikciu: približne {{longestPages}} strán. Biblia, osnova a doterajšie kapitoly sa zmestia naraz. {{longestPrice}} za referenčnú správu.",
    cheapTitle: "Lacné koncepty a kontroly: {{cheapestName}}",
    cheap:
      "Najlacnejší zo zvyšných modelov na fikciu, približne {{cheapestPages}} strán pamäte. Dobrý na desať rôznych začiatkov alebo kontrolu kontinuity ako druhý názor. {{cheapestPrice}} za referenčnú správu.",
    chatLink: "Písať s {{model}}",
    ruleFit:
      "Skúška miesta: biblia a posledné kapitoly sa musia zmestiť do pamäte modelu. Ak nie, vezmite model s viac stranami alebo zhrňte.",
    ruleSummary:
      "Každých pár kapitol si vypýtajte zhrnutie udalostí a doplňte ho do časovej osi v biblii. Potom začnite nový chat s aktuálnou bibliou.",
    ruleDark:
      "Kánon s vojnou, smútkom alebo krutosťou: tieto scény napíšte najprv na necenzurovanom modeli, aby nič nevypadlo, a potom upravujte ako zvyčajne.",
    writerSkill: "Zručnosť Uncensored Writer: temná fikcia bez zjemňovania",
    storytellerSkill: "Zručnosť Storyteller: stavba a tempo dlhých príbehov",
  },
  posting: {
    title: "Zverejnenie fanfikcie písanej s AI: čo hovoria pravidlá",
    intro: "Overte si pravidlá miesta, kde publikujete. Dva aktuálne body.",
    ao3: "Archive of Our Own: podľa oznámenia z 13. mája 2023 jeho podmienky nezakazujú fanúšikovské diela vytvorené úplne alebo čiastočne nástrojmi AI, ak inak spĺňajú podmienky fanúšikovského diela.",
    spam: "To isté oznámenie upozorňuje, že diela vytvorené AI môžu porušiť pravidlá proti spamu, napríklad pri veľa dielach v krátkom čase.",
    copyright:
      "Úrad pre autorské práva USA, január 2025: samotné prompty nedávajú dosť kontroly na ochranu. Váš vlastný text aj váš tvorivý výber, usporiadanie a úpravy výstupu AI môžu byť chránené.",
    canon:
      "Fanfikcia používa cudzí svet. Táto otázka existuje s AI aj bez nej a rozhoduje o nej politika držiteľa práv. Táto stránka nie je právna rada.",
  },
  limits: {
    title: "Kde metóda stále zlyháva",
    intro: "Štruktúra pomáha. Spoľahlivým model neurobí.",
    invent:
      "Model môže stále vymýšľať kánon. Čo nie je v biblii, je odhad. Zapíšte si, na čom vám záleží.",
    miss: "Kontrola kontinuity môže problém prehliadnuť alebo nahlásiť falošný. Posledné slovo máte vy.",
    memory:
      "Veľmi dlhé príbehy prerastú každú pamäť. Zhrnutia strácajú detaily. Udržiavajte bibliu namiesto toho, aby ste verili histórii chatu.",
    privacy:
      "Inkognito chaty sú uložené vo vašom prehliadači, nie na našich serveroch. Poskytovateľ, ktorý model prevádzkuje, aj tak vidí každý prompt, aby mohol odpovedať.",
    callout:
      "Necenzurované modely vyžadujú jednorazové potvrdenie veku 18+. Naše podmienky aj tak zakazujú nezákonný obsah a všetko, čo mieri na skutočných ľudí, bez ohľadu na fandom.",
  },
  faq: {
    title: "Časté otázky",
    best: {
      q: "Aká AI bez cenzúry na fanfikcie je najlepšia?",
      a: "Na dlhé fanfikcie tá, ktorá udrží naraz bibliu aj posledné kapitoly: na {{appName}} je to {{longestName}}, približne {{longestPages}} strán. Na koncepty a kontroly stačí lacnejší model ako {{cheapestName}}. Všetkých {{fictionCount}} modelov na fikciu je necenzurovaných a beží v tom istom chate.",
    },
    canon: {
      q: "Ako zabrániť, aby AI porušovala kánon?",
      a: "Zapíšte fakty kánonu do biblie príbehu a povedzte modelu, že ich nikdy nesmie meniť. Po každej kapitole spustite kontrolu kontinuity, ktorá vypíše problémy voči biblii namiesto prepisovania.",
    },
    length: {
      q: "Aká dlhá môže byť fanfikcia s AI, kým stratí niť?",
      a: "Kým sa biblia a posledné kapitoly zmestia do pamäte modelu. Najväčší model na fikciu u nás udrží približne {{longestPages}} strán. Potom zhrňte staré kapitoly do časovej osi biblie a začnite nový chat.",
    },
    ao3: {
      q: "Môžem zverejniť fanfikciu písanú s AI na AO3?",
      a: "Podľa oznámenia AO3 z 13. mája 2023 podmienky nezakazujú fanúšikovské diela vytvorené úplne alebo čiastočne s AI, ak sú fanúšikovskými dielami. Veľa diel v krátkom čase môže byť považované za spam. Pred zverejnením si overte aktuálne pravidlá.",
    },
    rights: {
      q: "Patrí mi fanfikcia písaná s pomocou AI?",
      a: "Na {{appName}} si ponechávate práva k svojmu textu. Podľa Úradu pre autorské práva USA (január 2025) sa počíta vaše písanie a tvorivé úpravy, samotné prompty nie. Postavy naďalej patria držiteľovi práv.",
    },
    adult: {
      q: "Môžem písať temné fanfikcie alebo pre dospelých?",
      a: "Áno, po jednorazovom potvrdení veku 18+. Necenzurované modely píšu temný kánon bez škrtov. Nezákonný obsah zostáva podľa našich podmienok zakázaný, bez ohľadu na fandom.",
    },
    writerLink: "Necenzurovaná AI na písanie príbehov: modely a ceny",
    roleplayLink: "Rolové hry s AI bez cenzúry",
    bestLink: "Najlepší necenzurovaný LLM podľa úlohy",
  },
  sources: {
    title: "Zdroje",
    intro:
      "Externé fakty na tejto stránke, overené {{date}}. Názvy modelov, strany a ceny pochádzajú z nášho registra modelov.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13. mája 2023: fanúšikovské diela vytvorené AI povolené, upozornenie na spam.',
    ao3Content:
      "Content Policy služby Archive of Our Own, účinná od 19. novembra 2024: diela musia byť fanúšikovské, pravidlá proti spamu.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, január 2025.",
    own: "Naša strana: register modelov a vstavané zručnosti Writer a Storyteller, čítané naživo pri vykreslení stránky.",
  },
  cta: {
    title: "Najprv biblia. Potom príbeh.",
    subtitle:
      "{{guestCredits}} bezplatných kreditov mesačne, bez účtu. Začnite modelom, ktorý udrží najviac strán.",
    start: "Začať fanfikciu",
    skills: "Prezrieť zručnosti na písanie",
  },
};
