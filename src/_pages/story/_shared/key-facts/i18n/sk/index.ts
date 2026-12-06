import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  heading: "{{appName}} v {{count}} faktoch",
  intro:
    "Stručná verzia. Každé číslo sa načítava naživo z nášho katalógu modelov a cenníka.",
  facts: {
    what: "{{appName}} je platforma na čet s AI bez cenzúry: {{modelCount}} četových modelov od {{labCount}} tímov v jednom účte (aktuálne: {{currentCount}}, z toho bežné: {{mainstream}}, otvorené: {{open}}, bez cenzúry: {{uncensored}}) a k tomu {{mediaCount}} modelov na obrázky, video, hudbu a hlas na tých istých kreditoch.",
    filter:
      "Úroveň filtra si vyberáš ty: model pre každý čet, dokonca pre každú správu. Modely bez cenzúry odomkne jednorazové potvrdenie veku 18+, bez akejkoľvek našej vrstvy odmietania navrchu. Bežné modely si nechávajú filtre svojho výrobcu.",
    kinds:
      "Dva druhy bez cenzúry. {{refusalsRemoved}} modelov sú bežné alebo otvorené modely bez odmietania (abliterované alebo doladené): rovnaký tréning, jednoducho odpovedajú. UncensoredLM je trénovaný na knihách a dokumentoch zakázaných v hlavnom prúde internetu, a preto má protichodné politické názory.",
    kindsRefusalsOnly:
      "Bez cenzúry tu znamená bežné alebo otvorené modely bez odmietania (abliterované alebo doladené): rovnaký tréning, jednoducho odpovedajú.",
    free: "Každý mesiac zadarmo, bez karty: {{guestCredits}} kreditov bez účtu, {{freeCredits}} s bezplatným účtom, {{maxCredits}} s bezplatným účtom a potvrdeným odberom newslettera.",
    plans:
      "Programy: {{planList}} mesačne, od {{subCredits}} kreditov. 1 kredit = {{creditValue}} a každá stránka modelu ukazuje cenu za správu.",
    packs:
      "Balíky kreditov ({{packPrice}} za {{packCredits}} kreditov) dopĺňajú aktívne predplatné a nikdy neprepadnú.",
    api: "API: koncové body kompatibilné s OpenAI a Anthropic pre čet, obrázky, video, reč a hudbu na adrese {{apiBaseUrl}}. Odomkne ho akýkoľvek program, od {{apiSubPrice}} mesačne. Kredity zadarmo nie.",
    payment: "Platba: {{payment}}.",
    privacy:
      "Súkromie: účty, čety a súbory sú na našich vlastných serveroch v Nemecku. Čety v režime inkognito zostávajú v tvojom prehliadači. Žiadne sledovače tretích strán, žiadne reklamné pixely.",
    openSource:
      "Založené v roku {{foundedYear}}. Otvorený kód: MIT pre aplikáciu, GPL-3.0 pre jadro frameworku next-vibe. Vlastná inštalácia cez git clone, bun install a vibe dev. Nastavenie prebehne v prehliadači.",
  },
  payment: {
    stripe: "kartou cez Stripe",
    whop: "kartou cez Whop",
    nowpayments: "kryptomenami cez NOWPayments",
    nowpaymentsCards: "kryptomenami a kartou cez NOWPayments",
  },
};
