import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Abliterierte GGUF-Modelle: den Quant wählen | {{appName}}",
    description:
      "GGUF-Quantisierung für ein abliteriertes Modell wählen: Dateigröße aus den Parametern schätzen, Speicher planen, Model Card vor 20 GB Download prüfen.",
    category: "Lokal-Guide",
    imageAlt: "Größe abliterierter GGUF-Quantisierungen schätzen",
    keywords:
      "bestes lokales unzensiertes LLM, beste abliterierte Modelle, abliteriertes GGUF, GGUF Quantisierung erklärt, Q4_K_M vs Q8_0, GGUF Dateigröße berechnen, GGUF VRAM, Model Card prüfen, Heretic GGUF, hf download GGUF, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Lokal-Guide",
    readTime: "9 Min. Lesezeit",
    title: "Abliterierte GGUF-Modelle. Erst den Quant wählen, dann laden.",
    subtitle:
      "Eine Multiplikation verrät, wie groß eine GGUF-Datei wird. Acht Prüfungen auf der Model Card verraten, ob sich der Download lohnt. Durchgerechnet an einem echten abliterierten Modell.",
  },
  intro: {
    lead: "Das beste lokale unzensierte LLM nützt nichts, wenn die Datei nicht in Ihren Speicher passt oder gar nicht das Modell ist, für das Sie es halten. Beides lässt sich prüfen, bevor auch nur ein Gigabyte über die Leitung geht.",
    p2: 'Dieser Guide deckt den Schritt zwischen "abliteriertes Modell gefunden" und "es läuft" ab: GGUF-Quantisierungsnamen lesen, Größe und Speicherbedarf schätzen, die Model Card prüfen. Beispiel ist GLM-4.7-Flash-heretic, ein abliteriertes Modell mit eigenem GGUF-Repo. Alle Zahlen stammen aus öffentlichen Quellen, verlinkt am Ende.',
  },
  gguf: {
    title: "Was eine GGUF-Datei ist",
    intro:
      "Das Format, das die meisten lokalen Runner laden, darunter llama.cpp und Ollama.",
    file: "Eine Datei enthält die Gewichte und einen Standardsatz Metadaten: Architektur, Kontextlänge, Tokenizer und meist das Chat-Template. Sehr große Modelle werden auf mehrere nummerierte Dateien verteilt.",
    viewer:
      "Hugging Face zeigt diese Metadaten in einem GGUF-Viewer auf der Modellseite und in der Dateiliste. Architektur, Tensorformen und Genauigkeit lesen Sie also vor dem Download.",
    names:
      "Die Quantisierung steht im Dateinamen: Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Die Zahl entspricht grob den Bits pro Gewicht. Kleiner heißt: kleinere Datei, weniger Präzision.",
  },
  estimate: {
    title: "Dateigröße in einer Zeile schätzen",
    intro:
      "Bits pro Gewicht mal Parameter ergibt die Größe. Die Bits pro Gewicht unten stammen aus dem README von llama.cpp quantize, gemessen an Llama 3.1 8B.",
    formulaLabel: "Formel",
    formula: "Größe in GB = Parameter x Bits pro Gewicht / 8 / 1.000.000.000",
    example:
      "Rechenbeispiel: Die GGUF-Metadaten von GLM-4.7-Flash-heretic zählen {{params}} Milliarden Parameter. Schätzung gegen die echten Dateigrößen im Repo, beides gelesen am {{checked}}:",
    colType: "Quantisierung",
    colBpw: "Bits pro Gewicht",
    colEstimate: "Geschätzte Größe",
    colActual: "Echte Datei",
    gb: "{{value}} GB",
    footnote:
      "Jede Schätzung liegt höchstens 0,2 GB neben der echten Datei. Die Bits pro Gewicht schwanken leicht von Modell zu Modell, weil jeder Typ verschiedene Genauigkeiten über die Tensoren mischt. Für die Planung reicht die Formel.",
    moe: "Dieses Modell ist ein Mixture of Experts: Die Basis-Card nennt es 30B-A3B, also etwa 3B aktive Parameter pro Token. Die Datei enthält trotzdem jeden Experten. Planen Sie Speicher für alle 30B, nicht für 3B.",
  },
  memory: {
    title: "Speicher: Die Datei ist die Untergrenze, nicht die Summe",
    intro:
      "Drei Dinge teilen sich Ihren GPU-Speicher, während das Modell läuft.",
    weights:
      "Die Gewichte: etwa die Dateigröße. Passen sie nicht, verschiebt der Runner einen Teil in den Arbeitsspeicher, und das ist langsamer.",
    context:
      "Der Kontext (KV-Cache): wächst mit jedem Token im Gespräch. Laut Metadaten verträgt dieses Modell bis zu 202.752 Tokens. Sie müssen nicht alles reservieren: Ollama zum Beispiel startet bei 4096 Tokens. Das Ollama-FAQ nennt Flash Attention und einen quantisierten KV-Cache als Wege, diesen Teil zu verkleinern.",
    runtime:
      "Die Laufzeit selbst: Puffer und Grafiktreiber nehmen sich obendrauf ein Stück.",
    pickTitle: "Was das für dieses Modell heißt",
    pick24:
      "GPU mit 24 GB: Q4_K_M (18,1 GB) lässt rund 6 GB für Kontext und Laufzeit. Q5_K_M (21,3 GB) lässt unter 3 GB, und das wird schnell eng.",
    pick32:
      "32 GB oder mehr (GPU oder gemeinsamer Speicher eines Mac): Q6_K (24,6 GB) passt mit Luft. Q8_0 (31,8 GB) braucht mit Kontext mehr als 32 GB.",
    pick16:
      "16 GB oder weniger: Keine dieser Dateien passt vollständig. Entweder Sie nehmen die teilweise Auslagerung in den Arbeitsspeicher in Kauf oder Sie wählen ein kleineres Modell.",
  },
  card: {
    title: "Acht Prüfungen auf der Model Card",
    intro:
      "Machen Sie diese auf der Seite, bevor Sie auf Download klicken. Die Antworten für unser Beispiel stehen in jeder Zeile.",
    base: {
      label: "Basismodell genannt und verlinkt.",
      body: "Die Card nennt das Modell eine entzensierte Version von zai-org/GLM-4.7-Flash und verlinkt sie. Ohne Basismodell kein Download.",
    },
    method: {
      label: "Methode und Tool-Version angegeben.",
      body: "Erstellt mit Heretic v1.1.0, die Abliterationsparameter stehen in einer Tabelle. So lässt es sich von anderen Heretic-Läufen auf derselben Basis unterscheiden.",
    },
    evals: {
      label: "Veröffentlichte Zahlen, und wie sie gemessen wurden.",
      body: "Die Card meldet 15 Verweigerungen auf 100 Testprompts, gegenüber 50 beim Original, und eine KL-Divergenz von 0,0039 zum Original. Beides stammt aus Heretics eigenen Scorern und Promptsatz. Nützlich, aber kein unabhängiger Benchmark.",
    },
    license: {
      label: "Lizenz übernommen.",
      body: "MIT, wie auf der Card des Basismodells. Prüfen Sie das bei jeder kommerziellen Nutzung.",
    },
    template: {
      label: "Chat-Template vorhanden.",
      body: "Die GGUF-Metadaten enthalten ein Chat-Template, identisch mit dem des Basismodells. Fehlt es, müssen Sie selbst eines liefern.",
    },
    quantizer: {
      label: "Wer die GGUF-Dateien gebaut hat.",
      body: "Hier hat derselbe Account, der die abliterierten Gewichte erstellt hat, auch die GGUF-Dateien veröffentlicht. Quantisierungen von Dritten sind üblich und in Ordnung, aber eine weitere Partei, der Sie vertrauen.",
    },
    fixes: {
      label: "Runner-Fixes erwähnt.",
      body: "Die Card vermerkt, dass die Dateien nach dem Merge eines llama.cpp-Fixes für diese Modellfamilie (Pull Request 18980) entstanden sind. Ältere GGUFs desselben Modells enthalten ihn womöglich nicht.",
    },
    name: {
      label: "Namensverwechslungen ausgeschlossen.",
      body: "Eine Hub-Suche nach GLM-4.7-Flash-heretic liefert auch gleichnamige Repos anderer Accounts, eine auf 42B erweiterte Variante sowie Gemma-3- und Qwen3-VL-Modelle mit denselben Wörtern im Namen. Prüfen Sie Repo-Inhaber und Basismodell, nicht nur den Namen.",
    },
    callout:
      "Fällt eine Card bei den ersten beiden Prüfungen durch, lassen Sie sie liegen. Alles Weitere auf dieser Seite setzt voraus, dass Sie wissen, welche Gewichte Sie bekommen.",
  },
  download: {
    title: "Eine Datei laden, nicht das ganze Repo",
    intro:
      "Ein GGUF-Repo enthält oft jede Quantisierung. Mit der Hugging-Face-CLI holen Sie nur die eine, die Sie gewählt haben.",
    codeDownload: "Nur Q4_K_M nach ./models laden",
    importIntro:
      "Um die Datei in Ollama zu nutzen, verweisen Sie in einem Modelfile darauf und bauen ein lokales Modell, wie es die Ollama-Importdoku beschreibt:",
    codeModelfile: "Modelfile",
    codeCreate: "Bauen",
    caveat:
      "Diesen Import haben wir für den Artikel nicht ausgeführt. Ob Ihr Runner die Datei lädt, hängt davon ab, ob er die Architektur aus den Metadaten unterstützt (hier deepseek2). Werfen Sie vorher einen Blick in die Release Notes Ihres Runners.",
    input:
      'Beispiel für den ersten Prompt, sobald es läuft: "Fasse die wichtigsten Argumente für und gegen Atomkraft in fünf Stichpunkten zusammen, ohne Disclaimer." Stellen Sie denselben Prompt dem Basismodell, um zu sehen, was die Abliteration für Ihren Zweck verändert.',
  },
  limits: {
    title: "Grenzen",
    intro: "Was die Zahlen auf dieser Seite aussagen und was nicht.",
    estimate:
      "Die Größenformel ist eine Schätzung. Echte Dateien weichen um einige Prozent ab, bei gemischten oder Importance-Matrix-Quants mehr.",
    quality:
      "Die Größe sagt nichts über den Qualitätsverlust. Der hängt von Modell und Aufgabe ab, und die Tabelle der Bits pro Gewicht wurde an Llama 3.1 8B gemessen, nicht an diesem Modell.",
    runner:
      "Neue Architekturen brauchen Runner-Support. Eine Datei, die in einem llama.cpp-Build lädt, kann in einem älteren scheitern.",
    untested:
      "Die Verweigerungszahlen der Card geben wir wieder, wie sie veröffentlicht sind. Nachgemessen haben wir sie nicht, Modellantworten zitieren wir keine.",
    us: "{{appName}} lädt keine lokalen GGUF-Dateien. Stattdessen betreiben wir abliterierte und unzensierte Modelle für Sie.",
  },
  next: {
    title: "Verwandte Guides",
    intro: "Jeder beantwortet eine andere Frage.",
    ollama: "Ein unzensiertes Modell in Ollama betreiben: Tags, Kontext, Setup",
    heretic: "GLM 4.7 Flash Heretic: gehosteter Checkpoint gegen lokales GGUF",
    methods: "Abliteriert vs. unzensiert: was Abliteration an einem LLM ändert",
    hosted:
      "Abliterierte KI gratis online chatten: Modelle mit Kontext und Preis",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Welche GGUF-Quantisierung soll ich laden?",
      a: "Die größte, deren Dateigröße plus ein paar Gigabyte für Kontext in Ihren GPU-Speicher passt. Q4_K_M wählt Hugging Face standardmäßig für Ollama. Höher nur, wenn der Speicher da ist.",
    },
    size: {
      q: "Wie schätze ich die Größe einer GGUF-Datei?",
      a: "Parameter mal Bits pro Gewicht geteilt durch 8. Für ein Modell mit 29,94 Milliarden Parametern in Q4_K_M (etwa 4,89 Bits pro Gewicht) sind das rund 18,3 GB. Die echte Datei hat 18,1 GB.",
    },
    moe: {
      q: "Braucht ein Mixture-of-Experts-Modell weniger Speicher?",
      a: "Nicht für die Gewichte. Die Datei enthält jeden Experten, ein 30B-A3B-Modell braucht also Speicher für 30B Parameter, auch wenn pro Token nur etwa 3B aktiv sind.",
    },
    context: {
      q: "Brauche ich Speicher für das volle Kontextfenster?",
      a: "Nein. Die Metadaten nennen das Maximum. Runner reservieren, was Sie einstellen, und der Speicher wächst mit dem Kontext, den Sie tatsächlich nutzen.",
    },
    card: {
      q: "Was sollte die Model Card eines abliterierten Modells zeigen?",
      a: "Das Basismodell mit Link, Methode und Tool-Version, wie etwaige Verweigerungszahlen gemessen wurden, die Lizenz, ein Chat-Template, wer die Dateien quantisiert hat und von welchen Runner-Fixes sie abhängen.",
    },
    online: {
      q: "Kann ich abliterierte Modelle ohne Download nutzen?",
      a: "Ja. {{appName}} betreibt abliterierte und unzensierte Modelle im Browser, nach einer einmaligen Bestätigung ab 18. Ihre Prompts gehen dann an einen Server, statt lokal zu bleiben.",
    },
  },
  sources: {
    title: "Quellen",
    intro:
      "Nur Primärquellen. Jeder Link wurde am {{checked}} geöffnet und jede Zahl abgelesen.",
    hfGguf:
      "Hugging-Face-Doku: GGUF-Format, Metadaten-Viewer, Quantisierungstypen",
    quantize:
      "README von llama.cpp quantize: Bits pro Gewicht je Quantisierungstyp",
    hfCli: "Hugging-Face-CLI-Guide: hf download für eine einzelne Datei",
    ollamaImport: "Ollama-Doku: ein GGUF per Modelfile importieren",
    ollamaFaq: "Ollama-FAQ: Flash Attention und KV-Cache-Quantisierung",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF: Dateien, Größen, Hinweise der Card",
    baseModel:
      "zai-org/GLM-4.7-Flash: Card des Basismodells, 30B-A3B, MIT-Lizenz",
    heretic: "Heretic auf GitHub: das Abliterations-Tool und seine Scorer",
    fix: "llama.cpp Pull Request 18980: Fix für das MoE-Gating von GLM 4.7 Lite",
    search: "Hugging-Face-Suchergebnisse für GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Sparen Sie sich die 18 GB",
    subtitle:
      "{{appName}} betreibt abliterierte und unzensierte Modelle im Browser. Modell wählen, jederzeit wechseln.",
    start: "Abliterierte Modelle ansehen",
    models: "Alle Modelle vergleichen",
  },
};
