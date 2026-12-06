import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "FAQ IA sans censure : modèles, prix et API | {{appName}}",
    description:
      "IA sans censure en réponses directes : meilleurs modèles, ablitérés vs fine-tunés, crédits gratuits sans inscription, prix réels, confidentialité et API.",
    category: "FAQ",
    imageAlt: "Questions sur l'IA sans censure, avec les réponses",
    keywords:
      "FAQ IA sans censure, meilleur chat IA sans censure, meilleur chatbot sans censure, ChatGPT sans restrictions, ChatGPT sans censure, ablitéré ou sans censure, c'est quoi abliterated, IA sans censure gratuite, API IA sans censure, IA sans censure auto-hébergée, IA non censurée, uncensored AI FAQ, UncensoredLM, {{appName}}",
  },
  breadcrumb: "FAQ",
  card: "Meilleur chat IA sans censure, ChatGPT sans restrictions, ablitéré ou sans censure, prix et API. Chaque question, une réponse en une phrase.",
  linkLabel: "FAQ IA sans censure : réponses directes",
  footerLabel: "FAQ IA sans censure",
  back: "IA sans censure",
  hero: {
    category: "FAQ",
    readTime: "5 min de lecture",
    updated: "Mis à jour le {{date}}",
    title: "IA sans censure : les réponses directes",
    subtitle:
      "Les questions qu'on se pose sur le chat IA sans censure, avec la réponse dès la première phrase. Chaque chiffre de cette page est lu en direct dans notre catalogue de modèles et notre grille tarifaire.",
  },
  lead: "{{appName}} est une plateforme de chat IA sans censure avec {{modelCount}} modèles de chat issus de {{labCount}} laboratoires, dont {{uncensored}} dans la catégorie sans censure. Les invités reçoivent {{guestCredits}} crédits gratuits par mois, sans compte. Les formules payantes démarrent à {{subPrice}} par mois.",
  disclosure:
    "Transparence : ce site est le nôtre. Quand une autre plateforme convient mieux à un usage, nous le disons. Les données sur les plateformes viennent de notre comparatif sourcé.",
  toc: "Sur cette page",
  readMore: "En savoir plus",
  best: {
    q: "Quel est le meilleur chat IA sans censure ?",
    a: "Ça dépend de l'usage. Pour de nombreux modèles sans censure et grand public dans un seul chat de navigateur, avec crédits gratuits et sans inscription : {{appName}}. Pour une appli axée sur la confidentialité avec ses propres modèles sans censure : Venice.ai. Pour payer à l'usage sur un énorme catalogue : NanoGPT. Pour le jeu de rôle avec des personnages : Janitor AI ou SillyTavern. Pour une confidentialité totale sur votre propre matériel : Ollama ou LM Studio.",
    tableIntro:
      "Les plateformes les plus comparées, avec prix et filtres tirés de leurs propres pages. Le comparatif complet en couvre {{platformCount}}.",
    link: "Comparatif complet : {{platformCount}} plateformes d'IA sans censure, sources à l'appui",
  },
  different: {
    q: "Qu'est-ce qui distingue {{appName}} ?",
    a: "Des modèles grand public, ablitérés et vraiment non censurés sur un seul compte, et c'est vous qui choisissez le niveau de filtre à chaque chat. {{modelCount}} modèles de chat issus de {{labCount}} laboratoires, les mêmes modèles via une API compatible OpenAI et Anthropic, et toute la plateforme est open source et auto-hébergeable.",
    link: "{{appName}} face à {{platformCount}} autres plateformes",
  },
  chatgpt: {
    q: "Existe-t-il un ChatGPT sans restrictions ?",
    a: "Non. OpenAI garde le même entraînement de sécurité dans chaque modèle GPT, dans ChatGPT, via l'API et sur {{appName}}. Les prompts de jailbreak cessent de marcher à la mise à jour suivante. Ce qui marche, c'est un autre modèle : un modèle ablitéré, c'est-à-dire un modèle grand public dont on a retiré les refus, ou un modèle vraiment sans censure comme UncensoredLM.",
    tableIntro: "Ce qui change quand vous quittez GPT.",
    colOption: "Option",
    colRefusals: "Refus",
    colWorldview: "Vision du monde",
    colExamples: "À essayer sur {{appName}}",
    gpt: {
      name: "ChatGPT / modèles GPT",
      refusals: "Refuse ou esquive sur les sujets sensibles",
      worldview: "Grand public",
    },
    abliterated: {
      name: "Modèles ablitérés",
      refusals: "Refus retirés des poids",
      worldview: "Celle du modèle de base",
    },
    ownWorldview: {
      name: "UncensoredLM",
      refusals: "Entraîné pour répondre",
      worldview: "Opinions politiques à contre-courant",
    },
    gptExamples: "Tous les modèles GPT, filtres compris",
    link: "ChatGPT sans restrictions : les alternatives qui marchent",
    jailbreakLink:
      "Pourquoi les jailbreaks de ChatGPT finissent toujours par casser",
  },
  abliterated: {
    q: "Ablitéré ou sans censure : quelle différence ?",
    a: "L'ablitération est une façon de rendre un modèle sans censure. L'ablitération modifie les poids d'un modèle grand public pour supprimer sa direction de refus : connaissances, style et vision du monde restent les mêmes. Sans censure est le terme générique : il couvre aussi les modèles affinés pour répondre librement et ceux entraînés sur d'autres contenus. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    tableIntro:
      "Trois façons de rendre un modèle sans censure, du plus petit changement au plus grand.",
    colMethod: "Méthode",
    colChanges: "Ce qui change",
    colStays: "Ce qui reste",
    colExamples: "Exemples sur {{appName}}",
    rows: {
      abliterated: {
        method: "Ablitéré",
        changes: "Refus retirés des poids",
        stays: "Connaissances, style d'écriture, vision du monde",
      },
      fineTuned: {
        method: "Fine-tuné",
        changes: "Les refus et souvent la voix",
        stays: "L'essentiel des connaissances du modèle de base",
      },
      ownWorldview: {
        method: "Vision du monde propre",
        changes: "Les données d'entraînement et les réponses elles-mêmes",
        stays: "Rien du cadrage d'un modèle grand public",
      },
    },
    none: "Aucun disponible pour le moment",
    link: "Modèles ablitérés ou sans censure, expliqués en détail",
    hubLink: "Essayer les modèles ablitérés dans le chat",
  },
  models: {
    q: "Quels modèles sans censure puis-je utiliser ?",
    a: "{{count}} modèles de chat sans censure sont disponibles en ce moment, dès {{cheapestCredits}} crédits par message. Chacun renvoie à sa page avec fenêtre de contexte, prix et méthode utilisée.",
    empty:
      "Aucun modèle de chat sans censure n'est disponible sur cette instance pour le moment.",
    colModel: "Modèle",
    colKind: "Type",
    colContext: "Contexte",
    colCredits: "Crédits par message",
    footnote:
      "Les crédits par message couvrent {{input}} tokens d'entrée et {{output}} tokens de sortie sur la route la moins chère. 1 crédit = {{creditValue}}.",
    link: "Tous les modèles sans censure, avec chat en direct",
  },
  free: {
    q: "Existe-t-il une IA sans censure gratuite ?",
    a: "Oui. Les invités reçoivent {{guestCredits}} crédits gratuits par mois, sans compte ni carte. Un compte gratuit avec e-mail confirmé reçoit jusqu'à {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter. Le modèle sans censure le moins cher coûte {{cheapestCredits}} crédits par message.",
    link: "IA sans censure gratuite : ce que chaque plateforme offre vraiment",
    noSignUpLink: "Chat IA non censuré sans inscription : crédits invités",
  },
  noSignUp: {
    q: "Peut-on utiliser une IA non censurée sans inscription ?",
    a: "Oui. Ouvrez {{appName}} en invité dans votre navigateur : vous recevez {{guestCredits}} crédits gratuits par mois sans compte, sans e-mail et sans carte. Confirmez une seule fois avoir au moins 18 ans, choisissez un modèle sans censure et lancez la discussion.",
  },
  price: {
    q: "Combien coûte un chat IA sans censure ?",
    a: "Les formules démarrent à {{subPrice}} par mois : {{planList}}. 1 crédit vaut {{creditValue}}, et chaque page de modèle affiche son prix par message. Les abonnés peuvent recharger avec des packs de crédits ({{packPrice}} pour {{packCredits}} crédits) qui n'expirent jamais.",
    colPlan: "Formule",
    colPrice: "Prix",
    colCredits: "Crédits",
    link: "Tarifs et formules",
  },
  payment: {
    q: "Comment payer ?",
    a: "Actuellement : {{payment}}. Les formules se paient au mois ou à l'année. Les packs de crédits rechargent une formule active et n'expirent jamais.",
    link: "Formules et paiement",
  },
  api: {
    q: "Existe-t-il une API d'IA sans censure ?",
    a: "Oui. Les mêmes modèles sans censure répondent via des endpoints compatibles OpenAI et Anthropic sur {{apiBaseUrl}}. Les clés API se débloquent avec n'importe quel achat, dès {{apiSubPrice}}. Les crédits gratuits ne débloquent pas l'API.",
    link: "API de LLM sans censure : ID de modèles, prix et code",
    docsLink: "Documentation de l'API",
  },
  selfHost: {
    q: "Puis-je l'auto-héberger ?",
    a: "Oui. {{appName}} est open source : le code de l'application est sous licence MIT, le cœur du framework next-vibe sous GPL-3.0. Clonez le dépôt, installez avec Bun et lancez-le. La configuration se fait dans le navigateur.",
    link: "Guide d'auto-hébergement",
    repoLink: "Code source sur GitHub",
  },
  privacy: {
    q: "Les chats IA sans censure sont-ils privés ?",
    a: "Les comptes, les chats et les fichiers sont stockés sur nos propres serveurs en Allemagne. Les chats en navigation privée restent dans votre navigateur, pas sur nos serveurs. Le fournisseur d'IA reçoit chaque prompt pour y répondre. Aucun traceur tiers, aucun pixel publicitaire. Avec un compte, vous pouvez exporter vos données ou supprimer le compte depuis les paramètres.",
    link: "Politique de confidentialité",
  },
  legal: {
    q: "L'IA sans censure est-elle légale ? Faut-il avoir 18 ans ?",
    a: "Utiliser un modèle qui refuse moins est légal. Ce que vous faites des réponses relève des mêmes lois que n'importe quel autre texte. Avant votre premier modèle sans censure, vous confirmez une fois que vous avez 18 ans ou plus.",
  },
  nsfw: {
    q: "Une IA sans censure peut-elle écrire de la fiction pour adultes et des thèmes sombres ?",
    a: "Oui, après la confirmation unique de majorité. Les modèles de la catégorie sans censure écrivent la violence, les méchants et les scènes adultes que les modèles grand public adoucissent ou refusent. Pour les longues histoires, choisissez un modèle avec une grande fenêtre de contexte.",
    link: "IA d'écriture sans censure : modèles et méthode pour la fiction",
    roleplayLink: "Jeu de rôle IA sur des modèles sans censure",
    imageLink: "Générateur d'images IA non censuré : modèles et prix",
    videoLink: "Générateur vidéo IA non censuré ? Tous les modèles comparés",
  },
  gpu: {
    q: "Faut-il un GPU pour utiliser des modèles sans censure ?",
    a: "Non. Chaque modèle tourne dans votre navigateur, sur ordinateur ou téléphone, sans installation. Un GPU ne compte que si vous voulez faire tourner un modèle entièrement sur votre propre matériel.",
    link: "LLM sans censure en ligne, sans GPU",
  },
  cta: {
    title: "Posez votre propre question",
    subtitle:
      "{{guestCredits}} crédits gratuits, sans inscription. Confirmez une fois que vous avez 18 ans ou plus et choisissez un modèle de la catégorie sans censure.",
    try: "Lancer un chat sans censure",
    models: "Comparer les modèles sans censure",
  },
};
