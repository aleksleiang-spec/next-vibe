import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  category: "Information",
  get: {
    title: "URL-Inhalt Abrufen",
    titleShort: "URL abrufen",
    description:
      "Rufen Sie Inhalte von einer beliebigen URL ab und konvertieren Sie sie in lesbares Markdown-Format. Verwenden Sie dies, wenn Sie Webseiteninhalte lesen oder analysieren müssen.",
    form: {
      title: "URL-Abruf-Parameter",
      description:
        "Konfigurieren Sie die URL, von der Inhalte abgerufen werden sollen",
    },
    fields: {
      url: {
        title: "URL",
        description:
          "Die vollständige URL zum Abrufen (muss http:// oder https:// enthalten)",
        placeholder: "https://beispiel.de",
      },
      query: {
        title: "Suchanfrage (optional)",
        description:
          "Regex-Filter nach dem Abrufen. Nur Absätze die das Muster treffen werden zurückgegeben, nach Trefferzahl gewichtet, bis zum Zeichenlimit. Ohne Angabe erhält man die vollständige Seite (bei großen Seiten mittig gekürzt). Syntax: JS-Regex - 'Authentifizierung', '(login|signup)', 'class\\s+\\w+'. Ungültiger Regex fällt auf wörtliche Übereinstimmung zurück.",
        placeholder: "Authentifizierung",
      },
    },
    response: {
      message: {
        title: "Nachricht",
        description: "Statusmeldung über den Abrufvorgang",
      },
      content: {
        title: "Inhalt",
        description: "Der extrahierte Inhalt im Markdown-Format",
      },
      truncated: {
        title: "Gekürzt",
        description: "Ob der Inhalt aufgrund der Größe gekürzt wurde",
      },
      truncatedNote: {
        title: "Kürzungshinweis",
        description: "Details zur Kürzung und wie man mehr Inhalt erhält",
      },
      url: {
        title: "Original ansehen",
        description: "Die abgerufene URL",
      },
      statusCode: {
        title: "Statuscode",
        description: "HTTP-Statuscode der Antwort",
      },
      timeElapsed: {
        title: "Verstrichene Zeit (ms)",
        description: "Zeit zum Abrufen des Inhalts in Millisekunden",
      },
    },
    errors: {
      validation: {
        title: "Validierungsfehler",
        description: "Die URL ist ungültig oder fehlt",
      },
      internal: {
        title: "Abruffehler",
        description: "Beim Abrufen der URL ist ein Fehler aufgetreten",
        detail: "Abruffehler: {{message}}",
      },
      scraperUnavailable:
        "Der Dienst konnte die Seite nicht laden. Versuch es später erneut oder nutze eine andere Quelle.",
      target: {
        noContent:
          "Diese Adresse liefert keinen Inhalt (HTTP 204). Verwende den direkten Link zur gewünschten Seite.",
        httpStatus:
          "Die Website meldet HTTP {{status}}. Versuche es später erneut oder nutze eine andere Quelle.",
        network: {
          timeout:
            "Die Verbindung zur Website hat zu lange gedauert. Versuche es später erneut oder nutze eine andere Quelle.",
          dns: "Die Adresse der Website konnte nicht aufgelöst werden. Prüfe den Link oder nutze eine andere Quelle.",
          tls: "Zur Website konnte keine sichere Verbindung aufgebaut werden. Prüfe den Link oder nutze eine andere Quelle.",
          reset:
            "Die Verbindung zur Website wurde getrennt. Versuche es später erneut oder nutze eine andere Quelle.",
        },
        badRequest:
          "Die Website hat die Anfrage abgelehnt (HTTP 400). Prüfe den Link und seine Parameter.",
        authenticationRequired:
          "Die Website verlangt eine Anmeldung (HTTP 401). Verwende einen öffentlich zugänglichen Link zum Inhalt.",
        accessDenied:
          "Die Website verweigert den Zugriff (HTTP 403). Versuche es mit einem öffentlichen Link oder einer anderen Quelle.",
        notFound:
          "Die Website findet diese Seite nicht (HTTP 404). Prüfe den Link oder verwende die aktuelle Seitenadresse.",
        methodNotAllowed:
          "Die Website lässt für diese Adresse keine GET-Anfragen zu (HTTP 405). Verwende einen Link, der den Inhalt direkt im Browser öffnet.",
      },
      notConfigured: {
        title:
          "{{label}} API-Schlüssel fehlt. Trage {{envKey}}=<dein-schlüssel> in deine .env-Datei ein. Schlüssel gibt es auf {{url}}",
        description: "{{label}} einrichten, um Webseiten abzurufen",
      },
      timeout: {
        title: "Zeitüberschreitung",
        description: "Der URL-Abruf hat die Zeitgrenze überschritten",
        detail:
          "Zeitüberschreitung beim Abrufen von {{url}}. Die Seite ist möglicherweise zu langsam oder nicht verfügbar.",
      },
    },
    success: {
      title: "Abruf Erfolgreich",
      description: "Der URL-Inhalt wurde erfolgreich abgerufen",
      detail: "{{url}} abgerufen",
    },
  },
  tags: {
    scraping: "Scraping",
    web: "Web",
    content: "Inhalt",
  },
  cleanup: {
    post: {
      title: "URL-Cache Bereinigung",
      titleShort: "Cache leeren",
      description: "Veraltete URL-Cache-Dateien älter als 7 Tage löschen",
      container: {
        title: "Bereinigungsergebnisse",
        description: "Zusammenfassung der gelöschten Cache-Dateien",
      },
      response: {
        deletedCount: "Gelöschte Dateien",
        totalScanned: "Gesamt gescannt",
        retentionDays: "Aufbewahrungstage",
      },
      success: {
        title: "Cache bereinigt",
        description: "Veraltete URL-Cache-Dateien wurden entfernt",
      },
    },
    errors: {
      server: {
        title: "Bereinigungsfehler",
        description:
          "Beim Bereinigen des URL-Caches ist ein Fehler aufgetreten",
      },
    },
    name: "URL-Cache-Bereinigung",
    description: "Wöchentliche Bereinigung veralteter URL-Cache-Dateien",
  },
};
