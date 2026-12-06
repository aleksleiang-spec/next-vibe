import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic online: der Checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: welche Gewichte hinter dem Namen stecken, was die Card belegt, gehostetes fp8 gegen lokales GGUF und das Chat-Format.",
    category: "Modell-Guide",
    imageAlt: "GLM 4.7 Flash Heretic: Basismodell, Heretic-Gewichte und GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash unzensiert, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, Heretic Abliteration, glm 4.7 flash Chat-Template, glm 4.7 flash Promptformat, {{appName}}",
  },
  hero: {
    backToBlog: "Zurück zum Blog",
    category: "Modell-Guide",
    readTime: "8 Min. Lesezeit",
    title: "GLM 4.7 Flash Heretic online. Wissen, welcher Checkpoint läuft.",
    subtitle:
      "Ein Name, mehrere verschiedene Modelle auf Hugging Face. Hier stehen die genaue Kette der Gewichte, was über sie dokumentiert ist, worin sich die gehostete Version von einer lokalen Datei unterscheidet, und das Promptformat.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic ist eine unzensierte, abliterierte Version von GLM-4.7-Flash von Z.ai. Wer auf Hugging Face nach dem Namen sucht, bekommt eine lange Liste gleichnamiger Repos. Nur manche davon sind das Modell, das ein Hosting-Anbieter tatsächlich betreibt.",
    p2: "Dieser Guide legt den Checkpoint fest, trennt das, was die Card belegt, von dem, was niemand gemessen hat, und zeigt das Chat-Format an einem harmlosen Beispiel. Jede Angabe verweist am Seitenende auf eine Primärquelle.",
  },
  checkpoint: {
    title: "Der genaue Checkpoint",
    intro:
      "Drei Repos bilden die Kette. Die Daten sind die Erstellungsdaten auf Hugging Face, geprüft am {{checked}}.",
    colStep: "Stufe",
    colRepo: "Repo",
    colCreated: "Erstellt",
    colWhat: "Was es ist",
    base: {
      step: "Basis",
      what: "Das Original von Z.ai. Die Card nennt es ein 30B-A3B-Mixture-of-Experts-Modell, MIT-Lizenz.",
    },
    heretic: {
      step: "Heretic-Gewichte",
      what: "Die abliterierte Version, erstellt mit Heretic v1.1.0. BF16-Safetensors.",
    },
    gguf: {
      step: "GGUF-Dateien",
      what: "Dieselben Gewichte als GGUF vom selben Account: Q4_K_M bis BF16.",
    },
    params:
      "Ein Detail am Rande: Hugging Face zählt 31,22 Milliarden Parameter für das Basis-Repo und 29,94 Milliarden für das Heretic-Repo. Die Card erklärt die Differenz nicht. Wenn exakte Gleichheit mit der Basis für Sie wichtig ist, fragen Sie den Autor, bevor Sie sich darauf verlassen.",
    lookalikesTitle: "Namen, die gleich aussehen, aber etwas anderes sind",
    lookalikes: {
      sameName:
        "Weitere Repos namens GLM-4.7-Flash-heretic unter anderen Accounts. Gleicher Name, womöglich andere Abliterationsparameter. Prüfen Sie die Parametertabelle jeder Card.",
      expanded:
        'Eine "Grande"-Variante, gelistet als 42B-A3B. Ein anderes, größeres Modell eines anderen Autors.',
      distill:
        'Gemma-3- und Qwen3-VL-Modelle mit "GLM-4.7-Flash-Heretic" im Namen. Ganz andere Basismodelle, markiert als Destillate von GLM 4.7 Flash.',
    },
    callout:
      "Verlässlich ist das Repo, nicht der Name: Olafangensan/GLM-4.7-Flash-heretic. Ein Hosting-Anbieter, der seine Quelle nennt, verweist auf dieses Repo, oder er betreibt etwas anderes.",
  },
  online: {
    title: 'Was "online" bei diesem Modell bedeutet',
    intro:
      "Venice führt das Modell in seiner öffentlichen Modell-API und nennt die Quelle. Abgelesen aus dieser API am {{checked}}:",
    veniceId:
      "Modell-ID olafangensan-glm-4.7-flash-heretic, als Quelle angegeben: huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. Das ist der Checkpoint oben.",
    venicePrecision:
      "Quantisierung laut Liste: fp8. Das gehostete Modell läuft mit 8-Bit-Gleitkomma, nicht im BF16 des Repos und nicht im Q4_K_M, das eine Heim-GPU laden würde.",
    veniceContext: "Kontext: 200.000 Tokens, bis zu 24.000 Tokens pro Antwort.",
    veniceReasoning:
      "Reasoning wird unterstützt, mit den Stufen none, low, medium und high. Standard: low.",
    oursTitle: "Auf {{appName}}",
    oursName:
      "Gelistet als {{name}}, in unserem Katalog als abliteriert markiert.",
    oursContext: "Kontextfenster in unserem Register: {{tokens}} Tokens.",
    oursProviders: "Routen: {{providers}}.",
    oursLegacy:
      "Als Legacy markiert: Es läuft weiter, gehört aber nicht mehr zu unseren aktuellen Empfehlungen.",
    oursLegacySuccessor:
      "Als Legacy markiert: Es läuft weiter, unsere aktuelle Empfehlung in dieser Linie ist aber {{successor}}.",
    oursCurrent: "Ein aktuelles Modell in unserem Katalog.",
    unavailable:
      "Dieses Modell ist auf dieser {{appName}}-Instanz gerade nicht verfügbar.",
    modelLink: "{{name}}: Kontext, Preis pro Nachricht und Anbieter",
    compareLink: "{{name}} und {{successor}} im direkten Vergleich",
  },
  documented: {
    title: "Was dokumentiert ist und was nicht",
    intro: "Der Unterschied zwischen einer Angabe mit Quelle und einer ohne.",
    yesTitle: "Auf der Model Card dokumentiert",
    yes: {
      base: "Das Basismodell: zai-org/GLM-4.7-Flash, verlinkt.",
      tool: "Tool und Version: Heretic v1.1.0, ein Open-Source-Werkzeug zur Abliteration. Das GitHub-Repo ist inzwischen archiviert.",
      params:
        "Die Abliterationsparameter in einer Tabelle, damit sich ein anderer Lauf vergleichen lässt.",
      evals:
        "Verweigerungen: 15 von 100 Testprompts, gegenüber 50 beim Original. KL-Divergenz zum Original: 0,0039. Beides gemessen mit Heretics eigenen Scorern, kein unabhängiger Benchmark.",
      license: "Die Lizenz: MIT, wie bei der Basis.",
    },
    noTitle: "Nirgends dokumentiert, soweit wir sehen",
    no: {
      benchmarks:
        "Benchmarks für die Heretic-Version. Die Card wiederholt unter ihrem eigenen Teil die Card des Originals, die Zahlen zu AIME, GPQA und SWE-bench dort gehören also zum Original.",
      creative:
        "Schreibqualität. Venice beschreibt das Modell als auf kreative Freiheit optimiert. Das ist die Beschreibung des Anbieters, keine Messung.",
      hosted:
        "Ob das fp8-Hosting die Antworten gegenüber BF16 verändert. Einen Vergleich für dieses Modell hat niemand veröffentlicht.",
    },
  },
  format: {
    title: "Das Promptformat an einem harmlosen Beispiel",
    intro:
      "Online schicken Sie eine Liste von Nachrichten. Lokal macht Ihr Runner daraus mit dem Chat-Template einen einzigen String. Dieselbe Eingabe, beide Sichten.",
    input:
      "Gib mir drei Titel für eine Kurzgeschichte über einen Leuchtturmwärter.",
    inputLabel: 'Beispiel-Eingabe (im Code unten auf Englisch): "{{input}}"',
    codeMessages:
      "Was Sie an eine gehostete API schicken (Nachrichten im OpenAI-Stil)",
    messagesNote:
      "Das Template wendet der Anbieter für Sie an. Die Spezial-Tokens tippen Sie nie selbst.",
    codeRendered: "Was das Template lokal daraus macht (Denken an)",
    codeRenderedNoThink: "Mit abgeschaltetem Denken",
    prefix:
      "[gMASK]<sop> eröffnet jeden Prompt. Runner setzen es aus dem Template, tippen Sie es also nicht in die Nachricht.",
    roles:
      "<|system|>, <|user|> und <|assistant|> markieren die Rollen. Dazwischen stehen keine Zeilenumbrüche und keine End-Tokens.",
    think:
      "Das Template beendet den Prompt mit <think>, damit das Modell zuerst überlegt, oder mit </think>, wenn Denken abgeschaltet ist.",
    same: "Die chat_template.jinja im Heretic-Repo ist byte-gleich mit der des Basismodells (je 3.120 Bytes), und die GGUF-Metadaten tragen dasselbe Template. Die Abliteration hat das Format nicht verändert.",
    noOutput:
      "Eine Modellantwort zeigen wir hier bewusst nicht. Geben Sie die Eingabe in das gehostete Modell oder Ihren lokalen Build ein und vergleichen Sie selbst.",
  },
  choose: {
    title: "Gehostet oder lokal: so entscheiden Sie",
    intro: "Fünf Fragen klären es.",
    hardware:
      "Hardware: Das kleinste GGUF im Repo, Q4_K_M, ist eine 18,1-GB-Datei. Ohne GPU mit 24 GB oder einen Mac mit ähnlich viel gemeinsamem Speicher ist gehostet der praktische Weg.",
    context:
      "Kontext: Gehostet gibt es 200.000 Tokens. Lokal kostet jedes zusätzliche Kontext-Token Speicher, zusätzlich zu den 18,1 GB.",
    precision:
      "Genauigkeit: Gehostet läuft fp8, ein übliches lokales Setup 4 Bit. Die Antworten können sich bei denselben Gewichten unterscheiden.",
    privacy:
      "Privatsphäre: Lokal bleibt jeder Prompt auf Ihrem Rechner. Gehostet gehen Prompts an den Anbieter, der das Modell betreibt.",
    legacy:
      "Aktualität: Es gibt neuere abliterierte GLM-Modelle. Wenn Sie keinen Grund haben, genau diesen Checkpoint zu wollen, vergleichen Sie zuerst mit dem aktuellen.",
  },
  next: {
    title: "Verwandte Guides",
    intro: "Jeder beantwortet eine andere Frage.",
    gguf: "GGUF-Quantisierung wählen und eine Model Card prüfen",
    ollama: "Ein unzensiertes Modell in Ollama betreiben, Schritt für Schritt",
    methods: "Abliteriert vs. unzensiert: was Abliteration an einem LLM ändert",
    hosted:
      "Abliterierte KI gratis online chatten: Modelle mit Kontext und Preis",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Was ist GLM 4.7 Flash Heretic?",
      a: "Eine abliterierte Version von GLM-4.7-Flash von Z.ai, erstellt mit dem Tool Heretic (v1.1.0) und veröffentlicht als Olafangensan/GLM-4.7-Flash-heretic. Verweigerungen wurden reduziert, das Chat-Format ist unverändert, und die Card nennt eine KL-Divergenz von 0,0039 zum Original.",
    },
    online: {
      q: "Wo kann ich GLM 4.7 Flash Heretic online nutzen?",
      a: "Venice führt es mit diesem Repo als Quelle, und {{appName}} bietet es im Chat an, nach einer einmaligen Bestätigung ab 18, ohne Download.",
    },
    same: {
      q: "Ist die gehostete Version dieselbe wie das GGUF zum Download?",
      a: "Derselbe Checkpoint, andere Genauigkeit. Venice nennt fp8, die GGUF-Dateien reichen von Q4_K_M bis BF16. Rechnen Sie mit kleinen Unterschieden in den Antworten.",
    },
    format: {
      q: "Welches Chat-Template nutzt GLM 4.7 Flash Heretic?",
      a: "Das Template von GLM-4.7-Flash, unverändert: [gMASK]<sop>, dann die Rollen <|system|>, <|user|> und <|assistant|>, mit <think> oder </think> nach dem letzten Assistant-Tag.",
    },
    refusals: {
      q: "Verweigert GLM 4.7 Flash Heretic noch etwas?",
      a: "Die Card meldet 15 Verweigerungen auf 100 Testprompts, gemessen mit Heretics eigenem Scorer. Weniger als die 50 des Originals, aber nicht null. Nachgetestet haben wir das nicht.",
    },
    successor: {
      q: "Gibt es ein neueres Modell als Ersatz?",
      a: "Auf {{appName}} ist die aktuelle Empfehlung in dieser Linie {{successor}}. Vergleichen Sie beide direkt, bevor Sie wechseln.",
    },
  },
  sources: {
    title: "Quellen",
    intro:
      "Nur Primärquellen. Jeder Link wurde am {{checked}} geöffnet und jede Zahl abgelesen.",
    base: "zai-org/GLM-4.7-Flash: Card des Basismodells, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: Card, Abliterationsparameter, Verweigerungen, KL-Divergenz",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: Dateien und Hinweise",
    tool: "Heretic auf GitHub: das Abliterations-Tool und seine Scorer",
    venice: "Venice-Doku: Liste der Textmodelle",
    veniceApi:
      "Öffentliche Modell-API von Venice: ID, Quelle, fp8, Kontext, Reasoning-Einstellungen",
    template: "chat_template.jinja im Heretic-Repo",
    search: "Hugging-Face-Suchergebnisse für GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Den genauen Checkpoint im Browser testen",
    subtitle:
      "Die Beispiel-Eingabe ist schon eingetragen. Einmalige Bestätigung ab 18 auf {{appName}}, kein Download.",
    start: "Chat mit dem Beispiel öffnen",
    successor: "{{successor}} ansehen",
    models: "Alle Modelle vergleichen",
  },
};
