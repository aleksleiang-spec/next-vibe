import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Späť",
  list: {
    title: "Register podaní",
    description:
      "Prezerajte podania a originály potvrdení podľa firmy a obdobia.",
    empty: "Pre tento výber nie sú evidované žiadne podania.",
    chooseCompany: "Vyberte firmu, ktorej podania chcete zobraziť.",
    loading: "Načítava sa história podaní…",
    clearPeriod: "Všetky obdobia",
    previous: "Predchádzajúca",
    page: "Strana {{page}}",
    next: "Nasledujúca",
    total: "Podania",
  },
  draft: {
    title: "Nový návrh podania",
    description:
      "Vyberte druh podania, obdobie a spôsob spracovania. Register uloží presnú kópiu súboru.",
    save: "Uložiť návrh",
    saved: "Návrh zaevidovaný",
    statementDates: "Oba dátumy zadajte vo formáte RRRR-MM-DD.",
    vatPeriod:
      "Použite RRRR-MM, RRRR-Q1 až RRRR-Q4 alebo pri ročnom podaní RRRR.",
    controlHelp:
      "Ak chcete z výkazu pripraviť riadny KVDPH, súbor neprikladajte. Pri oprave alebo náhrade potvrdeného podania priložte oficiálne XML.",
    attachmentHelp:
      "Priložte presný súbor PDF alebo XML, ktorý chcete podať. Zadajte kód tlačiva uvedený v súbore. Najviac 2 MiB.",
  },
  actions: {
    title: "Spracovanie podania",
    description: "Vyberte krok a skontrolujte údaje o podaní.",
    export: "Pripraviť na stiahnutie",
    simulate: "Spustiť simuláciu",
    confirm: "Zaevidovať potvrdenie o prijatí",
    saved: "Podanie aktualizované",
    save: "Použiť",
    exportHelp:
      "Uložený súbor podajte cez príslušný portál. Kladné potvrdenie úradu si uložte a zaevidujte ho tu.",
    simulationHelp: "Simulácia prebieha lokálne a vytvorí iba skúšobné číslo.",
    confirmedHelp:
      "Oprávnená osoba zaevidovala kladné potvrdenie od uvedeného úradu.",
    receiptHelp:
      "Zadajte dátumy vo formáte RRRR-MM-DD a priložte originál kladného potvrdenia vo formáte PDF alebo XML. Najviac 2 MiB.",
    attest:
      "Overil som, že kladné potvrdenie úradu patrí tejto firme, tomuto obdobiu a presne tomuto súboru.",
    saveOriginal: "Uložiť originál súboru",
    portal: "Portál na podávanie",
    guide: "Oficiálna príručka eDane",
    form: "Oficiálne tlačivo alebo pokyny",
    report: "Otvoriť zdrojový výkaz",
    replace: "Vytvoriť náhradné podanie",
    correct: "Vytvoriť opravu",
  },
  original: {
    title: "Originál potvrdenia o prijatí",
    description:
      "Stiahnite presný súbor, ktorý bol priložený pri evidovaní potvrdenia.",
  },
  fields: {
    company: "Firma",
    filing: "ID podania",
    country: "Krajina",
    kind: "Druh podania",
    mode: "Spôsob spracovania",
    status: "Stav",
    source: "Zdroj súboru",
    period: "Obdobie DPH",
    from: "Začiatok obdobia",
    to: "Koniec obdobia",
    form: "Kód tlačiva",
    formFrom: "Platnosť tlačiva od",
    formTo: "Platnosť tlačiva do",
    previous: "ID predchádzajúceho podania",
    relation: "Vzťah k podaniu",
    artifact: "Súbor podania",
    mediaType: "Typ súboru",
    original: "Originál súboru",
    sha256: "SHA-256",
    created: "Návrh zaevidovaný",
    operator: "Zodpovedná osoba",
    platform: "Prístupový kanál",
    downloaded: "Súbor sprístupnený",
    resolved: "Výsledok zaevidovaný",
    successor: "ID nasledujúceho podania",
    simulation: "Číslo simulácie",
    reference: "Evidenčné číslo potvrdenia",
    issuer: "Vydávajúci úrad",
    submitted: "Dátum podania",
    acknowledged: "Dátum potvrdenia",
    receipt: "Kladné potvrdenie o prijatí",
    page: "Strana",
  },
  kinds: {
    vat: "Priznanie k DPH",
    control: "Kontrolný výkaz DPH",
    statements: "Účtovná závierka",
  },
  modes: {
    manual: "Ručné podanie",
    sandbox: "Lokálne skúšobné prostredie",
  },
  statuses: {
    draft: "Návrh",
    downloaded: "Stiahnuté",
    simulated: "Simulované",
    confirmed: "Potvrdené obsluhou",
  },
  relations: {
    correction: "Oprava podania",
    replacement: "Náhrada podania",
  },
  sources: {
    report: "Vytvorené zo zdrojového výkazu",
    operator: "Originál priložila obsluha",
  },
  errors: {
    invalid: "Skontrolujte údaje o podaní.",
    forbidden: "Na túto operáciu potrebujete príslušné oprávnenie vo firme.",
    missing: "Pre túto firmu a ID sa nenašlo podanie ani jeho originál.",
    conflict:
      "Krok nie je možný vzhľadom na stav podania, súvisiace podanie alebo potvrdenie.",
    server: "Operácia sa nepodarila. Skúste znova.",
    unsaved: "Skontrolujte neuložené zmeny.",
    period: "Zadajte platné obdobie pre tento druh podania.",
    previous:
      "Vyberte predchádzajúce podanie rovnakej firmy, tlačiva, obdobia a spôsobu spracovania.",
    artifact: "Priložte presný súbor PDF alebo XML a skontrolujte kód tlačiva.",
    control:
      "Kontrolný výkaz musí zodpovedať platnému tlačivu, firme, obdobiu a druhu výkazu a prejsť kontrolou XSD.",
    receipt:
      "Priložte kladné potvrdenie úradu a skontrolujte jeho evidenčné číslo, dátumy a odtlačok súboru podania.",
  },
};
