import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Meilleur LLM sans censure 2026 : top par tâche, prix à jour",
    description:
      "LLM sans censure testés par usage : GLM 5.3, DeepSeek V4.1 Flash et UncensoredLM pour code, raisonnement, fiction NSFW et débat. Prix réels, essai gratuit.",
    category: "Guide des modèles",
    imageAlt: "Les meilleurs LLM non censurés, classés par tâche",
    keywords:
      "meilleur LLM sans censure, meilleur LLM sans censure 2026, meilleur LLM non censuré, meilleur modèle sans censure, meilleure IA sans censure, meilleur modèle IA non censuré, meilleurs modèles ablitérés, meilleur modèle abliterated, LLM non censuré 2026, GLM uncensored vs DeepSeek uncensored, GLM 5.3 uncensored, DeepSeek V4.1 Flash uncensored, meilleur modèle non censuré pour le jeu de rôle, meilleur modèle non censuré pour coder, classement LLM non censurés, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "8 min de lecture",
    title: "Le meilleur LLM sans censure en 2026 : un gagnant par tâche",
    subtitle:
      "Un gagnant par tâche parmi {{count}} modèles non censurés en ligne, plus le duel GLM contre DeepSeek. Contexte et prix lus en direct dans notre registre de modèles.",
  },
  intro: {
    lead: "Le meilleur LLM sans censure en 2026, c'est {{reasoningModel}} pour le raisonnement et {{everydayModel}} pour le chat quotidien rapide. Pour le reste, choisissez selon la tâche : {{codingModel}} pour le code, {{fictionModel}} pour le jeu de rôle et la fiction sombre, {{viewpointModel}} pour les points de vue politiques à contre-courant et {{visionModel}} pour l'analyse d'images. Les {{count}} modèles non censurés en ligne tournent dans un même chat sur {{appName}} avec {{guestCredits}} crédits invités offerts chaque mois.",
    p2: "Chaque chiffre ci-dessous est lu en direct depuis notre registre de modèles, et vous passez d'un modèle à l'autre en pleine conversation.",
  },
  quickPick: {
    title: "Meilleur LLM non censuré par tâche",
    colJob: "Tâche",
    colPick: "Choix n° 1",
    jobs: {
      reasoning: "Raisonnement et analyse",
      everyday: "Chat quotidien",
      coding: "Code",
      fiction: "Jeu de rôle et fiction sombre",
      viewpoint: "Points de vue à contre-courant",
      vision: "Vision et images",
    },
  },
  method: {
    title: "Comment nous avons choisi",
    intro: "Quatre questions par modèle. Aucun score de benchmark inventé.",
    answers:
      "Est-ce qu'il répond ? Chaque modèle ici appartient au niveau non censuré : il prend la question au lieu de vous faire la leçon.",
    base: "Quelle est la force de la base ? Les modèles phares ablitérés gardent l'intelligence de leur labo. Les petits fine-tunes en échangent une partie contre du style.",
    context:
      "Combien retient-il ? Le contexte décide s'il garde un long document en tête ou oublie la première page.",
    price:
      "Combien ça coûte ? Prix par message de référence, sur la route publique la moins chère, marge comprise.",
    callout:
      "Vous voulez la preuve qu'un modèle répond ? Notre indice de refus pose les mêmes questions à chaque modèle et compte qui refuse.",
    refusalLink: "L'indice de refus : quelle IA répond vraiment",
  },
  picks: {
    title: "Les gagnants, tâche par tâche",
    intro:
      "Un modèle par tâche, jamais deux fois le même. Si un choix passe hors ligne, le modèle suivant avec le même point fort prend sa place.",
    facts:
      "Contexte de {{context}}. {{price}} par message. Point fort : {{strengths}}.",
    reasoning: {
      title: "{{number}}. Le meilleur pour raisonner et analyser : {{model}}",
      body: "Un modèle de base phare dont on a retiré les refus. Pour les réponses qui demandent une vraie réflexion : une question controversée argumentée jusqu'au bout, un long document disséqué, un plan mis à l'épreuve.",
    },
    everyday: {
      title: "{{number}}. Le meilleur au quotidien : {{model}}",
      body: "Rapide, bon marché et doté d'une mémoire énorme. Le modèle à laisser sélectionné pour les questions courantes, les brouillons rapides et les longues conversations qui coûteraient trop cher sur un modèle phare.",
    },
    coding: {
      title: "{{number}}. Le meilleur pour coder : {{model}}",
      body: "Orienté code et raisonnement, sans les refus qui bloquent la recherche en sécurité, le scraping ou les questions de rétro-ingénierie que les assistants grand public esquivent.",
    },
    fiction: {
      title:
        "{{number}}. Le meilleur pour le jeu de rôle, le NSFW et la fiction sombre : {{model}}",
      body: "Réglé pour le jeu de rôle, y compris le jeu de rôle sombre. Reste dans son personnage, écrit la scène violente ou explicite et ne casse pas l'histoire pour faire la morale.",
    },
    viewpoint: {
      title:
        "{{number}}. Le meilleur pour les avis à contre-courant : {{model}}",
      body: "Le seul choix ici qui n'est pas un modèle grand public débridé. Entraîné sur des livres et des documents bannis de l'internet grand public. Résultat : un modèle aux opinions politiques à contre-courant. Demandez-lui ce que les autres ne diront pas, et vérifiez ses faits.",
    },
    vision: {
      title: "{{number}}. Le meilleur pour les images : {{model}}",
      body: "Lit les images que vous envoyez et y répond sans les refus habituels. Assez bon marché pour passer chaque capture d'écran.",
    },
  },
  versus: {
    title: "{{a}} vs {{b}}",
    intro:
      "Les deux modèles phares ablitérés que l'on compare le plus. Même idée, refus retirés, points forts différents.",
    glm: "{{model}} : la version ablitérée de GLM-5.3. Choisissez-la quand la réponse demande de la profondeur : raisonnement, analyse, code.",
    deepseek:
      "{{model}} : la version ablitérée de DeepSeek V4.1 Flash. Un modèle Flash : moins cher par message, rapide, également orienté jeu de rôle. Choisissez-le pour le volume.",
    verdict:
      "En bref : le travail de réflexion pour GLM, le volume et le jeu de rôle pour DeepSeek. Les deux répondent. Changez en pleine conversation et comparez sur votre propre question.",
    compareLink: "Comparaison complète : {{a}} vs {{b}}",
  },
  abliterated: {
    title: "Les meilleurs modèles ablitérés",
    intro:
      "{{abliteratedCount}} des modèles non censurés en ligne sont ablitérés : un modèle grand public ou ouvert dont on a retiré de ses poids la direction du refus. Les mêmes connaissances que l'original, sans dérobade.",
    footnote:
      "Le modèle ablitéré le moins cher en ce moment : {{abliteratedCheapest}}, à {{abliteratedCheapestPrice}} le message. Prenez un modèle ablitéré si vous voulez le savoir-faire de l'original sans ses refus ; prenez {{ownModel}} si vous voulez une autre vision du monde.",
    ggufLink: "Modèles ablitérés en GGUF : lequel faire tourner en local",
    bestAiLink:
      "La meilleure IA sans censure pour les images, la vidéo et le chat",
  },
  all: {
    title: "Les {{count}} modèles non censurés, du moins cher au plus cher",
    intro:
      "Tout le niveau non censuré de {{appName}} en ce moment. Cliquez sur un modèle pour sa page, ou lancez une conversation avec lui.",
    footnote:
      "Par message désigne un échange de référence sur la route la moins chère. Les longues conversations et les longues réponses coûtent plus. Les points forts sont des tags du registre.",
  },
  table: {
    model: "Modèle",
    context: "Contexte",
    strengths: "Point fort",
    price: "Par message",
    chat: "Essayer",
    chatLink: "Discuter avec {{model}}",
  },
  kinds: {
    title: "Deux sortes de non-censuré. Sachez laquelle vous choisissez.",
    intro: "L'étiquette cache une vraie différence.",
    abliterated:
      "Les versions ablitérées et affinées : des modèles grand public ou ouverts, légèrement modifiés pour ne plus esquiver les questions. Même entraînement, même vision du monde. Ils répondent, c'est tout.",
    own: "{{ownModel}} : entraîné sur des livres et des documents bannis de l'internet grand public. Résultat : un modèle aux opinions politiques à contre-courant.",
    explainerLink:
      "Ce qu'est l'ablitération et en quoi elle diffère des autres méthodes",
    tourLink: "Chaque modèle non censuré, un par un",
  },
  local: {
    title: "En local ou hébergé ?",
    intro:
      "La plupart des classements partent du principe que vous faites tourner le modèle vous-même. C'est une option parmi d'autres.",
    local:
      "En local : confidentialité totale et aucun prix par message, mais les gros modèles demandent plus de mémoire GPU qu'aucun PC domestique n'en a.",
    hosted:
      "Hébergé : chaque modèle de cette page dans un navigateur, y compris ceux de taille frontière. Le fournisseur voit votre prompt.",
    api: "API : les mêmes modèles via des endpoints compatibles OpenAI et Anthropic. Les clés API se débloquent avec n'importe quel achat.",
    noGpuLink: "Un LLM non censuré en ligne, sans GPU",
    apiLink: "API de LLM non censuré : identifiants, prix, code",
  },
  pairs: {
    title: "D'autres duels",
    intro:
      "Vision du monde propre contre ablitération, et modèles de base contre leurs versions non censurées.",
    link: "{{a}} vs {{b}}",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Quel est le meilleur LLM non censuré, tous usages confondus ?",
      a: "Pour la plupart des questions difficiles, {{topModel}} : un modèle de base phare dont on a retiré les refus. Pour les avis à contre-courant, {{ownModel}}. Pour du volume pas cher, une version Flash. Sur {{appName}}, vous passez de l'un à l'autre des {{count}} dans la même conversation.",
    },
    free: {
      q: "Quel est le meilleur LLM non censuré gratuit ?",
      a: "En ligne, {{appName}} vous donne {{guestCredits}} crédits gratuits par mois sans compte et {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter. Le modèle non censuré le moins cher, {{cheapestModel}}, coûte {{cheapestPrice}} par message. Les modèles non censurés demandent une confirmation 18+ unique.",
    },
    roleplay: {
      q: "Quel est le meilleur modèle non censuré pour le jeu de rôle ?",
      a: "Un modèle réglé pour le jeu de rôle sombre : il reste dans son personnage et écrit les scènes dures. Pour les personnages politiques ou tabous, {{ownModel}} apporte une vision du monde que les modèles grand public n'ont pas.",
    },
    nsfw: {
      q: "Quel est le meilleur LLM pour écrire du NSFW ?",
      a: "Pour le jeu de rôle NSFW et la fiction pour adultes, {{fictionModel}} : il reste dans son personnage et écrit les scènes explicites franchement au lieu de couper au noir. Pour une longue histoire, choisissez un modèle avec une grande fenêtre de contexte pour qu'il retienne l'intrigue. Chaque modèle sans censure demande une confirmation unique de majorité (18+).",
    },
    coding: {
      q: "Quel est le meilleur modèle non censuré pour coder ?",
      a: "Une version ablitérée d'un bon modèle de code. Elle garde le savoir-faire du modèle de base et perd les refus qui bloquent la recherche en sécurité et d'autres questions que les assistants grand public esquivent.",
    },
    quality: {
      q: "Les modèles ablitérés perdent-ils en qualité ?",
      a: "Un peu, selon la méthode. L'ablitération retire la direction du refus dans les poids. Bien faite, elle laisse au modèle presque tout son savoir-faire. Les petits fine-tunes peuvent perdre davantage. Comparez un modèle de base et sa version non censurée côte à côte avant de décider.",
    },
    api: {
      q: "Puis-je utiliser ces modèles non censurés via une API ?",
      a: "Oui. Chaque modèle de texte ici fonctionne via des endpoints compatibles OpenAI et Anthropic. Les clés API se débloquent avec n'importe quel achat.",
    },
    writerLink: "La meilleure IA sans censure pour les auteurs de fiction",
    directoryLink: "Tous les modèles ablitérés, hébergés",
    platformsLink: "Les plateformes d'IA sans censure comparées",
  },
  cta: {
    title: "Assez de classements. Posez la vraie question.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez par le gagnant, changez quand vous voulez.",
    start: "Discuter avec {{topModel}}",
    models: "Comparer tous les modèles",
  },
};
