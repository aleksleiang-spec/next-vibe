export const translations = {
  meta: {
    title: "AI Fanfiction Workflow: Bible to Revision | {{appName}}",
    description:
      "Write AI fanfic that stays in canon: a story bible the model reads every turn, a continuity check per chapter and a revision pass you control. Prompts included.",
    category: "Writing Guide",
    imageAlt:
      "A story bible, a continuity check and a revision pass for AI fanfiction",
    keywords:
      "AI fanfic writer, AI fanfic writer no filter, AI fanfiction writer, uncensored AI story writer, AI fanfiction workflow, story bible AI, AI continuity check, AI story consistency, write fanfic with AI, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Writing Guide",
    readTime: "9 min read",
    title: "AI fanfiction that stays in canon: bible, check, revise",
    subtitle:
      "A four-step workflow for long fanfics with an uncensored AI writer, shown on an original example. Every prompt is ready to copy.",
  },
  intro: {
    lead: "AI fanfic drifts for the same reasons every time. The model half-remembers canon, characters slide out of voice, and day six happens before day three. A better one-line prompt does not fix that. A story bible, a continuity check after each chapter and a revision pass you control do.",
    p2: "Below: the four-step workflow, run on an original world invented for this guide, with the exact prompts. Then which of the {{fictionCount}} fiction models on {{appName}} to use for which step, what archives and copyright law say about AI-assisted fanfic, and where this method still fails.",
  },
  problems: {
    title: "Why long AI fanfic falls apart",
    intro: "Four failures, all fixable with structure.",
    canon:
      "Canon drift. The model's memory of a fandom is patchy, and it fills gaps with confident inventions. A wrong eye colour in chapter two becomes a plot point by chapter ten.",
    voice:
      "Out of character. Without a written voice guide, every character slowly sounds like the same polite narrator.",
    timeline:
      "Broken timeline. Long chats push early chapters out of the model's memory. Events repeat or happen in the wrong order.",
    soften:
      "Softened canon. If the source material has war, grief or a brutal villain, mainstream assistants trim it. An uncensored model writes the canon as dark as it is.",
  },
  example: {
    title: "The example: an original world",
    intro:
      "We use an invented series so nothing here borrows anyone's characters.",
    premise:
      "Tidewater Lanterns is a made-up show about a lighthouse on Gullrock Island. In canon, apprentice keeper Wren leaves the island after keeper Maren Hale dies in a storm. Our fanfic is an alternate universe: Wren stays and keeps the light alone. Rated teen. Grief, storms, one death off the page.",
    note: "Swap in your own fandom. The structure stays the same: canon facts you will not break, the point where your story diverges, and the rules for each character.",
  },
  workflow: {
    title: "The workflow in four steps",
    intro: "One chat per story. The bible goes in first, the chapters follow.",
    branch:
      "Before a risky scene, open the menu on a message and branch the conversation from there. The original thread stays as it was, and the branch tries the other version. To compare models, re-run a single answer with a different model from the same menu.",
    illustrative:
      "All prompts on this page are example inputs we wrote. We show no model output: results vary by model and run.",
  },
  bible: {
    title: "Write the story bible",
    body: "The bible is the one source of truth the model reads on every turn. Keep it short enough to send every time, around a page. Facts go in as rules, not as prose.",
    filename: "story-bible.txt",
    template:
      'STORY BIBLE: Tidewater Lanterns, "Keep the Light" (AU)\nSource: invented series (example for this guide)\n\nDIVERGENCE\nCanon, season 2, episode 9: Wren leaves Gullrock after Maren\'s funeral.\nThis story: Wren stays and keeps the light alone.\n\nRATING: Teen. Grief, storms, one death off the page. Nothing explicit.\n\nCANON FACTS (never change)\n- Maren Hale kept the Gullrock light for 22 years. She died in the October storm.\n- The lamp runs on oil. The island radio has been dead since episode 4.\n- Wren is 17, left-handed, afraid of the cellar.\n\nCHARACTERS\n- Wren: short sentences, dry humour, never says "I\'m fine".\n  Wants: to prove she can keep the light. Secret: she missed the storm warning.\n- Tobias Reed: smuggler. Polite. Lies only about small things.\n\nTIMELINE\nDay 1 funeral. Day 3 the supply boat does not come. Day 6 Tobias lands.\n\nSTYLE\nPast tense, close third person on Wren, max 2,500 words per chapter.\n\nOPEN THREADS (do not resolve yet)\n- Who cut the radio cable.\n- The missing last page of Maren\'s logbook.',
    where:
      "Two places to keep it. Paste it as the first message of the story chat. Or build a skill with the bible as its system prompt and your writing model pinned, so every new chapter chat starts with it loaded.",
    skillLink: "How to build a skill",
  },
  scene: {
    title: "One scene per request",
    body: "Name the point of view, the beat, the length and what must stay open. Small requests keep the voice tight and make the check in step 3 cheap.",
    filename: "scene-prompt.txt",
    prompt:
      "Using the story bible, write chapter 3, scene 2.\nPOV: Wren.\nBeat: Tobias asks to stay the night. Wren lets him in but hides the logbook.\nLength: about 900 words.\nEnd on a line of dialogue.\nDo not resolve the radio cable thread.",
  },
  check: {
    title: "Run a continuity check",
    body: "After every chapter, ask for a list of problems, not a rewrite. A list shows you what is wrong. A rewrite hides it.",
    filename: "continuity-check.txt",
    prompt:
      "Check the chapter below against the story bible. Do not rewrite anything.\nList every problem in this format:\nquote | bible line it breaks | why\nCheck: canon facts, timeline days, each character's voice, open threads resolved too early.\nIf you find nothing, say so.\n\n[paste the chapter]",
    secondModel:
      "Run the check on a different model from the one that wrote the chapter. A model tends to read past its own mistakes.",
  },
  revise: {
    title: "Revise in three passes",
    body: "One concern per pass. Mixing them makes the model rewrite everything at once.",
    pass1: "Continuity: fix only what the check flagged.",
    pass2:
      "Voice: does every line sound like the bible's description of that character?",
    pass3: "Line edit: rhythm, repetition, weak verbs. Plot stays untouched.",
    filename: "revision-pass.txt",
    prompt:
      "Pass 2, voice only.\nMark every line where Wren sounds unlike the story bible.\nSuggest one replacement for each.\nKeep the plot and the length unchanged.",
  },
  models: {
    title: "Which model for which step",
    intro:
      "{{fictionCount}} uncensored models on {{appName}} are tagged for fiction. Two jobs matter most here. Live from our model registry.",
    longTitle: "Bible plus many chapters: {{longestName}}",
    long: "The largest memory of the fiction models: about {{longestPages}} pages. Bible, outline and the chapters so far fit at once. {{longestPrice}} per reference message.",
    cheapTitle: "Cheap drafts and checks: {{cheapestName}}",
    cheap:
      "The cheapest of the remaining fiction models, about {{cheapestPages}} pages of memory. Good for ten openings or a second-opinion continuity check. {{cheapestPrice}} per reference message.",
    chatLink: "Write with {{model}}",
    ruleFit:
      "Fit test: bible plus the last chapters must fit in the model's memory. If not, switch to a model with more pages or summarize.",
    ruleSummary:
      "Every few chapters, ask for a summary of events and add it to the bible's timeline. Then start a fresh chat with the updated bible.",
    ruleDark:
      "Canon with war, grief or cruelty: draft those scenes on an uncensored model so nothing gets cut, then revise as usual.",
    writerSkill: "Uncensored Writer skill: dark fiction without softening",
    storytellerSkill: "Storyteller skill: long-form structure and pacing",
  },
  posting: {
    title: "Posting AI-assisted fanfic: what the rules say",
    intro:
      "Check the rules of the place you post. Two current reference points.",
    ao3: "Archive of Our Own: its policy post of May 13, 2023 says nothing in its Terms of Service prohibits fanworks fully or partly generated with AI tools, if they otherwise qualify as fanworks.",
    spam: "The same post warns that AI-generated works can break its anti-spam rules, for example many works posted in a short time.",
    copyright:
      "US Copyright Office, January 2025: prompts alone do not give enough control for copyright. Your own writing, and your creative selection, arrangement and edits of AI output, can be protected.",
    canon:
      "Fanfic uses someone else's world. That question exists with or without AI, and the rights holder's policy decides it. This page is not legal advice.",
  },
  limits: {
    title: "Where this method still fails",
    intro: "Structure helps. It does not make the model reliable.",
    invent:
      "The model can still invent canon. Anything not written in the bible is a guess. Put the facts you care about in writing.",
    miss: "A continuity check can miss problems or flag false ones. You make the final call.",
    memory:
      "Very long stories outgrow any memory. Summaries lose detail. Keep the bible updated instead of trusting the chat history.",
    privacy:
      "Incognito chats are stored in your browser, not on our servers. The provider that runs the model still sees each prompt to answer it.",
    callout:
      "Uncensored models need a one-time 18+ confirmation. Our terms still ban illegal content and anything aimed at real people, whatever the fandom.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "What is the best uncensored AI fanfic writer?",
      a: "For long fics, the one that holds your bible and recent chapters at once: on {{appName}} that is {{longestName}}, about {{longestPages}} pages. For drafts and checks, a cheaper model like {{cheapestName}} works. All {{fictionCount}} fiction models are uncensored and run in the same chat.",
    },
    canon: {
      q: "How do I stop AI from breaking canon?",
      a: "Write the canon facts into a story bible and tell the model never to change them. After each chapter, run a continuity check that lists problems against the bible instead of rewriting.",
    },
    length: {
      q: "How long can an AI fanfic get before it loses track?",
      a: "As long as the bible plus recent chapters fit in the model's memory. The largest fiction model here holds about {{longestPages}} pages. Beyond that, summarize old chapters into the bible's timeline and start a fresh chat.",
    },
    ao3: {
      q: "Can I post AI-assisted fanfic on AO3?",
      a: "AO3's policy post of May 13, 2023 says nothing in its Terms of Service prohibits fanworks fully or partly generated with AI, if they qualify as fanworks. Posting many works in a short time can count as spam. Check the current rules before you post.",
    },
    rights: {
      q: "Do I own AI-assisted fanfic?",
      a: "On {{appName}}, you keep the rights to your text. Under US Copyright Office guidance from January 2025, your own writing and your creative edits count, prompts alone do not. The characters still belong to their rights holder.",
    },
    adult: {
      q: "Can I write mature or dark fanfic?",
      a: "Yes, after a one-time 18+ confirmation. Uncensored models write dark canon without trimming it. Illegal content stays banned by our terms, whatever the fandom.",
    },
    writerLink: "Uncensored AI story writer: models and prices",
    roleplayLink: "Uncensored AI roleplay",
    bestLink: "The best uncensored LLM, picked by job",
  },
  sources: {
    title: "Sources",
    intro:
      "External facts on this page, read on {{date}}. Model names, pages and prices come from our model registry.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", May 13, 2023: AI-generated fanworks allowed, spam caveat.',
    ao3Content:
      "Archive of Our Own Content Policy, effective November 19, 2024: works must be fanworks, spam rules.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, January 2025.",
    own: "Our side: the model registry and the built-in Writer and Storyteller skills, read live when this page renders.",
  },
  cta: {
    title: "Write the bible. Then write the story.",
    subtitle:
      "{{guestCredits}} free credits a month, no account needed. Start with the model that holds the most pages.",
    start: "Start your fanfic",
    skills: "Browse writing skills",
  },
};
