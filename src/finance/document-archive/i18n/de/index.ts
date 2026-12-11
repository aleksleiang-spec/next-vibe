import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  list: {
    title: "Belegarchiv",
    description: "Hier finden Sie die Originalbelege zu Lieferantenrechnungen.",
    empty: "Keine Originalbelege gefunden.",
  },
  register: {
    title: "Originalbeleg archivieren",
    description:
      "Wählen Sie den Originalbeleg als PDF, XML, JPG oder PNG mit höchstens 2 MiB.",
  },
  original: {
    title: "Originalbeleg prüfen",
    description: "Prüfen Sie die gespeicherte Datei vor dem Herunterladen.",
    provenance: "Angaben zur Archivierung",
  },
  export: {
    title: "Jahresarchiv exportieren",
    description:
      "Laden Sie die ZIP-Teile mit Originalbelegen, Verzeichnis und SHA-256-Prüfsummen herunter.",
    more: "Speichern Sie diesen ZIP-Teil und öffnen Sie dann den nächsten.",
    complete: "Dies ist der letzte ZIP-Teil.",
  },
  hold: {
    title: "Aufbewahrung und Löschsperre",
    description:
      "Halten Sie den Grund und gegebenenfalls das Aktenzeichen fest.",
    clear: "Keine aktive Löschsperre",
  },
  retention: {
    jurisdiction:
      "Klären Sie die zuständige Rechtsordnung und die Aufbewahrungspflichten. Bewahren Sie den Originalbeleg bis dahin auf.",
    date: "Prüfen Sie die am Belegdatum geltende Rechtslage. Bewahren Sie den Beleg bis dahin auf.",
    category:
      "Lassen Sie Belegart und Buchungszeitraum von der Buchhaltung prüfen. Bewahren Sie den Beleg bis dahin auf.",
    extensions:
      "Lassen Sie prüfen, ob Umsatzsteuer, Prüfverfahren oder andere Pflichten die Frist verlängern.",
    vatAct: "Slowakisches Umsatzsteuergesetz, § 76",
  },
  actions: {
    back: "Zurück",
    search: "Originalbelege suchen",
    first: "Erste Seite",
    next: "Weiter",
    saved: "Im Archiv gespeichert",
    reused: "Diese Datei ist bereits zu dieser Rechnung archiviert.",
    download: "Datei herunterladen",
    openBill: "Lieferantenrechnung öffnen",
    place: "Löschsperre setzen",
    release: "Löschsperre aufheben",
    browserFiles:
      "Öffnen Sie den Web-Arbeitsbereich zum Hoch- oder Herunterladen von Originalbelegen.",
  },
  fields: {
    company: "Unternehmen",
    bill: "Lieferantenrechnung",
    id: "Originalbeleg-ID",
    sequence: "Archivnummer",
    date: "Rechnungsdatum",
    year: "Kalenderjahr",
    supplier: "Lieferant",
    amount: "Betrag",
    currency: "Währung",
    filename: "Dateiname",
    file: "Originaldatei",
    format: "Erkanntes Dateiformat",
    bytes: "Größe in Byte",
    digest: "SHA-256-Prüfsumme",
    country: "Sitzstaat des Unternehmens",
    profile: "Aufbewahrungsregel",
    act: "Rechtsgrundlage",
    minimumThrough: "Mindestens aufzubewahren bis",
    review: "Prüfung der Aufbewahrungspflicht",
    held: "Löschsperre aktiv",
    recordedAt: "Datenbankzeit (UTC)",
    actor: "Erfasst von (Benutzer-ID)",
    platform: "Erfassungsplattform",
    search: "Lieferant, Rechnungsnummer, Datum, Betrag oder Dateiname",
    accountingDocument:
      "Dieser Originalbeleg ist der Buchungsbeleg zur gebuchten Rechnung.",
    reused: "Bereits archivierter Beleg",
    count: "Originalbelege in diesem ZIP-Teil",
    reason: "Grund oder Aktenzeichen",
  },
  errors: {
    forbidden: "Ihre Rolle im Unternehmen erlaubt diese Archivaktion nicht.",
    missing: "Kein passender Eintrag oder Originalbeleg verfügbar.",
    invalid:
      "Prüfen Sie die Archivangaben und wählen Sie ein unterstütztes Dateiformat mit höchstens 2 MiB.",
    conflict:
      "Die Löschsperre wurde geändert. Öffnen Sie den Beleg erneut und prüfen Sie den aktuellen Status.",
    integrity:
      "Die gespeicherten Daten haben die Integritätsprüfung nicht bestanden. Wenden Sie sich an die Archivverwaltung.",
    server: "Die Archivaktion konnte nicht abgeschlossen werden.",
    unsaved: "Ihre Änderungen wurden noch nicht gespeichert.",
  },
};
