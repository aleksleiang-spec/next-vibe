import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  back: "Zurück",
  list: {
    title: "Melderegister",
    description:
      "Steuermeldungen, Abschlüsse und Originalbestätigungen nach Unternehmen und Zeitraum einsehen.",
    empty: "Für diese Auswahl gibt es keine Meldungen.",
    chooseCompany:
      "Wählen Sie das Unternehmen aus, dessen Meldungen Sie einsehen möchten.",
    loading: "Meldehistorie wird geladen …",
    clearPeriod: "Alle Zeiträume",
    previous: "Zurück",
    page: "Seite {{page}}",
    next: "Weiter",
    total: "Meldungen",
  },
  draft: {
    title: "Meldungsentwurf anlegen",
    description:
      "Wählen Sie Meldeart, Zeitraum und Verfahren aus. Die Datei wird fest im Register hinterlegt.",
    save: "Entwurf speichern",
    saved: "Entwurf erfasst",
    statementDates: "Geben Sie beide Daten im Format JJJJ-MM-TT ein.",
    vatPeriod:
      "Verwenden Sie JJJJ-MM, JJJJ-Q1 bis JJJJ-Q4 oder JJJJ für Jahresmeldungen.",
    controlHelp:
      "Für einen regulären KVDPH erzeugt der Bericht die Datei. Hängen Sie bei einer Berichtigung oder Ersetzung einer bestätigten Meldung die amtliche XML-Datei an.",
    attachmentHelp:
      "Hängen Sie genau die PDF- oder XML-Datei an, die Sie einreichen wollen. Geben Sie deren Formularcode ein. Höchstens 2 MiB.",
  },
  actions: {
    title: "Meldung bearbeiten",
    description:
      "Wählen Sie eine Aktion und prüfen Sie die Angaben zur Meldung.",
    export: "Download vorbereiten",
    simulate: "Simulation starten",
    confirm: "Eingangsbestätigung erfassen",
    saved: "Meldung aktualisiert",
    save: "Übernehmen",
    exportHelp:
      "Verwenden Sie die gespeicherte Datei im zuständigen Portal. Sichern Sie die positive Eingangsbestätigung der Behörde und erfassen Sie sie hier.",
    simulationHelp: "Die Simulation läuft lokal und erzeugt eine Testreferenz.",
    confirmedHelp:
      "Eine berechtigte Person hat eine positive Eingangsbestätigung der genannten Behörde erfasst.",
    receiptHelp:
      "Geben Sie die Daten im Format JJJJ-MM-TT ein und hängen Sie die positive Originalbestätigung als PDF oder XML an. Höchstens 2 MiB.",
    attest:
      "Ich habe die positive Eingangsbestätigung mit dem Unternehmen, dem Zeitraum und der konkreten Meldedatei abgeglichen.",
    saveOriginal: "Originaldatei speichern",
    portal: "Meldeportal",
    guide: "Amtliche eDane-Anleitung",
    form: "Amtliches Formular oder Meldehinweise",
    report: "Zugehörigen Bericht öffnen",
    replace: "Ersatzmeldung anlegen",
    correct: "Berichtigung anlegen",
  },
  original: {
    title: "Originale Eingangsbestätigung",
    description:
      "Laden Sie die Originaldatei herunter, die beim Erfassen der Bestätigung hinterlegt wurde.",
  },
  fields: {
    company: "Unternehmen",
    filing: "Meldungs-ID",
    country: "Land",
    kind: "Meldeart",
    mode: "Verfahren",
    status: "Status",
    source: "Dateiquelle",
    period: "Umsatzsteuerzeitraum",
    from: "Zeitraumbeginn",
    to: "Zeitraumende",
    form: "Formularcode",
    formFrom: "Formular gültig ab",
    formTo: "Formular gültig bis",
    previous: "ID der Vorgängermeldung",
    relation: "Bezug",
    artifact: "Meldedatei",
    mediaType: "Dateityp",
    original: "Originaldatei",
    sha256: "SHA-256",
    created: "Entwurf erfasst",
    operator: "Verantwortliche Person",
    platform: "Zugriffskanal",
    downloaded: "Download bereitgestellt",
    resolved: "Ergebnis erfasst",
    successor: "ID der Folgemeldung",
    simulation: "Testreferenz",
    reference: "Referenz der Eingangsbestätigung",
    issuer: "Ausstellende Behörde",
    submitted: "Eingereicht am",
    acknowledged: "Eingang bestätigt am",
    receipt: "Positive Eingangsbestätigung",
    page: "Seite",
  },
  kinds: {
    vat: "Umsatzsteuererklärung",
    control: "Umsatzsteuer-Kontrollmeldung",
    statements: "Jahresabschluss",
  },
  modes: {
    manual: "Manuelle Einreichung",
    sandbox: "Lokale Testumgebung",
  },
  statuses: {
    draft: "Entwurf",
    downloaded: "Heruntergeladen",
    simulated: "Simuliert",
    confirmed: "Manuell bestätigt",
  },
  relations: {
    correction: "Berichtigung zu",
    replacement: "Ersatz für",
  },
  sources: {
    report: "Aus dem Bericht erzeugt",
    operator: "Original manuell hinterlegt",
  },
  errors: {
    invalid: "Prüfen Sie die Angaben zur Meldung.",
    forbidden:
      "Für diese Aktion benötigen Sie die entsprechende Unternehmensberechtigung.",
    missing:
      "Zu diesem Unternehmen und dieser ID wurde keine Meldung oder Originaldatei gefunden.",
    conflict:
      "Die Aktion ist mit dem aktuellen Stand der Meldung, einer Folgemeldung oder der Bestätigung unvereinbar.",
    server: "Die Aktion ist fehlgeschlagen. Versuchen Sie es erneut.",
    unsaved: "Prüfen Sie die ungespeicherten Änderungen.",
    period: "Geben Sie einen gültigen Zeitraum für diese Meldeart ein.",
    previous:
      "Wählen Sie eine passende Vorgängermeldung für dasselbe Unternehmen, Formular, Verfahren und denselben Zeitraum.",
    artifact:
      "Hängen Sie die konkrete PDF- oder XML-Datei an und prüfen Sie den Formularcode.",
    control:
      "Die Kontrollmeldung muss zum amtlichen Formular, zum Unternehmen, zum Zeitraum und zur Meldevariante passen und die XSD-Prüfung bestehen.",
    receipt:
      "Hängen Sie die positive Eingangsbestätigung an und prüfen Sie Referenz, Daten und Prüfsumme der Meldedatei.",
  },
};
