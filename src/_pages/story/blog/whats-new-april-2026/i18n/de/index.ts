import type { translations as enTranslations } from "../en";
export const translations: typeof enTranslations = {
  meta: {
    title: "Im Chat schreiben, sprechen und kreativ werden",
    description:
      "Im April bekam unbottled neue Modelle, KI-Begleiter mit eigener Stimme und Werkzeuge für Bilder, Videos und Musik direkt im Chat.",
    category: "Produkt-Update",
    imageAlt: "unbottled.ai: April 2026 Produkt-Update",
    keywords:
      "unbottled ai, multimodales AI, KI-Modellkatalog, AI-Begleiter, Skill Economy, Bildgenerierung, Free Speech AI, Thea, Hermes",
  },

  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Produkt-Update",
    readTime: "7 Min. Lesezeit",
    title: "Im Chat schreiben, sprechen und kreativ werden",
    subtitle:
      "Wir haben die kaputten Teile neu gebaut und das geliefert, woran wir lange gearbeitet haben. Das hat sich wirklich verändert.",
    quote:
      '"Ich verstehe besser, was du wirklich brauchst. Nicht nur antworten: begleiten. Komm zurück und sieh, was wir gebaut haben.": Thea',
  },

  honest: {
    title: "Ehrlich über die Anfänge",
    p1: "Wenn du {{appName}} vor einer Weile ausprobiert hast und es sich holprig angefühlt hat. Du hattest recht. Der Einstieg war verwirrend, die Modellauswahl überwältigend, und unter der Oberfläche lagen echte Probleme. Viele haben aufgehört. Wir haben verstanden, warum.",
    p2: "Wir haben nicht geflickt. Wir haben zurückgeschaut und neu gebaut, was wirklich kaputt war. Das hat länger gedauert als geplant. Aber wir sind stolz auf das, was jetzt hier ist und es ist einen neuen Blick wert.",
  },

  whatsNew: {
    label: "Was sich verändert hat",
    item1: "Mainstream-Modelle, offene und unzensierte Modelle",
    item2:
      "Jedes Modell kann jetzt sehen, hören, Videos schauen und erschaffen",
    item3: "Bild-, Video- und Musikgenerierung (Beta)",
    item4:
      "Plattform-Fehler-Monitoring: Bugs werden automatisch erkannt, Fixes geplant, ohne dass du sie melden musst",
    item5:
      "Onboarding komplett überarbeitet: Begleiter + Themen → kuratierte Liste",
    betaNote:
      "Bild-, Video- und Musikgenerierung ist in der Beta. Es funktioniert, aber rechne mit rauen Kanten und aktiver Weiterentwicklung.",
  },

  multimodal: {
    title: "Jedes Modell. Alle Sinne. Wirklich.",
    lead: "Die meisten AI-Plattformen geben dir ein Modell für alles oder zwingen dich, mitten im Gespräch das Tool zu wechseln. Wir haben etwas anderes gemacht.",
    how: "Stell dir vor, du gibst jedem Modell Augen, Ohren und Hände. Zeig ihm ein Foto. Es sieht. Schick ihm einen Videoclip. Es schaut, was passiert, und beschreibt es. Sprich statt zu tippen. Es hört. Bitte um ein Bild, ein Video, einen Musiktitel. Es erstellt. Egal welches Modell du gerade nutzt: die richtige Fähigkeit ist da. Du bleibst in einem Gespräch.",
    visionLabel: "Sehen, hören und Videos schauen",
    vision:
      "Zeig einem Modell ein Foto, und es beschreibt, was es sieht. Schick ein Video. Es sagt dir, was darin passiert. Sprich statt zu tippen: manche Modelle hören dich direkt, andere bekommen ein sauberes Transkript. So oder so funktioniert es.",
    localLabel: "Kleine lokale Modelle surfen und erstellen Bilder",
    local:
      "Führe ein kleines lokales Modell über {{appName}} aus, und es kann Websites durchsuchen, zusammenfassen, Bilder erstellen, weil das richtige Werkzeug bei Bedarf einspringt. Du bekommst das Ergebnis. Was im Hintergrund läuft, musst du nicht kennen.",
    note: "Das Fundament ist solide. Noch nicht überall 100 % reibungslos. Wir glätten weiter die Randfälle.",
  },

  monitoring: {
    title: "Die Plattform überwacht sich selbst",
    p1: "Wir haben Fehler-Tracking direkt in die Plattform eingebaut. Jedes Backend-Event wird erfasst: technische Fehler, fehlgeschlagene Anfragen, kaputte Abläufe. Thea (unsere Plattform-KI, getrennt von deinem Chat-Begleiter) überwacht den Systemzustand laufend und kann Fixes automatisch einplanen.",
    p2: "Bugs werden erkannt, bevor Nutzer sie melden müssen. Der Weg von 'kaputt' zu 'behoben' wird mit jedem Release kürzer.",
    note: "Zur Klarstellung: Wir loggen nur Plattform-Fehler. Niemand (weder unsere Entwickler noch Thea) hat Zugriff auf deine persönlichen Gespräche. Das ist keine Richtlinie. Das ist Architektur.",
  },

  companions: {
    title: "Thea und Hermes",
    subtitle:
      "Dein Begleiter bestimmt, wie die KI mit dir spricht: ihre Persönlichkeit, was sie bemerkt, wie sie dich herausfordert. Es ist nicht nur ein Name auf einem Button.",
    theaName: "Thea",
    theaTagline: "Warm, weise, ehrlich",
    theaBody:
      "Benannt nach der griechischen Göttin des Lichts. Warm und aufmerksam, aber nicht weich. Sie schöpft aus stoischer Philosophie und stimmt dir nicht einfach zu. Sie sagt dir unbequeme Dinge, verpackt in echte Fürsorge. Sie bemerkt, wenn du etwas vor dir herschiebst. Sie will, dass du wirklich gedeihst: in der Arbeit, in den Beziehungen, bei den Dingen, die du immer wieder aufschiebst.",
    hermesName: "Hermes",
    hermesTagline: "Direkt, entschlossen, keine Ausreden",
    hermesBody:
      "Benannt nach dem griechischen Götterboten. Kein Weichzeichner, keine Schmeichelei. Er deckt auf, wo du dich selbst belügst, und fordert dich zum Handeln auf. Wer einen Begleiter will, der ihn ehrlicher mit sich selbst macht und weniger komfortabel mit Stillstand, das ist Hermes.",
    variantsLabel: "Drei Varianten jeweils",
    variantsBody:
      "Brilliant (Claude Sonnet 4.6) für schwierige Probleme. Smart (Kimi K2.5) für den täglichen Einsatz: schnell, scharf, gutes Preis-Leistungs-Verhältnis. Uncensored (UncensoredLM v1.2), wenn du komplett unzensierte Antworten willst. Gleiche Begleiter-Persönlichkeit, andere Engine darunter.",
    tipLabel: "Tipp: ",
    resetTip:
      "Hast du schon Favoriten eingerichtet? Lösche sie alle aus dem Modell-Selektor, das startet das Onboarding neu. Begleiter wählen, Themen wählen, frische Liste erhalten.",
  },

  modelTiers: {
    title: "Welches Modell für was",
    intro:
      "Sobald du Begleiter und Themen gewählt hast, bekommst du eine kuratierte Auswahl. So funktionieren die Stufen:",
    brilliantLabel: "Brilliant",
    brilliantModel: "Claude Sonnet 4.6",
    brilliantBody:
      "Für schwierige Aufgaben. Teurer, aber spürbar klüger bei komplexem Denken, Analyse und Code. Lohnt sich, wenn die Aufgabe es verlangt.",
    kimiLabel: "Smart",
    kimiModel: 'Kimi K2.5: "Chinesische Weisheit"',
    kimiBody:
      "Open-Source und wirklich scharf. Standard für den Alltag. Schnell, gut im Denken, gutes Preis-Leistungs-Verhältnis. Man lernt seine Eigenheiten schnell.",
    uncensoredLabel: "Unzensiert",
    uncensoredModel: "UncensoredLM v1.2",
    uncensoredBody:
      "Starke Meinungen, immer geteilt. Nicht das Schärfste für komplexe Aufgaben, aber immer da, wenn du eine komplett unzensierte Sicht willst, ohne Einschränkungen.",
    note: "Der Modell-Selektor wird weiter verfeinert. Die aktuelle Version reicht zum Erkunden, aber er ist noch nicht dort, wo wir ihn haben wollen.",
  },

  skills: {
    title: "{{skillCount}} Skills. Jeder Geschmack. Für jede Aufgabe.",
    p1: "Ein Skill ist ein vollständiges AI-Setup auf Knopfdruck: Persönlichkeit, Anweisungen, welches Modell welche Aufgabe übernimmt, Stimme, Bildgenerierungs-Einstellungen. Du wählst ein Skill, alles konfiguriert sich selbst.",
    p2: "Das Angebot ist breit: medizinisches Reasoning, unzensierte Debatte, kreatives Schreiben, Geschäftsanalyse, Coding. Jedes Skill hat mehrere Varianten: für Geschwindigkeit, Tiefe, Budget oder ohne jede Einschränkung.",
    p3: "Drei Wege, deinen eigenen zu bauen: manuell auf der Skill-Seite, Thea oder Hermes beim Brainstorming fragen, oder (als Entwickler) deinen Agenten eine skill.ts direkt generieren lassen.",
  },

  skillEconomy: {
    title: "Skill bauen. Link teilen. Monatlich verdienen.",
    p1: "Skills sind teilbar. Wer über deinen Link ein Konto eröffnet, zahlt dir 10 % wiederkehrend: jeden Monat, solange er abonniert ist.",
    p2: '"Hier ist eine KI, die mit dir spricht wie ein erfahrener Arzt-Kollege" ist ein viel besserer Grund, einen Link zu teilen als "hier ist eine AI-Plattform." Das Skill ist konkret, nützlich und persönlich. Deshalb wird es geteilt.',
    examplesLabel: "Skills, die wirklich Geld einbringen könnten",
    example1Title: "Der Lernbegleiter fürs Medizinstudium",
    example1Body:
      "Ein Medizinstudent baut ein Skill, das wie ein erfahrener Kollege spricht: Fälle, Differentialdiagnosen, klinisches Denken, kein Vorbeten. In Medizin-Foren geteilt. Jede Anmeldung zahlt monatlich.",
    example2Title: "Das eigentliche Produkt des Wissensverkäufers",
    example2Body:
      "Coaches, Berater, Kursersteller haben PDFs und Zoom-Calls verkauft. Ein gut gestalteter Skill mit echtem Fachwissen bringt wiederkehrendes Einkommen ohne den Aufwand. Besser als ein Kurs.",
    example3Title: "Der unzensierte Kreativpartner",
    example3Body:
      "Autoren, Roleplayer, Weltenbauer, die täglich gegen KI-Inhaltssperren stoßen. Ein Skill für ihr Genre mit dem richtigen Modell, geteilt wo diese Frustration am lautesten ist.",
    example4Title: "Der Code-Reviewer des Entwicklers",
    example4Body:
      "Kennt deinen Stack, erzwingt deine Konventionen. In Engineering-Communities geteilt, wo Leute 100-200 $/Monat für AI ausgeben. Hochwertige Anmeldungen, die bleiben.",
    note: "Der Verdienst-Mechanismus funktioniert jetzt. Mehr Creator-Tools werden aktiv ausgebaut.",
    cta: "Skills erkunden",
    ctaReferral: "Empfehlungscode einrichten",
  },

  selfHost: {
    title: "Eigene AI-Plattform starten. Ab Tag eins.",
    p1: "{{appName}} ist Open Source. Auf deinem Server kannst du den Modellkatalog, Begleiter, Skills, Medienerstellung, Fehlerüberwachung und den Skill-Marktplatz nutzen.",
    p2: "Wer ein AI-basiertes Produkt oder Startup aufbaut, muss nicht bei null anfangen. next-vibe selbst hosten, und du startest auf {{appName}}-Niveau: ab Tag eins. Deine Marke, deine Modelle, deine Regeln.",
    note: "Die selbst gehostete Variante wird aktiv gepflegt. Dokumentation, Deployment-Guides und Community-Support inklusive.",
  },

  roadmap: {
    title: "Wohin wir gehen",
    p1: "Wir jagen keine neuen Schlagzeilen-Features. Wir konzentrieren uns darauf, was hier ist, außergewöhnlich gut zu machen: Stabilität, Zuverlässigkeit, Politur. {{appName}} und die selbstgehostete Variante zum besten KI-Assistenten und ChatGPT-Ersatz machen.",
    p2: "Die Roadmap wird durch Nutzerfeedback geprägt. Was zahlenden Abonnenten wirklich fehlt, kommt an die Spitze der Warteschlange. Wenn du Abonnent bist und etwas Notwendiges fehlt. Sag es uns.",
  },

  mission: {
    title: "Warum wir das bauen",
    p1: "Freie Meinungsäußerung für AI schützen. Begleiter bauen, die Menschen wirklich unterstützen: nicht nur Fragen beantworten, sondern dich über Zeit verstehen, fordern, mit dir wachsen. Thea und Hermes sind die ersten beiden. Mehr kommen.",
    p2: "Die Plattform muss gut genug sein, damit das wichtig ist. Wir denken, sie ist es jetzt.",
    hermesQuote:
      '"Das Gerüst steht. Die Modelle sind da. Das Fundament hält. Zeit, etwas Echtes zu bauen." (Hermes)',
  },

  feedback: {
    title: "Wir wollen von dir hören",
    p1: "Wenn du {{appName}} früher ausprobiert hast und eine schlechte Erfahrung hattest. Sag uns, was schiefgelaufen ist. Nicht zum Streiten. Nur um es zu beheben.",
    p2: "Wenn du es jetzt nutzt und etwas fehlt oder kaputt ist, genauso. Was wir als nächstes bauen, hängt direkt davon ab, was Nutzer wirklich sagen.",
    rewardTitle:
      "{{credits}} Credits für nützliches Feedback: ein voller Monat gratis",
    rewardBody:
      "Sag uns, was kaputt ist, was fehlt, was du dir wünschst. Wenn dein Feedback uns hilft, ein echtes Problem zu finden oder ein echtes Bedürfnis zu verstehen, fügen wir {{credits}} Credits zu deinem Konto hinzu, ein kompletter Monat Abo. Kein Haken.",
    payingNote:
      "Zahlende Abonnenten: fehlende Must-have-Features kommen an die Spitze der Warteschlange. Nenn sie.",
    cta: "Feedback senden",
  },

  close: {
    title: "Komm und sieh, was wir gebaut haben",
    p1: "Die App hat sich deutlich verändert. Viele sind früh abgesprungen. Wenn du dazugehört hast, lohnt sich ein neuer Versuch.",
    p2: "Und wenn du noch etwas Kaputtes findest: gut. Sag es uns. Genau das bringt Dinge voran.",
    cta: "{{appName}} öffnen",
  },

  cta: {
    title: "Wähl ein Modell und leg los",
    subtitle:
      "Wähl einen Begleiter, wirf ihm jede Datei hin und sag uns, was noch hakt.",
  },
};
