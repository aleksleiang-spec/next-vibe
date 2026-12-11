import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Nutzungsbedingungen: {{appName}}",
    category: "Rechtliches",
    description:
      "Nutzungsbedingungen von {{appName}}: Abos, unverfallbare Credit-Pakete, 14-tägiges Widerrufsrecht, Kündigung, Haftung und deutsches Recht.",
    imageAlt: "Nutzungsbedingungen",
    keywords:
      "Nutzungsbedingungen, Allgemeine Geschäftsbedingungen, Benutzervereinbarung, {{appName}} Bedingungen",
    ogTitle: "Nutzungsbedingungen: {{appName}}",
    ogDescription:
      "Nutzungsbedingungen von {{appName}}: Abos, unverfallbare Credit-Pakete, 14-tägiges Widerrufsrecht, Kündigung, Haftung und deutsches Recht.",
    twitterTitle: "Nutzungsbedingungen: {{appName}}",
    twitterDescription:
      "Nutzungsbedingungen von {{appName}}: Abos, unverfallbare Credit-Pakete, 14-tägiges Widerrufsrecht, Kündigung, Haftung und deutsches Recht.",
  },
  printAriaLabel: "Nutzungsbedingungen drucken",
  onThisPage: "Auf dieser Seite",
  printButton: "Drucken",
  title: "Nutzungsbedingungen",
  lastUpdated: "Zuletzt aktualisiert: 8. Dezember 2026",
  bindingVersionNotice:
    "Diese Übersetzung dient nur der Information. Rechtsverbindlich ist die deutsche Fassung dieses Dokuments.",
  introduction:
    "Diese Nutzungsbedingungen gelten für die KI-Chat-Plattform {{appName}}. Anbieter ist {{operator}}, Deutschland.",
  sections: {
    agreement: {
      title: "Geltung der Nutzungsbedingungen",
      content:
        "Wenn Sie ein Konto anlegen, akzeptieren Sie diese Nutzungsbedingungen im Registrierungsformular. Nutzen Sie {{appName}} ohne Konto, verlinken wir diese Nutzungsbedingungen direkt am Chat-Eingabefeld. Mit dem Absenden einer Nachricht akzeptieren Sie sie.",
    },
    description: {
      title: "Leistungsbeschreibung",
      content:
        "{{appName}} bietet Zugang zu KI-Chat-Modellen verschiedener Anbieter. Wir bieten kostenlose und kostenpflichtige Tarife mit unterschiedlichen Funktionen an. KI-Modelle können falsche oder unvollständige Antworten geben. Prüfen Sie wichtige Angaben selbst, bevor Sie sich darauf verlassen.",
    },
    age: {
      title: "Mindestalter und Minderjährige",
      content:
        "Sie müssen mindestens 13 Jahre alt sein, um {{appName}} zu nutzen. Unzensierte Modelle, einschließlich abliterierter Modelle, und Inhalte für Erwachsene sind nur für Volljährige (ab 18 Jahren) bestimmt. Vor der ersten Nutzung eines unzensierten Modells bestätigen Sie einmalig, dass Sie mindestens 18 Jahre alt sind. Sind Sie jünger, dürfen Sie diese Bestätigung nicht abgeben und keine Inhalte für Erwachsene anfordern.",
      minors:
        "Sind Sie unter 18 Jahre alt, dürfen Sie kostenpflichtige Verträge (Abonnements und Credit-Pakete) nur mit Zustimmung Ihrer Eltern oder eines anderen gesetzlichen Vertreters abschließen (§§ 106 ff. BGB). Sind Sie unter 16 Jahre alt, ist eine Einwilligung in die Verarbeitung Ihrer Daten, etwa für den Newsletter, nur wirksam, wenn ein Träger der elterlichen Verantwortung sie erteilt oder ihr zustimmt (Art. 8 DSGVO). Einzelheiten stehen in der Datenschutzerklärung.",
    },
    subscriptions: {
      title: "Abonnements und Abrechnung",
      plans: {
        title: "Abonnements",
        content:
          "Wir bieten Abonnements in mehreren Stufen sowie Credit-Pakete an. Credit-Pakete laufen nie ab, auch nicht nach dem Ende des Abonnements.",
      },
      billing: {
        title: "Abrechnung",
        content:
          "Abonnements werden monatlich oder jährlich abgerechnet; Jahrespläne erhalten ihre monatlichen Credits jeden Monat. Credit-Pakete sind einmalige Aufstockungen für aktive Abonnenten und laufen nie ab. Neue Kartenzahlungen werden über Whop abgewickelt, Zahlungen mit Kryptowährung über NOWPayments. Früher über Stripe abgeschlossene Abonnements werden weiterhin über Stripe abgerechnet, bis sie enden oder auf Whop umgestellt werden.",
      },
      cancellation: {
        title: "Kündigung",
        content:
          "Sie können Ihr Abonnement jederzeit kündigen. Kündigungen werden am Ende des aktuellen Abrechnungszeitraums wirksam. Credit-Pakete sind nicht erstattungsfähig, soweit nicht das gesetzliche Widerrufsrecht greift (siehe Abschnitt Widerrufsrecht für Verbraucher). Bei rechtlich relevanten Mängeln gelten die gesetzlichen Mängelrechte. Für Unternehmer gelten ergänzend die Bestimmungen unter Haftung und Mängelansprüche gegenüber Unternehmern.",
      },
    },
    withdrawal: {
      title: "Widerrufsrecht für Verbraucher",
      intro:
        "Sind Sie Verbraucher (§ 13 BGB), steht Ihnen bei Verträgen über Credit-Pakete und Abonnements, die Sie mit uns über {{appName}} schließen, ein gesetzliches Widerrufsrecht nach Maßgabe der folgenden Widerrufsbelehrung zu.",
      notice: {
        title: "Widerrufsbelehrung",
        right:
          "Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.",
        exercise:
          "Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({{operator}}, {{address}}, E-Mail: {{email}}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist. Eine formlose E-Mail genügt.",
        deadline:
          "Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.",
      },
      effects: {
        title: "Folgen des Widerrufs",
        refund:
          "Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.",
        compensation:
          "Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.",
        end: "Ende der Widerrufsbelehrung",
      },
      expiry: {
        title: "Hinweise zum vorzeitigen Erlöschen des Widerrufsrechts",
        digitalContent:
          "Bei einem Vertrag über die Bereitstellung von nicht auf einem körperlichen Datenträger befindlichen digitalen Inhalten erlischt das Widerrufsrecht nach § 356 Abs. 5 BGB, wenn wir mit der Vertragserfüllung begonnen haben, nachdem Sie ausdrücklich zugestimmt haben, dass wir mit der Vertragserfüllung vor Ablauf der Widerrufsfrist beginnen, Sie Ihre Kenntnis davon bestätigt haben, dass Sie durch Ihre Zustimmung mit Beginn der Vertragserfüllung Ihr Widerrufsrecht verlieren, und wir Ihnen eine Bestätigung des Vertrags zur Verfügung gestellt haben.",
        services:
          "Bei einem Vertrag über die Erbringung von Dienstleistungen erlischt das Widerrufsrecht nach § 356 Abs. 4 BGB, wenn wir die Dienstleistung vollständig erbracht haben und mit der Ausführung erst begonnen haben, nachdem Sie dazu Ihre ausdrückliche Zustimmung gegeben und gleichzeitig Ihre Kenntnis davon bestätigt haben, dass Ihr Widerrufsrecht bei vollständiger Vertragserfüllung durch uns erlischt.",
        credits:
          "Soweit Ihr Widerrufsrecht nicht nach diesen Vorschriften erloschen ist, gilt für Credits Folgendes: Den auf nicht verbrauchte Credits aus dem widerrufenen Vertrag entfallenden Preis erstatten wir vollständig; diese Credits werden mit dem Widerruf aus Ihrem Konto ausgebucht. Für bereits verbrauchte Credits berechnen wir, soweit gesetzlich zulässig, einen anteiligen Betrag nach dem Verhältnis der verbrauchten zu den mit dem Vertrag erworbenen Credits. Mit dem Widerruf eines Abonnements endet auch das Abonnement.",
      },
      form: {
        title: "Muster-Widerrufsformular",
        intro:
          "(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)",
        recipient: "An {{operator}}, {{address}}, E-Mail: {{email}}",
        statement:
          "Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Bereitstellung der folgenden digitalen Inhalte (*)/die Erbringung der folgenden Dienstleistung (*):",
        orderedOn: "Bestellt am (*)/erhalten am (*)",
        name: "Name des/der Verbraucher(s)",
        address: "Anschrift des/der Verbraucher(s)",
        signature:
          "Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)",
        date: "Datum",
        footnote: "(*) Unzutreffendes streichen.",
        accountHint:
          "Damit wir Ihren Kauf schnell zuordnen können, nennen Sie bitte die E-Mail-Adresse Ihres Kontos. Das ist keine Voraussetzung für einen wirksamen Widerruf.",
      },
    },
    userAccounts: {
      title: "Benutzerkonten",
      creation: {
        title: "Kontoerstellung",
        content:
          "Sie müssen bei der Kontoerstellung genaue Informationen angeben. Sie sind für die Sicherheit Ihrer Kontodaten verantwortlich.",
      },
      responsibilities: {
        title: "Benutzerverantwortlichkeiten",
        content:
          "Sie sind für Aktivitäten unter Ihrem Konto verantwortlich, soweit Sie diese zu vertreten haben, etwa weil Sie Ihre Zugangsdaten weitergegeben oder nicht sicher aufbewahrt haben. Sie dürfen Ihr Konto nicht mit anderen teilen.",
      },
    },
    userContent: {
      title: "Benutzerinhalte",
      ownership: {
        title: "Rechte an Ihren Inhalten",
        content:
          "Sie behalten alle Rechte an Ihren Gesprächen und Daten. Ihre privaten Ordner sind nur für Sie zugänglich.",
      },
      guidelines: {
        title: "Inhaltsrichtlinien",
        intro:
          "Obwohl wir unzensierten KI-Zugang bieten, dürfen Sie den Dienst nicht nutzen, um:",
        items: {
          item1: "Illegale Aktivitäten durchzuführen",
          item2: "Andere zu belästigen, zu bedrohen oder zu schaden",
          item3: "Rechte an geistigem Eigentum zu verletzen",
          item4: "Die Plattform zu hacken oder zu kompromittieren",
        },
      },
    },
    illegalUse: {
      title: "Rechtswidrige Nutzung und reale Personen",
      stance:
        "Wir setzen keine eigenen Inhaltsfilter oder Verweigerungsmechanismen ein. Sie entscheiden selbst, was Sie fragen, lesen und erstellen; dabei gelten die Altersregeln im Abschnitt Mindestalter und Minderjährige. Inhalte, die anstößig, provokant oder umstritten, aber rechtmäßig sind, sind erlaubt. Sie sind für das verantwortlich, was Sie erzeugen, und für das, was Sie damit tun, insbesondere wenn Sie es veröffentlichen.",
      intro:
        "Manche Nutzungen sind rechtswidrig, unabhängig davon, wie sich ein Modell verhält. Auf {{appName}} sind sie verboten:",
      items: {
        csam: "Sexuelle Darstellungen Minderjähriger in jeder Form, auch gezeichnete, fiktive oder KI-generierte.",
        intimate:
          "Intime oder sexuelle Bilder, Videos oder Tonaufnahmen einer realen, identifizierbaren Person ohne deren Einwilligung, einschließlich Deepfakes.",
        deepfakes:
          "Deepfakes oder Stimmklone realer Personen, die als echt ausgegeben werden, um zu täuschen, zu verleumden, zu belästigen oder zu erpressen.",
        impersonation:
          "Das Auftreten als reale Person, als Unternehmen oder als Behörde, um Betrug, Phishing oder eine andere Täuschung zu begehen.",
        otherLaw:
          "Jede sonstige Nutzung, die gegen das für Sie oder für uns geltende Recht verstößt, zum Beispiel die Aufforderung zu Gewalt.",
      },
      labelling:
        "Veröffentlichen Sie realistische KI-generierte oder mit KI veränderte Bilder, Videos oder Tonaufnahmen realer Personen, Orte oder Ereignisse, kennzeichnen Sie diese als KI-generiert, soweit das Gesetz dies verlangt (zum Beispiel nach Art. 50 der KI-Verordnung der EU).",
      enforcement:
        "Erfahren wir von einer solchen Nutzung, können wir die Inhalte entfernen und das Konto ohne Vorankündigung schließen. Soweit gesetzlich vorgeschrieben, insbesondere bei Darstellungen sexuellen Missbrauchs von Kindern, melden wir dies den Behörden.",
    },
    aiOutput: {
      title: "KI-generierte Ausgaben",
      ownership:
        "Wir beanspruchen keine Rechte an Texten, Bildern, Videos, Audio oder sonstigen Ausgaben, die Sie mit {{appName}} erzeugen. Soweit an diesen Ausgaben Rechte bestehen, stehen sie Ihnen zu.",
      licenses:
        "Ausgaben werden von Modellen Dritter erzeugt. Zusätzlich zu diesen Bedingungen gelten die Lizenz des jeweiligen Modells und die Bedingungen seines Anbieters. Einige Modelle erlauben nur eine nichtkommerzielle Nutzung oder schränken bestimmte Nutzungen ein. Diese Modelle kennzeichnen wir in der App.",
      copyright:
        "KI-Ausgaben sind möglicherweise nicht urheberrechtlich geschützt und können bestehenden Werken oder Ausgaben anderer Nutzer ähneln. Sie sind dafür verantwortlich, vor der Verwendung einer Ausgabe die Lizenz des genutzten Modells zu prüfen, insbesondere bei kommerzieller Nutzung.",
    },
    providerPolicies: {
      title: "Richtlinien der Modellanbieter",
      compliance:
        "Wenn Sie Modelle Dritter nutzen, im Chat oder über die API, gelten zusätzlich die Nutzungsrichtlinien des jeweiligen Modellanbieters (zum Beispiel Anthropic, OpenAI oder Google). Diese müssen Sie einhalten.",
      training:
        "Sie dürfen Ausgaben nicht nutzen, um Modelle zu entwickeln oder zu trainieren, die mit diesen Anbietern konkurrieren.",
    },
    intellectualProperty: {
      title: "Geistiges Eigentum",
      content:
        "Die {{appName}}-Plattform, einschließlich ihres Designs, ihrer Funktionen und ihres Codes, ist durch Gesetze zum Schutz des geistigen Eigentums geschützt.",
    },
    limitation: {
      title: "Haftungsbeschränkung",
      content:
        "Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung des Lebens, des Körpers oder der Gesundheit, nach dem Produkthaftungsgesetz, bei arglistig verschwiegenen Mängeln sowie soweit wir eine Garantie übernommen haben. Bei leichter Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Vertragspflichten (Kardinalpflichten). Das sind Pflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung Sie regelmäßig vertrauen dürfen. In diesem Fall ist unsere Haftung auf den bei Vertragsschluss vorhersehbaren, vertragstypischen Schaden begrenzt. Im Übrigen ist unsere Haftung für leichte Fahrlässigkeit ausgeschlossen. Diese Regelungen gelten auch zugunsten unserer gesetzlichen Vertreter und Erfüllungsgehilfen. Die gesetzlichen Mängelrechte bleiben unberührt. Für Unternehmer gilt ergänzend der folgende Abschnitt.",
      businessTitle: "Haftung und Mängelansprüche gegenüber Unternehmern",
      businessLiability:
        "Gegenüber Unternehmern im Sinne des § 14 BGB gilt die vorstehende Haftungsregelung ebenso. Bei leichter Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Vertragspflichten und nur bis zur Höhe des bei Vertragsschluss vorhersehbaren, vertragstypischen Schadens. Die oben genannten Fälle unbeschränkter Haftung bleiben unberührt.",
      businessWarranty:
        "Mängelansprüche von Unternehmern verjähren in einem Jahr ab dem gesetzlichen Verjährungsbeginn. Die kürzere Frist gilt weder für arglistig verschwiegene Mängel oder von uns übernommene Garantien noch für Schadensersatzansprüche in den oben genannten Fällen unbeschränkter Haftung. Zwingende längere gesetzliche Fristen bleiben unberührt.",
    },
    indemnification: {
      title: "Freistellung von Ansprüchen Dritter",
      content:
        "Nehmen Dritte uns in Anspruch, weil Sie schuldhaft gegen diese Bedingungen oder gegen geltendes Recht verstoßen haben, etwa durch von Ihnen veröffentlichte Inhalte, stellen Sie uns von diesen Ansprüchen frei. Das umfasst auch die angemessenen Kosten unserer Rechtsverteidigung.",
    },
    termination: {
      title: "Sperrung und Vertragsende",
      content:
        "Verstoßen Sie gegen diese Bedingungen, können wir Ihr Konto vorübergehend sperren oder den Vertrag aus wichtigem Grund fristlos kündigen. Bei weniger schweren Verstößen mahnen wir Sie vorher ab. Sie können Ihr Konto jederzeit in den Einstellungen löschen. Ihre gesetzlichen Rechte bleiben unberührt.",
    },
    changes: {
      title: "Änderungen der Bedingungen",
      content:
        "Wir können diese Nutzungsbedingungen für die Zukunft ändern. Für Verträge, die Sie bereits mit uns geschlossen haben, gelten Änderungen nur, wenn Sie ihnen zustimmen. Bis dahin gelten für diese Verträge die bisherigen Bedingungen.",
    },
    governingLaw: {
      title: "Anwendbares Recht",
      content:
        "Es gilt das Recht der Bundesrepublik Deutschland. Sind Sie Verbraucher, gilt diese Rechtswahl nur, soweit Ihnen dadurch nicht der Schutz zwingender Bestimmungen des Rechts des Staates entzogen wird, in dem Sie Ihren gewöhnlichen Aufenthalt haben. Sind Sie Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen, ist Gerichtsstand für alle Streitigkeiten aus diesen Nutzungsbedingungen der Sitz des Anbieters in Simbach am Inn, Deutschland. Im Übrigen gelten die gesetzlichen Gerichtsstände.",
    },
  },
  post: {
    title: "Titel",
    description: "Endpunkt-Beschreibung",
    form: {
      title: "Konfiguration",
      description: "Parameter konfigurieren",
    },
    response: {
      title: "Antwort",
      description: "Antwortdaten",
    },
    errors: {
      unauthorized: {
        title: "Nicht autorisiert",
        description: "Authentifizierung erforderlich",
      },
      validation: {
        title: "Validierungsfehler",
        description: "Ungültige Anfrageparameter",
      },
      server: {
        title: "Serverfehler",
        description: "Interner Serverfehler",
      },
      unknown: {
        title: "Unbekannter Fehler",
        description: "Ein unbekannter Fehler ist aufgetreten",
      },
      network: {
        title: "Netzwerkfehler",
        description: "Netzwerkfehler aufgetreten",
      },
      forbidden: {
        title: "Verboten",
        description: "Zugriff verboten",
      },
      notFound: {
        title: "Nicht gefunden",
        description: "Ressource nicht gefunden",
      },
      conflict: {
        title: "Konflikt",
        description: "Datenkonflikt aufgetreten",
      },
    },
    success: {
      title: "Erfolg",
      description: "Vorgang erfolgreich abgeschlossen",
    },
  },
};
