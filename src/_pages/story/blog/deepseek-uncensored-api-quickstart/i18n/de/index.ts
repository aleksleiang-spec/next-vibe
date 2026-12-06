import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek Uncensored API: Schnellstart | {{appName}}",
    description:
      "Unzensiertes DeepSeek V4.1 Flash per OpenAI-kompatibler API: exakte Modell-IDs, ein lauffähiger curl- und Python-Request, Abrechnung und typische Fehler.",
    category: "Entwickler-Guide",
    imageAlt:
      "Der erste Request an die unzensierte DeepSeek-API, Schritt für Schritt",
    keywords:
      "DeepSeek uncensored API, unzensierte DeepSeek API, DeepSeek 4.1 Flash uncensored API, DeepSeek V4.1 Flash abliterated API, abliterierte DeepSeek API, DeepSeek ohne Zensur API, DeepSeek Modell-ID, DeepSeek OpenAI SDK, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Entwickler-Guide",
    readTime: "8 Min. Lesezeit",
    title: "DeepSeek Uncensored API: der erste Request in fünf Minuten",
    subtitle:
      "{{count}} unzensierte Builds von DeepSeek V4.1 Flash hinter einem OpenAI-kompatiblen Schlüssel. Exakte IDs, ein Request zum Kopieren und die Fehler, an denen erste Aufrufe meist scheitern.",
  },
  intro: {
    lead: "Unzensiertes DeepSeek läuft über die {{appName}}-API unter der Modell-ID {{modelId}}. Jeder Plan ab {{subPrice}} im Monat schaltet die API frei. Einmal 18+ bestätigen, Schlüssel anlegen, im OpenAI-SDK die Base-URL tauschen. Mehr Einrichtung gibt es nicht.",
    p2: "Diese Seite ist der Schnellstart: die drei Einrichtungsschritte, die exakten Modell-IDs, ein funktionierender Request in curl und Python, die Abrechnung und eine Tabelle der häufigsten Fehler samt Lösung. Den Überblick über alle unzensierten Modelle der API liefert unser Guide zur Uncensored-LLM-API.",
    access:
      "Vorab: Gratis-Credits gelten nicht für die API. Jeder Plan ab {{subPrice}} im Monat schaltet sie frei.",
    accessLink: "Pläne ansehen",
  },
  setup: {
    title: "Drei Schritte vor dem ersten Request",
    intro:
      "Jeder Schritt gehört zu genau einem Fehlercode. Fehlt einer, siehst du ihn.",
    unlockTitle: "API per Kauf freischalten",
    unlock:
      "Jeder Plan, ab {{subPrice}} im Monat. Bis dahin antwortet jeder Aufruf mit 402 und dem Code paid_plan_required.",
    consentTitle: "Einmal 18+ bestätigen",
    consent:
      "Unzensierte Modelle sind nur für Erwachsene. Bestätige das einmal auf der Seite mit den API-Schlüsseln. Ohne Bestätigung liefert ein Request an ein unzensiertes Modell 403 uncensored_consent_required und kostet nichts.",
    keysLink: "API-Schlüssel öffnen",
    keyTitle: "Schlüssel anlegen, aber nicht in den Code schreiben",
    key: "Schlüssel beginnen mit {{keyPrefix}}. Leg deinen in die Umgebungsvariable {{envName}}, genau die liest der Beispielcode unten.",
  },
  ids: {
    title: "Die {{count}} Modell-IDs für unzensiertes DeepSeek",
    intro:
      "Übernimm die ID exakt so ins Feld model. Live aus unserer Modell-Registry.",
    colModel: "Modell",
    colId: "Modell-ID",
    colContext: "Kontext",
    colTools: "Tools",
    colPrice: "Pro Nachricht",
    yes: "Ja",
    no: "Nein",
    footnote:
      "Pro Nachricht heißt: ein Referenz-Austausch auf der günstigsten Route. Abgerechnet wird pro Token. Achtung: {{stockId}} ist das normale DeepSeek auf derselben API, mit allen antrainierten Verweigerungen.",
  },
  code: {
    title: "Ein Request, in curl und Python",
    intro:
      "Beide nutzen {{modelId}}. Zum Testen einfach die andere ID aus der Tabelle einsetzen.",
    prompt:
      "Erkläre in fünf Stichpunkten, wie sich eine Vier-Tage-Woche auf kleine Softwareteams auswirkt. Nenne auch ein Gegenargument.",
    curl: "curl",
    python: "OpenAI Python SDK",
    illustrative:
      "Der Prompt ist eine Beispieleingabe. Eine Modellantwort drucken wir hier nicht ab: Führ ihn aus und urteile selbst.",
    anthropic:
      "Lieber das Anthropic SDK? Setz die Base-URL auf {{anthropicBaseUrl}} (dieselbe URL ohne /v1). Es ruft /v1/messages auf, mit demselben Schlüssel und denselben Modell-IDs.",
    list: "Prüfen, welche IDs dein Schlüssel aufrufen darf",
  },
  which: {
    title: "Welchen Build aufrufen?",
    intro:
      "Beide stammen vom selben Basismodell. Sie unterscheiden sich darin, wie sie gebaut wurden und was sie annehmen.",
    venice:
      "ID {{id}}. Läuft über mehrere Upstream-Hosts, mit Tool Calls. Manche seiner Routen nehmen Bilder an, andere nur Text. {{price}} pro Referenz-Nachricht.",
    csf: "ID {{id}}. Ein abliterierter Build von DeepSeek V4.1 Flash 1017 vom Entwickler jcartu: Laut Model Card wurden die Verweigerungsrichtungen aus den Gewichten entfernt, nichts nachtrainiert. Nur Text, mit Tool Calls. {{price}} pro Referenz-Nachricht.",
    ruleDefault:
      "Standard: Fang mit der ersten ID der Tabelle an. Sie hat die meisten Upstream-Routen.",
    ruleText:
      "Reine Text-Pipelines: Beide Builds passen. Vergleich sie an zwanzig echten Prompts, bevor du dich festlegst.",
    ruleTest:
      "Ein Wechsel kostet eine Zeile. Halte die Modell-ID in der Konfiguration, nicht im Code.",
  },
  billing: {
    title: "So wird die API abgerechnet",
    intro: "Ein Credit-Guthaben für Chat, Medien und jeden /v1-Aufruf.",
    tokens:
      "Abgerechnet wird pro Token, Eingabe und Ausgabe, aus deinen Credits. Der Tabellenpreis ist eine Referenz-Nachricht zum Vergleichen.",
    usage: "Jede Antwort nennt die genaue Belastung in",
    cap: "Jeder Schlüssel kann ein monatliches Ausgabenlimit tragen. Ist es aufgebraucht, bekommt dieser Schlüssel 402, bis der Monat wechselt oder du das Limit anhebst.",
    free: "Gratis- und Bonus-Credits bezahlen keine API-Aufrufe. Ein kostenloses Konto darf einen Schlüssel anlegen, aber Aufrufe liefern 402 paid_plan_required bis zum ersten Kauf (Pläne ab {{subPrice}} im Monat).",
    output:
      "Die Ausgabe ist auf {{maxTokens}} Token pro Request begrenzt. Ein knappes Guthaben senkt die Grenze weiter: Die API erzeugt nur, was deine Credits bezahlen.",
  },
  mistakes: {
    title: "Typische API-Fehler und ihre Lösung",
    intro: "Lies zuerst den Fehlercode. Er zeigt, welcher Schritt fehlt.",
    colSymptom: "Du siehst",
    colCause: "Ursache",
    colFix: "Lösung",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "DeepSeeks eigener Modellname (deepseek-flash) oder eine ID aus der Doku eines anderen Hosts.",
      fix: "Nimm eine ID aus der Tabelle oben oder liste deine mit GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 von api.deepseek.com oder eine 404-Seite",
      cause:
        "Die Base-URL zeigt noch auf DeepSeek, oder der Pfad /api/<locale>/v1 fehlt.",
      fix: "Setz base_url exakt auf {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key oder invalid_api_key",
      cause:
        "Kein Authorization-Header, ein Tippfehler oder ein Schlüssel, der nicht mit {{keyPrefix}} beginnt.",
      fix: "Sende Authorization: Bearer und danach deinen Schlüssel.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "Das Konto hat nur Gratis- oder Bonus-Credits.",
      fix: "Einen beliebigen Plan kaufen, ab {{subPrice}} im Monat.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "Die 18+-Bestätigung fehlt.",
      fix: "Einmal auf der Seite der API-Schlüssel bestätigen. Berechnet wurde nichts.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Das Guthaben deckt die Eingabe plus eine Minimalantwort nicht, oder das Limit des Schlüssels ist erreicht.",
      fix: "Guthaben aufladen oder das Limit des Schlüssels anheben.",
    },
    history: {
      symptom: "Das Modell vergisst die letzte Runde",
      cause:
        "Die API ist zustandslos. Zwischen Aufrufen bleibt nichts gespeichert.",
      fix: "Schick bei jedem Request den kompletten Verlauf mit.",
    },
    cutoff: {
      symptom: "Antwort bricht mitten im Satz ab",
      cause:
        "max_tokens erreicht, die Grenze von {{maxTokens}} Token oder das Guthabenlimit.",
      fix: "max_tokens innerhalb der Grenze erhöhen oder Guthaben aufladen.",
    },
    stock: {
      symptom: "Läuft, aber das Modell weicht weiter aus",
      cause: "Du hast {{stockId}} aufgerufen, das normale DeepSeek.",
      fix: "Wechsel auf eine unzensierte ID aus der Tabelle.",
    },
  },
  limits: {
    title: "Die Grenzen, offen gesagt",
    intro: "Was die unzensierten Builds nicht ändern.",
    refusals:
      "Weniger Verweigerungen, nicht null. Auch ein abliteriertes Modell kann ablehnen oder Fakten falsch wiedergeben. Teste mit deinen echten Prompts.",
    upstream:
      "Dein Prompt läuft über uns an den Upstream-Host, der das Modell betreibt, und unterliegt dessen Bedingungen. Die API legt keine Chat-Threads an, nur den Abrechnungseintrag.",
    knowledge:
      "Dasselbe Wissen wie das normale DeepSeek V4.1 Flash. Wer Verweigerungen entfernt, fügt keine Fakten hinzu.",
    consent: "Die 18+-Bestätigung gilt pro Konto, nicht pro Schlüssel.",
    callout:
      "Unzensiert heißt: Das Modell antwortet. Was du damit baust, bleibt innerhalb unserer Nutzungsbedingungen: nichts Illegales, nichts, das echten Menschen schaden soll.",
  },
  faq: {
    title: "FAQ",
    official: {
      q: "Bietet DeepSeek selbst eine unzensierte API an?",
      a: "Nein. DeepSeeks eigene API liefert das normale Modell unter dem Namen deepseek-flash. Unzensierte Builds sind Bearbeitungen der offenen DeepSeek-Gewichte durch Dritte und laufen bei anderen Hosts, etwa bei {{appName}}.",
    },
    id: {
      q: "Wie lautet die exakte Modell-ID für unzensiertes DeepSeek V4.1 Flash?",
      a: "{{modelId}}. Die vollständige Liste steht in der Tabelle oben, und GET /v1/models liefert jede ID, die dein Schlüssel aufrufen darf.",
    },
    free: {
      q: "Gibt es eine kostenlose unzensierte DeepSeek-API?",
      a: "Hier nicht. Gratis-Credits gelten in der Chat-App, nie für die API. Jeder Plan ab {{subPrice}} im Monat schaltet API-Schlüssel frei.",
    },
    anthropic: {
      q: "Geht das auch mit dem Anthropic SDK oder Claude Code?",
      a: "Ja. Setz die Base-URL auf {{anthropicBaseUrl}} und nutze denselben Schlüssel und dieselbe Modell-ID. Der Request geht an /v1/messages.",
    },
    which: {
      q: "Welchen unzensierten DeepSeek-Build soll ich nehmen?",
      a: "Fang mit {{modelName}} an: die meisten Upstream-Routen, dazu Tool Calls. Der CSF-Build kann nur Text. Lass beide auf deine eigenen Prompts los und halte die ID in der Konfiguration.",
    },
    refuse: {
      q: "Verweigert die unzensierte DeepSeek-API nie?",
      a: "Viel seltener, aber nicht nie. Abliteration entfernt den antrainierten Verweigerungsreflex, nicht die Fehler des Modells. Teste mit deinen echten Prompts.",
    },
    apiLink: "Uncensored LLM API: alle Modelle, Pläne und Anbieter",
    deepseekLink: "DeepSeek unzensiert: Was den Filter wirklich entfernt",
    abliteratedLink: "Abliterierte und unzensierte Modelle im Vergleich",
    codingToolsLink: "Die API in Coding-Tools nutzen",
  },
  sources: {
    title: "Quellen",
    intro:
      "Externe Fakten auf dieser Seite, geprüft am {{date}}. Modell-IDs, Preise, Grenzen und Fehlercodes stammen aus unserer eigenen Konfiguration.",
    deepseekPricing:
      "DeepSeek-API-Doku: Base-URL https://api.deepseek.com, Modellname deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk:
      "OpenAI Python SDK: Client-Einrichtung mit base_url und api_key.",
    csfCard:
      "Model Card des CSF-Builds: Basis DeepSeek-V4.1-Flash-1017, normerhaltende biprojizierte Abliteration, nichts nachtrainiert.",
    veniceModels:
      "Venice-Liste der Textmodelle: Venices eigene ID für sein DeepSeek V4.1 Flash Uncensored, die von unserer abweicht.",
    own: "Unsere Seite: Modell-Registry, /v1-Gate und Fehlercodes, live gelesen, wenn diese Seite rendert.",
  },
  cta: {
    title: "Erst im Chat testen. Dann einbauen.",
    subtitle:
      "Dasselbe {{modelName}} läuft in der Chat-App. Probier deine Prompts dort aus und kopier dann {{modelId}} in deinen Code.",
    chat: "Mit unzensiertem DeepSeek chatten",
    docs: "API-Doku lesen",
  },
};
