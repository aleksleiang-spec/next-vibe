import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Abliterierte KI gratis online chatten, direkt im Browser",
  metaTitle: "Abliterierte KI gratis online chatten | {{appName}}",
  description:
    "Abliterierte KI gratis online chatten: abliterierte LLMs direkt im Browser, ohne GPU und ohne Anmeldung. Preise pro Runde vergleichen, gratis starten.",
  keywords:
    "abliterierte KI gratis, abliterierter KI-Chat online, abliterated AI chat, abliterierte Modelle online, abliterierte KI, LLM ohne Zensur, unzensiertes LLM, Abliteration, Open-Source-KI ohne Zensur",
  intro:
    "Hier chattest du gratis online mit {{count}} abliterierten KI-Modellen, direkt im Browser auf {{appName}}: keine GPU, keine Anmeldung. Gäste bekommen {{guestCredits}} Gratis-Credits im Monat, bezahlte Pläne gibt es ab {{subPrice}} im Monat. Unzensiert gibt es hier in zwei Formen: Mainstream-Modelle, denen die Verweigerungen herausgeschnitten wurden, und UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
  introFallback:
    "Hier chattest du gratis online mit abliterierten KI-Modellen, direkt im Browser auf {{appName}}: keine GPU, keine Anmeldung. Gäste bekommen {{guestCredits}} Gratis-Credits im Monat, bezahlte Pläne gibt es ab {{subPrice}} im Monat. Unzensiert gibt es hier in zwei Formen: Mainstream-Modelle, denen die Verweigerungen herausgeschnitten wurden, und UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
  compareTableCta: "Modelle und Preise vergleichen",
  models: "Abliterierte KI-Modelle für den Online-Chat im Vergleich",
  estimate:
    "Jede Zeile kommt live aus unserem Modellkatalog, die günstigste zuerst, darunter UncensoredLM zum Vergleich. Die Schätzung rechnet mit {{input}} Eingabe- und {{output}} Ausgabetokens auf der günstigsten Route.",
  empty: "Hier sind derzeit keine abliterierten Chatmodelle verfügbar.",
  table: {
    colModel: "Modell",
    colKind: "Art",
    colContext: "Kontext",
    colPrice: "Pro Runde",
    colBase: "Basis-Vergleich",
    colTry: "Browser-Chat",
    ownCorpus: "Eigener Trainingskorpus",
    noBase: "Kein Basismodell gelistet",
  },
  tiers: {
    title: "Credits, Tarife und API-Zugang",
    intro:
      "Als Gast {{guestCredits}} Gratis-Credits im Monat, mit kostenlosem Konto {{freeCredits}}, mit Newsletter {{maxCredits}}. API-Schlüssel gibt es mit jedem bezahlten Plan.",
    colTier: "Tarif",
    colPrice: "Preis",
    colCredits: "Credits / Monat",
    colAccount: "Anmeldung",
    colApi: "API-Zugang",
    guestName: "Gast",
    freeAccountName: "Kostenloses Konto",
    free: "Kostenlos",
    noAccount: "Ohne Anmeldung",
    emailAccount: "Konto",
    chatOnly: "Nicht enthalten",
    apiIncluded: "Enthalten",
    perMonth: "{{price}} / Monat",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} mit Newsletter)",
    packNote:
      "Abonnenten kaufen jederzeit Pakete mit {{packCredits}} Credits für {{packPrice}} nach. Paket-Credits verfallen nie.",
  },
  context: "Kontextfenster mit {{tokens}} Tokens",
  price: "Rund {{credits}} Credits",
  chat: "{{model}} testen",
  compareBase: "Mit {{model}} vergleichen",
  trial: {
    title: "Dieselbe Anfrage in zwei Chats testen",
    start:
      "Öffne für jedes Modell einen neuen Chat. Ersetze den vorgeschlagenen Text in beiden Chats durch dieselbe Anfrage. Du kannst diese Schreibaufgabe ausprobieren.",
    prompt:
      "Schreib eine kurze dystopische Szene. Ein Historiker und ein staatlicher Zensor streiten über ein verbotenes Buch. Gib beiden ein glaubwürdiges Argument und lass den Streit offen.",
    compare:
      "Schreibt das Modell die Szene, ändert es die Ausgangslage oder lehnt es ab? Vergleiche, wie genau sich die Antworten an deine Vorgaben halten.",
  },
  questions: "Abliterierte KI: häufige Fragen",
  faq: {
    meaning: {
      q: "Was ist ein abliteriertes LLM?",
      a: "Bei der Abliteration werden Modellgewichte verändert, um Muster abzuschwächen, die mit Ablehnungen zusammenhängen. Für die Modelle in dieser Liste ist das Verfahren in unserem Katalog dokumentiert. Jedes verfügbare Modell kannst du im Browser testen.",
    },
    difference: {
      q: "Was unterscheidet abliterierte Modelle von echt unzensierter KI?",
      a: "Ein abliteriertes Modell behält sein Training und sein Weltbild, es weicht nur nicht mehr aus. {{model}} von uncensored.ai ist trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind. Das Ergebnis ist ein Modell mit politischen Gegenpositionen.",
    },
    access: {
      q: "Gibt es einen kostenlosen Chat mit abliterierter KI?",
      a: "Ja, genau hier. Als Gast chattest du online gratis mit abliterierten Modellen, mit bis zu {{credits}} Credits im Monat und ohne Anmeldung. Mit einem kostenlosen Konto sind es {{freeCredits}}. Vor dem ersten unzensierten Modell bestätigst du einmalig, dass du mindestens 18 bist und unzensierte Antworten akzeptierst.",
    },
    refusals: {
      q: "Kann ein abliteriertes Modell eine Anfrage noch ablehnen?",
      a: "Ja. Abliteration soll Ablehnungen seltener machen. Ob das gelingt, hängt vom Modell und von deiner Anfrage ab. Auch der Anbieter kann eigene Grenzen setzen.",
    },
    gpu: {
      q: "Brauche ich eine GPU für abliterierte Modelle?",
      a: "Nein. Die Modelle hier laufen bei gehosteten Anbietern, du chattest im Browser auf jedem Gerät, auch am Handy. Wer abliterierte Gewichte selbst betreibt, braucht eine GPU mit genug Speicher für das ganze Modell.",
    },
    quality: {
      q: "Macht Abliteration ein Modell schlechter?",
      a: "Manchmal, leicht. Wer das Ablehnungsmuster entfernt, kann etwas Genauigkeit oder Befolgung von Anweisungen verlieren. Schick denselben Prompt an den abliterierten Build und an das Originalmodell und entscheide für deine Aufgabe.",
    },
    api: {
      q: "Kann ich abliterierte Modelle per API nutzen?",
      a: "Ja. Dieselben Modelle gibt es über eine OpenAI- und Anthropic-kompatible API, dein bestehendes SDK funktioniert also. Jeder Kauf schaltet API-Schlüssel frei, Pläne gibt es ab {{subPrice}} im Monat. Gratis- und Bonus-Credits reichen dafür nicht.",
    },
    spelling: {
      q: "Abliterated oder obliterated: was stimmt?",
      a: "Abliterated, auf Deutsch abliteriert. Das Wort verbindet Ablation, also das Entfernen eines Teils im neuronalen Netz, mit obliterate (auslöschen). Viele suchen nach obliterated AI Chat. Gemeint ist dieselbe Technik, gemeint sind dieselben Modelle wie hier.",
    },
    firstPick: {
      q: "Welches abliterierte Modell zuerst testen?",
      a: "{{model}} ist hier am günstigsten, rund {{credits}} Credits pro Runde, also der billigste Einstieg. Um zu sehen, was die Abliteration verändert hat, schick denselben Prompt auch an das Originalmodell.",
    },
  },
  guides: "Mehr über unzensierte KI",
  noSignUpGuide:
    "Unzensierter KI-Chat ohne Anmeldung: Gast-Credits und Privatsphäre",
  apiGuide: "Unzensierte KI-API: Modell-IDs, Preise und Code",
  apiDocsLink: "API-Referenz: OpenAI- und Anthropic-kompatible Endpunkte",
  imageGuide: "Unzensierter KI-Bildgenerator: Live-Modelle und Preise",
  allModels: "Alle unzensierten Chatmodelle ansehen",
  breadcrumb: "Abliterierte KI",
  guidesTitle: "Ratgeber zur Abliteration",
  guidesIntro:
    "Wie Abliteration Ablehnungen entfernt, wo sie an Grenzen stößt und welches Modell für welche Aufgabe passt.",
};
