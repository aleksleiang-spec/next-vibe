import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI vs Character.AI: Wer lässt Ihre Charaktere ziehen?",
    description:
      "Chub nutzt offene Tavern-Kartenfelder und erlaubt NSFW. Character.AI verbietet Pornografie, Kartenexport fehlt. Formate, Veröffentlichung, Datenschutz, Umzug.",
    category: "Vergleich",
    imageAlt:
      "Chub AI vs Character.AI: Mitnahme von Charakteren, Veröffentlichung und Datenschutz",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI oder Character.AI, Character.AI Charakter exportieren, Character.AI Daten herunterladen, Chub Charakterkarte, Tavern Card V2, Charaktere von Character.AI umziehen, unzensierter Charakter-Chat, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Vergleich",
    readTime: "8 Min. Lesezeit",
    title: "Chub AI vs Character.AI: Wo Ihre Charaktere wieder rauskommen",
    subtitle:
      "Kartenformate, Veröffentlichung, Regeln für Erwachseneninhalte und Datenschutz, aus Dokumentation und Hilfecenter beider Plattformen am {{date}}.",
  },
  intro: {
    lead: "In einen Charakter stecken Sie schnell Monate. Die eigentliche Frage ist nicht, welche Seite heute besser chattet. Sondern ob der Charakter mitkommt, wenn sich Regeln oder Preise ändern.",
    p2: "Chub AI baut Charaktere aus denselben Feldern wie das offene Tavern-Kartenformat, das SillyTavern und RisuAI lesen. Character.AI nutzt ein eigenes Format und behält es auf der Plattform. Dieser Leitfaden vergleicht beide bei Mitnahme, Veröffentlichung, Erwachseneninhalten und Datenschutz, mit einem durchgespielten Umzug eines Charakters.",
  },
  answer: {
    title: "Die Kurzfassung",
    a: "Chub AI, wenn Sie Rollenspiel für Erwachsene wollen und Charaktere auf offenen Kartenfeldern. Die hauseigenen Mars-Modelle kosten {{mars}} im Monat, alternativ binden Sie Ihren eigenen API-Schlüssel an.",
    b: "Character.AI, wenn Sie eine große Mainstream-App mit Stimmen und ohne Einrichtung wollen und die Regeln akzeptieren: keine pornografischen Inhalte und eine Altersprüfung für alle.",
    c: "Wenn Mitnahme zählt: Halten Sie von jedem Charakter eine eigene Kopie als Datei, egal auf welcher Seite.",
  },
  table: {
    title: "Direkt nebeneinander",
    intro:
      "Stand {{date}}, aus der Chub-Dokumentation und dem Hilfecenter von Character.AI.",
    colTopic: "Thema",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Was es ist",
        a: "Charakter-Plattform und Chat-Frontend. Bezeichnet sich als unzensiert.",
        b: "Mainstream-App für Charakter-Chats im Web, auf iOS und Android.",
      },
      adult: {
        label: "Inhalte für Erwachsene",
        a: "Erlaubt. Jeder Charakter wird als SFW oder NSFW eingestuft.",
        b: "Pornografische Inhalte verstoßen gegen die Nutzungsbedingungen und werden laut Character.AI auch künftig nie unterstützt.",
      },
      age: {
        label: "Altersprüfung",
        a: "Die Dokumentation nennt kein Mindestalter.",
        b: "Alle Nutzer durchlaufen eine Altersprüfung über Persona. Unter 18 gibt es einen Lesemodus ohne Charakter-Chat.",
      },
      models: {
        label: "Modelle",
        a: "Die Mars-Modelle von Chub, oder Ihr Schlüssel für OpenAI, Anthropic, OpenRouter, Google oder NovelAI, oder ein lokales Kobold- bzw. Ooba-Backend.",
        b: "Eigene Chat-Stile von Character.AI, etwa PipSqueak 2 in jedem Tarif sowie DeepSqueak und LongSqueak in den Bezahltarifen.",
      },
      price: {
        label: "Preis",
        a: "Gratis mit eigenem Backend. Mars: {{mars}} im Monat, unbegrenzte Nachrichten.",
        b: "Gratis mit unbegrenzten Nachrichten und Werbung. lite und c.ai+ bringen Premium-Chat-Stile, mehr Gedächtnis und weniger bzw. keine Werbung. c.ai+ kostet {{caiPlus}} im Jahr.",
      },
      format: {
        label: "Charakterformat",
        a: "Tavern-Kartenfelder: Beschreibung, Szenario, Beispieldialoge, Systemprompt, Character Book. V2-Felder brauchen den Schalter Use V2 Spec.",
        b: "Eigenes Format. Das Feld Definition fasst bis zu {{definitionChars}} Zeichen, ob andere es sehen, entscheiden Sie.",
      },
      publish: {
        label: "Veröffentlichen",
        a: "Öffentlich, Nicht gelistet (nur per Link) oder Privat.",
        b: "Öffentlich, Nicht gelistet (nur per Link) oder Privat. Jederzeit änderbar.",
      },
      export: {
        label: "Daten mitnehmen",
        a: "Chats lassen sich als JSONL für SillyTavern, als PNG oder Text exportieren.",
        b: "Datenexport des Kontos beantragen. Das dauert {{exportWeeks}} Wochen, der Download-Link gilt {{linkDays}} Tage.",
      },
      training: {
        label: "Training mit Chats",
        a: "Die Datenschutzerklärung von Chub ließ sich bei uns nicht anzeigen, daher keine Aussage.",
        b: "Chat-Inhalte trainieren die Modelle. Nutzer im EWR und im Vereinigten Königreich können in den Einstellungen widersprechen.",
      },
    },
  },
  cost: {
    title: "So ziehen Sie einen Charakter um",
    intro:
      "Dieselben drei Schritte gelten für beide Plattformen. Nur der erste unterscheidet sich.",
    a: "Rohtext holen. Bei Chub den Charakter-Editor öffnen und die Definitionsfelder kopieren, oder den Chat als JSONL für SillyTavern exportieren. Bei Character.AI die eigene Definition kopieren oder den Datenexport beantragen und {{exportWeeks}} Wochen warten.",
    b: "In eine Karte packen. Eine Character-Card-Datei V2 oder V3 (JSON oder PNG mit eingebetteten Daten) lesen SillyTavern, RisuAI und Chub. Name, Beschreibung, Persönlichkeit, Szenario, erste Nachricht und Beispieldialog übertragen sich eins zu eins.",
    c: "Die Datei behalten. Eine Karte auf der eigenen Festplatte übersteht Preiserhöhungen, neue Regeln und gelöschte Konten.",
    math: "Character.AI importiert Lorebooks als JSON oder Klartext bis {{lorebookMb}} MB, dokumentiert aber keinen Charakterexport. Chub dokumentiert den Chat-Export, aber keinen Download der Kartendatei. Prüfen Sie die Charakterseite, bevor Sie sich darauf verlassen.",
  },
  example: {
    title: "Beispiel: ein Charakter, zwei Plattformen",
    intro:
      "Angenommen, Sie haben diesen Charakter geschrieben und wollen ihn auf beiden Seiten, plus Sicherung:",
    inputLabel: "Beispielhafte Nutzereingabe, keine Modellantwort",
    input:
      "Schwester Ilse, Archivarin in einer gefluteten Abtei, tauscht verbotene Bücher gegen Klatsch. Spricht in kurzen, trockenen Sätzen. Begrüßung: Sie tropfen auf meine Handschriften.",
    aTitle: "Bei Chub AI",
    aOne: "Create Character, Beschreibung, Szenario, erste Nachricht und Beispieldialoge ausfüllen, als SFW oder NSFW einstufen.",
    aTwo: "Öffentlich, Nicht gelistet oder Privat wählen, dann Mars nehmen oder den eigenen API-Schlüssel anbinden.",
    aThree:
      "Ihre Felder entsprechen schon dem Tavern-Kartenaufbau, derselbe Text passt also direkt in SillyTavern oder RisuAI.",
    bTitle: "Bei Character.AI",
    bOne: "Charakter anlegen, Begrüßung und Definition schreiben, Stimme wählen.",
    bTwo: "Die Definition frei von sexuellen Inhalten halten: Die Plattform erlaubt sie nicht.",
    bThree:
      "Festlegen, ob die Definition für andere sichtbar ist. Ist sie verborgen, können nur Sie sie später herauskopieren.",
    bFour:
      "Denselben Text als Sicherung in eine eigene Kartendatei übertragen.",
  },
  criteria: {
    title: "So entscheiden Sie",
    aTitle: "Chub AI passt, wenn",
    aOne: "Sie Fiktion für Erwachsene oder düstere Stoffe schreiben und keinen Inhaltsfilter auf Ihren Charakteren wollen.",
    aTwo: "Sie schon SillyTavern oder RisuAI nutzen und überall dieselben Kartenfelder wollen.",
    aThree:
      "Sie das Modell selbst wählen wollen, auch per eigenem API-Schlüssel oder lokal.",
    bTitle: "Character.AI passt, wenn",
    bOne: "Sie eine ausgereifte Handy-App, Stimmen und ein riesiges Mainstream-Publikum für öffentliche Charaktere wollen.",
    bTwo: "Ihre Geschichten innerhalb der Inhaltsregeln bleiben.",
    bThree:
      "Sie damit leben können, dass Ihre Charaktere bei Character.AI bleiben.",
  },
  limits: {
    title: "Was dieser Vergleich nicht leisten kann",
    intro:
      "Wir nennen nur, was die Plattformen veröffentlichen. Manches fehlt.",
    one: "Datenschutzerklärung und Nutzungsbedingungen von Chub werden nur per Browser-Skript angezeigt und lieferten uns keinen Text. Wie lange Chub Chats aufbewahrt, ist hier daher nicht belegt.",
    two: "Die Chub-Dokumentation beschreibt keinen Download der Kartendatei. Viele Nutzer berichten von einem auf den Charakterseiten, geprüft haben wir das nicht.",
    three:
      "Monatspreise und der lite-Preis von Character.AI erschienen auf der öffentlichen Tarifseite nicht in lesbarer Form. Wir nennen nur den Jahrespreis von c.ai+.",
    four: "Ob Sie den öffentlichen Charakter eines anderen auf eine andere Seite kopieren dürfen, hängt von dessen Erlaubnis und den Bedingungen der Seiten ab. Ihre eigenen Charaktere nehmen Sie frei mit.",
  },
  us: {
    title: "Wo {{appName}} hineinpasst",
    intro:
      "Mitnahme mit Absicht. {{modelCount}} Modelle in einem Chat, {{uncensored}} davon unzensiert.",
    cards:
      "Karten rein: Character Cards V1, V2 oder V3 als .json oder .png importieren. Lorebooks und Skripte in der Karte werden nicht übernommen, nichts darin wird ausgeführt.",
    models:
      "Character.AI rein: einen öffentlichen Link von Character.AI oder Talkie einfügen. Wir übernehmen, was die Seite öffentlich zeigt (Name, Avatar, Begrüßung, Beschreibung, Definition, Tags), und nennen den ursprünglichen Ersteller. Anmeldung nötig.",
    privacy:
      "Karten raus: jeden Ihrer Charaktere als Character Card V2 im PNG- und JSON-Format exportieren, für SillyTavern, RisuAI oder Chub.",
    api: "Veröffentlichen: Privat, Nicht gelistet oder Öffentlich, wie auf beiden Plattformen. Unzensierte Modelle brauchen eine einmalige 18+-Bestätigung, Inkognito-Chats bleiben im Browser.",
    weak: "Wo die anderen vorn liegen: Die Kartenbibliothek von Chub und der öffentliche Katalog von Character.AI sind beide weit größer als unserer, und Character.AI hat die ausgereiftere Handy-App.",
    skillsLink: "Charaktere und Skills ansehen",
    buildLink: "Charakter bauen oder importieren",
    modelLink: "Leitfaden: unzensiertes KI-Rollenspiel",
    versusLink: "{{appName}} vs Character.AI: der ganze Vergleich",
  },
  faq: {
    title: "Häufige Fragen",
    which: {
      q: "Ist Chub AI oder Character.AI besser?",
      a: "Für Rollenspiel für Erwachsene und offene Kartenformate Chub AI. Für eine Mainstream-App mit Stimmen und strengen Inhaltsregeln Character.AI. Beide bedienen unterschiedliche Bedürfnisse.",
    },
    export: {
      q: "Kann ich einen Charakter aus Character.AI exportieren?",
      a: "Character.AI dokumentiert keinen Export als Charakterkarte. Sie können Ihre Kontodaten anfordern, was {{exportWeeks}} Wochen dauert, oder die Definition Ihres eigenen Charakters von Hand kopieren.",
    },
    move: {
      q: "Wie ziehe ich einen Charakter von Character.AI zu Chub oder SillyTavern um?",
      a: "Name, Begrüßung und Definition in eine neue Charakterkarte kopieren. Die Begrüßung wird zur ersten Nachricht, die Definition zu Beschreibung und Beispieldialog. Dann die Karte dort importieren, wo Sie sie brauchen.",
    },
    adult: {
      q: "Erlaubt Character.AI NSFW?",
      a: "Nein. Laut Hilfecenter verstoßen pornografische Inhalte gegen die Bedingungen und werden nicht unterstützt. Chub erlaubt NSFW-Charaktere und stuft jeden als SFW oder NSFW ein.",
    },
    private: {
      q: "Trainiert Character.AI mit meinen Chats?",
      a: "Ja, laut Hilfecenter trainieren Chat-Inhalte die Modelle. Nutzer im EWR und im Vereinigten Königreich können Improve the Model for Everyone in den Einstellungen abschalten.",
    },
  },
  sources: {
    title: "Quellen",
    intro: "Nur Primärquellen, jede gelesen am {{date}}.",
    items: {
      chubStart: "Chub-Doku: Einstieg.",
      chubApi: "Chub-Doku: API-Verbindungen und Mars-Preis.",
      chubCreate: "Chub-Doku: Charaktererstellung, Sichtbarkeit und V2-Felder.",
      chubLore: "Chub-Doku: Lorebooks.",
      chubChat: "Chub-Doku: Chatseite und Chat-Export.",
      chubThirdParty: "Chub-Doku: Chub-Modelle in fremden Oberflächen.",
      caiNsfw: "Character.AI-Hilfe: What about NSFW?",
      caiAge: "Character.AI-Hilfe: Altersprüfung.",
      caiPlans: "Character.AI: Tarifseite.",
      caiLite: "Character.AI-Hilfe: About (c.ai) lite.",
      caiDefinition: "Character.AI-Hilfe: Character Definition.",
      caiSharing: "Character.AI-Hilfe: Teilen und Sichtbarkeit.",
      caiDownload: "Character.AI-Hilfe: eigene Daten herunterladen.",
      caiLorebook: "Character.AI-Hilfe: Lorebooks importieren.",
      caiTraining: "Character.AI-Hilfe: Einstellungen zum Modelltraining.",
      cardV2: "Spezifikation Character Card V2.",
      cardV3: "Spezifikation Character Card V3 (Entwurf).",
    },
  },
  cta: {
    title: "Ihre Charaktere. Ihre Dateien.",
    subtitle:
      "Karte importieren, Modell wählen, chatten. {{guestCredits}} Gratis-Credits im Monat, zum Ausprobieren ohne Konto.",
    start: "Rollenspiel starten",
    chat: "Inkognito-Chat öffnen",
  },
};
