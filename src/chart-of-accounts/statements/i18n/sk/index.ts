import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Účtovná závierka",
  description:
    "Zostavte súvahu a výkaz ziskov a strát zo zaúčtovaných zápisov. Pred exportom skontrolujte oba roky.",
  company: "Účtovná jednotka",
  year: "Rok začiatku účtovného obdobia",
  classification: "Veľkostná skupina podľa predpisov",
  country: "Krajina",
  currency: "Funkčná mena",
  current: "Bežné obdobie",
  previous: "Predchádzajúce obdobie",
  form: "Úradný formulár",
  lines: "Riadky výkazov",
  accounts: "Účty hlavnej knihy",
  checks: "Rozdiely pri kontrole (bežné / predchádzajúce obdobie)",
  blockers: "Otvorené body",
  downloadWorksheet: "Stiahnuť pracovný výkaz s podkladmi",
  downloadXml: "Stiahnuť overené XML",
  reviewToken: "Kontrolný odtlačok podkladov",
  preparedAt: "Dátum prípravy podkladov",
  ready: "Pracovný výkaz je pripravený",
  export: "Skontrolovať podklady na export XML",
  exportDescription:
    "Zadajte odkazy na podklady účtovníka a overte výkazy podľa úradnej schémy XML.",
  review: "Odkaz na kontrolu účtovníka",
  notes: "Odkaz na skontrolované poznámky",
  largeSchedules: "Odkaz na prehľad peňažných tokov a pohyb vlastného imania",
  reviewed: "Potvrdzujem kontrolu oboch období a údajov pre podanie.",
  nace: "SK NACE (napr. 62.01.0)",
  street: "Ulica sídla",
  buildingNumber: "Číslo domu",
  registrationReference: "Obchodný register a číslo zápisu",
  preparedOn: "Dátum zostavenia závierky",
  approvedOn: "Dátum schválenia (ak bola schválená)",
  prepare: "Zostaviť pracovný výkaz",
  validate: "Overiť a vytvoriť XML",
  validated: "XML spĺňa úradnú schému",
  attachNotes:
    "Pri podaní priložte schválené poznámky samostatne. Pracovné podklady uložte spolu s XML.",
  filing: "Otvoriť návrh v registri podaní",
  checklist:
    "Overte zatriedenie a druh závierky, povinnosť auditu, zverejňované údaje, otváracie a porovnávacie hodnoty, analytické účty, zákaz vzájomného započítania, závierkové kurzy a daňové a oceňovacie úpravy. Pri bežnom formulári potvrďte, že čistý obrat tvoria výlučne priradené tržby. Uveďte odkazy na skontrolované pracovné podklady a vyhotovené poznámky.",
  sources: "Úradné zdroje",
  effectiveFrom: "Účinnosť formulára od",
  mappedDates: "Obdobie overeného priradenia účtov",
  rules: "Účtovné predpisy",
  measure: "Opatrenie Ministerstva financií SR",
  act: "Zákon o účtovníctve",
  instructions: "Poučenie k formuláru",
  schema: "Úradná schéma XSD a SHA-256",
  copied: "Skopírované",
  copyFailed: "Kopírovanie zlyhalo",
  copyWorksheet: "Skopírovať pracovný výkaz",
  copyXml: "Skopírovať XML",
  unavailable: "Nedostupné",
  balance: "Súvaha",
  income: "Výkaz ziskov a strát",
  trace: "Zdrojové účty",
  turnover: "Čistý obrat",
  size: {
    micro: "Mikro účtovná jednotka",
    small: "Malá účtovná jednotka (Úč POD)",
    large: "Veľká účtovná jednotka (Úč POD)",
  },
  check: {
    trial: "Obratová predvaha, rozdiel MD a D",
    balance: "Majetok po odpočítaní záväzkov, vlastného imania a výsledku",
    result: "Rozdiel výsledku v súvahe a vo výkaze ziskov a strát",
  },
  errors: {
    forbidden:
      "Prístup má účtovník, správca alebo vlastník s aktívnym členstvom.",
    invalid: "Skontrolujte účtovnú jednotku, obdobie a údaje pre podanie.",
    missing: "Účtovná jednotka alebo rozsah výkazu nie sú k dispozícii.",
    conflict: "Z týchto údajov sa závierka nedá zostaviť.",
    server: "Príprava závierky zlyhala. Skúste znova.",
    changed: "Zostavte pracovný výkaz znova a skontrolujte aktuálne čísla.",
  },
  blocker: {
    entity:
      "Tento postup je určený pre oprávnené obchodné spoločnosti. Pri fyzickej osobe podnikateľovi použite pracovný výkaz z hlavnej knihy.",
    country:
      "Pre túto krajinu nemáme overené členenie závierky. Skontrolujte pracovný výkaz z hlavnej knihy.",
    fiscal: "Overte začiatok účtovného roka a vyberte už skončený rok.",
    classification:
      "Zatriedenie účtovnej jednotky potvrďte podľa platných predpisov.",
    effective:
      "Formulár alebo priradenie účtov nemáme k týmto dátumom overené.",
    comparative:
      "V bezprostredne predchádzajúcom roku účtovné obdobia chýbajú alebo sa prekrývajú.",
    periods: "V bežnom roku účtovné obdobia chýbajú alebo sa prekrývajú.",
    open: "Pred exportom XML uzavrite toto účtovné obdobie.",
    draft: "Pred exportom tento rozpracovaný zápis zaúčtujte alebo vyriešte.",
    empty: "V tomto roku chýbajú zaúčtované zápisy, ktoré by doložili údaje.",
    limit:
      "Počet zápisov presiahol limit. Úplná kontrola hlavnej knihy nie je možná.",
    currency: "Overte funkčnú menu. Slovenský export vyžaduje EUR.",
    valuation:
      "V riadku chýba použiteľná suma vo funkčnej mene. Skontrolujte zaúčtovaný kurz a ocenenie.",
    journal:
      "Skontrolujte úplnosť zápisu, väzbu na jednotku a obdobie a zhodu MD s D.",
    mapping: "Tento účet potrebuje overené priradenie k výkazu.",
    maturity:
      "Doložte zostatkovú splatnosť, protistrany a členenie zostatkov MD a D.",
    correction:
      "Doložte brutto hodnotu, odpisy, opravné položky alebo podklady k oceneniu.",
    allocation:
      "Odsúhlaste otvorenie a uzavretie účtu alebo rozdelenie výsledku minulého obdobia.",
    sign: "Účet má opačný zostatok. Overte preradenie a prípadné započítanie.",
    trial: "Zaúčtované strany MD a D sa nerovnajú.",
    balance:
      "Majetok sa nerovná zdrojom krytia po zohľadnení výsledku hospodárenia.",
    result:
      "Výsledok zo súvahy a výkazu ziskov a strát nesúhlasí s účtovníctvom.",
    rounding:
      "Sumy v celých eurách sa nezhodujú. Skontrolujte zaokrúhľovanie výkazov bez zmeny účtovných zápisov.",
    review: "Uveďte odkaz na kontrolu účtovníka a potvrďte ju.",
    notes: "Uveďte odkaz na samostatne zostavené poznámky k závierke.",
    largeSchedules:
      "Uveďte odkaz na prehľad peňažných tokov a prehľad pohybu vlastného imania v poznámkach veľkej účtovnej jednotky.",
    identity:
      "Skontrolujte obchodné meno, DIČ, IČO, sídlo, SK NACE, register a dátumy závierky.",
    validator:
      "Overenie podľa úradnej schémy XSD sa nepodarilo. XML sa nevytvorilo.",
    changed:
      "Po kontrole sa zmenila jednotka, rozsah alebo zápisy. Zostavte pracovný výkaz znova.",
  },
};
