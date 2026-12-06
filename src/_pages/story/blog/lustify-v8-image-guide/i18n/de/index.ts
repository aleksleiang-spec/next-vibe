import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8: Einstellungen, Preis, Grenzen | {{appName}}",
    description:
      "Was Lustify v8 ist, welche Einstellungen auf {{appName}} greifen, ein Porträt-Workflow, der Preis pro Bild und wann Chroma oder Qwen Edit besser passt.",
    category: "Modell-Guide",
    imageAlt: "{{appName}}: Guide zum Bildmodell Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, unzensiertes Bildmodell, unzensiertes SDXL, Lustify vs Chroma, Lustify Prompt, Lustify Einstellungen, fotorealistisches KI-Porträt, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modell-Guide",
    readTime: "7 Min. Lesezeit",
    title: "Lustify v8: was es ist und wie du es richtig nutzt",
    subtitle:
      "Ein unzensiertes SDXL-Bildmodell, bereitgestellt von Venice.ai, hier {{price}} pro Bild. Welche Regler wirken, ein Porträt-Workflow und wann ein anderes Modell die bessere Wahl ist.",
  },
  intro: {
    lead: "Lustify v8 ist Version 8 von LUSTIFY!, einem Community-Checkpoint auf SDXL-Basis, veröffentlicht auf Civitai und gebaut für unzensierte, fotorealistische Erwachsenenbilder. Auf {{appName}} läuft es über Venice.ai in unserer unzensierten Stufe: kein Weichzeichner und keine Ablehnungsschicht von uns, {{credits}} Credits ({{price}}) pro Bild.",
    p2: "In diesem Guide geht es nicht um explizite Bilder. Er zeigt, was das Modell ist, welche Einstellungen du hier wirklich hast, einen sauberen Porträt-Workflow, die Grenzen und wie es sich gegen die anderen unzensierten Bildmodelle auf demselben Guthaben schlägt.",
    unavailable:
      "Lustify v8 ist auf dieser Instanz gerade nicht verfügbar. Die Fakten unten beschreiben das Modell, der Vergleich listet nur verfügbare Modelle.",
  },
  identity: {
    title: "Modellsteckbrief: die Fakten",
    intro:
      "Geprüft am 3. Dezember 2026 anhand der Live-Modellliste von Venice, der Civitai-Modellseite und unserer eigenen Modellregistry.",
    base: "Basis: Stable Diffusion XL 1.0. Civitai führt v8 unter dem Namen APEX, veröffentlicht im April 2026. Venice listet Lustify SDXL und Lustify v7 als eigene Modelle; {{appName}} bietet nur v8 an.",
    provider:
      "Anbieter: Venice.ai. Die Modellliste von Venice markiert Lustify v8 als unzensiert und vergibt das Merkmal most_uncensored.",
    input: "Eingabe: nur Text. Ein Bild pro Anfrage, geliefert als WebP.",
    prompt:
      "Prompt: bis 1.500 Zeichen. Das Limit setzt Venice. Ein längerer Prompt wird abgelehnt, bevor etwas abgebucht wird.",
    steps:
      "Schritte: Venice rechnet standardmäßig 30, höchstens 50. Auf {{appName}} lassen sie sich nicht einstellen.",
    price:
      "Preis: {{credits}} Credits ({{price}}) pro Bild, also das, was Venice uns berechnet, plus unsere Marge. 1 Credit = {{creditValue}}.",
    tier: "Stufe: unzensiert. Eine einmalige Bestätigung, dass du volljährig bist, schaltet sie frei.",
    modelPage: "Modellseite Lustify v8: Daten und Preis",
  },
  controls: {
    title: "Welche Einstellungen beim Modell ankommen",
    intro:
      "Die Seite des Bildgenerators zeigt Felder, die andere Modelle nutzen. Bei Lustify v8 kommt nur das hier durch.",
    colControl: "Einstellung",
    colStatus: "Status",
    colEffect: "Was passiert",
    status: {
      works: "Wirkt",
      noEffect: "Ohne Wirkung",
      notAvailable: "Nicht verfügbar",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Alles, was das Modell sieht. Bis 1.500 Zeichen.",
      },
      aspect: {
        name: "Seitenverhältnis",
        effect:
          "Rastet auf die nächste von fünf Größen ein: {{sizes}}. Geht auch im Chat: sag „Hochformat“ oder „2:3“.",
      },
      quality: {
        name: "Qualität",
        effect:
          "Wird bei diesem Modell nicht an Venice übergeben. Bild und Preis bleiben gleich.",
      },
      reference: {
        name: "Referenzbild",
        effect:
          "Lustify nimmt nur Text. Ein angehängtes Bild wird mit klarer Meldung abgelehnt, nie stillschweigend verworfen.",
      },
      negative: {
        name: "Negativ-Prompt",
        effect:
          "Der Bildgenerator hat kein Feld dafür. Beschreib, was du sehen willst, nicht was fehlen soll.",
      },
      seed: {
        name: "Seed, Schritte, CFG, Sampler",
        effect:
          "Vom Anbieter fest vorgegeben. Derselbe Prompt zweimal ergibt zwei verschiedene Bilder.",
      },
      upscale: {
        name: "Hochskalieren",
        effect:
          "Venice bepreist 2x- und 4x-Upscaling in der eigenen API. {{appName}} bietet es für dieses Modell nicht an.",
      },
    },
  },
  workflow: {
    title: "Workflow: ein kreatives Porträt ohne explizite Inhalte",
    intro:
      "Beispielauftrag: ein redaktionelles Porträt für das Cover einer Kurzgeschichte. Nichts Explizites. Unten steht die Eingabe, die du schreibst. Das Ergebnis fällt bei jedem Durchlauf anders aus, also urteile selbst.",
    steps: {
      open: {
        title: "Generator mit Lustify v8 öffnen",
        body: "Der Link unten öffnet den Bildgenerator mit Lustify v8 bereits ausgewählt. In jedem Chat reicht „nimm Lustify v8“.",
      },
      prompt: {
        title: "Prompt in fester Reihenfolge schreiben",
        body: "Motiv, Kleidung, Ort, Licht, Kamera. Ein Gedanke pro Phrase, getrennt durch Kommas. Kurze beschreibende Phrasen liegen SDXL-Checkpoints besser als lange Sätze.",
      },
      ratio: {
        title: "2:3 fürs Cover",
        body: "2:3 ergibt 1024×1536 Pixel. Handy-Hintergrund: 9:16, also 1024×1792. Banner: 16:9, also 1792×1024.",
      },
      iterate: {
        title: "Pro Durchlauf nur eine Sache ändern",
        body: "Ohne Seed ist jeder Durchlauf ein neues Bild. Ändere eine Phrase nach der anderen (Licht, Objektiv, Farben), dann weißt du, was das Ergebnis verschoben hat. {{runs}} Durchläufe kosten {{tenRuns}} Credits ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Das beste Bild mit einem Edit-Modell bearbeiten",
        body: "Lustify kann dein Bild nicht wieder aufnehmen. Um Kleidung oder Hintergrund im gewählten Bild zu ändern, häng es im Chat an und nenne Qwen Edit Uncensored oder FireRed Image Edit.",
      },
    },
    exampleLabel: "Beispiel-Prompt (deine Eingabe, keine Modellausgabe)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Rund 230 Zeichen, weit unter dem Limit von 1.500. Seitenverhältnis 2:3. Der Prompt bleibt bewusst auf Englisch.",
    generatorLink: "Bildgenerator mit Lustify v8 öffnen",
  },
  decide: {
    title: "Wann Lustify v8 passt und wann nicht",
    intro: "Entscheide nach der Aufgabe, nicht nach dem Etikett.",
    useTitle: "Lustify v8 nimmst du für",
    use: {
      people:
        "Fotorealistische Menschen: Gesichter, Haut, Körper, natürliches Licht. Ob für Erwachsene oder nicht, ohne Ablehnungsschicht und ohne Weichzeichner von uns.",
      volume:
        "Viele Varianten mit kleinem Budget: Bei {{credits}} Credits pro Bild kosten {{runs}} Versuche {{tenRuns}} Credits.",
    },
    skipTitle: "Ein anderes Modell nimmst du für",
    skip: {
      styles:
        "Illustration, Malerei, Anime: Chroma deckt mehr Stile ab, und Venice nimmt dafür Prompts bis 7.500 Zeichen an.",
      edit: "Änderungen an einem Bild, das du schon hast: Qwen Edit Uncensored und FireRed Image Edit nehmen ein Bild als Eingabe.",
      text: "Schrift, Logos, Plakate: Unsere Modellnotizen bewerten Lustify bei Text im Bild als schwach. Offene und Mainstream-Modelle können das besser.",
      scenes:
        "Volle Szenen mit vielen Personen: Auch komplexe Szenen gelten in unseren Modellnotizen als Schwäche. Bleib bei ein oder zwei Motiven pro Prompt.",
    },
  },
  compare: {
    title: "Unzensierte Bildmodelle auf demselben Guthaben",
    intro:
      "Live aus unserer Registry, das günstigste zuerst. Preise inklusive unserer Marge von {{markup}} %. 1 Credit = {{creditValue}}.",
    colModel: "Modell",
    colInput: "Eingabe",
    colCredits: "Credits pro Bild",
    colBestFor: "Stark bei",
    inputText: "Text",
    inputEdit: "Text oder Bild",
    bestFor: {
      lustify: "Fotorealistische Menschen",
      chroma: "Kunststile, lange Prompts",
      qwenEdit: "Unzensierte Bearbeitung eigener Bilder",
      fireRed: "Präzise Änderungen, der Rest bleibt unberührt",
      other: "Siehe Modellseite",
    },
    allLink: "Alle Bildmodelle mit Filterstufe und Preis",
  },
  limits: {
    title: "Die Grenzen, ohne Umschweife",
    intro: "Kenn sie, bevor du Credits ausgibst.",
    textOnly:
      "Text rein, Bild raus. Kein Referenzbild, kein Inpainting, keine Gesichtsfixierung.",
    noSeed:
      "Keine Seed-Steuerung. Ein Bild lässt sich nicht exakt wiederholen, also speicher die guten.",
    prompt:
      "1.500 Zeichen pro Prompt. Streich zuerst Adjektive, nicht das Motiv.",
    weak: "Unsere Modellnotizen bewerten es bei Text im Bild, komplexen Szenen und Kunststilen als schwach.",
    commercial:
      "Kommerzielle Nutzung: Unser Katalog führt sie als eingeschränkt durch eine Community-Lizenz, und die Civitai-Seite nennt die eigenen Lizenzbedingungen des Urhebers. Lies beides, bevor du etwas damit Erstelltes verkaufst.",
    law: "Unzensiert heißt: Für das Gesetz bist du selbst verantwortlich. Sexuelle Darstellungen Minderjähriger sind überall strafbar. In vielen Ländern auch sexuelle Bilder einer realen Person ohne deren Einwilligung.",
    callout:
      "Unzensiert heißt, wir zensieren deine Prompts und Bilder nicht. Es heißt nicht, dass das Modell alles kann. Setz es da ein, wo es stark ist.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Was ist Lustify v8?",
      a: "Version 8 des LUSTIFY!-Checkpoints, auf Civitai APEX genannt: ein Community-Finetune von Stable Diffusion XL für fotorealistische Erwachsenenbilder. Auf {{appName}} läuft es über Venice.ai für {{credits}} Credits pro Bild.",
    },
    free: {
      q: "Kann ich Lustify v8 kostenlos testen?",
      a: "Ja, im Rahmen der Gratis-Credits. {{guestCredits}} Credits im Monat ohne Konto reichen für {{freeImages}} Bilder mit Lustify v8. Danach gibt es Abos ab {{subPrice}} im Monat.",
    },
    chroma: {
      q: "Lustify v8 oder Chroma?",
      a: "Lustify v8 für fotorealistische Menschen. Chroma für Bandbreite: Illustration, Malerei, Fantasy und Prompts bis 7.500 Zeichen. Chroma kostet hier {{chromaCredits}} Credits pro Bild, also teste einen Prompt auf beiden.",
    },
    reference: {
      q: "Kann Lustify v8 ein Referenzfoto nutzen oder dasselbe Gesicht halten?",
      a: "Nein. Es nimmt nur Text. Für Arbeit mit deinem eigenen Bild nimm Qwen Edit Uncensored oder FireRed Image Edit.",
    },
    negative: {
      q: "Unterstützt Lustify v8 Negativ-Prompts oder Seeds?",
      a: "Nicht auf {{appName}}. Seed, Schritte, Sampler und CFG legt der Anbieter fest. Du steuerst Prompt und Seitenverhältnis.",
    },
    versions: {
      q: "Ist Lustify v8 dasselbe wie Lustify SDXL oder v7?",
      a: "Nein. Venice führt Lustify SDXL, Lustify v7 und Lustify v8 als getrennte Modelle. {{appName}} bietet nur v8 an.",
    },
    commercial: {
      q: "Darf ich mit Lustify v8 erstellte Bilder verkaufen?",
      a: "Prüf vorher zwei Dinge: Unser Katalog führt die Nutzung als eingeschränkt durch eine Community-Lizenz, und die Civitai-Seite nennt die Lizenzbedingungen des Urhebers. Im Zweifel: nicht verkaufen.",
    },
    roleplayLink:
      "Figuren für deine Geschichten: der Guide zu unzensiertem Rollenspiel",
    abliteratedLink: "Abliterierte und unzensierte Modelle: der Unterschied",
    faqLink: "FAQ zu unzensierter KI: klare Antworten",
    pricingLink: "Abos und Credit-Pakete ansehen",
  },
  sources: {
    title: "Quellen",
    intro: "Primärquellen, geprüft am 3. Dezember 2026.",
    items: {
      veniceModels:
        "Venice-API, Live-Liste der Bildmodelle: Daten zu Lustify v8, Prompt-Limit, Schritte, Preis.",
      civitai:
        "Civitai, Modellseite LUSTIFY!: Versionen, Basismodell, Lizenzbedingungen.",
      registry:
        "Unsere Modellregistry (Open Source): Stufe, Eingaben, Anbieterpreis.",
      integration:
        "Unsere Venice-Anbindung (Open Source): Pixelgrößen, Prüfung des Prompt-Limits, was übergeben wird.",
    },
  },
  cta: {
    title: "Prompt schreiben. Abschicken.",
    subtitle:
      "Lustify v8 ist schon ausgewählt. {{credits}} Credits pro Bild, kein Weichzeichner von uns.",
    generate: "Lustify v8 öffnen",
    models: "Bildmodelle vergleichen",
  },
};
