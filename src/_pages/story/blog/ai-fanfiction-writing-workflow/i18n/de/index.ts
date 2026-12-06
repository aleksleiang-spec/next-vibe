import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "KI-Fanfiction: von der Bibel zum Feinschliff | {{appName}}",
    description:
      "KI-Fanfiction, die im Kanon bleibt: eine Story-Bibel für jede Antwort, ein Kontinuitätscheck pro Kapitel und eine Überarbeitung. Alle Prompts zum Kopieren.",
    category: "Schreib-Guide",
    imageAlt:
      "Story-Bibel, Kontinuitätscheck und Überarbeitung für KI-Fanfiction",
    keywords:
      "KI Fanfiction, KI Fanfiction schreiben, KI Fanfic ohne Filter, unzensierter KI Autor, KI Geschichten schreiben unzensiert, Story-Bibel KI, Kontinuität KI Geschichte, Fanfiction mit KI, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Schreib-Guide",
    readTime: "9 Min. Lesezeit",
    title: "KI-Fanfiction, die im Kanon bleibt: Bibel, Prüfung, Überarbeitung",
    subtitle:
      "Vier Schritte für lange Fanfics mit einem unzensierten KI-Autor, gezeigt an einer eigens erfundenen Welt. Jeder Prompt ist fertig zum Kopieren.",
  },
  intro: {
    lead: "KI-Fanfics entgleisen immer aus denselben Gründen. Das Modell kennt den Kanon nur halb, die Figuren verlieren ihre Stimme, und Tag sechs passiert vor Tag drei. Ein besserer Einzeiler hilft da nicht. Eine Story-Bibel, ein Kontinuitätscheck nach jedem Kapitel und eine Überarbeitung unter deiner Kontrolle schon.",
    p2: "Unten: der Ablauf in vier Schritten, durchgespielt an einer für diesen Guide erfundenen Welt, mit den genauen Prompts. Danach: welches der {{fictionCount}} Fiction-Modelle auf {{appName}} für welchen Schritt taugt, was Archive und Urheberrecht zu KI-gestützter Fanfiction sagen und wo die Methode an Grenzen stößt.",
  },
  problems: {
    title: "Warum lange KI-Fanfics zerfallen",
    intro: "Vier Fehler, alle mit Struktur in den Griff zu bekommen.",
    canon:
      "Kanon-Drift. Das Modell kennt ein Fandom nur lückenhaft und füllt die Lücken mit selbstbewussten Erfindungen. Eine falsche Augenfarbe in Kapitel zwei wird bis Kapitel zehn zum Handlungsstrang.",
    voice:
      "Aus der Rolle gefallen. Ohne schriftliche Stimmregeln klingt jede Figur nach und nach wie derselbe höfliche Erzähler.",
    timeline:
      "Zerrissene Zeitlinie. Lange Chats schieben frühe Kapitel aus dem Gedächtnis des Modells. Ereignisse wiederholen sich oder kommen in falscher Reihenfolge.",
    soften:
      "Entschärfter Kanon. Hat die Vorlage Krieg, Trauer oder einen brutalen Schurken, kürzen Mainstream-Assistenten das weg. Ein unzensiertes Modell schreibt den Kanon so düster, wie er ist.",
  },
  example: {
    title: "Das Beispiel: eine eigene Welt",
    intro:
      "Wir nutzen eine erfundene Serie, damit hier niemandem Figuren entliehen werden.",
    premise:
      "Tidewater Lanterns ist eine ausgedachte Serie über einen Leuchtturm auf der Insel Gullrock. Im Kanon verlässt Lehrling Wren die Insel, nachdem Leuchtturmwärterin Maren Hale im Sturm stirbt. Unsere Fanfic ist ein Alternativuniversum: Wren bleibt und hält das Licht allein. Ab 12. Trauer, Stürme, ein Tod abseits der Szene.",
    note: "Setz dein eigenes Fandom ein. Die Struktur bleibt gleich: Kanon-Fakten, die du nicht brichst, der Punkt, an dem deine Geschichte abzweigt, und die Regeln für jede Figur.",
  },
  workflow: {
    title: "Der Ablauf in vier Schritten",
    intro: "Ein Chat pro Geschichte. Zuerst die Bibel, dann die Kapitel.",
    branch:
      "Vor einer heiklen Szene öffnest du das Menü einer Nachricht und zweigst die Konversation von dort ab. Der ursprüngliche Verlauf bleibt unverändert, der Zweig probiert die andere Fassung. Zum Vergleich von Modellen wiederholst du eine einzelne Antwort im selben Menü mit einem anderen Modell.",
    illustrative:
      "Alle Prompts auf dieser Seite sind von uns geschriebene Beispieleingaben. Modellausgaben zeigen wir nicht: Sie hängen von Modell und Durchlauf ab.",
  },
  bible: {
    title: "Die Story-Bibel schreiben",
    body: "Die Bibel ist die einzige verbindliche Quelle, die das Modell bei jeder Antwort liest. Halte sie kurz genug, um sie jedes Mal mitzuschicken, etwa eine Seite. Fakten stehen als Regeln drin, nicht als Prosa.",
    filename: "story-bibel.txt",
    template:
      'STORY-BIBEL: Tidewater Lanterns, "Das Licht halten" (AU)\nVorlage: erfundene Serie (Beispiel für diesen Guide)\n\nABZWEIGUNG\nKanon, Staffel 2, Folge 9: Wren verlässt Gullrock nach Marens Beerdigung.\nDiese Geschichte: Wren bleibt und hält das Licht allein.\n\nFREIGABE: ab 12. Trauer, Stürme, ein Tod abseits der Szene. Nichts Explizites.\n\nKANON-FAKTEN (nie ändern)\n- Maren Hale hielt das Gullrock-Licht 22 Jahre lang. Sie starb im Oktobersturm.\n- Die Lampe läuft mit Öl. Das Inselfunkgerät ist seit Folge 4 tot.\n- Wren ist 17, Linkshänderin, hat Angst vor dem Keller.\n\nFIGUREN\n- Wren: kurze Sätze, trockener Humor, sagt nie "Mir geht\'s gut".\n  Will: beweisen, dass sie das Licht halten kann. Geheimnis: Sie hat die Sturmwarnung verpasst.\n- Tobias Reed: Schmuggler. Höflich. Lügt nur bei Kleinigkeiten.\n\nZEITLINIE\nTag 1 Beerdigung. Tag 3 das Versorgungsboot bleibt aus. Tag 6 Tobias legt an.\n\nSTIL\nPräteritum, personale Erzählweise nah an Wren, höchstens 2.500 Wörter pro Kapitel.\n\nOFFENE FÄDEN (noch nicht auflösen)\n- Wer das Funkkabel durchtrennt hat.\n- Die fehlende letzte Seite in Marens Logbuch.',
    where:
      "Zwei Orte für die Bibel. Entweder als erste Nachricht im Story-Chat. Oder du baust einen Skill mit der Bibel als Systemprompt und deinem Schreibmodell, dann startet jeder neue Kapitel-Chat mit der Bibel im Gepäck.",
    skillLink: "So baust du einen Skill",
  },
  scene: {
    title: "Eine Szene pro Anfrage",
    body: "Nenne Perspektive, Handlungsschritt, Länge und was offen bleiben muss. Kleine Anfragen halten die Stimme sauber und machen den Check in Schritt 3 billig.",
    filename: "szenen-prompt.txt",
    prompt:
      "Schreib anhand der Story-Bibel Kapitel 3, Szene 2.\nPerspektive: Wren.\nHandlung: Tobias bittet, über Nacht bleiben zu dürfen. Wren lässt ihn rein, versteckt aber das Logbuch.\nLänge: etwa 900 Wörter.\nEnde mit einer Dialogzeile.\nLöse den Faden mit dem Funkkabel nicht auf.",
  },
  check: {
    title: "Den Kontinuitätscheck laufen lassen",
    body: "Bitte nach jedem Kapitel um eine Liste der Probleme, nicht um eine Neufassung. Eine Liste zeigt dir, was falsch ist. Eine Neufassung versteckt es.",
    filename: "kontinuitaetscheck.txt",
    prompt:
      "Prüfe das Kapitel unten gegen die Story-Bibel. Schreib nichts um.\nListe jedes Problem in diesem Format:\nZitat | verletzte Zeile der Bibel | warum\nPrüfe: Kanon-Fakten, Tage der Zeitlinie, die Stimme jeder Figur, zu früh aufgelöste offene Fäden.\nWenn du nichts findest, sag das.\n\n[Kapitel einfügen]",
    secondModel:
      "Lass den Check auf einem anderen Modell laufen als dem, das das Kapitel geschrieben hat. Eigene Fehler überliest ein Modell gern.",
  },
  revise: {
    title: "In drei Durchgängen überarbeiten",
    body: "Pro Durchgang ein Thema. Wer alles mischt, bekommt alles auf einmal umgeschrieben.",
    pass1: "Kontinuität: nur das korrigieren, was der Check markiert hat.",
    pass2: "Stimme: Klingt jede Zeile so, wie die Bibel die Figur beschreibt?",
    pass3:
      "Lektorat: Rhythmus, Wiederholungen, schwache Verben. Die Handlung bleibt unangetastet.",
    filename: "ueberarbeitung.txt",
    prompt:
      "Durchgang 2, nur Stimme.\nMarkiere jede Zeile, in der Wren nicht wie in der Story-Bibel klingt.\nSchlag für jede genau einen Ersatz vor.\nHandlung und Länge bleiben unverändert.",
  },
  models: {
    title: "Welches Modell für welchen Schritt",
    intro:
      "{{fictionCount}} unzensierte Modelle auf {{appName}} sind für Fiction markiert. Zwei Aufgaben zählen hier am meisten. Live aus unserer Modell-Registry.",
    longTitle: "Bibel plus viele Kapitel: {{longestName}}",
    long: "Das größte Gedächtnis unter den Fiction-Modellen: etwa {{longestPages}} Seiten. Bibel, Gliederung und die bisherigen Kapitel passen gleichzeitig hinein. {{longestPrice}} pro Referenz-Nachricht.",
    cheapTitle: "Günstige Entwürfe und Checks: {{cheapestName}}",
    cheap:
      "Das günstigste der übrigen Fiction-Modelle, etwa {{cheapestPages}} Seiten Gedächtnis. Gut für zehn Anfänge oder einen Kontinuitätscheck als zweite Meinung. {{cheapestPrice}} pro Referenz-Nachricht.",
    chatLink: "Mit {{model}} schreiben",
    ruleFit:
      "Passt es? Bibel plus die letzten Kapitel müssen ins Gedächtnis des Modells passen. Wenn nicht: Modell mit mehr Seiten nehmen oder zusammenfassen.",
    ruleSummary:
      "Lass dir alle paar Kapitel die Ereignisse zusammenfassen und trag sie in die Zeitlinie der Bibel ein. Dann neuer Chat mit der aktualisierten Bibel.",
    ruleDark:
      "Kanon mit Krieg, Trauer oder Grausamkeit: Diese Szenen auf einem unzensierten Modell entwerfen, damit nichts gekürzt wird, dann wie gewohnt überarbeiten.",
    writerSkill: "Skill Uncensored Writer: düstere Fiction ohne Weichzeichner",
    storytellerSkill:
      "Skill Storyteller: Aufbau und Tempo für lange Geschichten",
  },
  posting: {
    title: "KI-gestützte Fanfiction veröffentlichen: die Regeln",
    intro:
      "Prüf die Regeln der Plattform, auf der du postest. Zwei aktuelle Bezugspunkte.",
    ao3: "Archive of Our Own: Laut Mitteilung vom 13. Mai 2023 verbieten die Nutzungsbedingungen keine Fanworks, die ganz oder teilweise mit KI-Werkzeugen entstanden sind, sofern sie sonst als Fanworks gelten.",
    spam: "Dieselbe Mitteilung warnt, dass KI-generierte Werke gegen die Spam-Regeln verstoßen können, etwa viele Werke in kurzer Zeit.",
    copyright:
      "US Copyright Office, Januar 2025: Prompts allein geben nicht genug Kontrolle für Urheberrecht. Dein eigener Text sowie deine kreative Auswahl, Anordnung und Bearbeitung von KI-Ausgaben können geschützt sein.",
    canon:
      "Fanfiction nutzt die Welt anderer. Diese Frage stellt sich mit oder ohne KI, und die Haltung der Rechteinhaber entscheidet. Diese Seite ist keine Rechtsberatung.",
  },
  limits: {
    title: "Wo die Methode trotzdem scheitert",
    intro: "Struktur hilft. Verlässlich macht sie das Modell nicht.",
    invent:
      "Das Modell kann weiter Kanon erfinden. Alles, was nicht in der Bibel steht, ist geraten. Schreib auf, was dir wichtig ist.",
    miss: "Ein Kontinuitätscheck kann Probleme übersehen oder falsche melden. Die letzte Entscheidung triffst du.",
    memory:
      "Sehr lange Geschichten sprengen jedes Gedächtnis. Zusammenfassungen verlieren Details. Pflege die Bibel, statt dem Chatverlauf zu vertrauen.",
    privacy:
      "Inkognito-Chats liegen in deinem Browser, nicht auf unseren Servern. Der Anbieter, der das Modell betreibt, sieht jeden Prompt trotzdem, um zu antworten.",
    callout:
      "Unzensierte Modelle brauchen eine einmalige 18+-Bestätigung. Unsere Bedingungen verbieten weiterhin illegale Inhalte und alles, was sich gegen echte Menschen richtet, egal in welchem Fandom.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Welcher unzensierte KI-Fanfic-Autor ist der beste?",
      a: "Für lange Fics der, der Bibel und letzte Kapitel gleichzeitig hält: auf {{appName}} ist das {{longestName}} mit etwa {{longestPages}} Seiten. Für Entwürfe und Checks reicht ein günstigeres Modell wie {{cheapestName}}. Alle {{fictionCount}} Fiction-Modelle sind unzensiert und laufen im selben Chat.",
    },
    canon: {
      q: "Wie verhindere ich, dass die KI den Kanon bricht?",
      a: "Schreib die Kanon-Fakten in eine Story-Bibel und sag dem Modell, dass sie nie geändert werden. Lass nach jedem Kapitel einen Kontinuitätscheck laufen, der Probleme gegen die Bibel auflistet, statt umzuschreiben.",
    },
    length: {
      q: "Wie lang kann eine KI-Fanfic werden, bevor sie den Faden verliert?",
      a: "So lang, wie Bibel plus letzte Kapitel ins Gedächtnis des Modells passen. Das größte Fiction-Modell hier hält etwa {{longestPages}} Seiten. Darüber hinaus fasst du alte Kapitel in der Zeitlinie der Bibel zusammen und startest einen neuen Chat.",
    },
    ao3: {
      q: "Darf ich KI-gestützte Fanfiction auf AO3 posten?",
      a: "Laut AO3-Mitteilung vom 13. Mai 2023 verbieten die Nutzungsbedingungen keine Fanworks, die ganz oder teilweise mit KI entstanden sind, sofern sie als Fanworks gelten. Viele Werke in kurzer Zeit können als Spam gelten. Prüf vor dem Posten die aktuellen Regeln.",
    },
    rights: {
      q: "Gehört mir KI-gestützte Fanfiction?",
      a: "Auf {{appName}} behältst du die Rechte an deinem Text. Nach den Leitlinien des US Copyright Office vom Januar 2025 zählen dein eigenes Schreiben und deine kreativen Bearbeitungen, Prompts allein nicht. Die Figuren gehören weiterhin ihren Rechteinhabern.",
    },
    adult: {
      q: "Kann ich düstere Fanfiction oder Fanfiction für Erwachsene schreiben?",
      a: "Ja, nach einer einmaligen 18+-Bestätigung. Unzensierte Modelle schreiben düsteren Kanon, ohne ihn zu kürzen. Illegale Inhalte bleiben durch unsere Bedingungen verboten, egal in welchem Fandom.",
    },
    writerLink: "Unzensierter KI-Autor für Geschichten: Modelle und Preise",
    roleplayLink: "Unzensiertes KI-Rollenspiel",
    bestLink: "Das beste unzensierte LLM, nach Aufgabe gewählt",
  },
  sources: {
    title: "Quellen",
    intro:
      "Externe Fakten auf dieser Seite, geprüft am {{date}}. Modellnamen, Seiten und Preise stammen aus unserer Modell-Registry.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13. Mai 2023: KI-generierte Fanworks erlaubt, Hinweis auf Spam-Regeln.',
    ao3Content:
      "Content Policy von Archive of Our Own, gültig ab 19. November 2024: Werke müssen Fanworks sein, Spam-Regeln.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, Januar 2025.",
    own: "Unsere Seite: Modell-Registry und die eingebauten Skills Writer und Storyteller, live gelesen, wenn diese Seite rendert.",
  },
  cta: {
    title: "Erst die Bibel. Dann die Geschichte.",
    subtitle:
      "{{guestCredits}} Gratis-Credits pro Monat, ohne Konto. Fang mit dem Modell an, das die meisten Seiten hält.",
    start: "Fanfic starten",
    skills: "Schreib-Skills ansehen",
  },
};
