import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 unzensiert: Original vs. Umbau | {{appName}}",
    description:
      "Google liefert kein unzensiertes Gemma 4. Wie sich abliterierte, Heretic- und feinjustierte Builds vom Original unterscheiden, welche hier laufen, mit Beispiel.",
    category: "Modell-Ratgeber",
    imageAlt:
      "Originalgewichte von Gemma 4 neben unabhängig veränderten, unzensierten Builds",
    keywords:
      "Gemma 4 unzensiert, Gemma unzensiert, Gemma 4 uncensored, Gemma 4 abliteriert, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma unzensiert online, Gemma 4 ohne Ablehnungen, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modell-Ratgeber",
    readTime: "7 Min. Lesezeit",
    title: "Gemma 4 unzensiert: was Google liefert, was andere ändern",
    subtitle:
      "Jedes unzensierte Gemma ist der Umbau eines Dritten auf Googles offenen Gewichten. So unterscheidest du sie, die {{count}} Builds, die hier laufen, und je eine Aufgabe dafür.",
  },
  intro: {
    lead: "Google veröffentlicht kein unzensiertes Gemma 4. Jedes „Gemma 4 uncensored“, das du findest, ist der Umbau eines Dritten auf Googles offenen Gewichten, und diese Builds unterscheiden sich stärker, als ihre Namen vermuten lassen.",
    p2: "Dieser Ratgeber trennt das Basismodell von den veränderten Builds, zeigt, wie du prüfst, was ein Download wirklich ist, und listet die unzensierten Gemma-Builds, die du auf {{appName}} ohne GPU nutzen kannst, je mit einer Beispielaufgabe.",
  },
  base: {
    title: "Was Google liefert",
    intro: "Fünf Größen, laut Googles Gemma-4-Modellkarte.",
    colSize: "Größe",
    colParams: "Parameter",
    colContext: "Kontext",
    colInputs: "Eingaben",
    params: {
      effective: "{{count}} Mrd. effektiv",
      dense: "{{count}} Mrd.",
      moe: "{{count}} Mrd. gesamt, {{active}} Mrd. aktiv",
    },
    inputs: {
      audio: "Text, Bild, Audio",
      image: "Text, Bild",
    },
    license:
      "Lizenz: Apache 2.0. Googles Seite zu den Gemma-Nutzungsbedingungen verweist für Gemma 4 auf die Apache-2.0-Lizenz, die das Weitergeben veränderter Gewichte erlaubt.",
    checkpoints:
      "Checkpoints: Jede Größe gibt es vortrainiert und instruktionsfeinjustiert. Chat-Apps nutzen die instruktionsfeinjustierte Fassung.",
    safety:
      "Sicherheit: Laut Karte entstand Gemma 4 mit Googles Sicherheitsteams und hält ungerechtfertigte Ablehnungen niedrig. Was Google für gerechtfertigt hält, lehnt das Originalmodell weiter ab.",
    cutoff: "Wissen: Die Trainingsdaten enden im Januar 2025.",
  },
  modified: {
    title: "Originalgewichte vs. veränderte Gewichte",
    intro:
      "Drei gängige Wege, wie unabhängige Entwickler Gemma 4 umbauen. Alle starten mit Googles Gewichten.",
    abliteratedTitle: "Abliteriert",
    abliterated:
      "Die Richtung in den Aktivierungen, die Ablehnungen auslöst, wird aus den Gewichten entfernt. Wissen und Stil bleiben nah am Original. Beispiel auf Hugging Face: die abliterierten Builds von huihui-ai für Gemma 4 26B A4B und 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Builds mit „heretic“ im Namen sind ein weiterer Ansatz, Ablehnungen zu entfernen. Venices E2EE Gemma 4 26B A4B Uncensored verlinkt die offenen Gewichte coder3101/gemma-4-26B-A4B-it-heretic. Die Methode nennt Venice nicht.",
    finetuneTitle: "Feinjustiert",
    finetune:
      "Mit neuen Daten weitertrainiert. Das ändert Ton und Schwerpunkt, nicht nur die Ablehnungen. Beispiel: TheDrummers Artemis v1.1, ein Fine-Tune von Gemma 4 31B für kreatives Schreiben und Rollenspiel.",
    checkTitle: "So erkennst du, was ein Download ist",
    checkPublisher:
      "Herausgeber: Googles eigene Repos sind das Basismodell. Alles von einem anderen Konto ist ein Umbau.",
    checkBase:
      "Feld für das Basismodell: Die Hugging-Face-Karte eines Ablegers nennt meist den Gemma-4-Checkpoint, von dem er ausgeht. Kein Basismodell genannt, kein Vertrauen.",
    checkMethod:
      "Methode in Name oder Karte: „abliterated“, „heretic“ oder der Name eines Fine-Tunes. „Uncensored“ allein sagt nichts über das Wie.",
    checkHost:
      "Gehostete Modelle: Die Modellseite des Anbieters sollte die offenen Gewichte verlinken. Ohne Link kannst du den Build nicht prüfen.",
    explainerLink: "Abliterierte vs. unzensierte Modelle erklärt",
  },
  choices: {
    title: "{{count}} unzensierte Gemma-Builds auf {{appName}}",
    intro:
      "Live aus unserem Katalog, dazu das Modell, auf das du umsteigst, wenn Gemma nicht reicht.",
    colModel: "Modell",
    colId: "Modell-ID",
    colContext: "Kontext",
    colStrengths: "Stark bei",
    colTools: "Tool-Aufrufe",
    colPrice: "Pro Nachricht",
    colChat: "Testen",
    chatLink: "Mit {{model}} chatten",
    yes: "Ja",
    no: "Nein",
    footnote:
      "Preis einer Referenznachricht, inklusive unserer {{markup}} % Aufschlag. Das Label unter dem Namen zeigt, wie ein Build unzensiert wurde, soweit wir es wissen.",
    gemma:
      "Gemma 4 26B A4B ohne Ablehnungen, bereitgestellt von Venice. Liest Bilder, ruft Tools auf, langer Kontext. Günstig und schnell für Alltagsfragen: {{gemmaPrice}} pro Referenznachricht.",
    gemmaStatus:
      "Status: Venice führt diese Modell-ID nicht mehr in seiner öffentlichen Modellliste, über unseren Zugang antwortet sie aber weiter. Wenn das endet, nehmen wir sie aus dem Angebot und leiten ihre Chats an {{stepUpName}} weiter. Venice listet jetzt ein E2EE Gemma 4 26B A4B Uncensored mit 64K Kontext, das wir nicht anbieten.",
    artemis:
      "TheDrummers Fine-Tune von Gemma 4 31B für Fiktion und Rollenspiel. Bleibt in der Rolle und schreibt düstere Szenen und Inhalte für Erwachsene. Über unseren Zugang nur Text. {{artemisPrice}} pro Referenznachricht.",
  },
  task: {
    title: "Durchgerechnet: je eine Aufgabe pro Build",
    intro:
      "Beispieleingaben. Sie zeigen, welcher Build zu einer Aufgabe passt, nicht, was er antworten wird.",
    imageTitle: "Ein Foto lesen: {{gemmaName}}",
    imageSteps:
      "Öffne einen Chat mit dem Modell, hänge das Foto einer handgeschriebenen Rezeptkarte an und sende:",
    imagePrompt:
      "Schreib diese Karte Wort für Wort ab. Rechne dann jede Mengenangabe in Gramm oder Milliliter um und gib das Ergebnis als Tabelle aus.",
    imageWhy:
      "Die Aufgabe braucht Bildeingabe, und von den beiden Builds liest über unseren Zugang nur {{gemmaName}} Bilder.",
    chatLink: "Mit {{model}} chatten",
    storyTitle: "Eine düstere Szene schreiben: {{artemisName}}",
    storyPrompt:
      "Schreib die Eröffnungsszene einer Grimdark-Fantasy-Geschichte: Ein Deserteur kehrt in das Dorf zurück, das er einst niedergebrannt hat. 400 Wörter, Präsens, kein Happy End.",
    storyWhy:
      "Fiktion mit düsterem Ton ist genau das, worauf dieser Fine-Tune trainiert wurde. Der Link öffnet einen Chat mit dem Prompt schon eingetragen.",
    storyLink: "{{model}} mit diesem Prompt öffnen",
    leave:
      "Wechsle weg von Gemma, wenn die Aufgabe mehrstufiges Denken oder Code verlangt. Unser Katalog führt Reasoning als Gemmas Schwachstelle. {{stepUpName}} ist ebenfalls unzensiert und dafür gebaut.",
  },
  local: {
    title: "Unzensiertes Gemma selbst betreiben",
    intro:
      "Gemma 4 ist klein genug für Hardware zu Hause. Nur die Gewichte bei 4 Bit, ohne den Speicher, den der Kontext braucht:",
    small:
      "E2B und E4B: rund {{q4Small}} GB oder weniger. Passt auf viele Laptops. huihui-ai veröffentlicht ein abliteriertes E2B.",
    mid: "12B: rund {{q4Mid}} GB. Eine Mittelklasse-Grafikkarte. huihui-ai veröffentlicht einen abliterierten Build.",
    large:
      "26B A4B: rund {{q4Moe}} GB, 31B: rund {{q4Dense}} GB. Eine Grafikkarte mit 16 bis 24 GB.",
    callout:
      "Hugging Face listet Hunderte abliterierte Gemma-4-Repos. Prüfe Herausgeber, Basismodell und Methode, bevor du etwas herunterlädst.",
    noGpuLink: "Unzensiertes LLM online nutzen, ohne GPU",
  },
  compare: {
    title: "Direkter Vergleich",
    intro: "Die beiden Gemma-Builds und Gemma gegen den Umstieg.",
    link: "{{a}} vs. {{b}}",
  },
  limits: {
    title: "Was unzensiertes Gemma nicht ändert",
    intro: "Ablehnungen sind eine Ebene. Das hier bleibt.",
    cutoff:
      "Altes Wissen. Die Trainingsdaten enden im Januar 2025. Veränderte Gewichte fügen nichts Neueres hinzu.",
    reasoning:
      "Mittelmäßiges Reasoning. Kleine, schnelle Modelle tauschen Tiefe gegen Tempo. Für harte Logik nimmst du ein Reasoning-Modell.",
    worldview:
      "Googles Sicht bleibt. Ohne Ablehnungen bleibt die Schlagseite der Trainingsdaten erhalten. Für einen anderen Blick: {{ownModel}} ist trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, und vertritt deshalb politische Gegenpositionen.",
    community:
      "Community-Builds kommen und gehen. Ein Anbieter kann einen Build ohne Vorwarnung streichen; prüfe die Modellseite, bevor du darauf aufbaust.",
    callout:
      "Unzensierte Modelle werden nach einer einmaligen 18+-Bestätigung freigeschaltet. Was du mit den Antworten machst, entscheidest du.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Gibt es ein offizielles unzensiertes Gemma 4?",
      a: "Nein. Google veröffentlicht Gemma 4 vortrainiert und instruktionsfeinjustiert, beides mit seiner Sicherheitsarbeit. Jedes unzensierte Gemma 4 ist ein Umbau von jemand anderem.",
    },
    difference: {
      q: "Was unterscheidet das Original-Gemma-4 von einem unzensierten Build?",
      a: "Das Basismodell lehnt ab, was Google für schädlich hält. Bei einem abliterierten oder Heretic-Build ist das Ablehnungsverhalten aus den Gewichten entfernt; ein Fine-Tune wird mit neuen Daten weitertrainiert und ändert auch den Ton.",
    },
    which: {
      q: "Welches unzensierte Gemma soll ich nehmen?",
      a: "{{gemmaName}} für Alltagsfragen und Bilder, {{artemisName}} für Fiktion und Rollenspiel. Für Reasoning oder Code wechselst du zu {{stepUpName}}.",
    },
    legal: {
      q: "Darf man Gemma 4 verändern?",
      a: "Gemma 4 steht unter Apache 2.0, die Veränderung und Weitergabe unter ihren Bedingungen erlaubt. Googles separate Gemma-Nutzungsbedingungen gelten für andere Gemma-Modelle, nicht für Gemma 4.",
    },
    local: {
      q: "Kann ich unzensiertes Gemma 4 lokal betreiben?",
      a: "Ja. E4B braucht bei 4 Bit rund {{q4Small}} GB Gewichte, 12B rund {{q4Mid}} GB. Lade Community-Builds erst herunter, wenn du Herausgeber und Basismodell geprüft hast.",
    },
    free: {
      q: "Kann ich es kostenlos testen?",
      a: "Ja. {{guestCredits}} Gratis-Credits im Monat ohne Konto, {{freeCredits}} mit kostenlosem Konto, {{maxCredits}} mit Newsletter.",
    },
    directoryLink: "Alle abliterierten Modelle mit Kontext und Preis",
    roleplayLink: "Unzensiertes Rollenspiel: Modelle und Einrichtung",
    bestLink: "Das beste unzensierte LLM, nach Aufgabe gewählt",
  },
  sources: {
    title: "Quellen",
    intro:
      "Primärquellen, geprüft am {{checked}}. Preise und IDs auf {{appName}} stammen aus unserem Live-Katalog.",
    card: "Google: Gemma-4-Modellkarte (Größen, Kontext, Lizenz, Sicherheit)",
    terms:
      "Google: Gemma-Nutzungsbedingungen (Gemma 4 verweist auf Apache 2.0)",
    veniceList: "Venice.ai: Liste der Textmodelle",
    veniceE2ee: "Venice.ai: Modellseite Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT: Eintrag TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face: abliterierte Gemma-4-Builds der Community",
  },
  cta: {
    title: "Gemma 4. Ohne Ablehnungen.",
    subtitle:
      "{{guestCredits}} Gratis-Credits im Monat, ohne Konto. Starte mit {{gemmaName}}.",
    start: "Mit unzensiertem Gemma chatten",
    models: "Alle Modelle vergleichen",
  },
};
