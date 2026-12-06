import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  tags: {
    publicCap: "public-cap",
    admin: "admin",
  },
  get: {
    perDayUnit: "Credits/Tag",
    lead: "Besucher",
    ip: "IP-Adresse",
    globalCap: "Tageslimit erreicht",
    leadCap: "Besucherlimit erreicht",
    ipCap: "IP-Limit erreicht",
    singleRequest: "Anfrage zu teuer",
    taper: "Drosselung: leichteres Modell angeboten",
    newcomerOnly: "Reserve für Erstnutzer",
    failClosed: "Blockiert, Limitprüfung fehlgeschlagen",
    poolReserved: "Credits reserviert",
    threshold80: "80 % des Limits verbraucht",
    threshold100: "Limit ausgeschöpft",
    other: "Sonstiges",
    changeCap: "Limit ändern",
    limits: "Limits",
    capHint: "Gilt gemeinsam für alle Besucher ohne bezahlten Tarif",
    usedOfCap: "{{used}} von {{cap}} verbraucht",
    exceededHint: "Kostenlose Besucher sind bis zum täglichen Reset gesperrt.",
    resetAt: "Zuletzt zurückgesetzt {{time}}",
    title: "Öffentliches Gratis-Tageslimit abrufen",
    titleShort: "Gratis-Limit",
    description: "Heutige globale Gratis-Guthaben-Ausgaben und Limit anzeigen",
    container: {
      title: "Öffentliches Gratis-Tageslimit",
      description: "Globales Tageslimit für nicht zahlende Nutzer",
    },
    spendToday: {
      content: "Heute ausgegeben",
    },
    capAmount: {
      content: "Tageslimit",
    },
    remainingToday: {
      content: "Heute verbleibend",
    },
    percentUsed: {
      content: "genutzt",
    },
    lastResetAt: {
      content: "Letzter Reset",
    },
    capExceeded: {
      content: "Limit überschritten",
    },
    perLeadCap: { content: "Limit pro Lead" },
    perIpCap: { content: "Limit pro IP" },
    topSpenders: { content: "Größte Gratis-Nutzer heute" },
    recentEvents: { content: "Letzte Limit-Ereignisse" },
    noData: "Heute noch nichts.",
    success: {
      title: "Limit-Status abgerufen",
      description: "Status des Gratis-Tageslimits erfolgreich abgerufen",
    },
    errors: {
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Anfrageparameter",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkverbindung fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung erforderlich",
      },
      forbidden: {
        title: "Verboten",
        description: "Admin-Zugriff erforderlich",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Limit-Konfiguration nicht gefunden",
      },
      server: {
        title: "Serverfehler",
        description: "Limit-Status konnte nicht abgerufen werden",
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
        description: "Ressourcenkonflikt aufgetreten",
      },
    },
  },
  post: {
    perDayUnit: "Credits pro Tag",
    back: "Zurück",
    decrease: "Um 100 senken",
    increase: "Um 100 erhöhen",
    title: "Öffentliches Gratis-Tageslimit aktualisieren",
    titleShort: "Limit ändern",
    description: "Globales Tageslimit für nicht zahlende Nutzer aktualisieren",
    capAmount: {
      label: "Tageslimit (Credits)",
      description:
        "Maximale Credits, die nicht zahlende Nutzer täglich gemeinsam ausgeben können",
      placeholder: "z.B. 500",
    },
    perLeadCap: {
      label: "Tageslimit pro Lead (Credits)",
      description:
        "Maximale Gratis-Credits, die ein Gast pro Tag verbrauchen darf",
      placeholder: "z.B. 20",
    },
    perIpCap: {
      label: "Tageslimit pro IP (Credits)",
      description:
        "Maximale Gratis-Credits, die eine IP pro Tag verbrauchen darf",
      placeholder: "z.B. 40",
    },
    message: {
      content: "Ergebnis",
    },
    success: {
      title: "Limit aktualisiert",
      description: "Tageslimit erfolgreich aktualisiert",
    },
    errors: {
      validation: {
        title: "Validierungsfehler",
        description: "Das Limit muss eine positive Zahl sein",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkverbindung fehlgeschlagen",
      },
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung erforderlich",
      },
      forbidden: {
        title: "Verboten",
        description: "Admin-Zugriff erforderlich",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Limit-Konfiguration nicht gefunden",
      },
      server: {
        title: "Serverfehler",
        description: "Limit konnte nicht aktualisiert werden",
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
        description: "Ressourcenkonflikt aufgetreten",
      },
    },
  },
  repository: {
    capUpdated: "Tageslimit auf {{capAmount}} Credits gesetzt",
    capExceeded:
      "Das heutige Gratiskontingent reicht für diese Anfrage nicht aus. Versuch es morgen erneut oder nutze bezahlte Credits.",
    leadCapExceeded:
      "Tageslimit für Gratis-Nutzung auf diesem Gerät oder Netzwerk erreicht. Deine Gratis-Credits bleiben erhalten und funktionieren morgen wieder. Bezahlte Credits gehen sofort.",
    newcomersOnly:
      "Die Gratis-Credits für heute sind fast aufgebraucht, der Rest bleibt Erstbesuchern vorbehalten. Deine Gratis-Credits funktionieren nach dem täglichen Reset wieder. Bezahlte Credits gehen sofort.",
    reservedByRunningReply:
      "Deine Gratis-Credits decken gerade noch eine laufende Antwort. Warte, bis sie fertig ist, und sende dann erneut.",
    heldByRunningReply:
      "Eine andere Antwort belegt gerade noch deine Credits. Warte, bis sie fertig ist, und sende dann erneut.",
    capUnavailable:
      "Gratis-Credits sind gerade nicht verfügbar. Versuch es später erneut.",
    getCapFailed: "Gratis-Limit-Konfiguration konnte nicht abgerufen werden",
    updateCapFailed: "Gratis-Limit konnte nicht aktualisiert werden",
    incrementFailed: "Gratis-Ausgaben konnten nicht erfasst werden",
  },
};
