export const translations = {
  meta: {
    title: "Chub AI vs Character.AI: Who Lets Your Characters Go?",
    description:
      "Chub uses open Tavern card fields and allows NSFW. Character.AI bans porn and has no card export. Compare formats, publishing, privacy and how to move.",
    category: "Comparison",
    imageAlt:
      "Chub AI vs Character.AI: character portability, publishing and privacy",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI or Character.AI, export Character.AI character, Character.AI data download, Chub character card, Tavern card V2, move characters from Character.AI, uncensored character chat, {{appName}}",
  },
  hero: {
    backToBlog: "Back to Blog",
    category: "Comparison",
    readTime: "8 min read",
    title: "Chub AI vs Character.AI: where your characters can leave",
    subtitle:
      "Card formats, publishing, adult rules and privacy, from both platforms' own docs and help center on {{date}}.",
  },
  intro: {
    lead: "You can spend months on a character. The real question is not which site chats better today. It is whether that character can come with you when the rules or prices change.",
    p2: "Chub AI builds characters from the same fields as the open Tavern card format that SillyTavern and RisuAI read. Character.AI uses its own format and keeps it on its platform. This guide compares the two on portability, publishing, adult content and privacy, with one worked example of moving a character out.",
  },
  answer: {
    title: "The short answer",
    a: "Choose Chub AI if you want adult roleplay and characters built on the open card fields. Its own Mars models cost {{mars}} a month, or you connect your own API key.",
    b: "Choose Character.AI if you want a large mainstream app with voice and no setup, and you accept its rules: no pornographic content, and an age check for every user.",
    c: "If portability matters, keep your own copy of every character as a file, whichever site you use.",
  },
  table: {
    title: "Side by side",
    intro: "As of {{date}}, from Chub's docs and Character.AI's help center.",
    colTopic: "Topic",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "What it is",
        a: "Character platform and chat frontend. Calls itself uncensored.",
        b: "Mainstream character chat app on web, iOS and Android.",
      },
      adult: {
        label: "Adult content",
        a: "Allowed. Each character is rated SFW or NSFW.",
        b: "Pornographic content is against the terms and, in Character.AI's words, will not be supported at any point in the future.",
      },
      age: {
        label: "Age check",
        a: "No age minimum stated in the docs.",
        b: "Every user completes age assurance through Persona. Users under 18 get a reading mode without character chat.",
      },
      models: {
        label: "Models",
        a: "Chub's Mars models, or your own key for OpenAI, Anthropic, OpenRouter, Google or NovelAI, or a local Kobold or Ooba backend.",
        b: "Character.AI's own chat styles, such as PipSqueak 2 on every plan and DeepSqueak and LongSqueak on paid plans.",
      },
      price: {
        label: "Price",
        a: "Free with your own backend. Mars: {{mars}} a month, unlimited messages.",
        b: "Free with unlimited messages and ads. lite and c.ai+ add premium chat styles, memory and fewer or no ads. c.ai+ is {{caiPlus}} a year.",
      },
      format: {
        label: "Character format",
        a: "Tavern card fields: description, scenario, example dialogs, system prompt, character book. V2 fields need the Use V2 Spec toggle.",
        b: "Own format. The Definition field holds up to {{definitionChars}} characters, and you choose whether others can see it.",
      },
      publish: {
        label: "Publishing",
        a: "Public, Unlisted (link only) or Private.",
        b: "Public, Unlisted (link only) or Private. Changeable any time.",
      },
      export: {
        label: "Getting data out",
        a: "Chats export as JSONL for SillyTavern, PNG or text.",
        b: "Request an account data export. It takes {{exportWeeks}} weeks, and the download link is valid for {{linkDays}} days.",
      },
      training: {
        label: "Training on chats",
        a: "Chub's privacy policy did not render for us, so we make no claim.",
        b: "Chat content is used to train models. Users in the EEA and UK can opt out in settings.",
      },
    },
  },
  cost: {
    title: "How to move a character out",
    intro:
      "The same three steps work for either platform. Only step one differs.",
    a: "Get the raw text. On Chub, open the character editor and copy the definition fields, or export the chat as JSONL for SillyTavern. On Character.AI, copy your own Definition, or request the data export and wait {{exportWeeks}} weeks.",
    b: "Put it in a card. A Character Card V2 or V3 file (JSON, or a PNG with the data inside) is what SillyTavern, RisuAI and Chub read. Name, description, personality, scenario, first message and example dialogue map one to one.",
    c: "Keep the file. A card on your own disk survives price changes, rule changes and deleted accounts.",
    math: "Character.AI imports lorebooks as JSON or plain text up to {{lorebookMb}} MB, but documents no character export. Chub documents chat export but no card file download, so check the character page before you rely on it.",
  },
  example: {
    title: "Example: one character, two platforms",
    intro:
      "Say you wrote this character and want it on both sites, plus a backup:",
    inputLabel: "Illustrative user input, not a model reply",
    input:
      "Sister Ilse, an archivist nun in a flooded abbey who trades forbidden books for gossip. Speaks in short, dry sentences. Greeting: You are dripping on my manuscripts.",
    aTitle: "On Chub AI",
    aOne: "Create Character, fill description, scenario, initial message and example dialogs, and rate it SFW or NSFW.",
    aTwo: "Pick Public, Unlisted or Private, then choose Mars or connect your own API key.",
    aThree:
      "Your fields already match the Tavern card layout, so the same text drops into SillyTavern or RisuAI.",
    bTitle: "On Character.AI",
    bOne: "Create the character, write greeting and Definition, choose a voice.",
    bTwo: "Keep the Definition free of sexual content: the platform does not allow it.",
    bThree:
      "Decide whether the Definition is visible to others. If it is hidden, only you can copy it out later.",
    bFour: "Paste the same text into your own card file as a backup.",
  },
  criteria: {
    title: "How to decide",
    aTitle: "Chub AI fits if",
    aOne: "You write adult or dark fiction and do not want a content filter on your characters.",
    aTwo: "You already use SillyTavern or RisuAI and want the same card fields everywhere.",
    aThree:
      "You want to choose the model, including your own API key or a local one.",
    bTitle: "Character.AI fits if",
    bOne: "You want a polished mobile app, voices and a huge mainstream audience for public characters.",
    bTwo: "Your stories stay within its content rules.",
    bThree: "You can live with your characters staying on Character.AI.",
  },
  limits: {
    title: "What this comparison cannot tell you",
    intro: "We only state what the platforms publish. Some of it is missing.",
    one: "Chub's privacy policy and terms pages render only in a browser script and returned no text to us, so chat retention on Chub is unverified here.",
    two: "Chub's docs do not describe a card file download. Many users report one on character pages; we did not verify it.",
    three:
      "Character.AI's monthly prices and the lite price did not appear on its public plan page in a readable form. We quote only the yearly c.ai+ price.",
    four: "Copying someone else's public character to another site is a question of their permission and each site's terms. Move your own characters freely.",
  },
  us: {
    title: "Where {{appName}} fits",
    intro:
      "Portable on purpose. {{modelCount}} models in one chat, {{uncensored}} of them uncensored.",
    cards:
      "Cards in: import a Character Card V1, V2 or V3 as .json or .png. Lorebooks and scripts inside the card are not imported, and nothing in it runs.",
    models:
      "Character.AI in: paste a public Character.AI or Talkie link. We copy what the page shows publicly (name, avatar, greeting, description, definition, tags) and credit the original creator. Sign-in required.",
    privacy:
      "Cards out: export any of your characters as a Character Card V2 PNG and JSON file, for SillyTavern, RisuAI or Chub.",
    api: "Publishing: Private, Unlisted or Public, like both platforms. Uncensored models need a one-time 18+ confirmation, and incognito chats stay in your browser.",
    weak: "Where the others win: Chub's card library and Character.AI's public catalog are both far bigger than ours, and Character.AI has a more polished mobile app.",
    skillsLink: "Browse characters and skills",
    buildLink: "Build or import a character",
    modelLink: "Guide: uncensored AI roleplay",
    versusLink: "{{appName}} vs Character.AI: full comparison",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Is Chub AI or Character.AI better?",
      a: "For adult roleplay and open card formats, Chub AI. For a mainstream app with voice that stays within strict content rules, Character.AI. They answer different needs.",
    },
    export: {
      q: "Can I export a character from Character.AI?",
      a: "Character.AI documents no character card export. You can request your account data, which takes {{exportWeeks}} weeks, or copy the Definition of your own character by hand.",
    },
    move: {
      q: "How do I move a character from Character.AI to Chub or SillyTavern?",
      a: "Copy the name, greeting and Definition into a new character card. Greeting becomes first message, Definition becomes description and example dialogue. Then import the card where you want it.",
    },
    adult: {
      q: "Does Character.AI allow NSFW?",
      a: "No. Its help center says pornographic content is against its terms and will not be supported. Chub allows NSFW characters and rates each one SFW or NSFW.",
    },
    private: {
      q: "Does Character.AI train on my chats?",
      a: "Yes, its help center says it uses chat content to train its models. Users in the EEA and UK can switch off Improve the Model for Everyone in settings.",
    },
  },
  sources: {
    title: "Sources",
    intro: "Primary sources only, each read on {{date}}.",
    items: {
      chubStart: "Chub docs: getting started.",
      chubApi: "Chub docs: API connections and Mars price.",
      chubCreate: "Chub docs: character creation, visibility and V2 fields.",
      chubLore: "Chub docs: lorebooks.",
      chubChat: "Chub docs: chat page and chat export.",
      chubThirdParty: "Chub docs: Chub models in third-party UIs.",
      caiNsfw: "Character.AI help: What about NSFW?",
      caiAge: "Character.AI help: age assurance.",
      caiPlans: "Character.AI plans page.",
      caiLite: "Character.AI help: About (c.ai) lite.",
      caiDefinition: "Character.AI help: Character Definition.",
      caiSharing: "Character.AI help: sharing and visibility.",
      caiDownload: "Character.AI help: download your data.",
      caiLorebook: "Character.AI help: importing lorebooks.",
      caiTraining: "Character.AI help: model training settings.",
      cardV2: "Character Card V2 specification.",
      cardV3: "Character Card V3 specification (draft).",
    },
  },
  cta: {
    title: "Your characters. Your files.",
    subtitle:
      "Import a card, pick a model, chat. {{guestCredits}} free credits a month, no account needed to try.",
    start: "Start a roleplay",
    chat: "Open an incognito chat",
  },
};
