import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  taskHome: {
    startView: "Aufgabenbereiche",
    all: "Alle Aufgaben",
    accountant: "Buchhaltung",
    ceo: "Geschäftszahlen",
    support: "Verkauf und Support",
    nextTasks: "Aufgabe starten",
    moreTasks: "Weitere Aufgaben",
    noTasks: "Für diese Ansicht sind keine Aufgaben verfügbar.",
    selectCompany: "Wähle ein Unternehmen aus, um die Aufgabe zu öffnen.",
    searchPlaceholder: "Aufgabe suchen, z. B. Rechnung buchen",
    today: "Kassenvorgänge heute (UTC)",
    orders: "Abgeschlossene Verkäufe",
    refunds: "Erstattungen",
    sales: "Umsatz nach Währung",
    todayError: "Die heutigen Kassenzahlen sind nicht verfügbar.",
    platformToday: "Plattformzahlen für heute (UTC)",
    platformScope: "Gesamte Plattform",
    collections: "Brutto-Zahlungseingänge (USD)",
    signups: "Neue Registrierungen",
    firstChats: "Erste Chats",
    metricUnavailable: "Nicht verfügbar",
    platformTodayError: "Die heutigen Plattformzahlen sind nicht verfügbar.",
    recentHint: "Sobald du eine Aufgabe öffnest, erscheint sie hier.",
    jobs: {
      checkTrialBalance: {
        title: "Summen- und Saldenliste prüfen",
        terms: "SuSa, Soll und Haben, Kontensaldo",
      },
      closeTill: {
        title: "Kasse schließen und Bargeld zählen",
        terms: "Kassenabschluss, Schicht beenden, Kassendifferenz",
      },
      exportJournal: {
        title: "Buchungsjournal exportieren",
        terms: "Journalexport, Buchungen herunterladen, CSV, Steuerkanzlei",
      },
      findCustomer: {
        title: "Kundenkonto finden",
        terms: "Kundensuche, Support, Nutzer, E-Mail, Kundenkonto",
      },
      findInvoice: {
        title: "Kundenrechnung finden",
        terms: "Rechnungsliste, Rechnungsnummer, Ausgangsrechnung",
      },
      findJournal: {
        title: "Buchung zu einem Beleg finden",
        terms: "Journal, Buchungssatz, Belegsuche, Buchungsnummer",
      },
      findReceipt: {
        title: "Kassenbon oder Verkauf finden",
        terms: "Kassenbeleg, Bonnummer, Kassenrückgabe, Warenrückgabe, Retoure",
      },
      findSubscription: {
        title: "Kundenabo finden",
        terms: "Tarif, Abostatus, Mitgliedschaft, Verlängerung",
      },
      grantCredits: {
        title: "Kunden Credits gutschreiben",
        terms: "Guthaben erhöhen, Credit-Gutschrift, Credits vergeben",
      },
      importBank: {
        title: "Kontoauszug importieren",
        terms: "Kontoauszug hochladen, Bankimport, CSV, Kontoumsätze",
      },
      openTill: {
        title: "Kasse für die Schicht öffnen",
        terms: "Schicht starten, Ladenkasse öffnen, Kassenschublade",
      },
      prepareVat: {
        title: "Umsatzsteuervoranmeldung vorbereiten",
        terms: "UStVA, Umsatzsteuer, Mehrwertsteuer, Steuerexport",
      },
      reconcileBank: {
        title: "Bankumsätze abgleichen",
        terms: "Bankabgleich, Kontoauszug, Zahlung zuordnen, offene Bankposten",
      },
      recordBill: {
        title: "Eingangsrechnung buchen",
        terms:
          "Rechnung buchen, Eingangsrechnung erfassen, Lieferantenrechnung, Beleg erfassen, Kreditoren",
        description: "Wähle die Rechnung aus oder erfasse den Beleg neu.",
      },
      refundPayment: {
        title: "Zahlung suchen oder Erstattung starten",
        terms:
          "refund, erstatten, Rückzahlung, Zahlungsfehler, Transaktion, Stripe",
        description:
          "Öffne die Zahlung, um zu prüfen, ob sie erstattet werden kann.",
      },
      refundTill: {
        title: "Kassenverkauf erstatten",
        terms: "Barerstattung, Kassenrückgabe, Warenrückgabe, Retoure",
        description: "Suche zuerst den Bon für die Rückgabe.",
      },
      revenueRefunds: {
        title: "Erstattungen dieses Monats prüfen",
        terms: "monatliche Rückzahlungen, Erstattungen vergleichen",
      },
      reviewAcquisition: {
        title: "Kundenquellen ermitteln",
        terms: "Kundengewinnung, Herkunft, Anmeldungen, Conversion, Akquise",
      },
      reviewBooks: {
        title: "Verfügbare Mittel des Unternehmens prüfen",
        terms:
          "Buchhaltung, Liquidität, Kassenbestand, Bankguthaben, Monatsübersicht",
      },
      reviewBusiness: {
        title: "Heutige Umsätze und Aktivitäten prüfen",
        terms: "Unternehmensübersicht, Kennzahlen, Geschäftsentwicklung, heute",
      },
      reviewPayables: {
        title: "Offene Lieferantenrechnungen prüfen",
        terms: "Verbindlichkeiten, Kreditoren, offene Rechnungen, Fälligkeit",
      },
      reviewPeriod: {
        title: "Buchungsperiode prüfen oder schließen",
        terms:
          "Monatsabschluss, Periode schließen, Geschäftsjahr, Buchungssperre",
      },
      reviewProfit: {
        title: "Gewinn und Verlust dieses Monats prüfen",
        terms: "GuV, Gewinn, Verlust, Ertrag, Aufwand, Jahresergebnis",
      },
      reviewReceivables: {
        title: "Überfällige Kundenrechnungen prüfen",
        terms:
          "offene Forderungen, Offene-Posten-Liste, Debitoren, Rechnung überfällig",
      },
      reviewRevenue: {
        title: "Zahlungseingänge dieses Monats prüfen",
        terms: "Umsatzbericht, Monatsumsatz, Zahlungseingang, Abos, MRR",
      },
      reviewSubscriptions: {
        title: "Aktive Bezahlabos zählen",
        terms: "Verlängerungen, Kündigungen, aktive Abos, Kundenbindung",
      },
      takePayment: {
        title: "Verkauf starten und kassieren",
        terms: "Kassiervorgang, Ladenkasse, Kartenzahlung, Barverkauf",
        description:
          "Öffne die Kasse, um zu kassieren oder die Schicht einzusehen.",
      },
      topCustomers: {
        title: "Kunden nach bisherigen Zahlungen sortieren (USD)",
        terms: "beste Kunden, umsatzstärkste Kunden, Gesamtausgaben",
        description:
          "Plattformkunden nach der Gesamtsumme ihrer Zahlungen in US-Dollar.",
      },
    },
  },
  category: "Hilfe & Dokumentation",
  tag: "Hilfe",
  uncategorized: "Sonstige",
  admin: {
    recordBackTo: "Zur Übersicht „{{section}}“",
    recordAccessDenied: "Du hast keinen Zugriff auf diesen Datensatz",
    overviewLoadError: "Die Übersicht konnte nicht geladen werden",
    accountMenu: "Kontoeinstellungen",
    homeDescription:
      "Verwalte die Plattform und behalte offene Aufgaben im Blick.",
    new: "Neu",
    destinations: "Listen und Berichte",
    noDestinations:
      "In diesem Bereich sind keine Listen oder Berichte verfügbar.",
    automations: "Automatisierungen",
    developer: "Entwicklerwerkzeuge",
    openDeveloper: "Entwicklerkatalog öffnen",
    title: "Was möchtest du erledigen?",
    workspaces: "Arbeitsbereiche",
    pinned: "Angeheftete Werkzeuge",
    categoryTools: "Werkzeuge in diesem Bereich",
    results: "Suchergebnisse",
    resultsForOne: "1 Treffer für „{{query}}“",
    resultsFor: "{{count}} Treffer für „{{query}}“",
    jumpTo: "Oder einen Arbeitsbereich öffnen",
    tool: "Werkzeug",
  },
  erp: {
    navigation: {
      sales: "Verkauf",
      purchases: "Einkauf",
      invoices: "Ausgangsrechnungen",
      estimates: "Angebote",
      bills: "Eingangsrechnungen",
    },
    overview: {
      noCompany:
        "Lege ein Unternehmen an oder tritt einem bei, um dieses Werkzeug zu nutzen.",
      chooseCompany: "Wähle ein Unternehmen für diesen Bericht.",
      loading: "Unternehmensübersicht wird geladen",
      loadError: "Die Unternehmensübersicht konnte nicht geladen werden",
    },
    home: "Startseite",
    title: "Buchhaltung",
    description:
      "Richte dein Unternehmen ein, verwalte Rechnungen und bereite den Monatsabschluss vor.",
    companies: "Unternehmen verwalten",
    activeDescription:
      "Prüfe deine Buchhaltung und lege die nächste Rechnung an.",
    newInvoice: "Neue Rechnung",
    createCompany: "Unternehmen einrichten",
    companySwitch: {
      label: "Unternehmen für die Buchhaltung",
      select: "Unternehmen auswählen",
      current: "Aktuelles Unternehmen: {{name}}",
    },
    workflows: "Häufige Aufgaben",
    sales: {
      title: "Kundenrechnung erstellen",
      description:
        "Lege einen Rechnungsentwurf an oder erfasse eine Zahlung in einer bestehenden Rechnung.",
      primary: "Rechnung erstellen",
      secondary: "Rechnungen ansehen",
    },
    expenses: {
      title: "Lieferantenrechnung erfassen",
      description:
        "Erfasse Verbindlichkeiten und verfolge Zahlungen direkt in der Rechnung.",
      primary: "Eingangsrechnung erfassen",
      secondary: "Eingangsrechnungen ansehen",
    },
    receivables: {
      title: "Offene Forderungen prüfen",
      description:
        "Sieh, welche Kundenbeträge offen sind und seit wann sie überfällig sind.",
      primary: "Forderungen ansehen",
    },
    payables: {
      title: "Offene Lieferantenposten prüfen",
      description:
        "Sieh offene Beträge, anstehende Freigaben und strittige Rechnungen.",
      primary: "Lieferantenposten ansehen",
    },
    bank: {
      title: "Bankumsätze importieren",
      description:
        "Importiere einen CSV-Kontoauszug und prüfe noch nicht zugeordnete Umsätze.",
      primary: "Kontoauszug importieren",
      secondary: "Nicht zugeordnete Umsätze ansehen",
    },
    stock: {
      title: "Lagerbestand prüfen",
      description:
        "Sieh, was auf Lager ist und welche Artikel du nachbestellen musst.",
      primary: "Lager öffnen",
    },
    tax: {
      title: "Umsatzsteuer prüfen",
      description:
        "Prüfe die Steuerbeträge für den Meldezeitraum vor der Abgabe.",
      primary: "Steuerbericht öffnen",
    },
    exports: {
      title: "Buchungsjournal prüfen und exportieren",
      description:
        "Prüfe auffällige Buchungen oder lade gebuchte Einträge als CSV herunter.",
      primary: "Buchungen prüfen",
      secondary: "Journalexport öffnen",
    },
    close: {
      title: "Buchungsperiode abschließen",
      description: "Prüfe die Summen- und Saldenliste vor dem Abschluss.",
      primary: "Buchungsperioden ansehen",
      secondary: "Summen- und Saldenliste öffnen",
    },
  },
  catalog: {
    homeTitle: "Verwaltung",
    openDestination: "{{title}} öffnen",
    sectionLabel: "{{title}} verwalten",
    navigation: "Werkzeugnavigation",
    breadcrumbs: "Navigationspfad",
    favorites: "Favoriten",
    viewFavorites: "Alle anzeigen",
    noFavorites: "Noch keine Favoriten",
    recent: "Zuletzt geöffnet",
    noRecent: "Noch keine Werkzeuge geöffnet",
    rolePreview:
      "Katalogvorschau für {{role}}. Werkzeuge verwenden die Rechte deines Kontos.",
    hidden: "Ausgeblendete Werkzeuge",
    restoreTool: "Wieder einblenden",
    toolOptions: "Werkzeugoptionen",
    unfavoriteTool: "Aus Favoriten entfernen",
    favoriteTool: "Zu Favoriten hinzufügen",
    hideTool: "Werkzeug ausblenden",
    disableAi: "Für KI deaktivieren",
    enableAi: "Für KI aktivieren",
    aiRestricted: "Durch das aktuelle KI-Profil eingeschränkt",
    preferenceError:
      "Die Einstellung konnte nicht gespeichert werden. Versuche es erneut.",
    moreMatches: "Weitere Treffer ({{count}})",
    title: "Toolkatalog",
    searchLabel: "Toolkatalog durchsuchen",
    searchAction: "Tools suchen",
    clearSearch: "Toolsuche leeren",
    overview: "Geschäftsübersicht",
    allTools: "Alle Tools",
    selectRecord: "Wähle einen Eintrag aus, um seine Details zu sehen.",
    openRecord: "Eintrag öffnen",
    findRecord: "Datensatz finden",
    recordPlaceholder: "Name, E-Mail-Adresse oder Referenz",
    loadError: "Der Katalog konnte nicht geladen werden",
    retry: "Erneut versuchen",
    noTools: "Keine Tools in dieser Ansicht",
    noMatches:
      "Keine Tools für „{{query}}“. Suche nach einem anderen Toolnamen.",
    openPrimary: "{{title}} öffnen",
    allInCategory: "Alle Tools",
    general: "Allgemein",
    toolUnavailable: "Auf einer anderen Plattform verfügbar",
    previous: "Zurück",
    next: "Weiter",
    page: "Seite {{page}} von {{total}}",
    openSidebar: "Tool-Seitenleiste öffnen",
    browse: "Tools durchsuchen",
    backHome: "Zur Admin-Startseite",
    toolUnavailableHint:
      "Der Link ist möglicherweise veraltet oder deine Rolle hat keinen Zugriff. Öffne die Übersicht deiner verfügbaren Werkzeuge.",
    openError: "Das Werkzeug konnte nicht geöffnet werden",
    toolNotFound: "Dieses Tool ist nicht verfügbar",
    localInstance: "Lokale Instanz",
    allowTool: "Tool für die KI freigeben",
    blockTool: "Tool für die KI sperren",
    pinWeb: "An Seitenleiste anheften",
    unpinWeb: "Von Seitenleiste lösen",
    webSidebar: "Web-Seitenleiste",
    webSidebarHint: "An die Seitenleiste angeheftete Tools.",
  },
  groups: {
    ai: "KI",
    analytics: "Wachstum",
    business: "Geschäft",
    system: "Betrieb",
    comms: "Kommunikation",
    platform: "Plattform",
    people: "Personen und CRM",
    billing: "Abrechnung",
    content: "Inhalte",
  },
  get: {
    title: "Tool-Hilfe - Verfügbare Tools entdecken",
    titleShort: "Tool-Hilfe",
    description:
      "Durchsuchen und entdecken Sie alle verfügbaren Tools. Verwenden Sie query für die Suche, category für die Filterung.",
    tags: {
      tools: "tools",
    },
    fields: {
      interactive: {
        label: "Interaktiv",
        description: "Vollständigen interaktiven Tool-Browser öffnen",
      },
      query: {
        label: "Suchanfrage (optional)",
        description:
          "Tools nach Stichwort filtern. Leerzeichen-getrennte Wörter sind alle erforderlich. Sucht über Name, Aliase, Beschreibung, Tags - Name/Alias-Treffer werden höher gewichtet. Exakter Name/Alias-Treffer zeigt automatisch Volldetails. Leer lassen um alle anzuzeigen.",
        placeholder: "z.B. URL abrufen, Bildgenerator...",
      },
      category: {
        label: "Kategoriefilter",
        description:
          "Tools nach Kategorie oder Unterkategorie filtern (Groß-/Kleinschreibung egal). Akzeptiert Oberkategorie-Schlüssel (z.B. 'ai') oder Unterkategoriename (z.B. 'Search'). Leer lassen für Kategorieübersicht.",
      },
      toolName: {
        label: "Tool-Name (Detail)",
        description: "Vollständige Details für ein bestimmtes Tool abrufen.",
      },
      page: {
        label: "Seite",
        description: "Seitenzahl für paginierte Ergebnisse (Standard: 1)",
        title: "Aktuelle Seitenzahl",
      },
      pageSize: {
        label: "Seitengröße",
        description:
          "Anzahl der Ergebnisse pro Seite. KI/MCP Standard: 100. Web/CLI Standard: 800.",
        title: "Effektive Seitengröße",
      },
      tools: {
        title: "Verfügbare Tools",
      },
      totalCount: {
        title: "Gesamtanzahl der Tools",
      },
      matchedCount: {
        title: "Anzahl übereinstimmender Tools",
      },
      categories: {
        title: "Tool-Kategorien",
      },
      hint: {
        title: "Verwendungshinweis",
      },
      pinnedCount: {
        title: "Angeheftete Tools",
      },
      allowedCount: {
        title: "Erlaubte Tools",
      },
      webPinnedCount: {
        title: "Web-Pins",
      },
      currentPage: {
        title: "Aktuelle Seite",
      },
      effectivePageSize: {
        title: "Effektive Seitengröße",
      },
      totalPages: {
        title: "Gesamtanzahl Seiten",
      },
      parameters: {
        title: "Parameter",
      },
      aliases: {
        title: "Aliase",
      },
      openTool: {
        label: "Tool öffnen",
      },
      includeProdOnly: {
        label: "Produktions-Tools einschließen",
        description:
          "Wenn true, werden auch als produktions-only markierte Tools angezeigt (nur Admin).",
      },
      platform: {
        label: "Plattform",
        description:
          "Tools nach Plattform filtern (nur Admin). Zeigt Tools an, die auf der ausgewählten Plattform verfügbar sind.",
      },
      platforms: {
        title: "Verfügbare Plattformen",
      },
      viewAsRole: {
        label: "Ansicht als Rolle",
        description:
          "Zeigt, welche Tools für eine bestimmte Benutzerrolle sichtbar sind (nur Admin)",
        options: {
          admin: "Admin",
          customer: "Kunde",
          public: "Öffentlich",
        },
      },
      instanceId: {
        label: "Instanz-ID",
        description:
          "Filter auf Tools einer bestimmten Remote-Instanz. Gibt Tools aus dem gespeicherten Capability-Snapshot zurück.",
      },
      pinnedToolIds: {
        label: "Angeheftete Tool-IDs",
        description:
          "Optionale Liste von Tool-IDs, die der Benutzer angeheftet hat. Der Server filtert auf diese Tools, gibt aber weiterhin die vollständige Gesamtanzahl zurück.",
      },
      statsFilter: {
        label: "Tool-Filter",
        description: "Alle Tools, nur angeheftete oder nur erlaubte anzeigen",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'Kein Capability-Snapshot für Instanz "{{instanceId}}". Verbindung herstellen und auf Sync-Puls warten.',
      remoteFullSchema:
        'Vollständiges Schema für {{count}} Tool(s) von "{{instanceId}}". Aufruf: execute-tool toolName="{{instanceId}}__<name>" input={...}.',
      remoteList:
        '{{matched}} von {{total}} Tools der Remote-Instanz "{{instanceId}}". Suche auf ≤{{detailThreshold}} Ergebnisse einschränken für vollständige Schemas oder toolName= übergeben.{{pagination}}',
      toolNotFound:
        'Tool "{{name}}" nicht gefunden. Mit query nach Stichworten suchen.',
      detailMode:
        'Aufruf: execute-tool toolName="{{name}}"{{aliases}}. CLI: vibe {{name}} [--feld=wert].',
      detailModeAliases: " (Aliase: {{aliases}})",
      noToolsMatched:
        "Keine Tools gefunden. Breitere Suche versuchen oder ohne Parameter aufrufen.",
      compactFullSchema:
        'Vollständiges Schema für {{count}} Tool(s). Aufruf: execute-tool toolName="<name>" input={...}.',
      compactCategoryOnly:
        '{{matched}} Tools in {{categories}} Kategorien. category="<name>" oder subCategory="<name>" verwenden. Unter {{listThreshold}} Ergebnisse zeigt Tool-Namen; unter {{detailThreshold}} vollständige Schemas.',
      compactList:
        '{{matched}} Tools. Auf ≤{{detailThreshold}} einschränken für Schemas oder toolName="<name>" für Details. Aufruf: execute-tool toolName="<name>".{{pagination}}',
      cliFullDetail:
        "Vollständige Details für {{count}} Tool(s). CLI: vibe <name> [--feld=wert].",
      cliList:
        "Seite {{page}}/{{total}} – {{matched}} Tools gefunden. Details: vibe help <name>.",
      cliListSingle: "{{matched}} Tools gefunden. Details: vibe help <name>.",
      pagination:
        " Seite {{page}}/{{total}} – page={{next}} für weitere Ergebnisse.",
      paginationCli: " – vibe help --page={{next}}",
    },
    success: {
      title: "Tools erfolgreich abgerufen",
      description: "Verfügbare Tools wurden abgerufen",
    },
    errors: {
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Anfrageparameter",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Verbindung zum Server fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung erforderlich",
      },
      forbidden: {
        title: "Verboten",
        description: "Keine Berechtigung für Tools",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Tools-Endpunkt nicht gefunden",
      },
      server: {
        title: "Serverfehler",
        description: "Tools konnten nicht abgerufen werden",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Ein unerwarteter Fehler ist aufgetreten",
      },
      unsavedChanges: {
        title: "Nicht gespeicherte Änderungen",
        description: "Sie haben nicht gespeicherte Änderungen",
      },
      conflict: {
        title: "Konflikt",
        description: "Beim Abrufen der Tools ist ein Konflikt aufgetreten",
      },
    },
  },
  interactive: {
    post: {
      title: "Interaktiver Modus",
      description:
        "Interaktiven Datei-Explorer-Modus zum Navigieren und Ausführen von Routen starten",
      category: "System-Hilfe",
      tags: {
        system: "System",
        help: "Hilfe",
      },
      summary: "Interaktiven Modus starten",
    },
    ui: {
      title: "Interaktiver API-Explorer",
      description: "Durchsuchen und ausführen alle",
      availableEndpoints: "verfügbare Endpunkte",
      endpointsLabel: "Endpunkte",
      aliasesLabel: "Aliase:",
      selectEndpoint:
        "Wählen Sie einen Endpunkt aus der Liste aus, um zu beginnen",
    },
    response: {
      started: "Interaktiver Modus erfolgreich gestartet",
    },
    errors: {
      cliOnly: {
        title: "Nur CLI",
        description: "Interaktiver Modus ist nur über CLI verfügbar",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung für interaktiven Modus erforderlich",
      },
      server: {
        title: "Serverfehler",
        description: "Interaktiver Modus konnte nicht gestartet werden",
      },
    },
    success: {
      title: "Erfolg",
      description: "Interaktiver Modus erfolgreich gestartet",
    },
    grouping: {
      category: "Kategorie",
      tags: "Tags",
      path: "Pfad",
    },
  },
  post: {
    title: "Hilfeinformationen anzeigen",
    description: "Hilfeinformationen über CLI-Befehle anzeigen",
    form: {
      title: "Hilfe-Optionen",
      description: "Hilfe für bestimmte Befehle oder allgemeine Verwendung",
    },
    errors: {
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Hilfe-Parameter",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Hilfeinformationen konnten nicht abgerufen werden",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Sie sind nicht berechtigt, Hilfe anzuzeigen",
      },
      forbidden: {
        title: "Verboten",
        description: "Sie haben keine Berechtigung, Hilfe anzuzeigen",
      },
      notFound: {
        title: "Befehl nicht gefunden",
        description: "Der angegebene Befehl wurde nicht gefunden",
      },
      server: {
        title: "Serverfehler",
        description: "Hilfeinformationen konnten nicht generiert werden",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description:
          "Ein unerwarteter Fehler ist beim Generieren der Hilfe aufgetreten",
      },
      conflict: {
        title: "Konflikt",
        description: "Hilfe-Generierungskonflikt erkannt",
      },
    },
    success: {
      title: "Hilfe generiert",
      description: "Hilfeinformationen erfolgreich generiert",
    },
  },
  fields: {
    command: {
      label: "Befehl",
      description:
        "Spezifischer Befehl, für den Hilfe angezeigt werden soll (leer lassen für allgemeine Hilfe)",
      placeholder: "z.B. check, list, db:ping",
    },
    header: {
      title: "Kopfzeile",
      description: "Kopfzeilenbeschreibung",
    },
    title: {
      label: "Titel",
    },
    description: {
      label: "Beschreibung",
    },
    usage: {
      title: "Verwendung",
      patterns: {
        item: "Muster",
      },
    },
    commonCommands: {
      title: "Häufige Befehle",
      items: "Befehle",
      command: "Befehl",
      description: "Beschreibung",
    },
    options: {
      title: "Optionen",
      items: "Optionen",
      flag: "Flag",
      description: "Beschreibung",
    },
    examples: {
      title: "Beispiele",
      items: "Beispiele",
      command: "Befehl",
      description: "Beschreibung",
    },
    details: {
      title: "Details",
      category: {
        content: "Kategorie",
      },
      path: {
        content: "Pfad",
      },
      method: {
        content: "Methode",
      },
      aliases: {
        content: "Aliase",
      },
    },
  },
  aiTools: {
    modal: {
      webPinnedLabel: "Web-Pins",
      webPinnedTooltip: "In der Seitenleiste angepinnte Tools",
      pinnedLabel: "angeheftet",
      pinnedTooltip:
        "Angeheftete Tools sind immer im Kontext - die KI sieht sie bei jedem Schritt",
      enabledLabel: "KI erlaubt",
      enabledTooltip:
        "KI-erlaubte Tools können auf Anfrage aufgerufen werden, wenn Hilfe aktiviert ist",
      totalLabel: "gesamt",
      totalTooltip: "Alle Tools anzeigen - klicken um Filter zu löschen",
      searchPlaceholder: "Tools suchen...",
      chipWeb: "Web",
      chipAiPins: "KI-Pins",
      chipAiAllowed: "KI erlaubt",
      chipAll: "Alle",
      chipCli: "CLI",
      chipMcpPinned: "MCP sichtbar",
      chipMcpAllowed: "MCP alle",
      searchNoResults: "Keine Treffer",
      searchResultOne: "1 Treffer",
      searchResultMany: "{{count}} Treffer",
      expandAll: "Alle erweitern",
      collapseAll: "Alle zusammenklappen",
      deselectAll: "Alle abwählen",
      selectAll: "Alle auswählen",
      resetToDefault: "Auf Standard zurücksetzen",
      loading: "Lädt...",
      noToolsFound: "Keine Tools gefunden",
      noToolsAvailable: "Keine KI-Tools verfügbar",
      legendActive: "Immer im Kontext (angeheftet)",
      legendConfirm: "Fragt vor dem Ausführen",
      legendWebPin: "In Seitenleiste angepinnt",
      stats: "{{pinned}} von {{total}} Tools angeheftet",
      activeOn: "Immer im KI-Kontext — ablösen für Abruf auf Anfrage",
      activeOff:
        "Nicht im Kontext — anheften um es bei jedem KI-Schritt einzubinden",
      confirmOn:
        "KI fragt vor dem Ausführen — klicken für automatische Freigabe",
      confirmOff:
        "Läuft ohne Nachfrage — klicken um deine Bestätigung zu erfordern",
      closeSidebar: "Tools-Seitenleiste schließen",
      selectTool: "Tool auswählen",
      selectToolHint: "Wähle ein Tool aus der Seitenleiste",
      allPlatforms: "Alle Plattformen",
      prodOnly: "Nur Prod",
      adminFilters: "Admin-Filter",
      resetPins: "Pins zurücksetzen",
      aiPinsTitle: "KI-Tool-Pins",
      aiPinsDescription:
        "Diese Tools sind in jedem KI-Gespräch aktiv. Die KI kann sie automatisch aufrufen — ohne explizite Aufforderung.",
      resetToDefaults: "Auf Standard zurücksetzen",
      noPinnedTools: "Noch keine angehefteten Tools",
      noPinnedToolsHint:
        "Durchsuche alle Tools und hefte jene an, die die KI nutzen soll",
      webPinsDescription:
        "Sidebar-Verknüpfungen. Schnellzugriff auf angeheftete Tools im Admin-Panel.",
      aiAllowedDescription:
        "Tools, die die KI bei Bedarf aufrufen darf. Alles hier kann aufgerufen werden, wenn die KI es für nötig hält.",
      noAllowedTools: "Keine erlaubten Tools",
    },

    platformFilter: {
      all: "Alle Plattformen",
      cli: "CLI",
      cliPackage: "CLI-Pkg",
      mcp: "MCP",
      ai: "KI",
      web: "Web",
      cron: "Cron",
      electron: "Desktop",
      frame: "Frame",
      skill: "Skill",
      nextPage: "Next Page",
      nextApi: "Next API",
    },
    envFilter: {
      development: "Entwicklung",
      production: "Produktion",
    },
  },
  list: {
    post: {
      title: "Verfügbare Befehle auflisten",
      description:
        "Zeigt alle verfügbaren CLI-Befehle mit Beschreibungen und Aliasen an",
      form: {
        title: "Befehlslisten-Optionen",
        description: "Konfigurieren Sie, wie Befehle angezeigt werden",
      },
      errors: {
        validation: {
          title: "Validierungsfehler",
          description: "Ungültige Listenbefehl-Parameter",
        },
        network: {
          title: "Netzwerkfehler",
          description: "Befehlsliste konnte nicht abgerufen werden",
        },
        unauthorized: {
          title: "Nicht autorisiert",
          description: "Sie sind nicht berechtigt, Befehle aufzulisten",
        },
        forbidden: {
          title: "Verboten",
          description: "Sie haben keine Berechtigung, Befehle aufzulisten",
        },
        notFound: {
          title: "Nicht gefunden",
          description: "Befehlsliste nicht gefunden",
        },
        server: {
          title: "Serverfehler",
          description: "Befehlsliste konnte nicht generiert werden",
          errorLoading: "Fehler beim Laden der Befehle: {{error}}",
        },
        unknown: {
          title: "Unbekannter Fehler",
          description:
            "Ein unerwarteter Fehler ist beim Auflisten der Befehle aufgetreten",
        },
        conflict: {
          title: "Konflikt",
          description: "Befehlslisten-Konflikt erkannt",
        },
      },
      success: {
        title: "Befehle aufgelistet",
        description: "Befehlsliste erfolgreich abgerufen",
      },
    },
    tag: "Hilfe",
    fields: {
      category: {
        label: "Nach Kategorie filtern",
        description: "Nur Befehle in dieser Kategorie anzeigen",
        placeholder: "z.B. system, database, user",
      },
      format: {
        label: "Ausgabeformat",
        description: "Wie die Befehlsliste angezeigt werden soll",
        options: {
          tree: "Baumansicht (verschachtelte Hierarchie)",
          flat: "Flache Liste (einfache Auflistung)",
          json: "JSON-Format (zum Parsen)",
        },
      },
      showAliases: {
        label: "Aliase anzeigen",
        description: "Alle verfügbaren Befehlsaliase anzeigen",
      },
      showDescriptions: {
        label: "Beschreibungen anzeigen",
        description: "Befehlsbeschreibungen in die Ausgabe einbeziehen",
      },
      success: {
        label: "Erfolg",
      },
      totalCommands: {
        label: "Gesamtanzahl der Befehle",
        description: "Anzahl der verfügbaren Befehle",
      },
      commandsText: {
        label: "Verfügbare Befehle",
        description: "Formatierte Liste aller verfügbaren Befehle",
      },
      commands: {
        alias: "Befehlsalias",
        message: "Befehlsnachricht",
        description: "Befehlsbeschreibung",
        category: "Befehlskategorie",
        aliases: "Befehlsaliase",
        rule: "Befehlsregel",
      },
    },
    response: {
      commands: {
        title: "Verfügbare Befehle",
        emptyState: {
          description: "Keine Befehle gefunden",
        },
        alias: "Befehl",
        path: "API-Pfad",
        method: "HTTP-Methode",
        category: "Kategorie",
        description: "Beschreibung",
        aliases: "Aliase",
      },
    },
  },
};
