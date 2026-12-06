import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatives à Venice AI : IA sans censure comme Venice",
    description:
      "Alternatives à Venice AI comparées : prix, confidentialité, filtre et API chez {{appName}}, NanoGPT, LM Studio, FreedomGPT. Trouvez votre IA sans censure.",
    category: "Comparatif",
    imageAlt: "Les alternatives à Venice AI comparées côte à côte",
    keywords:
      "alternatives à Venice AI, alternative à Venice AI, sites comme Venice AI, alternative Venice.ai, IA privée non censurée, alternative de chat IA non censuré, Venice AI vs NanoGPT, Venice AI vs FreedomGPT, IA non censurée avec API, chat IA privé, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "10 min de lecture",
    title: "Alternatives à Venice AI : privées, sans censure, comparées",
    subtitle:
      "{{count}} alternatives et {{appName}}, comparées d'après ce que disent leurs propres pages de tarifs, de confidentialité et de filtre. Vérifié le {{date}}.",
  },
  intro: {
    answer:
      "La meilleure alternative à Venice AI dépend de ce qui vous fait partir. NanoGPT pour payer à l'usage et choisir dans une immense liste de modèles, LM Studio pour une confidentialité totale sur votre machine, {{appName}} pour des modèles sans censure, ouverts et grand public dans un seul chat avec un seul solde. Les {{count}} sont comparées plus bas : prix, confidentialité, filtre et API.",
    lead: "Venice s’est fait un nom sur deux promesses : privé et non censuré. Il en tient une bonne part. Mais l’offre gratuite se limite à 10 prompts texte par jour, le filtre adulte exige Pro, et son API n’a pas de point d’accès Anthropic natif.",
    p2: "Voici donc les alternatives, vérifiées le {{date}} sur leurs propres pages de tarifs, de confidentialité et de filtre. En toute transparence : nous achetons chez Venice. {{appName}} fait passer {{veniceModels}} modèles par Venice aujourd'hui, dont {{veniceUncensored}} non censurés. Nous disons aussi où Venice gagne.",
  },
  criteria: {
    title: "Ce qu'il faut comparer avant de changer",
    intro: "Cinq questions tranchent.",
    privacy:
      "Confidentialité : où vivent vos conversations, et quelqu'un s'entraîne-t-il dessus ? Sur l'appareil, sur le serveur, ou utilisées pour améliorer les modèles.",
    models:
      "Modèles : combien de non censurés, de quel type, et retrouvez-vous Claude, GPT et Gemini au même endroit ?",
    filter:
      "Filtre : ce qui est permis en gratuit, ce qui exige un abonnement, et s'il y a une vérification d'âge.",
    price:
      "Prix : quota gratuit, abonnement ou paiement à l'usage. Et ce qui se passe une fois la limite atteinte.",
    api: "API : pouvez-vous appeler les mêmes modèles depuis votre code, et dans quel format ?",
  },
  table: {
    title: "Tous côte à côte",
  },
  us: {
    title: "{{appName}} : un seul chat, tous les types de modèles",
    intro:
      "{{modelCount}} modèles dans un seul chat avec un seul solde. Vous choisissez le niveau de filtre à chaque message.",
    models:
      "Modèles : {{uncensored}} non censurés à côté de {{mainstream}} grand public et {{open}} ouverts. Changez en pleine conversation. {{ownModel}} est entraîné sur des livres et des documents bannis de l'internet grand public, avec pour résultat un modèle aux opinions politiques à contre-courant.",
    venice:
      "Venice à l'intérieur : {{veniceModels}} de nos modèles passent par Venice, dont {{veniceExamples}}. Les mêmes modèles, un seul compte avec tous les autres.",
    privacy:
      "Confidentialité : les chats incognito restent dans le stockage local de votre navigateur, sans compte. Les chats privés sont enregistrés uniquement dans votre compte.",
    price:
      "Prix : {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte, {{maxCredits}} avec la newsletter. Abonnements à partir de {{subPrice}} par mois. Les packs de crédits complètent un abonnement actif et n'expirent jamais.",
    api: "API : les mêmes modèles via des endpoints compatibles OpenAI et Anthropic. N'importe quel abonnement à partir de {{apiSubPrice}} par mois la débloque.",
    weak: "Là où nous sommes plus faibles : le catalogue de Venice est plus grand, et sur ses propres modèles Venice est moins cher au token, car nous ajoutons {{markup}} % à ce que nous payons. Pas de x402 à la requête, pas de couche de tokens comme VVV ou DIEM : notre API demande un compte et un achat.",
    directoryLink: "Tous les modèles ablitérés, avec contexte et prix",
    ownLink: "Voir {{ownModel}}",
  },
  veniceApi: {
    title: "L’API de Venice, vérifiée le {{veniceDate}}",
    intro: "Ce que les développeurs obtiennent avant d’aller voir ailleurs.",
    formats:
      "Formats : chat compatible OpenAI avec un point d’accès Responses. Pas d’API Anthropic Messages native : son propre guide Claude Code lance un proxy de traduction local.",
    payment:
      "Paiement : une clé d’API exige un compte, ou x402 vous laisse payer chaque requête depuis un portefeuille USDC, sans aucun compte.",
    models:
      "Modèles maison : Venice Uncensored 1.2 et Venice Role Play Uncensored, ses propres fine-tunes, à côté de versions ablitérées de GLM, DeepSeek, Gemma et Qwen.",
    terms:
      "Conditions : revente de l’accès interdite et usage de l’API interdit pour les cas à haut risque.",
    us: "Chez {{appName}}, une seule clé parle OpenAI chat completions, Responses et Anthropic Messages. Claude Code s’y connecte directement, modèles de Venice compris.",
    apiLink: "API LLM non censurée : identifiants de modèles, code et limites",
  },
  list: {
    title: "{{count}} IA comme Venice AI, une par une",
    intro:
      "D'après leurs propres pages, vérifiées le {{date}}. Ce que chacune est, quels modèles elle propose, ce que son filtre permet et ce que deviennent vos conversations.",
    heading: "{{number}}. {{name}} : {{kind}}",
    models: "Modèles :",
    filter: "Filtre :",
    privacy: "Confidentialité :",
    price: "Prix :",
    priceValue: "Offre gratuite : {{free}}. Payant : {{plans}}.",
    pro: "Point fort :",
    con: "Revers :",
    forWho: "Choisissez-la si :",
    versusLink: "{{appName}} vs {{name}} : comparaison complète",
    visit: "Visiter {{name}}",
  },
  privacy: {
    title: "Confidentialité : la meilleure carte de Venice",
    intro:
      "La plupart des gens regardent Venice pour la confidentialité. Voici comment les autres se comparent.",
    us: "Sur {{appName}}, les chats incognito vivent dans le stockage local de votre navigateur, pas sur nos serveurs. Effacez les données du navigateur et ils disparaissent.",
    transit:
      "Tout modèle hébergé voit malgré tout votre prompt. Venice, NanoGPT, nous : le message doit atteindre le serveur qui fait tourner le modèle. Seul un outil local le garde sur votre machine.",
    callout:
      "Un historique sur l'appareil garde vos conversations hors des serveurs d'une entreprise. Il ne les cache pas au modèle qui rédige les réponses.",
  },
  stay: {
    title: "Quand Venice reste le bon choix",
    intro: "Parfois, l'original est la meilleure affaire.",
    crypto:
      "Vous détenez du VVV ou du DIEM, ou vous voulez payer chaque requête API depuis un portefeuille USDC, sans compte. Personne d’autre sur cette liste ne le fait de cette façon.",
    versusLink: "{{appName}} vs Venice : le comparatif complet",
  },
  faq: {
    title: "FAQ",
    like: {
      q: "Quelle IA ressemble à Venice AI ?",
      a: "Tout service qui propose des modèles ouverts sans censure et garde vos conversations privées. NanoGPT et le mode incognito de {{appName}} conservent l'historique dans votre navigateur, et les deux proposent les modèles de Venice. FreedomGPT démarre gratuitement, sans compte. LM Studio fait tourner le même type de modèles ouverts sur votre propre machine.",
    },
    best: {
      q: "Quelle est la meilleure alternative à Venice AI ?",
      a: "Tout dépend de la raison du départ. Paiement à l'usage et immense liste de modèles : NanoGPT. Confidentialité totale : LM Studio sur votre propre machine. Un modèle franc avec sa propre vision du monde : uncensored.ai. Modèles non censurés, ouverts et grand public, plus les médias, dans un seul chat avec un seul solde : {{appName}}.",
    },
    free: {
      q: "Existe-t-il une alternative gratuite à Venice AI ?",
      a: "Oui. L’offre gratuite de Venice même, c’est 10 prompts texte et 15 prompts image par jour. FreedomGPT démarre gratuitement et sans compte. LM Studio est gratuit sur votre propre matériel. {{appName}} offre {{guestCredits}} crédits gratuits par mois sans compte et {{freeCredits}} avec un compte, {{maxCredits}} avec la newsletter, modèles non censurés inclus après une confirmation 18+ unique.",
    },
    private: {
      q: "Quelle alternative à Venice est la plus privée ?",
      a: "Un outil local comme LM Studio : le modèle tourne sur votre appareil et les prompts ne le quittent jamais. Parmi les options hébergées, NanoGPT et le mode incognito de {{appName}} gardent l'historique dans votre navigateur. Tout modèle hébergé voit malgré tout le prompt auquel il répond.",
    },
    api: {
      q: "Quelle alternative propose une API non censurée ?",
      a: "NanoGPT, uncensored.ai, Gab AI, OpenRouter et {{appName}} proposent tous des API compatibles OpenAI. Pour des poids ablitérés par API uniquement, OpenUncensored et NEAR AI Cloud les vendent au prix du fournisseur. La couverture varie beaucoup : OpenRouter n’a aucun modèle ablitéré, NanoGPT en a des dizaines. Chez {{appName}}, tout forfait à partir de {{apiSubPrice}} par mois débloque l’API.",
    },
    same: {
      q: "Puis-je utiliser les modèles de Venice ailleurs ?",
      a: "En partie. {{appName}} fait tourner {{veniceModels}} modèles via Venice, dont {{veniceExamples}}, dans le même chat que Claude, GPT et les autres. OpenRouter, NanoGPT et OpenUncensored listent aussi Venice Uncensored.",
    },
    account: {
      q: "Faut-il un compte pour essayer ?",
      a: "Pas sur {{appName}} : le chat incognito fonctionne sans compte. Un compte gratuit garde vos conversations sur tous vos appareils et porte le quota gratuit à {{freeCredits}} crédits par mois.",
    },
    noGpuLink: "Un LLM non censuré en ligne, sans GPU",
    apiLink: "API LLM non censurée : identifiants, code et limites",
    openRouterLink: "Alternatives non censurées à OpenRouter, comparées",
  },
  cta: {
    title: "Privé quand vous voulez. Non censuré quand il le faut.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Démarrez en incognito et choisissez n'importe quel modèle.",
    start: "Lancer un chat incognito",
    models: "Comparer tous les modèles",
  },
};
