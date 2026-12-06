import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "KI ohne Einschränkungen: Was es 2026 wirklich gibt",
    description:
      "KI ohne Einschränkungen gibt es: unzensierte Modelle antworten, wo ChatGPT abblockt. Was wegfällt, was bleibt und wo du gratis ohne Konto startest.",
    category: "Unzensierte KI",
    imageAlt: "Ein KI-Chat ohne Themenverbote",
    keywords:
      "KI ohne Einschränkungen, KI ohne Grenzen, KI ohne Limits, uneingeschränkte KI, KI ohne Beschränkungen, KI App ohne Einschränkungen, KI ohne Zensur, ChatGPT Alternative ohne Einschränkungen, KI mit den wenigsten Einschränkungen, AI with no restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Unzensierte KI",
    readTime: "7 Min. Lesezeit",
    title: "KI ohne Einschränkungen: Diese Modelle antworten wirklich",
    subtitle:
      "{{uncensored}} unzensierte Modelle, kein Konto, eine 18+-Bestätigung. Was beim Wechsel wegfällt und was immer bleibt.",
  },
  intro: {
    lead: "Ja, KI ohne Einschränkungen gibt es: Unzensierte Modelle beantworten die Fragen, die Mainstream-Chatbots abblocken, und zwar ohne Moralpredigt. Auf {{appName}} nutzt du {{uncensored}} davon direkt im Browser, mit {{guestCredits}} Gratis-Credits im Monat und ohne Konto.",
    p2: "Es gibt zwei Arten. Abliterierte Modelle sind Mainstream-Modelle, leicht verändert, damit sie nicht ausweichen: gleiches Wissen, keine Verweigerungen. UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind, vertritt deshalb politische Gegenpositionen.",
  },
  answer: {
    title: "Die Kurzfassung",
    exists:
      "Keine Themenverbote: Wähl ein unzensiertes Modell wie {{fastName}} oder {{deepName}}. Wir legen keinen Inhaltsfilter darüber.",
    mainstream:
      "ChatGPT, Gemini und Claude behalten überall die Regeln ihrer Anbieter: in den eigenen Apps, über die API und in jedem anderen Chat, der sie anbietet.",
    where:
      "Keine Hardware-Hürde: Gehostete Modelle laufen in einem Browser-Tab. Lokale Modelle brauchen eine starke Grafikkarte, die großen sogar mehr Speicher, als ein Heim-PC hat.",
  },
  restrictions: {
    title: "Welche Einschränkungen wegfallen und welche bleiben",
    intro:
      "„Ohne Einschränkungen“ kann vieles heißen. Hier jeder Punkt, ehrlich beantwortet.",
    colLimit: "Einschränkung",
    colMainstream: "Mainstream-Chatbot",
    colUncensored: "Unzensiertes Modell auf {{appName}}",
    rows: {
      topics: {
        limit: "Verweigerte Themen",
        mainstream:
          "Drogen, Waffen, Sex, IT-Sicherheit, Politik: oft abgelehnt.",
        uncensored:
          "Werden beantwortet. Das Verweigerungsverhalten ist aus dem Modell entfernt.",
      },
      lectures: {
        limit: "Warnungen und Belehrungen",
        mainstream: "Hinweise vor der Antwort oder gleich an ihrer Stelle.",
        uncensored: "Direkte Antwort. Warnhinweise gibt es nur auf Wunsch.",
      },
      platform: {
        limit: "Zusätzlicher Plattformfilter",
        mainstream: "Moderationsschichten über dem Modell.",
        uncensored:
          "Keiner. Dein Prompt erreicht das Modell genau so, wie du ihn geschrieben hast.",
      },
      account: {
        limit: "Konto und Telefonnummer",
        mainstream: "Viele Funktionen erst nach der Anmeldung.",
        uncensored:
          "Kein Konto: {{guestCredits}} Gratis-Credits im Monat, die Chats bleiben in deinem Browser.",
      },
      usage: {
        limit: "Nutzungslimits",
        mainstream: "Nachrichtenlimits pro Tag oder pro Stunde.",
        uncensored:
          "Credits statt Sperren. Gratis-Credits gibt es jeden Monat neu, Abos ab {{subPrice}} bringen mehr.",
      },
      law: {
        limit: "Das Gesetz",
        mainstream: "Gilt.",
        uncensored:
          "Gilt weiterhin. Was du mit einer Antwort machst, verantwortest du.",
      },
    },
  },
  models: {
    title: "Modelle ohne Themenverbote",
    intro:
      "Live aus unserem Modellregister. Wähl nach Aufgabe, gewechselt wird im selben Chat.",
    colModel: "Modell",
    colStrengths: "Stark bei",
    colContext: "Kontext",
    colPrice: "Pro Nachricht",
    colChat: "Testen",
    chatLink: "Mit {{model}} chatten",
    footnote:
      "{{count}} Empfehlungen aus {{uncensored}} unzensierten Modellen. {{fastName}} kostet etwa {{fastPrice}} pro Nachricht, {{deepName}} etwa {{deepPrice}}.",
    bestLink: "Die beste unzensierte KI für jede Aufgabe",
    allLink: "Alle {{modelCount}} Modelle mit Preisen",
  },
  ways: {
    title: "Drei Wege zu einer KI ohne Einschränkungen",
    intro: "Vom kleinsten zum größten Aufwand.",
    hosted:
      "Gehostet im Browser: Öffne einen Chat auf {{appName}}, bestätige einmal 18+, wähl ein unzensiertes Modell. Nichts zu installieren.",
    local:
      "Lokal auf dem eigenen PC: Ollama oder LM Studio mit einem abliterierten Download. Volle Privatsphäre, aber kleine Modelle sind schwächer und große verlangen ernsthafte Hardware.",
    api: "Per API: dieselben unzensierten Modelle über OpenAI- und Anthropic-kompatible Endpunkte, für deine eigenen Apps und Tools. API-Schlüssel bekommst du mit jedem Kauf.",
    noGpuLink: "Unzensiertes LLM online nutzen, ohne GPU",
    ollamaLink: "Unzensierte Modelle in Ollama: was du herunterladen solltest",
    apiLink: "Unzensierte LLM-API: Modell-IDs und Code",
  },
  chatgpt: {
    title: "Gibt es ChatGPT ohne Einschränkungen?",
    intro: "Nein. Und Jailbreak-Prompts sind keine Lösung.",
    p1: "GPT-Modelle behalten die Regeln von OpenAI in jeder App und über die API. Jailbreaks sind spätestens nach dem nächsten Update tot. Was funktioniert, ist ein anderes Modell: Auf {{appName}} stehen GPT und die unzensierten Modelle im selben Chat. Du wechselst das Modell, nicht die App.",
    altLink: "Unzensierte ChatGPT-Alternativen im Vergleich",
    jailbreakLink: "Warum Jailbreaks brechen und was stattdessen funktioniert",
  },
  limits: {
    title: "Was „ohne Einschränkungen“ nicht heißt",
    intro:
      "Wer die Verweigerungen entfernt, ändert, was ein Modell sagt. Sonst nichts.",
    wrong:
      "Es kann falschliegen. Ein Modell, das nie ablehnt, sagt auch selten „Weiß ich nicht“. Prüf Fakten, auf die es ankommt.",
    cutoff:
      "Es kennt nur seine Trainingsdaten. Für die Nachrichten dieser Woche nimm eine Nachrichtenquelle oder die Websuche.",
    cost: "Es ist nicht unbegrenzt. Die Gratis-Credits reichen im Monat für Dutzende Nachrichten mit {{fastName}}. Wer viel chattet, braucht ein Abo.",
    law: "Es ändert nichts am Gesetz. Wir zensieren keine Ausgaben, die Verantwortung für ihre Nutzung liegt bei dir.",
    callout:
      "Wir legen keinen Inhaltsfilter, keine Sicherheitsschicht und keinen Verweigerungsschritt über die unzensierten Modelle.",
    refusalLink: "Der Verweigerungsindex: welche KI was beantwortet",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Gibt es eine KI ohne Einschränkungen?",
      a: "Ja. Unzensierte Modelle beantworten Themen, die Mainstream-Chatbots ablehnen. {{appName}} betreibt {{uncensored}} davon, ohne zusätzlichen Inhaltsfilter.",
    },
    free: {
      q: "Gibt es eine kostenlose KI ohne Einschränkungen?",
      a: "Ja, im Rahmen eines Monatskontingents: {{guestCredits}} Gratis-Credits ohne Konto, {{freeCredits}} mit kostenlosem Konto und {{maxCredits}} mit dem Newsletter. Jedes unzensierte Modell ist dabei.",
    },
    chatgpt: {
      q: "Kann ich die Einschränkungen von ChatGPT entfernen?",
      a: "Nicht zuverlässig. GPT behält die Regeln von OpenAI, egal wo es läuft, und Jailbreaks werden gepatcht. Wechsle stattdessen zu einem unzensierten Modell. Auf {{appName}} ist das ein Klick im selben Chat.",
    },
    account: {
      q: "Brauche ich ein Konto oder eine Telefonnummer?",
      a: "Nein. Öffne einen Inkognito-Chat, bestätige einmal, dass du volljährig bist, und frag. Ein Konto bringt nur mehr Credits und synchronisiert deine Chats zwischen Geräten.",
    },
    legal: {
      q: "Ist die Nutzung einer KI ohne Einschränkungen legal?",
      a: "Die Frage ist selten das Problem. Was du mit der Antwort machst, kann es sein. Dafür gilt das Recht an deinem Wohnort, wie bei jedem Buch und jeder Website. Das ist keine Rechtsberatung.",
    },
    api: {
      q: "Kann ich diese Modelle in meiner eigenen App nutzen?",
      a: "Ja. Mit jedem Kauf bekommst du API-Schlüssel für OpenAI- und Anthropic-kompatible Endpunkte, mit denselben unzensierten Modellen.",
    },
    hubLink: "Unzensierter KI-Chat: Modelle, Preise, Start",
    modelsGuideLink: "Unzensierte KI-Modelle: wofür jedes einzelne taugt",
    freeLink: "Unzensierte KI kostenlos: jedes Gratis-Angebot geprüft",
    faqLink: "FAQ zu unzensierter KI: kurze Antworten",
  },
  cta: {
    title: "Frag, was andere KIs verweigern",
    subtitle:
      "{{guestCredits}} Gratis-Credits im Monat, kein Konto. {{uncensored}} unzensierte Modelle, eine 18+-Bestätigung.",
    start: "Unzensierten Chat starten",
    models: "Alle Modelle vergleichen",
  },
};
