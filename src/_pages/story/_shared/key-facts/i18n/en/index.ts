export const translations = {
  heading: "{{appName}} in {{count}} facts",
  intro:
    "The short version. Every number is read live from our model catalog and price list.",
  facts: {
    what: "{{appName}} is an uncensored AI chat platform: {{modelCount}} chat models from {{labCount}} labs in one account ({{currentCount}} current: {{mainstream}} mainstream, {{open}} open, {{uncensored}} uncensored), plus {{mediaCount}} image, video, music and voice models on the same credits.",
    filter:
      "You choose the filter level: pick the model per chat, even per message. Uncensored models unlock after a one-time 18+ confirmation, with no refusal layer of ours on top. Mainstream models keep their vendor's filters.",
    kinds:
      "Two kinds of uncensored. {{refusalsRemoved}} models are mainstream or open models with the refusals removed (abliterated or fine-tuned): same training, they just answer. UncensoredLM is trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
    kindsRefusalsOnly:
      "Uncensored here means mainstream or open models with the refusals removed (abliterated or fine-tuned): same training, they just answer.",
    free: "Free every month, no card: {{guestCredits}} credits without an account, {{freeCredits}} with a free account, {{maxCredits}} with a free account and a confirmed newsletter subscription.",
    plans:
      "Plans: {{planList}} a month, from {{subCredits}} credits. 1 credit = {{creditValue}}, and every model page shows its price per message.",
    packs:
      "Credit packs ({{packPrice}} for {{packCredits}} credits) top up an active subscription and never expire.",
    api: "API: OpenAI and Anthropic compatible endpoints for chat, images, video, speech and music at {{apiBaseUrl}}. Any plan unlocks it, from {{apiSubPrice}} a month. Free credits do not.",
    payment: "Payment: {{payment}}.",
    privacy:
      "Privacy: accounts, chats and files live on our own servers in Germany. Incognito chats stay in your browser. No third-party trackers, no ad pixels.",
    openSource:
      "Founded in {{foundedYear}}. Open source: MIT for the app, GPL-3.0 for the next-vibe framework core. Self-host it with git clone, bun install and vibe dev. Setup happens in the browser.",
  },
  payment: {
    stripe: "card via Stripe",
    whop: "card via Whop",
    nowpayments: "crypto via NOWPayments",
    nowpaymentsCards: "crypto and card via NOWPayments",
  },
};
