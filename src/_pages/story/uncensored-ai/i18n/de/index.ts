import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "KI ohne Zensur: unzensierter KI-Chat im Browser",
  metaTitle: "Unzensierter KI-Chat Online: Gratis testen | {{appName}}",
  description:
    "Unzensierter KI-Chat direkt im Browser ohne Anmeldung mit Gratis-Credits. Wähle abliterierte Modelle oder UncensoredLM, vergleiche Kosten und starte sofort.",
  keywords:
    "KI ohne Zensur, unzensierte KI, KI ohne Filter, ChatGPT ohne Filter, KI ohne Einschränkungen, unzensierter KI-Chat, KI-Chatbot ohne Zensur, abliterierte KI",
  intro:
    "Unzensierter KI-Chat heißt: Modelle, die antworten statt abzublocken. Direkt im Browser, als Gast, mit Gratis-Credits, ohne Anmeldung, nach einmaligem 18+-Check. Keine Moralpredigt. Du entscheidest, was du liest.",
  tryModel: "{{model}} ausprobieren",
  chooseModel: "Chatmodelle vergleichen",
  choose:
    "Für kurze Fragen findest du die günstigsten Modelle oben in der Liste. Wähle für lange Dokumente oder Gespräche ein größeres Kontextfenster, damit das Modell mehr Text auf einmal verarbeiten kann.",
  start:
    "Öffne den Chat mit dem gewünschten Modell. Bestätige bei Aufforderung, dass du mindestens 18 bist, und akzeptiere die Bedingungen. Ersetze dann die Beispielfrage durch deine eigene.",
  models: "Unzensierte KI-Modelle im Überblick",
  order:
    "Die günstigste Schätzung steht zuerst. Grundlage sind {{input}} Eingabe- und {{output}} Ausgabetoken beim jeweils günstigsten verfügbaren Anbieter. Längere Gespräche können mehr kosten.",
  empty:
    "Auf dieser Instanz ist derzeit kein unzensiertes Chatmodell verfügbar.",
  context: "Kontextfenster: {{tokens}} Token",
  price: "Geschätzte Credits pro Gesprächsrunde: {{credits}}",
  chat: "Mit {{model}} chatten",
  questions: "KI ohne Zensur: die wichtigsten Fragen",
  faq: {
    cost: {
      q: "Was kostet unzensierter KI-Chat?",
      a: "Zuerst kommen die Gratis-Credits, jeden Monat neu. Danach kosten die Abos {{planList}} im Monat, ab {{subCredits}} Credits. Credit-Pakete ({{packPrice}} für {{packCredits}} Credits) stocken ein laufendes Abo auf und verfallen nie.",
      cheapest:
        "Das günstigste unzensierte Modell, {{model}}, kostet rund {{credits}} Credits pro Nachricht. Mit dem Abo für {{subPrice}} kommst du also auf etwa {{messages}} Nachrichten.",
    },
    models: {
      q: "Welche unzensierten KI-Modelle kann ich nutzen?",
      a: "Unzensierte Chat-Modelle, die gerade laufen ({{count}}), das günstigste zuerst: {{models}}. Jede Modellseite zeigt den Preis pro Nachricht, das Kontextfenster und um welche Art unzensiertes Modell es sich handelt.",
    },
    ownFilter: {
      q: "Filtert {{appName}} die unzensierten Modelle?",
      a: "Nein. Über die unzensierten Modelle legen wir weder eine eigene Ablehnungsschicht noch einen Inhaltsfilter. Gängige Modelle wie GPT und Claude behalten die Filter ihres Herstellers. Die kann nur der Hersteller entfernen.",
    },
    consent: {
      q: "Wie funktioniert die 18+-Bestätigung?",
      a: "Beim ersten unzensierten Modell fragt {{appName}} genau einmal: Bist du mindestens 18 und akzeptierst du, dass diese Modelle anstößige oder falsche Inhalte schreiben können? Deine Antwort wird in deinem Konto gespeichert, als Gast in deiner Sitzung bis zur Registrierung. Sie gilt für Chat, Bildgenerierung und die API. Gängige und offene Modelle brauchen keine Bestätigung. Du kannst sie jederzeit widerrufen.",
    },
    access: {
      q: "Kann ich KI ohne Zensur kostenlos nutzen?",
      a: "Als Gast kannst du bis zu {{credits}} Gratis-Credits pro Monat erhalten. Wie viele Nachrichten du damit senden kannst, hängt vom Modell und von der Gesprächslänge ab.",
    },
    noSignUp: {
      q: "Kann ich unzensierte KI ohne Anmeldung nutzen?",
      a: "Ja. Als Gast bekommst du bis zu {{credits}} Gratis-Credits im Monat, ganz ohne Konto, E-Mail oder Karte. Bestätige einmalig, dass du mindestens 18 bist, wähl ein unzensiertes Modell und chatte direkt im Browser.",
    },
    outOfCredits: {
      q: "Was passiert, wenn meine Gratis-Credits als Gast aufgebraucht sind?",
      a: "Du kannst bis zum nächsten Monat warten oder ein kostenloses Konto anlegen und deine E-Mail-Adresse bestätigen. Mit bestätigter Adresse kannst du bis zu {{credits}} Gratis-Credits pro Monat erhalten. Was du im selben Monat als Gast verbraucht hast, zählt mit.",
    },
    chatgpt: {
      q: "Gibt es ein unzensiertes ChatGPT?",
      a: "Nein. Die GPT-Modelle von OpenAI behalten ihre Filter überall, auch hier. Jailbreak-Prompts halten nur bis zum nächsten Update. Der verlässliche Weg ist ein anderes Modell: Wähl eins aus der Kategorie „Unzensiert“ und stell deine Frage direkt.",
    },
    kinds: {
      q: "Abliteriert oder echt unzensiert: Wo liegt der Unterschied?",
      a: "Abliterierte Modelle sind Mainstream-Modelle, denen die Verweigerung herausgeschnitten wurde. Gleiches Training, gleiches Weltbild, sie antworten einfach. {{model}} ist die echt unzensierte Sorte: trainiert mit Büchern und Dokumenten, die aus dem Mainstream-Internet verbannt wurden. Das Ergebnis ist ein Modell mit politischen Gegenpositionen. Welche Sorte ein Modell ist, steht auf seiner Karte.",
    },
    filters: {
      q: "Was bedeutet unzensierter KI-Chat hier?",
      a: "Hier wählst du ein Modell aus der Kategorie „Unzensiert“. Gängige Modelle wie GPT behalten ihre eigenen Filter. Auch ein unzensiertes Modell kann eine Anfrage ablehnen oder falsch antworten. Prüf wichtige Fakten selbst.",
    },
    privacy: {
      q: "Wie sieht es mit dem Datenschutz aus?",
      a: "Inkognito-Chats bleiben in deinem Browser, nicht auf unseren Servern. Der KI-Anbieter erhält jede Anfrage, um sie zu beantworten. Keine Tracker von Drittanbietern, keine Werbepixel. Mit Konto exportierst du deine Daten in den Einstellungen als JSON oder löschst das Konto dort.",
    },
    legal: {
      q: "Ist unzensierte KI legal?",
      a: "Ein Modell zu nutzen, das seltener ablehnt, ist nicht verboten. Für das, was du mit den Antworten machst oder veröffentlichst, gilt dasselbe Recht wie für jeden anderen Text. Vor dem ersten unzensierten Modell bestätigst du einmalig, dass du mindestens 18 bist.",
    },
    local: {
      q: "Brauche ich für diese Modelle eine Grafikkarte?",
      a: "Ein Browser und eine Internetverbindung reichen. Der Anbieter verarbeitet deine Anfrage. Soll das Modell vollständig auf deinem Rechner laufen, brauchst du eine lokale Installation.",
    },
    askAnything: {
      q: "Kann ich eine unzensierte KI alles fragen?",
      a: "Fragen darfst du alles. Modelle der unzensierten Stufe überspringen die üblichen Verweigerungsfloskeln, die meisten Fragen bekommen also eine klare Antwort. Ein Modell kann trotzdem ablehnen oder danebenliegen, prüf also wichtige Fakten. Was du mit den Antworten machst, verantwortest du.",
    },
    online: {
      q: "Läuft das online, ganz ohne App?",
      a: "Ja. Jedes Modell läuft im Browser, am Rechner wie am Handy. Keine Installation, keine GPU. Nach jedem Kauf stehen dieselben Modelle auch über eine OpenAI-kompatible API bereit.",
    },
    pick: {
      q: "Welchen unzensierten KI-Chatbot soll ich nehmen?",
      a: "Für eine schnelle Frage starte mit {{cheapest}}, dem günstigsten Modell der Liste. Für lange Dokumente nimm ein Modell mit {{context}} Kontextfenster.",
      aWorldview:
        "Für eine schnelle Frage starte mit {{cheapest}}, dem günstigsten Modell der Liste. Für lange Dokumente nimm ein Modell mit {{context}} Kontextfenster. Für Antworten abseits der Mainstream-Meinung probier {{model}}: trainiert mit Büchern und Dokumenten, die aus dem Mainstream-Internet verbannt wurden. Das Ergebnis ist ein Modell mit politischen Gegenpositionen.",
    },
  },
  guides: "Modelle und Plattformen vergleichen",
  chatgptGuide: "Unzensierte ChatGPT-Alternative",
  abliteratedChat: "Ein Modell mit Abliteration im Chat testen",
  compare: "Plattformen für unzensierten KI-Chat vergleichen",
  benchmark: "Antworten verschiedener Modelle auf dieselben Testfragen ansehen",
  breadcrumb: "Unzensierte KI",
  guidesTitle: "Ratgeber: unzensierte KI",
  guidesIntro:
    "Welches Modell zu welcher Aufgabe passt, was Abliteration an einem Modell ändert und wie du ohne GPU und ohne Konto chattest oder eine API nutzt.",
  comparisons: "Direktvergleiche",
  comparisonsIntro:
    "Zwei Modelle pro Seite, direkt nebeneinander. Sieh die Unterschiede, bevor du dich entscheidest.",
  versus: "{{a}} vs. {{b}}",
};
