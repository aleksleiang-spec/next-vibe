import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Datenschutzerklärung: {{appName}}",
    category: "Rechtliches",
    description:
      "Wie {{appName}} Ihre Privatsphäre schützt, Chats und Inkognito-Sitzungen behandelt und alle KI- und Zahlungsanbieter offenlegt.",
    imageAlt: "Datenschutzerklärung",
    keywords:
      "Datenschutzerklärung, Datenschutz, Benutzerdatenschutz, {{appName}} Datenschutz",
    ogTitle: "Datenschutzerklärung: {{appName}}",
    ogDescription:
      "Wie {{appName}} Ihre Privatsphäre schützt, Chats und Inkognito-Sitzungen behandelt und alle KI- und Zahlungsanbieter offenlegt.",
    twitterTitle: "Datenschutzerklärung: {{appName}}",
    twitterDescription:
      "Wie {{appName}} Ihre Privatsphäre schützt, Chats und Inkognito-Sitzungen behandelt und alle KI- und Zahlungsanbieter offenlegt.",
  },
  printAriaLabel: "Datenschutzerklärung drucken",
  onThisPage: "Auf dieser Seite",
  printButton: "Drucken",
  title: "Datenschutzerklärung",
  lastUpdated: "Zuletzt aktualisiert: 5. Dezember 2026",
  bindingVersionNotice:
    "Diese Übersetzung dient nur der Information. Rechtsverbindlich ist die deutsche Fassung dieses Dokuments.",
  introduction:
    "Bei {{appName}} nehmen wir Ihre Privatsphäre ernst. Diese Datenschutzerklärung erklärt, wie wir Ihre persönlichen Daten sammeln, verwenden und schützen.",
  sections: {
    informationCollect: {
      title: "Informationen, die wir sammeln",
      description:
        "Wir sammeln Informationen, die Sie uns direkt bereitstellen, und automatisch erhobene Informationen bei der Nutzung unseres Dienstes.",
    },
    personalData: {
      title: "Persönliche Daten",
      description: "Wir können folgende persönliche Informationen erheben:",
      items: {
        name: "Name und Kontaktinformationen",
        email: "E-Mail-Adresse",
        phone: "Telefonnummer (optional)",
        company: "Firmenname (optional)",
        billing: "Abrechnungs- und Zahlungsinformationen",
        payment: "Zahlungsmethode und Transaktionsdetails",
        idDocument:
          "Foto eines Ausweisdokuments und ein Selfie mit dem Dokument (nur bei der freiwilligen Ausweisprüfung für die API; direkt nach der Entscheidung gelöscht)",
      },
    },
    socialMediaData: {
      title: "Social-Media-Daten",
      description:
        "Wenn Sie Social-Media-Konten verbinden, können wir Profilinformationen und verwandte Daten sammeln.",
    },
    derivativeData: {
      title: "Abgeleitete Daten",
      description:
        "Wir können anonymisierte, aggregierte Daten aus Ihrer Nutzung erstellen, um unsere Dienste zu verbessern.",
    },
    useOfInformation: {
      title: "Verwendung Ihrer Informationen",
      description:
        "Wir verwenden die gesammelten Informationen für verschiedene Zwecke, darunter:",
      items: {
        provide: "Um unsere KI-Chat-Dienste bereitzustellen und zu pflegen",
        process:
          "Um Ihre Transaktionen zu verarbeiten und Ihr Konto zu verwalten",
        send: "Um Ihnen Updates, Newsletter und Marketingkommunikation zu senden",
        respond:
          "Um auf Ihre Anfragen zu antworten und Kundensupport zu bieten",
        monitor: "Um Nutzungsmuster zu überwachen und zu analysieren",
        personalize: "Um Ihre Erfahrung zu personalisieren",
        fraud:
          "Um Zahlungsbetrug und Rückbuchungen zu verhindern, einschließlich des API-Limits für neue Kartenzahlungen und der freiwilligen Ausweisprüfung durch unsere KI-Assistentin",
      },
    },
    hosting: {
      title: "Wo Ihre Daten gespeichert werden",
      servers:
        "Ihr Konto, Ihre Chats, Erinnerungen, Dateien und Zahlungsbelege werden auf virtuellen Servern gespeichert, die wir bei Hostinger in Rechenzentren in Deutschland anmieten. Datenbank (PostgreSQL), Dateispeicher (MinIO) und Cache (Redis) laufen auf diesen Servern und werden von uns selbst betrieben. Weitere Cloud-Speicherdienste setzen wir nicht ein.",
      replica:
        "Eine tägliche Sicherung wird auf Hardware in Deutschland aufbewahrt, die der Betreiber selbst kontrolliert.",
      email:
        "Unser Mailserver läuft auf einem virtuellen Server in der Schweiz. Die Europäische Kommission hat festgestellt, dass die Schweiz ein angemessenes Datenschutzniveau bietet.",
    },
    disclosure: {
      title: "Informationsweitergabe",
      description:
        "Wir können Ihre Informationen weitergeben, wenn dies gesetzlich vorgeschrieben ist.",
    },
    businessTransfers: {
      title: "Betreiberwechsel",
      description:
        "Geht der Dienst auf einen neuen Betreiber über, können Ihre Daten an diesen übertragen werden.",
    },
    thirdParty: {
      title: "Drittanbieterdienste",
      description:
        "Außer in den oben beschriebenen Fällen der gesetzlich vorgeschriebenen Weitergabe oder eines Betreiberwechsels geben wir personenbezogene Daten nur an die unten genannten Dienstleister weiter, soweit deren Leistung es erfordert. Ihr Konto, Ihre Chats und Dateien liegen auf unseren eigenen Servern in Deutschland.",
      aiNotice:
        "Wenn Sie chatten oder Medien erzeugen, geht die Anfrage an den Anbieter des gewählten Modells. Sie enthält, was das Modell für die Antwort braucht: Ihre Nachricht, frühere Nachrichten des Gesprächs, Anhänge, die Anweisungen und Erinnerungen, die die KI nutzt, sowie den Anzeigenamen aus Ihrem Profil. Ihre E-Mail-Adresse und Ihre Konto-ID senden wir nicht mit. Vermittler wie OpenRouter, NanoGPT und Venice leiten die Anfrage an das Unternehmen weiter, das das Modell betreibt, zum Beispiel OpenAI, Anthropic, Google, xAI, DeepSeek oder Mistral. Wie lange ein Anbieter eine Anfrage speichert und was er damit tun darf, regeln dessen eigene Bedingungen. Wir trainieren keine KI-Modelle mit Ihren Chats (siehe Abschnitt KI-Training).",
      transfers:
        "Übermittlungen an hosttech GmbH (Schweiz) und Mojeek Limited (Vereinigtes Königreich) stützen wir auf die Angemessenheitsbeschlüsse der EU-Kommission (Art. 45 DSGVO). Stripe Payments Europe, Ltd. sitzt in Irland. Für Weiterübermittlungen an das zertifizierte US-Unternehmen Stripe, LLC nutzt Stripe den Angemessenheitsbeschluss zum EU-US Data Privacy Framework, soweit die Zertifizierung die Daten erfasst. Google LLC kann als nachgelagerter Modellbetreiber Anfragen von einem KI-Vermittler erhalten. Auch Google LLC ist nach diesem Rahmenwerk zertifiziert.",
      transferClauses:
        "Die öffentlich zugänglichen Auftragsverarbeitungsbedingungen von OpenRouter, Inc., Brave Search API (Brave Software, Inc.) und Yep (Ahrefs Pte. Ltd.) sehen für Drittlandübermittlungen die Standardvertragsklauseln der EU-Kommission vor (Art. 46 Abs. 2 lit. c DSGVO), soweit die Vertragsbedingungen für die jeweilige Übermittlung gelten. Eden AI SAS sitzt in Frankreich. Ihr Auftragsverarbeitungsvertrag sieht diese Klauseln unter anderem für erforderliche Weiterübermittlungen außerhalb des EWR vor. Die Garantien bei Weiterübermittlungen hängen vom tatsächlichen Empfänger und dem Übermittlungsweg ab. Eine Kopie der anwendbaren Klauseln und Auskunft über die verwendeten Garantien erhalten Sie per E-Mail an {{email}}.",
      transferExceptions:
        "NanoGPT LLC bietet nach eigenen Angaben keine Standardvertragsklauseln an. Für Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. und NOWPayments (FD Transfers LLC) konnten wir anhand der öffentlich verfügbaren Unterlagen keine für unsere Übermittlungen geltende Zertifizierung oder geeignete Garantie bestätigen. Whop, Inc. nennt Standardvertragsklauseln als mögliche Garantie. Ob sie für die betreffenden Zahlungen gelten, geht aus der Datenschutzerklärung von Whop nicht hervor. Ohne Angemessenheitsbeschluss und geeignete Garantien kommt Art. 49 Abs. 1 lit. b DSGVO nur ausnahmsweise in Betracht: Die Übermittlung muss gelegentlich erfolgen und für die Erfüllung Ihres Vertrags mit uns oder für vorvertragliche Maßnahmen auf Ihre Anfrage hin erforderlich sein. Regelmäßige Übermittlungen deckt diese Ausnahme nicht. In den USA, Indien sowie St. Vincent und den Grenadinen können Behörden nach dortigem Recht auf Daten zugreifen. Ihre Rechte und Rechtsbehelfe können dort eingeschränkt sein.",
      labels: {
        purpose: "Zweck",
        data: "Übermittelte Daten",
        privacyPolicy: "Datenschutzerklärung",
        training: "Speicherung und Training",
      },
      groups: {
        hosting: "Hosting und Speicherung",
        email: "E-Mail",
        payments: "Zahlungen",
        ai: "KI-Modelle",
        web: "Websuche und Seitenabruf",
      },
      providers: {
        hostinger: {
          purpose:
            "Vermietet uns die virtuellen Server, auf denen die Plattform läuft. Datenbank, Dateispeicher (MinIO) und Cache (Redis) betreiben wir selbst auf diesen Servern. Ein separater Cloud-Speicherdienst ist nicht beteiligt.",
          data: "Alles, was auf der Plattform gespeichert ist: Kontodaten, Chats, Erinnerungen, hochgeladene und erzeugte Dateien, Zahlungsbelege.",
          location: "Server in Deutschland, Unternehmen in Litauen (EU)",
        },
        hosttech: {
          purpose:
            "Vermietet uns den virtuellen Server, auf dem wir unseren eigenen Mailserver (mailcow) betreiben. Dieser versendet Anmeldecodes, Belege und Newsletter und empfängt Ihre E-Mails an uns.",
          data: "E-Mail-Adresse, Name, Inhalt der E-Mails. Bei der Ausweisprüfung für die API zusätzlich Ihr Ausweisfoto und Ihr Selfie bis zur Entscheidung.",
          location: "Schweiz (Angemessenheitsbeschluss der EU)",
        },
        whop: {
          purpose:
            "Kartenzahlungen für Abonnements und Credit-Pakete sowie die zugehörigen Rechnungen. Für die Ausweisprüfung für die API rufen wir den Namen des Karteninhabers und die Kartenangaben ab, die Whop zu Ihren Zahlungen erfasst hat.",
          data: "Name, E-Mail-Adresse, Rechnungsadresse, Zahlungsdaten, Beträge, Ihre Konto-ID. Ihre vollständige Kartennummer sehen wir nie.",
          location: "USA",
        },
        stripe: {
          purpose:
            "Kartenzahlungen für Abonnements, die über Stripe abgeschlossen wurden. Neue Bezahlvorgänge laufen derzeit über Whop.",
          data: "Name, E-Mail-Adresse, Rechnungsadresse, Zahlungsdaten, Beträge, Ihre Konto-ID. Ihre vollständige Kartennummer sehen wir nie.",
          location:
            "Stripe Payments Europe, Ltd., Irland (EU); Muttergesellschaft in den USA",
        },
        paypal: {
          purpose: "Nur wenn Sie im Stripe-Checkout mit PayPal bezahlt haben.",
          data: "Name, E-Mail-Adresse, Zahlungsdaten, Beträge.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxemburg (EU)",
        },
        nowpayments: {
          purpose: "Zahlungen mit Kryptowährungen.",
          data: "Ihre Konto-ID in der Bestellnummer, Produkt und Betrag, Wallet- und Transaktionsdaten. Bei wiederkehrenden Kryptozahlungen zusätzlich Ihre E-Mail-Adresse.",
          location: "St. Vincent und die Grenadinen",
        },
        anthropic: {
          purpose:
            "Unsere KI-Assistentin Thea arbeitet mit Claude-Modellen von Anthropic. Thea nimmt die Ausweisprüfungen für die API vor und entscheidet über sie.",
          data: "Bei einer Ausweisprüfung: Ausweisfoto, Selfie, Konto- und Kartenzahlungsangaben, wie im Abschnitt „Ausweisprüfung für die API“ beschrieben.",
          location: "USA",
          training:
            "Anthropic gibt an, Daten aus seiner gewerblichen API nicht zum Training von KI-Modellen zu nutzen und sie nach einer begrenzten Speicherfrist zu löschen.",
        },
        openrouter: {
          purpose:
            "Vermittelt die meisten Chatmodelle (etwa von OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral und Qwen) sowie einige Bild- und Videomodelle an das Unternehmen, das sie betreibt.",
          data: "Inhalt der KI-Anfrage wie oben beschrieben. Das Unternehmen, das das Modell betreibt, erhält denselben Inhalt.",
          location: "USA",
          training:
            "OpenRouter erklärt, nicht mit Anfragen zu trainieren. Das Unternehmen, das das Modell betreibt, kann Anfragen speichern und bei einigen Modellen nach seinen eigenen Bedingungen für das Training verwenden. Derzeit beschränken wir die Weiterleitung nicht auf Anbieter, die Speicherung oder Training ausschließen.",
        },
        nanogpt: {
          purpose: "Chat-, Bild- und Videomodelle, Sprachausgabe.",
          data: "Inhalt der KI-Anfrage, Text, den Sie vorlesen lassen.",
          location: "USA",
          training:
            "NanoGPT erklärt, nicht mit Anfragen zu trainieren und Prompt-Inhalte standardmäßig nicht zu speichern. Ausgenommen sind nach Angaben von NanoGPT einige besonders gekennzeichnete Modelle und Routen.",
        },
        venice: {
          purpose: "Unzensierte Chat-, Bild- und Videomodelle.",
          data: "Inhalt der KI-Anfrage.",
          location: "USA",
          training:
            "Venice erklärt, die Inhalte von Prompts und Ausgaben nicht zu speichern. Für einige Modelle leitet Venice Anfragen an andere Anbieter weiter, die sie nach ihren eigenen Bedingungen speichern können.",
        },
        uncensoredAi: {
          purpose: "Chatmodell UncensoredLM.",
          data: "Inhalt der KI-Anfrage.",
          location: "USA",
          training:
            "uncensored.ai erklärt, dass Ihre Daten nicht zum Training von KI-Modellen verwendet werden. uncensored.ai leitet Anfragen an seinen Rechenanbieter Parasail AI weiter, der Daten vorübergehend speichern kann.",
        },
        openuncensored: {
          purpose: "Abliterierte und unzensierte Chatmodelle.",
          data: "Inhalt der KI-Anfrage.",
          location: "USA",
          training:
            "OpenUncensored erklärt, den Text von Prompts und Antworten nicht zu protokollieren, sondern nur Metadaten der Anfrage wie Zeitpunkt, Modell und Tokenanzahl. Zum Training äußert sich die Datenschutzerklärung nicht; die Hosts, an die OpenUncensored weiterleitet, wenden ihre eigenen Bedingungen an.",
        },
        freedomgpt: {
          purpose: "Chatmodelle von FreedomGPT.",
          data: "Inhalt der KI-Anfrage.",
          location: "USA",
          training:
            "Die Datenschutzerklärung von FreedomGPT sagt nicht, ob API-Anfragen gespeichert oder für das Training verwendet werden. FreedomGPT gibt an, Daten zur Verbesserung seines Dienstes zu nutzen.",
        },
        gabAi: {
          purpose: "Chatmodelle von Gab AI.",
          data: "Inhalt der KI-Anfrage.",
          location: "USA",
          training:
            "Gab AI erklärt, Gesprächsdaten zur Verbesserung seiner Modelle zu verwenden. Eine konkrete Speicherfrist für API-Anfragen nennt die Datenschutzerklärung nicht.",
        },
        modelslab: {
          purpose: "Bild-, Video- und Musikmodelle.",
          data: "Ihr Prompt und angehängte Bilder.",
          location: "Indien",
          training:
            "Die Datenschutzerklärung von ModelsLab äußert sich nicht zur Speicherung von Anfragen oder zum Training damit.",
        },
        edenAi: {
          purpose:
            "Spracherkennung und Sprachausgabe. Leitet Audio oder Text an die genutzte Sprach-Engine weiter.",
          data: "Sprachaufnahmen, die Sie transkribieren, Text, den Sie vorlesen lassen.",
          location: "Frankreich (EU)",
          training:
            "Eden AI erklärt, Kundendaten nie zum Training von KI-Modellen zu verwenden und Anfrageinhalte standardmäßig nicht zu speichern. Eden AI ist nach ISO/IEC 27001 zertifiziert.",
        },
        braveSearch: {
          purpose: "Websuche, wenn die KI im Internet sucht.",
          data: "Die Suchanfrage, die die KI formuliert. Keine Kontodaten.",
          location: "USA",
          training:
            "Brave speichert Suchanfragen höchstens 90 Tage. Zum Training äußert sich die Datenschutzerklärung nicht.",
        },
        mojeekSearch: {
          purpose: "Websuche, wenn die KI im Internet sucht.",
          data: "Die Suchanfrage, die die KI formuliert. Keine Kontodaten.",
          location: "Vereinigtes Königreich",
          training:
            "Mojeek erklärt, API-Anfragen nicht für eigene Zwecke zu nutzen und sie höchstens 90 Tage zur Fehlerbehebung aufzubewahren.",
        },
        yepSearch: {
          purpose: "Websuche, wenn die KI im Internet sucht.",
          data: "Die Suchanfrage, die die KI formuliert. Keine Kontodaten.",
          location: "Singapur",
          training:
            "Was Yep zur Speicherung von Suchanfragen veröffentlicht, konnten wir nicht überprüfen; es gelten die eigenen Bedingungen von Yep.",
        },
        kagi: {
          purpose:
            "Websuche und kurze Webantworten, wenn die KI im Internet sucht.",
          data: "Die Suchanfrage, die die KI formuliert. Keine Kontodaten.",
          location: "USA",
          training:
            "Kagi erklärt, API-Anfragen nur vorübergehend und ohne Verknüpfung mit einem Konto zu protokollieren. Zum Training äußert sich die Datenschutzerklärung nicht.",
        },
        scrappey: {
          purpose: "Lädt eine Webseite, wenn die KI einen Link liest.",
          data: "Die Adresse der Seite. Keine Kontodaten.",
          location: "EU",
          training:
            "Scrappey verarbeitet die Seitenadresse als Auftragsverarbeiter in der EU. Zum Training äußert sich die Datenschutzerklärung nicht.",
        },
      },
    },
    training: {
      title: "KI-Training mit Ihren Inhalten",
      ours: "Wir trainieren oder verfeinern (Fine-Tuning) keine KI-Modelle mit Ihren Chats, Dateien, Sprachaufnahmen oder sonstigen Inhalten, und wir verkaufen oder lizenzieren Ihre Inhalte an niemanden zu Trainingszwecken. Ihre Inhalte werden ausschließlich zur Beantwortung Ihrer Anfragen verwendet.",
      providers:
        "Jede Anfrage geht an den Anbieter des von Ihnen gewählten Modells. Was dieser Anbieter speichern oder zum Training verwenden darf, bestimmen seine eigenen Bedingungen. Die obige Liste der Dienstleister gibt für jeden KI- und Suchanbieter an, was er zur Speicherung von Anfragen und zum Training damit veröffentlicht, jeweils mit einem Link zu seiner Datenschutzerklärung.",
      optOut:
        "Einen Widerspruch (Opt-out) brauchen Sie bei uns nicht, weil wir nicht trainieren. Soll eine Anfrage einen bestimmten Anbieter nicht erreichen, wählen Sie ein Modell eines anderen Anbieters: Die Modellauswahl zeigt, wer welches Modell betreibt. Geben Sie keine Daten ein, die Sie dem Anbieter des genutzten Modells nicht anvertrauen würden.",
    },
    retention: {
      title: "Speicherdauer und Löschung",
      description: "Wie lange wir was speichern:",
      items: {
        account:
          "Kontodaten, Chats, Erinnerungen und Dateien: solange Ihr Konto besteht. Einzelne Chats, Ordner und Erinnerungen können Sie jederzeit löschen.",
        deletion:
          "Die Kontolöschung in den Einstellungen wirkt sofort. Gelöscht werden Ihr Profil, Ihre Chats, Erinnerungen, Adressen, Ihr Abonnement, Empfehlungsdaten und Ihre Newsletter-Anmeldung. Von Ihnen hochgeladene oder erzeugte Dateien werden innerhalb einer Stunde automatisch gelöscht. Personenbezogene Angaben in verknüpften Besucherdatensätzen und Kontaktanfragen werden entfernt. Das Credit-Journal bleibt ohne jeden Bezug zu Ihnen erhalten. Rechnungen und Zahlungsbelege bewahren wir 8 Jahre ohne Verknüpfung mit Ihrem Konto auf, weil das Steuerrecht es verlangt.",
        backups:
          "Sicherungen: Gelöschte Daten sind spätestens nach 35 Tagen aus allen Sicherungen entfernt.",
        guestMedia:
          "Ohne Konto erzeugte Medien: werden 4 Monate nach ihrer Erstellung gelöscht, wenn Sie nie ein Konto anlegen.",
        leads:
          "Datensätze von Besuchern ohne Konto (Browser-ID, Sprache, Einstiegsdaten aus der Besuchsmessung und, falls Sie das Kontaktformular genutzt haben, Ihre Angaben): Eine feste Löschfrist ist dafür noch nicht festgelegt. Sie können die Löschung über das Kontaktformular im betroffenen Browser anfragen oder uns die E-Mail-Adresse nennen, mit der Sie uns zuvor kontaktiert haben.",
        logs: "Fehlerprotokolle, die Ihre Konto-ID enthalten können: 180 Tage. Löschen Sie Ihr Konto, wird Ihre ID darin durch ein zufälliges Pseudonym ersetzt.",
        billing:
          "Rechnungen und Zahlungsbelege: werden von unseren Zahlungsanbietern und in unserer Buchhaltung für die steuer- und handelsrechtlich vorgeschriebene Dauer aufbewahrt. Wir bewahren sie 8 Jahre auf, nach einer Kontolöschung ohne jede Verknüpfung mit Ihrem Konto.",
        idCheck:
          "Ausweisprüfung für die API: Die E-Mail mit Ihren Dokumentbildern wird unmittelbar nach der Entscheidung aus dem Prüfpostfach gelöscht. Entscheidung, Zeitpunkte, Einwilligungsnachweis und Hashwert bleiben gespeichert, solange Ihr Konto besteht.",
      },
    },
    legal: {
      title: "Rechtsgrundlage der Verarbeitung",
      description:
        "Wir verarbeiten Ihre personenbezogenen Daten auf folgenden Rechtsgrundlagen der DSGVO:",
      items: {
        contract:
          "Vertrag (Art. 6 Abs. 1 lit. b DSGVO): Ihr Konto, Ihre Chats, Dateien und Erinnerungen, die Nutzung ohne Konto einschließlich Gast-Credits, die Weiterleitung Ihrer Anfragen an den Anbieter des gewählten Modells, Zahlungen, Kundensupport und Kontaktanfragen zu einem Vertrag sowie die Speicherung Ihrer 18+-Bestätigung für unzensierte Modelle.",
        consent:
          "Einwilligung (Art. 6 Abs. 1 lit. a DSGVO): der Newsletter. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.",
        legalObligation:
          "Rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO): die Aufbewahrung von Rechnungen und Zahlungsbelegen nach Steuer- und Handelsrecht sowie Auskünfte an Behörden, wenn das Gesetz sie verlangt.",
        legitimateInterests:
          "Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO): die Sicherheit der Plattform, die Abwehr von Missbrauch und Betrug, Fehlerprotokolle, die Verbesserung des Dienstes anhand aggregierter Nutzungsdaten und die Abrechnung von Empfehlungen, wenn Sie bei der Registrierung einen Empfehlungscode angeben.",
        idCheck:
          "Ausdrückliche Einwilligung (Art. 6 Abs. 1 lit. a, Art. 9 Abs. 2 lit. a und Art. 22 Abs. 2 lit. c DSGVO): die Ausweisprüfung für die API einschließlich der automatisierten Prüfung durch unsere KI-Assistentin und des Gesichtsabgleichs. Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO): das API-Limit für neue Kartenzahlungen und die Speicherung von Ergebnis, Einwilligungsnachweis und Hashwert einer Ausweisprüfung.",
      },
    },
    security: {
      title: "Sicherheitsmaßnahmen",
      description:
        "Wir implementieren geeignete technische und organisatorische Sicherheitsmaßnahmen zum Schutz Ihrer personenbezogenen Daten.",
      certificates:
        "Zu unseren Maßnahmen gehören: Administratorzugang zu den Servern nur mit SSH-Schlüsseln, Datenbank und Dateispeicher aus dem Internet nicht erreichbar, HTTPS für jede Verbindung sowie Passwörter, die nur als Argon2id-Hashes gespeichert werden. Eine eigene Zertifizierung, etwa nach ISO 27001, haben wir nicht. Nach Angaben unseres Hosting-Anbieters ist Hostinger Operations, UAB nach ISO/IEC 27001:2022 zertifiziert.",
    },
    rights: {
      title: "Ihre Datenschutzrechte",
      description:
        "Nach den Datenschutzgesetzen haben Sie bestimmte Rechte bezüglich Ihrer persönlichen Daten:",
      items: {
        access: "Recht auf Auskunft über Ihre personenbezogenen Daten",
        correction:
          "Recht auf Berichtigung unrichtiger Daten und auf Vervollständigung unvollständiger Daten",
        deletion:
          "Recht auf Löschung: Löschen Sie Ihr Konto in den Einstellungen, Ihre personenbezogenen Daten werden entfernt",
        restriction: "Recht auf Einschränkung der Verarbeitung",
        portability:
          "Recht auf Datenübertragbarkeit: Exportieren Sie Ihre Daten als JSON in den Einstellungen, mit Download-Links zu Ihren hochgeladenen und erzeugten Dateien",
        complaint:
          "Recht auf Beschwerde bei einer Aufsichtsbehörde. Für uns zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Ansbach.",
      },
      objectionTitle: "Widerspruchsrecht",
      objection:
        "Sie können aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen eine Verarbeitung auf Grundlage berechtigter Interessen Widerspruch einlegen (Art. 21 Abs. 1 DSGVO). Gegen eine Verarbeitung für Direktwerbung können Sie jederzeit ohne Angabe von Gründen Widerspruch einlegen (Art. 21 Abs. 2 DSGVO).",
      request:
        "Über die Einstellungen können Sie Ihre Daten exportieren oder Ihr Konto löschen. Für alles andere, oder wenn Ihnen E-Mail lieber ist, schreiben Sie uns. Wir antworten innerhalb eines Monats.",
    },
    business: {
      title: "Geschäftskunden",
      description:
        "Nutzen Sie {{appName}} geschäftlich und verarbeiten Sie damit personenbezogene Daten anderer Personen, schließen wir mit Ihnen einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO. Er beschreibt unser Hosting, unsere Unterauftragsverarbeiter und unsere Sicherheitsmaßnahmen.",
      link: "Auftragsverarbeitungsvertrag (Muster)",
    },
    cookies: {
      title: "Cookies und Empfehlungscodes",
      description:
        "Das Gast-Cookie enthält eine zufällig erzeugte Browser-ID. Damit ordnen wir Ihrer Browsersitzung Ihre Gast-Credits und Ihre 18+-Bestätigung zu und schützen den kostenlosen Zugang vor Missbrauch. Wir setzen das Cookie für bis zu 10 Jahre. Ihr Browser kann es vorher löschen. Weitere technisch notwendige Cookies halten Sie angemeldet, speichern Ihre Sprache oder schützen Anfragen vor Fälschung (§ 25 Abs. 2 Nr. 2 TDDDG). Bei der Besuchsmessung nutzen wir diese Browser-ID, um Einstiege dem Besucherdatensatz Ihres Browsers zuzuordnen. Bei der Registrierung verwenden wir den Empfehlungscode aus Ihrem Link oder Formular, um Prämien abzurechnen.",
    },
    visitMeasurement: {
      title: "Besuchsmessung",
      details:
        "Wenn Sie ohne Anmeldung auf bestimmten öffentlichen Seiten einsteigen, erfassen wir den Zeitpunkt und den bereinigten Pfad der Einstiegsseite. Je nach Aufruf kommen der Hostname der verweisenden Website (etwa google.com), festgelegte Kampagnenkennzeichen (UTM-Parameter) und ein Empfehlungscode hinzu. Wir speichern die Angaben auf unseren Servern im Besucherdatensatz Ihres Browsers. So können wir eine spätere Registrierung diesem Einstieg zuordnen.",
      purpose:
        "Wir möchten wissen, über welche Seiten und Partner Besucher zu uns kommen und sich registrieren. Darin liegt unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO). Wir setzen dafür keine zusätzlichen Cookies, kein Fingerprinting und keine Analysedienste Dritter ein. Wir geben die Angaben nicht an die verweisenden Websites oder Partner weiter. Die Einstiegsdaten werden zusammen mit dem Besucherdatensatz gelöscht. Wie Sie die Löschung anfragen können, steht im Abschnitt Speicherdauer und Löschung.",
      objection:
        "Sie können der Besuchsmessung für diesen Browser jederzeit widersprechen (Art. 21 DSGVO). Wir speichern Ihren Widerspruch im Besucherdatensatz und erfassen danach keine weiteren Einstiege für diesen Datensatz. Ihre Gast-Credits und Ihr Zugang bleiben erhalten. Wenn Ihr Browser das Gast-Cookie löscht, können wir diesen Datensatz bei einem späteren Besuch nicht mehr zuordnen.",
      action: "Meine Besuche nicht messen",
      saved: "Die Besuchsmessung für diesen Browser ist deaktiviert.",
      error:
        "Der Widerspruch konnte nicht gespeichert werden. Laden Sie die Seite neu und versuchen Sie es erneut.",
    },
    apiIdCheck: {
      title: "Ausweisprüfung für die API",
      details:
        "Zum Schutz vor Kartenbetrug und Rückbuchungen lassen sich per Karte bezahlte Credits eines neuen Kontos in den ersten 7 Tagen nach der ersten Kartenzahlung über die API (/v1) nur bis zu einem Tageslimit nutzen. Der Chat ist davon nicht betroffen; mit Kryptowährung bezahlte oder von uns gutgeschriebene Credits sind nicht begrenzt. Nach einer Erstattung oder Rückbuchung beginnen die 7 Tage mit Ihrer nächsten Kartenzahlung neu. Wer nicht warten möchte, kann die API über eine Ausweisprüfung auf der Seite API-Schlüssel vorzeitig freischalten. Die Ausweisprüfung ist freiwillig.",
      review:
        "Für die Ausweisprüfung laden Sie ein Foto Ihres Reisepasses, Personalausweises oder Führerscheins hoch sowie ein Selfie, auf dem Sie das Dokument neben einen Einmalcode halten, den wir Ihnen auf dem Bildschirm anzeigen und den Sie von Hand aufschreiben. Das Selfie belegt, dass Sie das Dokument in diesem Moment selbst in der Hand halten und das Foto eigens für diese Prüfung entstanden ist. Die Ausweisnummer und alle übrigen Angaben außer Name und Lichtbild dürfen Sie schwärzen. Wir übermitteln die Bilder per E-Mail an unser eigenes Prüfpostfach auf unserem Mailserver in der Schweiz, zusammen mit Ihrer E-Mail-Adresse, Ihrem Kontonamen, dem Erstellungsdatum und der Nutzer-ID Ihres Kontos, dem angezeigten Code, der Angabe, ob dieselbe Dokumentdatei bereits von einem anderen Konto eingereicht wurde, sowie den Angaben, die unser Zahlungsanbieter Whop zu Ihren Kartenzahlungen erfasst hat: Datum, Betrag, Status, Name des Karteninhabers, Kartenmarke, letzte vier Ziffern, Ausgabe- und Rechnungsland, Ergebnis der 3-D-Secure-Prüfung und Hinweise auf Zahlungsanfechtungen.",
      aiReview:
        "Die Prüfung nimmt unsere KI-Assistentin Thea vor, kein Mensch. Thea liest den Namen auf dem Dokument und gleicht ihn mit dem Namen des Karteninhabers Ihrer Kartenzahlungen ab. Sie prüft, ob die Datei einen lesbaren und gültigen Reisepass, Personalausweis oder Führerschein zeigt, gleicht das Gesicht auf dem Selfie mit dem Lichtbild auf dem Dokument ab, prüft den handgeschriebenen Code und berücksichtigt die oben genannten Zahlungsangaben. Anschließend gibt Thea die Prüfung selbstständig frei oder lehnt sie ab. Eine Ablehnung nennt einen dieser Gründe: Der Name stimmt nicht überein, das Foto ist unleserlich, die Datei ist kein Ausweisdokument, das Dokument ist abgelaufen, oder die Prüfung ließ sich nicht bestätigen. Eine Freigabe schaltet die volle API sofort frei; nach einer Ablehnung bleibt das Tageslimit bestehen. Es handelt sich um eine ausschließlich auf einer automatisierten Verarbeitung beruhende Entscheidung im Sinne von Art. 22 DSGVO. Einen externen Identifizierungsdienst setzen wir nicht ein.",
      provider:
        "Thea arbeitet mit Claude-Modellen unseres KI-Modellanbieters Anthropic, PBC (USA). Für die Prüfung wird die E-Mail mit Ihren Bildern und den oben genannten Angaben an Anthropic übermittelt, direkt oder über OpenRouter, Inc. (USA). Anthropic verarbeitet diese Inhalte nur zur Durchführung der Prüfung und nutzt sie nach seinen gewerblichen Nutzungsbedingungen nicht zum Training von KI-Modellen. Die gewerblichen Nutzungsbedingungen von Anthropic umfassen einen Auftragsverarbeitungsvertrag mit den Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c DSGVO); zu OpenRouter siehe die Liste der Dienstleister. Behörden in den USA können nach dortigem Recht auf Daten zugreifen. In unserer Datenbank oder unserem Dateispeicher legen wir die Bilder nicht ab.",
      purpose:
        "Rechtsgrundlage für das Hochladen, die Übermittlung an unseren KI-Modellanbieter und die Prüfung Ihres Dokuments und Ihrer Zahlungsangaben ist Ihre ausdrückliche Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Der Abgleich des Gesichts auf dem Selfie mit dem Lichtbild auf dem Dokument kann eine Verarbeitung biometrischer Daten sein (Art. 9 Abs. 1 DSGVO); dafür bitten wir um eine gesonderte ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO). Die automatisierte Entscheidung ist zulässig, weil Sie ausdrücklich in sie einwilligen (Art. 22 Abs. 2 lit. c und Abs. 4 DSGVO). Beide Einwilligungen erteilen Sie über zwei getrennte, nicht vorausgewählte Kästchen; ohne beide nehmen wir keinen Upload an. Wir speichern, welcher Fassung des Einwilligungstexts Sie wann zugestimmt haben. Willigen Sie nicht ein, hat das nur zur Folge, dass Sie den Ablauf der 7 Tage abwarten.",
      rights:
        "Sie haben das Recht, das Eingreifen einer Person zu erwirken, Ihren eigenen Standpunkt darzulegen und die Entscheidung anzufechten (Art. 22 Abs. 3 DSGVO). Lehnt Thea Ihre Prüfung ab, teilen wir Ihnen den Grund per E-Mail mit. Auf der Seite API-Schlüssel können Sie dann eine Überprüfung beantragen und begründen, warum die Entscheidung falsch ist: Ein Mensch, der Betreiber des Dienstes, prüft die Entscheidung persönlich und teilt Ihnen das Ergebnis per E-Mail mit. Eine Überprüfung durch einen Menschen können Sie auch per E-Mail verlangen. Ihre übrigen Rechte finden Sie im Abschnitt „Ihre Datenschutzrechte“.",
      withdrawal:
        "Sie können Ihre Einwilligungen jederzeit mit Wirkung für die Zukunft widerrufen, per E-Mail oder durch Löschung Ihres Kontos. Ist noch nicht entschieden, löschen wir die E-Mail mit Ihren Bildern dann ungeprüft. Hat die Prüfung Ihre API bereits freigeschaltet, endet die Freischaltung und es gelten wieder die normalen Regeln: Die API wird 7 Tage nach Ihrer ersten Kartenzahlung freigeschaltet. Der Widerruf berührt nicht die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung.",
      retention:
        "Unmittelbar nach der Entscheidung, gleich ob Freigabe oder Ablehnung, löschen wir die E-Mail mit Ihren Bildern aus sämtlichen Ordnern des Prüfpostfachs. Anthropic löscht die Prüfanfrage nach der in seinen gewerblichen Nutzungsbedingungen festgelegten Speicherfrist. Gespeichert bleiben nur die Entscheidung, bei einer Ablehnung deren Grund, die Art des Dokuments, ob ein Selfie beilag, die Zeitpunkte von Einreichung, Entscheidung und Löschung, Fassung und Zeitpunkt Ihrer Einwilligungen sowie ein SHA-256-Hashwert der Dokumentdatei. Aus dem Hashwert lässt sich das Bild nicht wiederherstellen; wir nutzen ihn ausschließlich, um dieselbe Dokumentdatei auf mehreren Konten zu erkennen. Diese Angaben speichern wir, solange Ihr Konto besteht, und löschen sie zusammen mit dem Konto. Rechtsgrundlage für diese Speicherung, für das Tageslimit und für den Nachweis Ihrer Einwilligung (Art. 7 Abs. 1 DSGVO) ist unser berechtigtes Interesse an der Verhinderung von Zahlungsbetrug und Rückbuchungen (Art. 6 Abs. 1 lit. f DSGVO). Dagegen können Sie nach Art. 21 DSGVO Widerspruch einlegen.",
    },
    guestMedia: {
      title: "Medien ohne Benutzerkonto",
      description:
        "Bilder, Audio und Videos, die ohne Konto erzeugt werden, auch im Inkognito-Modus, speichern wir auf unseren Servern, damit sie angezeigt und heruntergeladen werden können. Legen Sie nie ein Konto an, löschen wir diese Dateien nach 4 Monaten automatisch.",
    },
    thirdPartySites: {
      title: "Websites Dritter",
      description:
        "Unser Dienst kann Links zu Websites Dritter enthalten. Wir sind nicht verantwortlich für deren Datenschutzpraktiken.",
    },
    children: {
      title: "Kinder und Jugendliche",
      description:
        "Unser Dienst ist für Personen ab 13 Jahren bestimmt. Von Kindern unter 13 Jahren erheben wir wissentlich keine Daten. Erfahren wir, dass das doch geschehen ist, löschen wir diese Daten.",
      consent:
        "Soweit wir Daten auf Grundlage einer Einwilligung verarbeiten, etwa für den Newsletter, ist die Einwilligung einer Person unter 16 Jahren nur wirksam, wenn ein Träger der elterlichen Verantwortung sie erteilt oder ihr zustimmt (Art. 8 DSGVO).",
      adult:
        "Unzensierte Modelle sind nur für Erwachsene. Vor der ersten Nutzung bestätigen Sie einmalig, dass Sie mindestens 18 Jahre alt sind. Wir speichern, dass und wann Sie das bestätigt haben und welche Fassung des Bestätigungstexts Sie akzeptiert haben, bei Ihrem Konto oder, ohne Konto, bei Ihrer Browsersitzung. Sie können die Bestätigung in den Einstellungen widerrufen.",
    },
    changes: {
      title: "Änderungen dieser Datenschutzerklärung",
      description:
        "Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Wir werden Sie über wesentliche Änderungen informieren.",
    },
    controller: {
      description:
        "Verantwortlicher im Sinne der DSGVO ist {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "DSGVO-Konformität",
      description:
        "Für Nutzer in der Europäischen Union achten wir Ihre DSGVO-Rechte. Exportieren Sie Ihre Daten jederzeit in den Einstellungen. Was bei der Löschung Ihres Kontos geschieht und wie lange andere Daten aufbewahrt werden, ist im Abschnitt Speicherdauer und Löschung beschrieben. Anonyme Gesamtstatistiken bleiben erhalten. Für alles, was die Einstellungen nicht abdecken, kontaktieren Sie uns.",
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
