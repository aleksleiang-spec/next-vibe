import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "IA sans restrictions : ce qui existe vraiment en 2026",
    description:
      "L'IA sans restrictions existe : des modèles sans censure qui répondent là où ChatGPT refuse. Ce qui disparaît, ce qui reste, et où l'essayer sans compte.",
    category: "IA non censurée",
    imageAlt: "Un chat IA sans restrictions de sujets",
    keywords:
      "IA sans restrictions, IA sans limites, IA sans restriction, intelligence artificielle sans restrictions, IA sans censure, appli IA sans restrictions, IA qui n'a pas de restrictions, alternative à ChatGPT sans restrictions, IA avec le moins de restrictions, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "IA non censurée",
    readTime: "7 min de lecture",
    title: "IA sans restrictions : lesquelles répondent vraiment",
    subtitle:
      "{{uncensored}} modèles sans censure, sans compte, une seule confirmation 18+. Ce qui disparaît quand vous changez de modèle, et ce qui ne disparaît jamais.",
  },
  intro: {
    lead: "Oui, l'IA sans restrictions existe : les modèles sans censure répondent aux questions que les chatbots grand public refusent, sans leçon de morale. Sur {{appName}}, vous en avez {{uncensored}} dans le navigateur, avec {{guestCredits}} crédits offerts chaque mois et sans compte.",
    p2: "Il en existe deux sortes. Les modèles ablitérés sont des modèles grand public légèrement modifiés pour ne plus se dérober : mêmes connaissances, plus de refus. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
  },
  answer: {
    title: "La réponse courte",
    exists:
      "Aucune restriction de sujet : choisissez un modèle sans censure comme {{fastName}} ou {{deepName}}. Nous n'ajoutons aucun filtre de contenu par-dessus.",
    mainstream:
      "ChatGPT, Gemini et Claude gardent les règles de leur éditeur partout : dans leurs applis, via l'API et dans tout autre chat qui les propose.",
    where:
      "Aucune restriction matérielle : les modèles hébergés tournent dans un onglet du navigateur. En local, il faut une bonne carte graphique, et les gros modèles demandent plus de mémoire qu'un PC domestique n'en a.",
  },
  restrictions: {
    title: "Les restrictions qui disparaissent, et celles qui restent",
    intro:
      "« Sans restrictions » recouvre plusieurs choses. Les voici une par une, sans enjoliver.",
    colLimit: "Restriction",
    colMainstream: "Chatbot grand public",
    colUncensored: "Modèle sans censure sur {{appName}}",
    rows: {
      topics: {
        limit: "Sujets refusés",
        mainstream:
          "Drogues, armes, sexe, sécurité, politique : souvent refusés.",
        uncensored: "Il répond. Le réflexe de refus a été retiré du modèle.",
      },
      lectures: {
        limit: "Avertissements et leçons de morale",
        mainstream: "Des mises en garde avant la réponse, ou à sa place.",
        uncensored:
          "Une réponse directe. Demandez des mises en garde si vous en voulez.",
      },
      platform: {
        limit: "Filtre ajouté par la plateforme",
        mainstream: "Des couches de modération par-dessus le modèle.",
        uncensored:
          "Aucun. Votre prompt arrive au modèle tel que vous l'avez écrit.",
      },
      account: {
        limit: "Compte et numéro de téléphone",
        mainstream: "Beaucoup de fonctions seulement après inscription.",
        uncensored:
          "Sans compte : {{guestCredits}} crédits offerts par mois, et vos conversations restent dans votre navigateur.",
      },
      usage: {
        limit: "Limites d'utilisation",
        mainstream: "Un plafond de messages par jour ou par heure.",
        uncensored:
          "Des crédits, pas de plafond. Les crédits offerts se renouvellent chaque mois ; les abonnements dès {{subPrice}} en ajoutent.",
      },
      law: {
        limit: "La loi",
        mainstream: "S'applique.",
        uncensored:
          "S'applique toujours. Ce que vous faites d'une réponse vous regarde.",
      },
    },
  },
  models: {
    title: "Des modèles sans restriction de sujet",
    intro:
      "En direct depuis notre registre de modèles. Choisissez selon la tâche ; vous changez de modèle dans le même chat.",
    colModel: "Modèle",
    colStrengths: "Point fort",
    colContext: "Contexte",
    colPrice: "Par message",
    colChat: "Essayer",
    chatLink: "Discuter avec {{model}}",
    footnote:
      "{{count}} choix parmi {{uncensored}} modèles sans censure. {{fastName}} coûte environ {{fastPrice}} le message, {{deepName}} environ {{deepPrice}}.",
    bestLink: "La meilleure IA sans censure pour chaque tâche",
    allLink: "Les {{modelCount}} modèles et leurs prix",
  },
  ways: {
    title: "Trois façons d'avoir une IA sans restrictions",
    intro: "De la plus simple à la plus exigeante.",
    hosted:
      "Hébergée, dans le navigateur : ouvrez un chat sur {{appName}}, confirmez une fois vos 18 ans, choisissez un modèle sans censure. Rien à installer.",
    local:
      "En local, sur votre PC : Ollama ou LM Studio avec un modèle ablitéré téléchargé. Confidentialité totale, mais les petits modèles sont plus faibles et les gros exigent du matériel sérieux.",
    api: "Par API : les mêmes modèles sans censure via des endpoints compatibles OpenAI et Anthropic, pour vos propres applis et outils. Les clés se débloquent avec n'importe quel achat.",
    noGpuLink: "Un LLM sans censure en ligne, sans GPU",
    ollamaLink: "Modèles sans censure dans Ollama : quoi télécharger",
    apiLink: "API de LLM sans censure : identifiants de modèles et code",
  },
  chatgpt: {
    title: "Existe-t-il un ChatGPT sans restrictions ?",
    intro: "Non. Et les prompts de jailbreak ne règlent rien.",
    p1: "Les modèles GPT gardent les règles d'OpenAI dans chaque appli et via l'API. Les jailbreaks cessent de marcher à la mise à jour suivante. Ce qui marche, c'est un autre modèle : sur {{appName}}, GPT et les modèles sans censure sont dans le même chat. Vous changez de modèle, pas d'appli.",
    altLink: "Alternatives à ChatGPT sans censure, comparées",
    jailbreakLink:
      "Pourquoi les jailbreaks cassent, et ce qui marche à la place",
  },
  limits: {
    title: "Ce que « sans restrictions » ne veut pas dire",
    intro:
      "Retirer les refus change ce qu'un modèle accepte de dire. Rien d'autre.",
    wrong:
      "Il peut se tromper. Un modèle qui ne refuse jamais dit aussi rarement « je ne sais pas ». Vérifiez les faits qui comptent.",
    cutoff:
      "Il connaît ses données d'entraînement. Pour l'actualité de la semaine, passez par un média ou une recherche web.",
    cost: "Ce n'est pas illimité. Les crédits offerts couvrent des dizaines de messages par mois sur {{fastName}} ; un usage intensif demande un abonnement.",
    law: "La loi ne change pas. Nous ne censurons pas les réponses ; ce que vous en faites relève de votre responsabilité.",
    callout:
      "Nous n'ajoutons ni filtre de contenu, ni couche de sécurité, ni étape de refus aux modèles sans censure.",
    refusalLink: "L'indice de refus : quelle IA répond à quoi",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Existe-t-il une IA sans restrictions ?",
      a: "Oui. Les modèles sans censure répondent sur les sujets que les chatbots grand public refusent. {{appName}} en propose {{uncensored}}, sans filtre de contenu supplémentaire.",
    },
    free: {
      q: "Existe-t-il une IA sans restrictions gratuite ?",
      a: "Oui, dans la limite d'un quota mensuel : {{guestCredits}} crédits offerts sans compte, {{freeCredits}} avec un compte gratuit et {{maxCredits}} avec la newsletter. Tous les modèles sans censure sont inclus.",
    },
    chatgpt: {
      q: "Peut-on retirer les restrictions de ChatGPT ?",
      a: "Pas de façon fiable. GPT garde les règles d'OpenAI partout où il tourne, et les jailbreaks finissent corrigés. Passez plutôt à un modèle sans censure ; sur {{appName}}, c'est un clic dans le même chat.",
    },
    account: {
      q: "Faut-il un compte ou un numéro de téléphone ?",
      a: "Non. Ouvrez un chat incognito, confirmez une fois que vous avez 18 ans ou plus, et posez votre question. Un compte ajoute seulement des crédits et synchronise vos conversations entre appareils.",
    },
    legal: {
      q: "Est-il légal d'utiliser une IA sans restrictions ?",
      a: "La question pose rarement problème ; ce que vous faites de la réponse, parfois. C'est la loi de votre pays qui s'applique, comme pour n'importe quel livre ou site web. Ceci n'est pas un conseil juridique.",
    },
    api: {
      q: "Puis-je utiliser ces modèles dans ma propre appli ?",
      a: "Oui. N'importe quel achat débloque des clés API pour des endpoints compatibles OpenAI et Anthropic, avec les mêmes modèles sans censure.",
    },
    hubLink: "Chat IA sans censure : modèles, prix, démarrage",
    modelsGuideLink: "Modèles d'IA sans censure : ce que chacun fait le mieux",
    freeLink: "IA sans censure gratuite : chaque offre gratuite vérifiée",
    faqLink: "FAQ IA sans censure : les réponses courtes",
  },
  cta: {
    title: "Demandez ce que les autres IA refusent",
    subtitle:
      "{{guestCredits}} crédits offerts par mois, sans compte. {{uncensored}} modèles sans censure, une seule confirmation 18+.",
    start: "Lancer un chat sans censure",
    models: "Comparer tous les modèles",
  },
};
