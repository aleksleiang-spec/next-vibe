import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Unzensierter KI-Bildgenerator: gratis testen, Preis je Bild",
    description:
      "{{uncensoredCount}} unzensierte Bildmodelle, auch für Fotobearbeitung. Nichts verpixelt, Preis pro Bild vorab sichtbar, Gratis-Credits zum Start. Alle {{modelCount}} im Vergleich.",
    category: "Modellvergleich",
    imageAlt: "{{appName}}: unzensierte KI-Bildgeneratoren im Vergleich",
    keywords:
      "KI-Bildgenerator ohne Zensur, unzensierter KI-Bildgenerator, KI-Bildgenerator ohne Einschränkungen, KI-Bildgenerator ohne Filter, NSFW-KI-Bildgenerator, KI-Bildbearbeitung ohne Filter, Chroma, Lustify, Qwen Edit Uncensored, FLUX.3, Seedream 5.5, GPT Image, Recraft, KI-Bildgenerator Preis pro Bild, günstigster KI-Bildgenerator, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modellvergleich",
    readTime: "8 Min. Lesezeit",
    title: "Unzensierter KI-Bildgenerator: nichts verpixelt, Live-Preise",
    subtitle:
      "{{modelCount}} Bildmodelle von {{labCount}} Anbietern auf einem Guthaben, {{uncensoredCount}} davon unzensiert. Was jedes kann, was ein Bild kostet und wo die Grenzen liegen.",
  },
  intro: {
    lead: "{{appName}} betreibt {{uncensoredCount}} unzensierte KI-Bildmodelle neben {{openCount}} offenen und {{mainstreamCount}} Mainstream-Modellen, ab {{uncensoredPrice}} pro unzensiertem Bild. Kein Weichzeichner. Teste sie im Browser mit {{guestCredits}} Gratis-Credits im Monat, ganz ohne Anmeldung, oder nutze dieselben Modelle über die /v1-Bild-API, mit jedem Plan ab {{subPrice}} im Monat. Im Chat laufen auf demselben Guthaben abliterierte Modelle und UncensoredLM, trainiert mit Büchern und Dokumenten, die im Mainstream-Internet verbannt sind.",
    p2: "Welchen solltest du nehmen? Chroma für unzensierte Bilder in jedem Kunststil, Lustify für fotorealistische Körper, Qwen Edit Uncensored, um ein vorhandenes Foto zu ändern. Weiter unten: alle Live-Modelle im direkten Vergleich mit Filterstufe und echtem Preis pro Bild, die Empfehlung je Aufgabe und wie du ein Bild im Chat oder auf der Seite des Bildgenerators erzeugst oder bearbeitest.",
  },
  exists: {
    title: "Gibt es einen KI-Bildgenerator ohne Zensur?",
    intro:
      "Ja. Hier laufen {{uncensoredCount}} unzensierte Bildmodelle, die du live auf unserer Modellseite siehst, ohne zusätzlichen Weichzeichner von uns. Zwei erzeugen Bilder aus Text, zwei bearbeiten ein Bild, das du hochlädst. Die Filterstufe wählst du pro Bild; Mainstream-Modelle behalten die Filter ihrer Anbieter.",
    models: {
      lustify:
        "Fotorealistische Erwachsenenbilder. Gebaut für Körper und Haut. Schwach bei Schrift im Bild und komplexen Szenen.",
      chroma:
        "Offene Gewichte, unzensiert nachtrainiert. Lange Prompts, große Stilbandbreite, explizite Inhalte inklusive.",
      qwenEdit:
        "Unzensierte Bildbearbeitung. Bild rein, Anweisung dazu: Outfit tauschen, Stil ändern, Szene umbauen.",
      fireRed:
        "Präzise Bearbeitung. Ändert genau das, was du beschreibst, und lässt den Rest des Bildes in Ruhe.",
      other:
        "Unzensiertes Bildmodell. Die Modellseite zeigt, wofür es am besten taugt.",
    },
    consent:
      "Unzensierte Modelle sind für Erwachsene. Beim ersten Mal bestätigst du, dass du mindestens 18 bist. Einmal. Danach entscheidest du, was du erstellst, kein Konzern.",
  },
  levels: {
    title: "Was die Filterstufen bei Bildern bedeuten",
    intro: "Jedes Bildmodell hat eine von drei Stufen.",
    mainstream:
      "Mainstream ({{mainstreamCount}} Modelle): OpenAI und Recraft. Strenge Filter. Stark bei Schrift und Design, unbrauchbar für alles, was eine Markensicherheitsabteilung beanstanden würde.",
    open: "Offen ({{openCount}} Modelle): FLUX, Seedream, Qwen, Grok Imagine, Wan und mehr. Lockerere Filter, gut für düstere Kunst und erwachsene Themen, aber nicht explizit.",
    uncensored:
      "Unzensiert ({{uncensoredCount}} Modelle): keine Zensurschicht von uns. Spezialisierte unzensierte Bildmodelle auf unserer Live-Modellseite, gebaut für explizite Bilder, wenn du diese Filterstufe wählst.",
    p1: "Die Stufe wählst du pro Bild, nicht pro Konto. Sauberes Produktfoto? Offenes Modell. Die Szene, die deine Geschichte wirklich braucht? Unzensiertes Modell. Gleiches Guthaben, gleicher Chat.",
  },
  table: {
    title: "Alle {{modelCount}} Bildmodelle im direkten Vergleich",
    intro:
      "Erst unzensiert, dann offen, dann Mainstream. Innerhalb jeder Stufe das günstigste zuerst. Preise inklusive unserer {{markup}} % Aufschlag. 1 Credit = {{creditValue}}.",
    colModel: "Modell",
    colFilter: "Filterstufe",
    colInput: "Eingabe",
    colCredits: "Credits / Bild",
    colPrice: "Preis / Bild",
    inputText: "Text",
    inputEdit: "Text oder Bild",
    perUnit: "{{perUnit}} Bilder für {{unit}}",
    footnote:
      "„Text oder Bild“ heißt: Das Modell nimmt ein Referenzbild an, für Bearbeitung, Bild zu Bild und konsistente Figuren. Der Preis gilt für die Standardgröße, einige Modelle verlangen für größere Formate mehr. Modelle mit Abrechnung pro Token statt pro Bild stehen in der vollständigen Modellliste.",
    allModels: "Alle Modelle mit vollständigen Daten ansehen",
  },
  picks: {
    title: "Der beste KI-Bildgenerator für jede Aufgabe",
    intro:
      "Kein Modell gewinnt alles. Sechs Aufgaben, die passenden Modelle und die harten Fakten dazu.",
    factLine:
      "{{credits}} Credits ({{price}}) · {{perUnit}} für {{unit}} · {{tier}} · {{input}}",
    uncensored: {
      title: "Unzensiert: explizit und tabu",
      body: "Aus Text, nichts verpixelt. Chroma für Bandbreite: Illustration, Malerei, Fantasy, lange detaillierte Prompts. Lustify für fotorealistische Körper. Beide gehören zu den günstigsten Modellen der Plattform.",
    },
    uncensoredEdit: {
      title: "Unzensiert: dein eigenes Bild bearbeiten",
      body: "Bild hochladen, Änderung beschreiben. Qwen Edit Uncensored ist das Modell, das ausdrücklich für explizite Ausgaben markiert ist. FireRed ist das präzisere. Bei schwierigen Änderungen beide probieren.",
    },
    cheap: {
      title: "Am günstigsten: Entwürfe und Masse",
      body: "Thumbnails, Moodboards, Prompt-Tests vor dem eigentlichen Rendern. {{cheapestName}} kostet {{cheapestCredits}} Credits, {{cheapestPerUnit}} Bilder für {{unit}}.",
    },
    quality: {
      title: "Höchste Detailtiefe: das finale Bild",
      body: "Wenn das Bild das Endprodukt ist. Schärfere Details, genauere Umsetzung des Prompts. Entwurf auf einem günstigen Modell, das finale Bild hier.",
    },
    text: {
      title: "Schrift im Bild: Poster, Logos, Werbung",
      body: "Die meisten Modelle verhunzen Buchstaben. Diese nicht. Recraft ist für Designarbeit gebaut. GPT Image hält dichte Layouts zusammen. Qwen Image 3 Pro ist die offene Variante. Alle sind gefiltert.",
    },
    references: {
      title: "Referenzbilder und konsistente Figuren",
      body: "Gleiches Gesicht, gleiches Produkt, Bild für Bild. Diese Modelle nehmen ein oder mehrere Referenzbilder an. Insgesamt akzeptieren {{editCount}} Modelle hier ein Bild als Eingabe.",
    },
  },
  chat: {
    title: "Bilder direkt im Chat erzeugen",
    intro:
      "Keine extra App. Frag in einem beliebigen Chat auf {{appName}}, und die KI ruft den Bildgenerator für dich auf.",
    steps: {
      ask: {
        title: "Beschreib das Bild",
        body: "Motiv, Stil, Licht, Bildausschnitt. In normalen Worten. Den Generierungs-Prompt schreibt die KI.",
      },
      model: {
        title: "Standardmodell nutzen oder eins nennen",
        body: "Die Bildeinstellung deines Skills wählt das Modell: {{defaultModel}}, solange du nichts änderst. Lieber ein anderes? Sag es einfach: „nimm FLUX.3“.",
      },
      edit: {
        title: "Bild anhängen und bearbeiten",
        body: "Bild in den Chat ziehen und sagen, was sich ändern soll. Dafür brauchst du ein Modell, das Bilder annimmt, etwa Qwen Edit Uncensored oder Seedream. Reine Textmodelle sehen dein Bild nicht.",
      },
      result: {
        title: "Ansehen, behalten",
        body: "Das Bild erscheint nach Sekunden im Chat und landet in deinem Speicher. Schreib weiter, um es zu verfeinern.",
      },
    },
    toolPage:
      "Volle Kontrolle? Auf der Seite des Bildgenerators stellst du Modell, Größe, Seitenverhältnis und Qualität direkt ein.",
    toolLink: "Bildgenerator öffnen",
    roleplayLink:
      "Figurenbilder für dein Rollenspiel: der Ratgeber zu unzensiertem KI-Rollenspiel",
  },
  pricing: {
    title: "Was ein KI-Bild hier kostet",
    intro: "Credits pro Bild. Ein Guthaben für alle Modelle.",
    perImage:
      "Jedes Modell hat einen Preis pro Bild: was der Anbieter uns berechnet, plus unser Aufschlag, aufgerundet auf ein Zehntel Credit. 1 Credit = {{creditValue}}.",
    range:
      "Aktuell am günstigsten: {{cheapestName}} für {{cheapestPrice}}. Günstigstes unzensiertes Modell: {{uncensoredName}} für {{uncensoredPrice}}. Am teuersten: {{priciestName}} für {{priciestPrice}}.",
    failed:
      "Abgebucht wird erst, wenn das Bild da ist. Fehlgeschlagener Auftrag oder Ablehnung beim Anbieter: Du zahlst nichts.",
    free: "Kostenlos: {{guestCredits}} Credits im Monat ohne Konto, {{freeCredits}} mit kostenlosem Konto, {{maxCredits}} mit Newsletter. Mit {{uncensoredName}} sind das {{freeUncensoredImages}} Bilder im Monat, gratis.",
    sub: "Monatstarife: vier Größen, ab {{subCredits}} Credits für {{subPrice}}.",
    pack: "Credit-Pakete: Aufstockung für Abonnenten, {{packCredits}} Credits für {{packPrice}}. Sie verfallen nie. Aktuell möglich: {{payment}}.",
    link: "Abos und Credit-Pakete ansehen",
  },
  limits: {
    title: "Die Grenzen, ehrlich",
    intro: "Kenn die Schwachstellen, bevor du Credits ausgibst.",
    textOnly:
      "Die beiden unzensierten Generatoren nehmen nur Text an. Um ein vorhandenes Bild unzensiert zu bearbeiten, wechselst du zu einem unzensierten Bearbeitungsmodell.",
    specialists:
      "Unzensierte Modelle sind Spezialisten. Für Typografie, Logos und saubere Produktfotos sind die offenen und Mainstream-Modelle besser.",
    upstream:
      "Offene und Mainstream-Modelle laufen hinter der Moderation ihrer Anbieter. Lehnt eins ab, kostet das nichts. Wechsel zu einem unzensierten Modell, statt den Prompt umzuformulieren.",
    video:
      "Bei Video sieht es anders aus. Jedes Videomodell hier stammt von einem großen Anbieter, mit dessen Filtern. Unzensiert endet beim Standbild.",
    law: "Unzensiert heißt kein Sicherheitsnetz. Was du erstellst und veröffentlichst, verantwortest du, und das Recht deines Landes gilt weiter. Sexuelle Darstellungen Minderjähriger sind überall strafbar. In vielen Ländern auch sexuelle Bilder realer Personen ohne deren Einwilligung.",
    callout:
      "Erwachsene entscheiden selbst, was sie sich ansehen. Wir liefern Werkzeuge und Fakten, keine Belehrung.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Gibt es einen KI-Bildgenerator ohne Einschränkungen?",
      a: "Ja. {{appName}} betreibt {{uncensoredCount}} unzensierte Bildmodelle auf unserer Live-Modellseite: Chroma und Lustify erzeugen Bilder aus Text, Qwen Edit Uncensored und FireRed bearbeiten deine eigenen Bilder. Du wählst die Filterstufe pro Bild; Mainstream-Modelle behalten ihre eigenen Filter. Eine einmalige 18+-Bestätigung schaltet die unzensierte Stufe frei.",
    },
    best: {
      q: "Welches unzensierte Bildmodell ist das beste?",
      a: "Kommt aufs Bild an. Chroma deckt die meisten Stile ab und kommt mit langen Prompts klar. Lustify ist für fotorealistische Körper gebaut. Zum Bearbeiten eigener Fotos Qwen Edit Uncensored, für präzise Änderungen FireRed. Am günstigsten ist gerade {{uncensoredName}} mit {{uncensoredPrice}} pro Bild.",
    },
    free: {
      q: "Gibt es einen kostenlosen KI-Bildgenerator ohne Zensur?",
      a: "Der Einstieg ist kostenlos. {{guestCredits}} Credits im Monat ohne Konto, {{freeCredits}} mit kostenlosem Konto, {{maxCredits}} mit Newsletter. {{uncensoredName}} kostet {{uncensoredCredits}} Credits pro Bild. Danach: ein Tarif, ab {{subPrice}} im Monat.",
    },
    cheapest: {
      q: "Welcher KI-Bildgenerator ist am günstigsten?",
      a: "Aktuell {{cheapestName}} mit {{cheapestCredits}} Credits ({{cheapestPrice}}) pro Bild. Alle {{modelCount}} Preise stehen in der Tabelle oben, live aus unserem Modellregister.",
    },
    edit: {
      q: "Kann ich ein Foto mit einem unzensierten Modell bearbeiten?",
      a: "Ja. Bild im Chat anhängen, Änderung beschreiben und Qwen Edit Uncensored oder FireRed nennen. Offene und Mainstream-Bearbeitungsmodelle wenden die Filter ihrer Anbieter an.",
    },
    consent: {
      q: "Warum muss ich bestätigen, dass ich 18 bin?",
      a: "Unzensierte Modelle können explizite Inhalte erzeugen. Du bestätigst einmal, dass du volljährig bist, fertig. Kein Ausweis-Upload, keine wiederholten Warnhinweise.",
    },
    watermark: {
      q: "Haben die Bilder ein Wasserzeichen?",
      a: "Nicht von uns. Kein Logo, keine Einblendung. Manche Anbieter betten selbst unsichtbare Herkunftsdaten ein, das kommt vom Anbieter.",
    },
    api: {
      q: "Kann ich Bilder über die API erzeugen?",
      a: "Ja. Die OpenAI-kompatible API bedient dieselben Bildmodelle über POST /v1/images/generations und POST /v1/images/edits, die unzensierten eingeschlossen, nach einer einmaligen 18+-Bestätigung. Jeder Kauf schaltet API-Schlüssel frei, Pläne ab {{subPrice}} im Monat.",
    },
    videoLink: "Unzensierter KI-Videogenerator? Alle Videomodelle im Vergleich",
    abliteratedLink: "Abliterierte Modelle online: direkt im Browser testen",
    noSignUpLink: "Unzensierter KI-Chat ohne Anmeldung: Gast-Credits",
    apiLink: "Unzensierte KI-API: OpenAI- und Anthropic-kompatibel",
    faqLink: "Unzensierte KI: Fragen und klare Antworten",
    chatLink: "Ratgeber zu allen unzensierten Chatmodellen",
  },
  partners: {
    body: "Du betreibst einen Kanal oder eine Community rund um KI-Kunst? Das Partnerprogramm von {{appName}} zahlt dir einen wiederkehrenden Anteil an jeder vermittelten Zahlung.",
    link: "Zum Partnerprogramm",
  },
  cta: {
    title: "Modell wählen. Bild erzeugen.",
    subtitle:
      "{{guestCredits}} kostenlose Credits im Monat, ohne Konto. Unzensiert, offen oder Mainstream, pro Bild.",
    generate: "Bild erzeugen",
    models: "Alle Modelle ansehen",
  },
};
