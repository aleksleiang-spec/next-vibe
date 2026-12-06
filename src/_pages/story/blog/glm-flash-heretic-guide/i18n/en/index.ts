export const translations = {
  meta: {
    title: "GLM 4.7 Flash Heretic Online: The Checkpoint | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic online: the exact weights behind the name, what the card documents, hosted fp8 vs local GGUF, and its chat format with an example.",
    category: "Model Guide",
    imageAlt: "GLM 4.7 Flash Heretic: base model, Heretic weights and GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic online, glm 4.7 flash uncensored, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, heretic abliteration, glm 4.7 flash chat template, glm 4.7 flash prompt format, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Model Guide",
    readTime: "8 min read",
    title: "GLM 4.7 Flash Heretic online. Know which checkpoint you get.",
    subtitle:
      "One name, several different models on Hugging Face. Here is the exact chain of weights, what is documented about them, how the hosted version differs from a local file, and the prompt format.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic is an uncensored, abliterated build of Z.ai's GLM-4.7-Flash. Search for the name on Hugging Face and you get a long list of repos that share it. Only some of them are the model a hosted service actually runs.",
    p2: "This guide pins down the checkpoint, separates what its card documents from what nobody has measured, and shows the chat format with a harmless example. Every fact links to a primary source at the end of the page.",
  },
  checkpoint: {
    title: "The exact checkpoint",
    intro:
      "Three repos form the chain. Dates are the repo creation dates on Hugging Face, checked on {{checked}}.",
    colStep: "Step",
    colRepo: "Repo",
    colCreated: "Created",
    colWhat: "What it is",
    base: {
      step: "Base",
      what: "Z.ai's original. The card calls it a 30B-A3B mixture-of-experts model, MIT license.",
    },
    heretic: {
      step: "Heretic weights",
      what: "The abliterated version, made with Heretic v1.1.0. BF16 safetensors.",
    },
    gguf: {
      step: "GGUF files",
      what: "The same weights as GGUF from the same account: Q4_K_M to BF16.",
    },
    params:
      "One detail worth knowing: Hugging Face counts 31.22 billion parameters for the base repo and 29.94 billion for the Heretic repo. The card does not explain the gap. If exact parity with the base matters to you, ask the author before relying on it.",
    lookalikesTitle: "Names that look the same but are not",
    lookalikes: {
      sameName:
        "Other repos called GLM-4.7-Flash-heretic under different accounts. Same name, possibly different abliteration parameters. Check the parameter table on each card.",
      expanded:
        'A "Grande" variant listed as 42B-A3B. A different, larger model from another author.',
      distill:
        'Gemma 3 and Qwen3-VL models with "GLM-4.7-Flash-Heretic" in the name. Different base models entirely, tagged as distills of GLM 4.7 Flash.',
    },
    callout:
      "The reliable identifier is the repo, not the name: Olafangensan/GLM-4.7-Flash-heretic. A hosted provider that names its source points to that repo or it is serving something else.",
  },
  online: {
    title: 'What "online" means for this model',
    intro:
      "Venice lists the model in its public model API and names its source. Read from that API on {{checked}}:",
    veniceId:
      "Model id olafangensan-glm-4.7-flash-heretic, with its source given as huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. That is the checkpoint above.",
    venicePrecision:
      "Quantization listed as fp8. The hosted model runs at 8-bit floating point, not the BF16 of the repo and not the Q4_K_M a home GPU would load.",
    veniceContext:
      "Context: 200,000 tokens, with up to 24,000 tokens per answer.",
    veniceReasoning:
      "Reasoning supported, with effort levels none, low, medium and high. Default: low.",
    oursTitle: "On {{appName}}",
    oursName: "Listed as {{name}}, marked abliterated in our catalog.",
    oursContext: "Context window in our registry: {{tokens}} tokens.",
    oursProviders: "Routes: {{providers}}.",
    oursLegacy:
      "Marked legacy: it still runs, but it is no longer one of our current picks.",
    oursLegacySuccessor:
      "Marked legacy: it still runs, but our current pick in this line is {{successor}}.",
    oursCurrent: "A current model in our catalog.",
    unavailable:
      "This model is not available on this {{appName}} instance right now.",
    modelLink: "{{name}}: context, price per message and providers",
    compareLink: "{{name}} vs {{successor}} side by side",
  },
  documented: {
    title: "What is documented, and what is not",
    intro:
      "The difference between a claim with a source and a claim without one.",
    yesTitle: "Documented on the model card",
    yes: {
      base: "The base model: zai-org/GLM-4.7-Flash, linked.",
      tool: "The tool and version: Heretic v1.1.0, an open source abliteration tool. Its GitHub repo is now archived.",
      params:
        "The abliteration parameters, in a table, so another run can be compared.",
      evals:
        "Refusals: 15 of 100 test prompts, against 50 for the original. KL divergence from the original: 0.0039. Both measured with Heretic's own scorers, not an independent benchmark.",
      license: "The license: MIT, the same as the base.",
    },
    noTitle: "Not documented anywhere we found",
    no: {
      benchmarks:
        "Benchmarks for the Heretic version. The card repeats the original GLM-4.7-Flash card below its own section, so the AIME, GPQA and SWE-bench numbers you see there belong to the original.",
      creative:
        "Writing quality. Venice describes the model as optimized for creative freedom. That is the provider's description, not a measurement.",
      hosted:
        "Whether fp8 hosting changes answers compared with BF16. No one has published a comparison for this model.",
    },
  },
  format: {
    title: "The prompt format, with a harmless example",
    intro:
      "Online you send a list of messages. Locally, your runner turns that list into one string using the chat template. Same input, both views.",
    input: "Give me three titles for a short story about a lighthouse keeper.",
    inputLabel: 'Illustrative input: "{{input}}"',
    codeMessages: "What you send to a hosted API (OpenAI-style messages)",
    messagesNote:
      "The provider applies the template for you. You never type the special tokens.",
    codeRendered: "What the template produces locally (thinking on)",
    codeRenderedNoThink: "With thinking switched off",
    prefix:
      "[gMASK]<sop> opens every prompt. Runners add it from the template, so do not type it into the message.",
    roles:
      "<|system|>, <|user|> and <|assistant|> mark the turns. No line breaks or end tokens between them.",
    think:
      "The template ends the prompt with <think> to let the model reason first, or with </think> to skip reasoning when thinking is off.",
    same: "The Heretic repo's chat_template.jinja is byte-identical to the base model's (3,120 bytes each), and the GGUF metadata carries the same template. Abliteration did not change the format.",
    noOutput:
      "We show no model answer here on purpose. Paste the input into the hosted model or your local build and compare yourself.",
  },
  choose: {
    title: "Hosted or local: how to decide",
    intro: "Five questions settle it.",
    hardware:
      "Hardware: the smallest GGUF in the repo, Q4_K_M, is an 18.1 GB file. Without a GPU with 24 GB or a Mac with similar unified memory, hosted is the practical route.",
    context:
      "Context: hosted gives 200,000 tokens. Locally, every extra token of context costs memory on top of the 18.1 GB.",
    precision:
      "Precision: hosted runs fp8, a common local setup runs 4-bit. Answers can differ between the two even with the same weights.",
    privacy:
      "Privacy: local keeps every prompt on your machine. Hosted sends prompts to the provider that runs the model.",
    legacy:
      "Freshness: newer abliterated GLM models exist. If you have no reason to want this exact checkpoint, compare it with the current one first.",
  },
  next: {
    title: "Related guides",
    intro: "Each one answers a different question.",
    gguf: "Choosing a GGUF quantization and checking a model card",
    ollama: "Running an uncensored model in Ollama, step by step",
    methods:
      "Abliterated vs uncensored models: what abliteration changes in an LLM",
    hosted:
      "Free abliterated AI chat online: hosted models with context and price",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "What is GLM 4.7 Flash Heretic?",
      a: "An abliterated version of Z.ai's GLM-4.7-Flash, made with the Heretic tool (v1.1.0) and published as Olafangensan/GLM-4.7-Flash-heretic. Refusals were reduced, the chat format is unchanged, and the card reports a KL divergence of 0.0039 from the original.",
    },
    online: {
      q: "Where can I use GLM 4.7 Flash Heretic online?",
      a: "Venice lists it with that repo as its source, and {{appName}} offers it in chat after a one-time 18+ confirmation, no download needed.",
    },
    same: {
      q: "Is the hosted version the same as the GGUF I download?",
      a: "Same checkpoint, different precision. Venice lists fp8, the GGUF files range from Q4_K_M to BF16. Expect small differences in answers.",
    },
    format: {
      q: "What chat template does GLM 4.7 Flash Heretic use?",
      a: "The GLM-4.7-Flash template, unchanged: [gMASK]<sop>, then <|system|>, <|user|> and <|assistant|> turns, with <think> or </think> after the last assistant tag.",
    },
    refusals: {
      q: "Does GLM 4.7 Flash Heretic refuse anything?",
      a: "Its card reports 15 refusals out of 100 test prompts, measured with Heretic's own scorer. That is fewer than the original's 50, not zero. We did not re-test it.",
    },
    successor: {
      q: "Is there a newer model to use instead?",
      a: "On {{appName}} the current pick in this line is {{successor}}. Compare both side by side before you switch.",
    },
  },
  sources: {
    title: "Sources",
    intro:
      "Primary sources only. Each link was opened and every number read on {{checked}}.",
    base: "zai-org/GLM-4.7-Flash: base model card, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic: card, abliteration parameters, refusals, KL divergence",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF: files and notes",
    tool: "Heretic on GitHub: the abliteration tool and its scorers",
    venice: "Venice docs: text model list",
    veniceApi:
      "Venice public model API: id, source, fp8, context, reasoning settings",
    template: "chat_template.jinja in the Heretic repo",
    search: "Hugging Face search results for GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Try the exact checkpoint in your browser",
    subtitle:
      "The example prompt is already filled in. One-time 18+ confirmation on {{appName}}, no download.",
    start: "Open the chat with the example",
    successor: "See {{successor}}",
    models: "Compare all models",
  },
};
