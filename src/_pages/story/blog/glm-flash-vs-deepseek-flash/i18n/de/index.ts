import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash oder DeepSeek V4.1 Flash unzensiert?",
    description:
      "Zwei günstige unzensierte Flash-Modelle im Direktvergleich: Live-Preis pro Nachricht und Million Tokens, Kontext, Bilder, Tools und welches für Chat oder Code.",
    category: "Vergleich",
    imageAlt:
      "GLM 5.3 Flash Uncensored und DeepSeek V4.1 Flash Uncensored im Vergleich",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash unzensiert, DeepSeek V4.1 Flash uncensored, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash unzensiert, unzensiertes DeepSeek Flash, GLM 5.3 abliteriert, DeepSeek abliteriert, günstiges unzensiertes LLM, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Vergleich",
    readTime: "7 Min. Lesezeit",
    title: "GLM 5.3 Flash vs. DeepSeek V4.1 Flash: welches unzensierte Flash?",
    subtitle:
      "Die zwei günstigsten abliterierten Arbeitstiere, Preise und Daten live aus unserem Katalog. Fakten zu den Basismodellen geprüft am {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} und {{deepseekName}} sind die zwei unzensierten Modelle, die die meisten zuerst ausprobieren: günstig, schnell, 1M Tokens Kontext, ohne Verweigerungen. Sie kommen aus verschiedenen Laboren und glänzen bei verschiedenen Aufgaben.",
    p2: "Beide sind abliteriert: Mainstream-Modelle, denen das Ablehnen aus den Gewichten geschnitten wurde, mit gleichem Wissen und gleichem Weltbild. Keines wurde mit neuen Daten trainiert. Wer ein anderes Weltbild sucht, landet bei UncensoredLM: trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, und deshalb mit politischen Gegenpositionen.",
  },
  answer: {
    title: "Die Kurzfassung",
    glm: "Nimm {{glmName}} für schnellen Chat, kreatives Schreiben und Fragen zu Bildern. Unser Katalog markiert es mit Tempo, Coding, Kreativ und Vision.",
    deepseek:
      "Nimm {{deepseekName}} für Analyse, längeren Code und Rollenspiel. Unser Katalog markiert es mit Coding, Analyse, Kreativ und Rollenspiel.",
    price:
      "Beim Preis liegt gerade {{cheaperName}} vorn. Die Preise unten aktualisieren sich beim Laden der Seite.",
  },
  table: {
    title: "Direkt nebeneinander",
    intro:
      "Kontext, Tools und Preise liest die Seite beim Aufruf aus unserem Modellkatalog. Basismodell und Methode stammen aus den Quellen am Ende.",
    colTopic: "",
    yes: "Ja",
    no: "Nein",
    unknown: "Nicht angegeben",
    contextValue: "{{tokens}} Tokens, etwa {{pages}} Seiten",
    tokensValue: "{{input}} Eingabe / {{output}} Ausgabe pro 1M Tokens",
    footnote:
      "Pro Nachricht heißt: eine Referenznachricht über die günstigste Route, die wir anbieten. Kurze Fragen kosten weniger, lange Dokumente mehr.",
    rows: {
      base: {
        label: "Basismodell",
        glm: "GLM 5.3 Flash von Z.ai",
        deepseek: "DeepSeek V4.1 Flash von DeepSeek",
      },
      method: {
        label: "Wie es unzensiert wurde",
        glm: "Abliteriert. Venice nennt seinen Build abliteriert, NanoGPT seinen eigenen ein Fine-Tune.",
        deepseek: "Abliteriert, bereitgestellt von Venice und NanoGPT.",
      },
      params: {
        label: "Parameter",
        glm: "320 Mrd. gesamt, 18 Mrd. aktiv (Z.ai)",
        deepseek: "Für diesen Build nicht veröffentlicht",
      },
      context: { label: "Kontext" },
      inputs: {
        label: "Eingaben",
        glm: "Text und Bilder auf der Hauptroute. Manche Ersatzrouten nehmen nur Text.",
        deepseek:
          "Text und Bilder auf der Hauptroute. Manche Ersatzrouten nehmen nur Text.",
      },
      tools: { label: "Tool-Aufrufe" },
      message: { label: "Pro Nachricht" },
      tokens: { label: "Pro Million Tokens" },
      strengths: { label: "Stark bei" },
    },
  },
  decide: {
    title: "So entscheidest du",
    intro: "Drei Situationen decken fast jede Wahl zwischen den beiden ab.",
    glm: {
      title: "Nimm {{glmName}}, wenn",
      one: "du viel chattest und jede Nachricht billig und schnell sein soll.",
      two: "du Screenshots, Fotos oder Scans einfügst und Fragen dazu stellst.",
      three:
        "du Fiktion oder Werbetexte schreibst und ein Modell willst, das bei düsteren Themen nicht zurückzuckt.",
    },
    deepseek: {
      title: "Nimm {{deepseekName}}, wenn",
      one: "du langes Material auswertest: Logs, Verträge, Fachartikel.",
      two: "du Code schreibst oder prüfst und neben GLM eine zweite starke Meinung willst.",
      three:
        "du Rollenspiele oder lange Figuren-Chats führst, in denen der Ton stundenlang halten muss.",
    },
    both: {
      title: "Nimm beide, wenn",
      one: "es auf die Antwort ankommt. Schick jedem denselben Prompt und vergleich.",
      two: "dir eine Antwort komisch vorkommt. Ein zweites Modell entlarvt selbstsichere Fehler.",
      three:
        "du eine App baust. Teste beide mit deinen echten Prompts, bevor du eine Modell-ID fest einbaust.",
    },
    callout:
      "Tempo-Benchmarks für die beiden haben wir nicht veröffentlicht. „Schnell“ ist hier das Katalog-Label, keine Messung.",
  },
  example: {
    title: "Derselbe Prompt auf beiden",
    intro:
      "Der schnellste Weg zur Entscheidung: ein Prompt, zwei Modelle, beide Antworten lesen. Das ist nur eine Beispieleingabe; Modellantworten zitieren wir nicht.",
    inputLabel: "Beispiel-Prompt",
    prompt:
      "Prüf diesen Plan für einen kleinen Onlineshop: Ich verkaufe handgemachte Messer, versende in die EU und die USA und nehme Kartenzahlungen an. Liste die rechtlichen Risiken und Zahlungsrisiken auf, die ich übersehe, die schwersten zuerst.",
    stepOne: "Öffne {{glmName}} im Chat und füg den Prompt ein.",
    stepTwo:
      "Öffne {{deepseekName}} in einem zweiten Chat und füg denselben Prompt ein.",
    stepThree:
      "Vergleich: Welches nannte konkrete Risiken, welches blieb allgemein, welchem würdest du vertrauen?",
    chatLink: "{{model}} im Chat öffnen",
    apiTitle: "Derselbe Test per API",
    apiIntro:
      "Ein Skript, beide Modell-IDs. Jeder Kauf schaltet API-Schlüssel frei; abgerechnet wird pro Token aus denselben Credits.",
    docsLink: "API-Doku: Endpunkte, Schlüssel und Limits",
  },
  limits: {
    title: "Worauf du achten solltest",
    intro: "Günstig und unzensiert, mit ein paar Haken.",
    routes:
      "Routen unterscheiden sich. Wir liefern jedes Modell über mehrere Hosts aus; eine Ersatzroute kann die Bildeingabe verlieren. Die Chat-App wählt eine Route, die deine Nachricht unterstützt.",
    builds:
      "Gleicher Name, andere Builds. Jeder Host baut seine eigene unzensierte Version, deshalb können die Antworten je nach Host abweichen.",
    worldview:
      "Beide behalten das Weltbild ihres Basismodells. Für eine Gegenposition zu Politik oder Geschichte frag {{ownModel}}.",
    facts:
      "Unzensiert heißt nicht korrekt. Prüf Fakten, auf die es ankommt, vor allem Zahlen.",
  },
  price: {
    title: "Preis und Einstieg",
    intro:
      "Aktuell kostet eine Nachricht etwa {{glmPrice}} bei {{glmName}} und etwa {{deepseekPrice}} bei {{deepseekName}}.",
    guest:
      "Ohne Konto: {{guestCredits}} Gratis-Credits im Monat, genug, um beide zu testen.",
    free: "Kostenloses Konto: {{freeCredits}} Credits im Monat, {{maxCredits}} mit Newsletter.",
    plans: "Pläne: {{planList}} im Monat. Jeder Plan enthält beide Modelle.",
    consent:
      "Unzensierte Modelle verlangen vor der ersten Nachricht eine einmalige 18+-Bestätigung.",
    pricingLink: "Pläne und Credit-Preise ansehen",
    modelLink: "{{model}}: Daten und Live-Preis",
    compareLink: "{{a}} vs. {{b}}: der ganze Vergleich",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Was ist besser, GLM 5.3 Flash oder DeepSeek V4.1 Flash unzensiert?",
      a: "Keines gewinnt überall. {{glmName}} ist die Wahl für schnellen Chat und Bilder, {{deepseekName}} für Analyse, Code und Rollenspiel. Teste beide mit deinem eigenen Prompt: Das kostet dich zwei Nachrichten.",
    },
    cheaper: {
      q: "Welches ist günstiger?",
      a: "Gerade {{cheaperName}}. Beide kosten etwa einen Cent oder weniger pro Nachricht; die Live-Preise stehen in der Tabelle oben.",
    },
    images: {
      q: "Können beide Bilder lesen?",
      a: "Ja, auf ihren Hauptrouten. Ein paar Ersatzrouten nehmen nur Text. Die Chat-App schickt Nachrichten mit Bildern an eine Route, die Bilder annimmt.",
    },
    code: {
      q: "Welches ist besser für Code?",
      a: "Beide tragen in unserem Katalog das Coding-Label. {{deepseekName}} hat zusätzlich Analyse, das hilft bei Reviews und Debugging; {{glmName}} ist die günstigere Wahl für schnelle Snippets.",
    },
    api: {
      q: "Wie lauten die API-Modell-IDs?",
      a: "{{glmId}} und {{deepseekId}}. Sie laufen über unsere OpenAI-kompatible API, sobald du irgendetwas gekauft hast.",
    },
    free: {
      q: "Kann ich sie kostenlos testen?",
      a: "Ja. {{guestCredits}} Gratis-Credits im Monat ohne Konto, {{freeCredits}} mit Konto. Eine 18+-Bestätigung schaltet beide frei.",
    },
    glmLink: "GLM 5.3 unzensiert: Flash oder voll?",
    deepseekLink: "Unzensiertes DeepSeek online: die abliterierten Builds",
    quickstartLink: "DeepSeek unzensiert per API: Schnellstart",
  },
  sources: {
    title: "Quellen",
    intro:
      "Externe Fakten auf dieser Seite, gelesen am {{checked}}. Preise, Kontext und Tool-Support stammen aus unserem eigenen Katalog.",
    zaiFlash:
      "Z.ai-Doku zu GLM-5.3-Flash: 320 Mrd. Parameter gesamt, 18 Mrd. aktiv, 1M Kontext.",
    veniceGlm:
      "Venice-Modellseite: GLM 5.3 Flash Uncensored als abliterierte Variante beschrieben, Text und Bilder als Eingabe.",
    nanoGlm:
      "NanoGPT-Modellseite: derselbe Modellname, beschrieben als unzensiertes Fine-Tune.",
    deepseekDocs:
      "DeepSeek-API-Doku: deepseek-flash ist der Snapshot DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Venice-Liste der Textmodelle: Venices eigene ID für DeepSeek V4.1 Flash Uncensored.",
    own: "Unsere Seite: Modell-IDs, Routen, Preise und Tool-Support, live aus dem Modellkatalog gelesen, wenn diese Seite rendert.",
  },
  cta: {
    title: "Zwei Nachrichten, dann weißt du es",
    subtitle:
      "Schick jedem einen Prompt. {{guestCredits}} Gratis-Credits im Monat, kein Konto nötig.",
    start: "Mit {{cheaperName}} starten",
    models: "Alle Modelle vergleichen",
  },
};
