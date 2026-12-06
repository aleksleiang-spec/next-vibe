import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek R1 en 2026 : encore utile ? Ce qui l'a remplacé",
    description:
      "DeepSeek R1 tourne encore, mais n'est plus le meilleur DeepSeek. Ce qu'est R1, ce qu'apportent V4 Pro et V4.1 Flash, et les versions sans censure.",
    category: "Guide des modèles",
    imageAlt: "DeepSeek R1 à côté des modèles DeepSeek V4 actuels",
    keywords:
      "DeepSeek R1, DeepSeek R1 2026, DeepSeek R1 vs V4, DeepSeek R1 non censuré, alternative à DeepSeek R1, DeepSeek V4 Pro, DeepSeek V4.1 Flash, DeepSeek sans restriction, DeepSeek ablitéré, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "6 min de lecture",
    title: "DeepSeek R1 en 2026 : toujours valable, ou l’heure de changer ?",
    subtitle:
      "Ce qu'est R1, sa place dans notre catalogue aujourd'hui, et quel modèle DeepSeek ouvrir à la place. Caractéristiques et prix en direct pour les cinq.",
  },
  intro: {
    lead: "DeepSeek R1 a fait entrer les modèles de raisonnement ouverts dans le grand public début 2025. Il tourne toujours sur {{appName}}, mais nous le classons en ancienne génération : les modèles DeepSeek plus récents font le même travail avec plus de contexte et pour moins cher.",
    p2: "Si vous cherchez un DeepSeek non censuré : ce n'est pas R1. Il est dans notre niveau Ouvert, avec moins de restrictions que ChatGPT mais des refus appris toujours en place. Les versions non censurées ci-dessous en sont débarrassées.",
  },
  answer: {
    title: "La réponse courte",
    status:
      "{{r1Name}} fonctionne encore : environ {{r1Price}} par message, {{r1Context}} tokens de contexte, texte seul. Nous le classons en ancienne génération.",
    instead:
      "Pour le raisonnement difficile, prenez {{proName}}. Pour le travail quotidien à petit prix, {{flashName}}, environ {{flashPrice}} par message.",
    uncensored:
      "Pour un DeepSeek sans refus, prenez {{uncensoredName}}, environ {{uncensoredPrice}} par message, après une confirmation unique de majorité.",
  },
  what: {
    title: "Ce qu'est R1",
    intro: "D'après les fiches de modèle de DeepSeek.",
    release:
      "Sorti par DeepSeek en janvier 2025, modèle de raisonnement à poids ouverts sous licence MIT.",
    size: "Un modèle mixture-of-experts : 671 milliards de paramètres au total, environ 37 milliards actifs par token.",
    update:
      "Mis à jour en mai 2025 sous le nom R1-0528, la version vers laquelle nous routons aujourd'hui.",
    thinking:
      "Il rédige son raisonnement avant la réponse. Utile en maths et en logique, mais chaque réponse consomme des tokens de sortie en plus.",
  },
  models: {
    title: "R1 et la gamme DeepSeek actuelle",
    intro:
      "Niveau, paramètres, contexte, entrée d'images et prix par message, lus en direct dans notre catalogue au chargement de la page.",
    colModel: "Modèle",
    colTier: "Niveau",
    colParams: "Paramètres",
    colContext: "Contexte",
    colImages: "Lit les images",
    colPrice: "Par message",
    legacy:
      "Ancienne génération : toujours en ligne, remplacé par des modèles plus récents",
    reasoning: "Étiqueté raisonnement",
    paramsValue: "{{count}} Md",
    unknown: "Non publié",
    yes: "Oui",
    no: "Non",
    footnote:
      "Chaque nom renvoie à sa fiche complète. Par message signifie un message de référence sur la route la moins chère que nous servons.",
  },
  switch: {
    title: "Par quoi le remplacer",
    intro: "Choisissez selon l'usage que vous aviez de R1.",
    reasoning: {
      title: "Raisonnement difficile, maths, code long : {{proName}}",
      body: "1 600 milliards de paramètres et {{proContext}} tokens de contexte, conçu pour analyser des bases de code entières et enchaîner les étapes. Environ {{proPrice}} par message.",
    },
    cheap: {
      title: "Questions du quotidien et code rapide : {{flashName}}",
      body: "Étiqueté rapide, lit les images, environ {{flashPrice}} par message : moins cher que R1 pour la plupart des conversations.",
    },
    uncensored: {
      title: "Sans refus : {{uncensoredName}}",
      body: "DeepSeek V4.1 Flash sans les refus. Mêmes connaissances, plus de sermons. {{csfName}} est une seconde version ablitérée, étiquetée raisonnement.",
    },
    keep: {
      title: "Quand R1 reste pertinent",
      body: "Vous avez des prompts calibrés pour R1 et voulez exactement le même comportement, ou vous comparez d'anciens résultats. Sinon, passez à autre chose.",
    },
    callout:
      "Nous n'avons pas mené nos propres benchmarks entre R1 et V4. Ces conseils suivent les étiquettes du catalogue, le contexte et le prix, pas un classement.",
  },
  censorship: {
    title: "DeepSeek R1 est-il censuré ?",
    intro:
      "Oui, sur deux niveaux, et un seul dépend de l'endroit où vous le faites tourner.",
    app: "L'application de DeepSeek ajoute une couche de modération sur les sujets sensibles en Chine. Les autres hébergeurs, nous compris, n'appliquent pas cette couche.",
    model:
      "Le modèle lui-même a été entraîné à refuser ou à esquiver certaines demandes. C'est pourquoi nous classons {{r1Name}} en Ouvert, pas en Non censuré.",
    abliterated:
      "Les versions ablitérées comme {{uncensoredName}} retirent des poids les refus appris. Rien d'autre ne change.",
    worldview:
      "L'ablitération garde la vision du monde du modèle de base. Pour des positions politiques à contre-courant, interrogez {{ownModel}}, entraîné sur des livres et des documents bannis de l'internet grand public.",
    deepLink: "DeepSeek non censuré en ligne : les deux niveaux expliqués",
  },
  price: {
    title: "Ce que ça coûte",
    intro:
      "Tous les modèles DeepSeek se paient avec les mêmes crédits que les autres. {{r1Name}} coûte environ {{r1Price}} par message.",
    guest:
      "Sans compte : {{guestCredits}} crédits gratuits par mois, de quoi comparer R1 à ses successeurs.",
    free: "Compte gratuit : {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter.",
    plans:
      "Abonnements : {{planList}} par mois. Chaque abonnement inclut tous les modèles DeepSeek.",
    consent:
      "Les versions non censurées demandent une confirmation unique de majorité avant le premier message.",
    pricingLink: "Voir les abonnements et le prix des crédits",
    modelLink: "{{model}} : caractéristiques et prix en direct",
  },
  faq: {
    title: "FAQ",
    still: {
      q: "Peut-on encore utiliser DeepSeek R1 ?",
      a: "Oui. {{r1Name}} tourne sur {{appName}} pour environ {{r1Price}} par message. Nous le classons en ancienne génération car des modèles DeepSeek plus récents l'ont remplacé.",
    },
    replaced: {
      q: "Qu'est-ce qui a remplacé DeepSeek R1 ?",
      a: "Notre catalogue désigne {{successor}} comme successeur pour le travail quotidien. Pour le raisonnement le plus exigeant, {{proName}}. Les deux offrent bien plus de contexte que R1.",
    },
    uncensored: {
      q: "Existe-t-il un DeepSeek R1 non censuré ?",
      a: "Nous servons à la place des versions non censurées du plus récent DeepSeek V4.1 Flash : {{uncensoredName}} et {{csfName}}. Elles sont ablitérées, les refus appris ont donc disparu.",
    },
    free: {
      q: "Peut-on utiliser DeepSeek gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte gratuit. De quoi envoyer de nombreux messages à {{flashName}}.",
    },
    local: {
      q: "Puis-je faire tourner R1 sur mon ordinateur ?",
      a: "Le modèle complet compte 671 milliards de paramètres et demande du matériel de serveur. Les petites versions distillées tournent en local, mais ce sont d'autres modèles, plus faibles. Notre guide GGUF explique comment choisir la taille du téléchargement.",
    },
    api: {
      q: "Peut-on appeler ces modèles par API ?",
      a: "Oui. Tout achat débloque les clés API, et chaque modèle de cette page fonctionne via notre endpoint compatible OpenAI.",
    },
    apiLink: "Démarrage rapide : l'API DeepSeek non censurée",
    flashLink: "GLM 5.3 Flash ou DeepSeek V4.1 Flash, non censurés",
    ggufLink: "Modèles GGUF ablitérés : choisir la quantification",
  },
  sources: {
    title: "Sources",
    intro:
      "Faits de sortie consultés le {{checked}}. Niveaux, caractéristiques et prix viennent de notre catalogue à l'affichage de la page.",
    r1Card:
      "Fiche du modèle DeepSeek-R1 : sortie en janvier 2025, licence MIT, 671 milliards de paramètres au total et 37 milliards actifs.",
    r10528Card:
      "Fiche du modèle DeepSeek-R1-0528 : la mise à jour de mai 2025.",
    deepseekDocs:
      "Documentation API de DeepSeek : les modèles que DeepSeek sert aujourd'hui sous ses propres noms.",
    registry:
      "Notre catalogue de modèles (open source) : la route de R1, son statut ancienne génération et les modèles DeepSeek actuels.",
  },
  cta: {
    title: "Essayez DeepSeek sans les refus",
    subtitle:
      "{{uncensoredName}} à côté de R1, dans le même chat. {{guestCredits}} crédits gratuits par mois, sans compte.",
    start: "Discuter avec DeepSeek non censuré",
    models: "Comparer tous les modèles",
  },
};
