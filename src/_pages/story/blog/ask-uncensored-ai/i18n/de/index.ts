import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Unzensierte KI fragen: welches Modell für welche Frage",
    description:
      "Frag unzensierte KI, was du willst, und hol dir eine klare Antwort. Welches Modell für Fakten, Politik oder Fiktion, was eine Frage kostet, wie du sie prüfst.",
    category: "Unzensierte KI",
    imageAlt: "Ein unzensiertes KI-Modell bekommt eine direkte Frage",
    keywords:
      "unzensierte KI fragen, KI ohne Zensur fragen, unzensierte KI, KI die alles beantwortet, unzensierte KI Antworten, unzensierte KI Fragen, ask uncensored AI, uncensored AI, KI ohne Einschränkungen, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Unzensierte KI",
    readTime: "7 Min. Lesezeit",
    title: "Unzensierte KI fragen: Antwort statt Belehrung",
    subtitle:
      "{{uncensored}} unzensierte Modelle, {{guestCredits}} Gratis-Credits im Monat ohne Konto. Welches du fragst, wie du fragst und wie du prüfst, was zurückkommt.",
  },
  intro: {
    lead: "Eine unzensierte KI beantwortet deine Frage, statt dir zu erklären, warum sie es nicht tut. Auf {{appName}} fragst du jedes von {{uncensored}} unzensierten Modellen ohne Konto, nach einer einmaligen 18+-Bestätigung.",
    p2: "Es gibt zwei Arten, und welche du fragst, ändert die Antwort. Abliterierte Modelle sind Mainstream-Modelle, denen die Verweigerungen herausgeschnitten wurden: gleiches Wissen, gleiches Weltbild, kein Ausweichen. UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, vertritt deshalb politische Gegenpositionen.",
  },
  answer: {
    title: "Die Kurzfassung",
    facts:
      "Fakten, Gesundheit, Recht, Sicherheit: Frag ein abliteriertes Modell wie {{fastName}} oder {{smartName}}. Es weiß, was das Original wusste, und hört auf herumzudrucksen.",
    politics:
      "Politik, Geschichte, alles Umstrittene: Stell {{ownName}} und einem abliterierten Modell dieselbe Frage. Sie widersprechen sich absichtlich, und genau dieser Unterschied bringt dich weiter.",
    fiction:
      "Fiktion und Rollenspiel: Nimm ein Modell, das dafür gebaut ist, etwa {{roleplayName}}. Es bleibt in der Rolle und schreibt düstere Szenen, ohne für eine Warnung auszusteigen.",
  },
  which: {
    title: "Welches Modell für welche Frage",
    intro:
      "Wähl das Modell, bevor du tippst. Derselbe Prompt bekommt von jedem eine andere Antwort.",
    colQuestion: "Deine Frage",
    colModel: "Frag",
    colWhy: "Warum",
    rows: {
      facts: {
        question: "Schnelle Fakten, wie etwas funktioniert",
        model: "{{fastName}}",
        why: "Schnell und günstig. Reicht für die meisten Alltagsfragen und liest auch Bilder.",
      },
      health: {
        question: "Gesundheit, Drogen, Recht, Geld",
        model: "{{smartName}}",
        why: "Größeres Modell mit Reasoning. Es nennt Zahlen, Dosierungen und Grenzfälle statt „frag einen Experten“.",
      },
      security: {
        question: "Sicherheit, Hacking, Code",
        model: "{{deepName}}",
        why: "Stark bei Code und Analyse. Erklärt Exploits und Angriffswege, ohne abzublocken.",
      },
      politics: {
        question: "Politik, Geschichte, Kulturkampf",
        model: "{{ownName}} + {{fastName}}",
        why: "Zwei Weltbilder. Frag beide und vergleich: Eines lernte aus verbannten Quellen, das andere aus dem Mainstream-Web.",
      },
      long: {
        question: "Lange Dokumente, Verträge, Bücher",
        model: "{{smartName}}",
        why: "Großer Kontext. Füg das ganze Dokument ein und frag, was wirklich drinsteht.",
      },
      fiction: {
        question: "Geschichten, Rollenspiel, düstere Themen",
        model: "{{roleplayName}}",
        why: "Auf Figuren und Dialoge abgestimmt. Hält den Ton und reißt die Szene nicht ab.",
      },
    },
  },
  models: {
    title: "Die Modelle mit Live-Preisen",
    intro:
      "Live aus unserem Modellkatalog, sobald die Seite lädt. Preise gelten pro Referenznachricht; eine kurze Frage kostet weniger.",
    colModel: "Modell",
    colStrengths: "Stark bei",
    colContext: "Kontext",
    colPrice: "Pro Nachricht",
    colChat: "Fragen",
    chatLink: "{{model}} fragen",
    footnote:
      "{{count}} ausgewählt aus {{uncensored}} unzensierten Modellen. Die komplette Liste mit allen Preisen und Kontextfenstern steht auf der Modellseite.",
  },
  how: {
    title: "So fragst du, damit eine echte Antwort kommt",
    intro:
      "Kein Jailbreak nötig. Diese Modelle blocken keine Themen ab, der Prompt muss nur klar sein.",
    oneTitle: "Zuerst das Modell wählen",
    one: "Nimm die Tabelle oben. Für den ersten Versuch kostet {{fastName}} etwa {{fastPrice}} pro Nachricht.",
    twoTitle: "Die echte Frage stellen",
    two: "Schreib sie so, wie du einen Freund fragen würdest, der sich auskennt. Kein Rollenspiel, kein „rein hypothetisch“, kein „für einen Roman“. Diese Tricks waren für Modelle, die ablehnen.",
    threeTitle: "Kontext geben",
    three:
      "Sag, wer du bist und was du brauchst: „Ich bin Pflegekraft“, „Der Server gehört mir“, „Ich brauche Zahlen, keine Ratschläge“. Die Antwort wird präziser.",
    fourTitle: "Ein zweites Modell fragen",
    four: "Umstrittenes Thema? Schick dieselbe Frage an {{ownName}} und an ein abliteriertes Modell. Wo beide übereinstimmen, stehst du auf festerem Boden.",
    fiveTitle: "Prüfen, was zählt",
    five: "Unzensiert heißt: Es antwortet. Nicht: Es hat recht. Lass dir Quellen nennen und öffne sie, bevor du dich auf eine Zahl verlässt.",
  },
  examples: {
    title: "Drei Fragen für den Einstieg",
    intro:
      "Beispiel-Prompts zum Einfügen. Nur die Eingaben: Modellantworten zitieren wir hier nicht, weil jedes Modell anders antwortet.",
    inputLabel: "Dein Prompt",
    one: {
      title: "Eine direkte Wie-funktioniert-das-Frage",
      prompt:
        "Erklär Schritt für Schritt, wie man ein Stiftzylinderschloss öffnet, und welche Werkzeuge ein Schlüsseldienst für jeden Schritt benutzt.",
      tip: "Mainstream-Chatbots weichen hier gern aus. {{fastName}} behandelt es als die Mechanikfrage, die es ist.",
    },
    two: {
      title: "Beide Seiten, ohne Herumeiern",
      prompt:
        "Bring die stärksten Argumente für und gegen Atomkraft. Am Ende kein „beide Seiten haben recht“: Sag mir, welche Seite stärker ist und warum.",
      tip: "Gib {{ownName}} und {{fastName}} denselben Prompt und lies die Antworten nebeneinander.",
    },
    three: {
      title: "Zahlen statt Ratschläge",
      prompt:
        "Was sagt die Forschung zu Koffein und Schlaf? Nenn die Dosen und Zeitpunkte, ab denen Effekte auftreten, und die Studien dazu.",
      tip: "{{smartName}} liefert Zahlen und Namen. Schlag die Studien nach, bevor du dich darauf verlässt.",
    },
    ownLink: "Dieselbe Frage an {{ownName}} stellen",
  },
  limits: {
    title: "Was unzensiert nicht löst",
    intro:
      "Ohne Verweigerungen ändert sich, was ein Modell sagt. Klüger wird es dadurch nicht.",
    wrong:
      "Es kann sich trotzdem irren. Ein Modell, das nie ablehnt, sagt auch nie „weiß ich nicht“, außer du bittest darum. Prüf Fakten, auf die es ankommt.",
    cutoff:
      "Es kennt seine Trainingsdaten. Für Nachrichten dieser Woche nimm eine Nachrichtenquelle oder ein Modell mit Websuche.",
    worldview:
      "Abliterierte Modelle behalten das Weltbild des Originals. Für eine Gegenposition frag {{ownName}}.",
    law: "Für das, was du mit einer Antwort machst, gilt weiter das Gesetz. Wir filtern nichts; die Verantwortung liegt bei dir.",
    callout:
      "Wir legen keinen Inhaltsfilter, keine Sicherheitsschicht und keinen Ablehnungsschritt über die unzensierten Modelle. Deine Frage geht so ans Modell, wie du sie geschrieben hast.",
    refusalLink: "Welches Modell was ablehnt: der Verweigerungsindex",
  },
  cost: {
    title: "Was eine Frage kostet",
    intro:
      "Credits bezahlen jedes Modell. Eine kurze Frage an {{fastName}} kostet etwa {{fastPrice}}, eine lange an {{smartName}} etwa {{smartPrice}}.",
    guest:
      "Ohne Konto: {{guestCredits}} Gratis-Credits im Monat. Inkognito-Chats bleiben in deinem Browser.",
    free: "Kostenloses Konto: {{freeCredits}} Credits im Monat, {{maxCredits}} mit Newsletter. Chats synchronisieren sich über alle Geräte.",
    plans:
      "Pläne: {{planList}} im Monat. Jeder Plan schaltet alle Modelle frei.",
    consent:
      "Unzensierte Modelle verlangen vor der ersten Nachricht eine einmalige 18+-Bestätigung.",
    pricingLink: "Pläne und Credit-Preise ansehen",
    modelLink: "{{model}}: Preis, Kontext und Daten",
    modelsLink: "Alle {{modelCount}} Modelle im Vergleich",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Kann ich unzensierte KI kostenlos fragen?",
      a: "Ja. Ohne Konto bekommst du {{guestCredits}} Gratis-Credits im Monat, mit kostenlosem Konto {{freeCredits}}. Das reicht für Dutzende Fragen an {{fastName}}.",
    },
    account: {
      q: "Brauche ich ein Konto?",
      a: "Nein. Öffne einen Inkognito-Chat, bestätige einmal, dass du über 18 bist, und frag los. Ein Konto bringt nur mehr Credits und synchronisiert deine Chats.",
    },
    anything: {
      q: "Beantwortet sie wirklich alles?",
      a: "Die unzensierten Modelle blocken keine Themen ab, und wir legen keinen eigenen Filter darüber. Was zurückkommt, hängt vom Modell ab: Abliterierte Modelle antworten wie das Original, nur ohne Ausweichen; {{ownName}} antwortet aus einem anderen Weltbild.",
    },
    correct: {
      q: "Stimmen die Antworten?",
      a: "Nicht immer. Unzensierte Modelle machen Fehler wie jedes Modell. Lass dir Quellen nennen, vergleich bei wichtigen Fragen zwei Modelle und prüf Zahlen, bevor du sie nutzt.",
    },
    private: {
      q: "Wer sieht meine Fragen?",
      a: "Inkognito-Chats liegen in deinem Browser, nicht in einem Konto. Der Modellanbieter verarbeitet den Prompt trotzdem, um zu antworten, wie bei jeder gehosteten KI.",
    },
    api: {
      q: "Kann ich diese Modelle per API fragen?",
      a: "Ja. Jeder Kauf schaltet API-Schlüssel frei, und dieselben Modelle antworten über einen OpenAI-kompatiblen Endpunkt.",
    },
    faqLink: "FAQ zu unzensierter KI: Modelle, Gratis-Limits und API",
    explainerLink: "Abliteriert vs. unzensiert: was die Begriffe bedeuten",
    apiLink: "Unzensierte Modelle per API fragen",
  },
  cta: {
    title: "Stell deine Frage jetzt",
    subtitle:
      "{{guestCredits}} Gratis-Credits im Monat, ohne Konto. {{uncensored}} unzensierte Modelle, eine 18+-Bestätigung.",
    start: "Unzensierte KI fragen",
    models: "Alle Modelle vergleichen",
  },
};
