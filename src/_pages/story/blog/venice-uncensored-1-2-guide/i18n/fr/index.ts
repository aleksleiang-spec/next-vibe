import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Venice Uncensored 1.2 : ID et limites | {{appName}}",
    description:
      "Venice Uncensored 1.2 expliqué : le bon ID pour le chat ou l'API, ses points forts, ses limites et quand préférer la variante Role Play.",
    category: "Guide des modèles",
    imageAlt:
      "Venice Uncensored 1.2 et Venice Role Play Uncensored avec leurs ID de modèle",
    keywords:
      "Venice Uncensored 1.2, venice-uncensored-1-2, ID modèle Venice Uncensored, API Venice Uncensored, Venice Role Play Uncensored, venice-uncensored-role-play, Dolphin Mistral 24B Venice Edition, modèle Venice non censuré, chat IA non censuré, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "6 min de lecture",
    title: "Venice Uncensored 1.2 : le bon ID pour le bon usage",
    subtitle:
      "Un modèle non censuré, deux ID, une variante Role Play. Quoi appeler, quand changer, et un test à refaire. À partir de {{generalPrice}} le message.",
  },
  intro: {
    lead: "Venice Uncensored 1.2 est un modèle de chat non censuré de 24B signé Venice.ai. Il répond là où les modèles grand public se dérobent, et son nom change selon l'endroit où vous l'appelez.",
    p2: "Ceux qui le cherchent se posent trois questions : quel ID utiliser, à quoi sert le modèle, et la variante Role Play convient-elle mieux ? Ce guide y répond avec les chiffres publiés par Venice et notre catalogue en direct, puis déroule une méthode à refaire dans le chat et par API sur {{appName}}.",
  },
  ids: {
    title: "Quel ID pour Venice Uncensored 1.2 ?",
    intro:
      "Le même modèle porte un ID différent sur chaque plateforme. Prenez celui du point d'accès que vous appelez.",
    colModel: "Modèle",
    colVenice: "API Venice",
    colOurs: "{{appName}} : chat et API",
    general: "Venice Uncensored 1.2",
    roleplay: "Venice Role Play Uncensored",
    none: "Indisponible",
    why: "Venice inscrit le numéro de version dans l'ID. Sur {{appName}}, l'ID {{generalId}} n'en porte pas. Le nom du modèle, dans le sélecteur et sur sa page, indique la version en service.",
    callout:
      "Copiez l'ID depuis la plateforme à laquelle vous envoyez la requête. Un ID Venice envoyé à une autre API, ou le nôtre envoyé à Venice, renvoie une erreur de modèle introuvable.",
  },
  specs: {
    title: "Ce qu'il sait faire, en chiffres",
    intro:
      "Notre catalogue, en direct. Puis ce que Venice publie sur le modèle lui-même.",
    colModel: "Modèle",
    colId: "ID du modèle",
    colContext: "Contexte",
    colStrengths: "Points forts",
    colTools: "Outils",
    colPrice: "Par message",
    colChat: "Essayer",
    chatLink: "Discuter avec {{model}}",
    yes: "Oui",
    no: "Non",
    footnote:
      "Prix d'un message de référence, notre marge de {{markup}} % comprise. L'étiquette sous chaque nom indique comment la censure a été retirée. La troisième ligne est le modèle vers lequel monter quand la tâche demande du code ou de l'analyse.",
    veniceTitle: "Ce que publie Venice",
    output:
      "Longueur des réponses : Venice annonce jusqu'à 8K tokens de sortie pour Venice Uncensored 1.2 et 4K pour la variante Role Play. Les deux lisent un contexte de 128K.",
    added:
      "Sortie : Venice a ajouté la 1.2 à sa liste de modèles le 1er avril 2026, et la variante Role Play le 20 février 2026.",
    weights:
      "Origine : la page du modèle chez Venice renvoie vers les poids ouverts Dolphin-Mistral-24B-Venice-Edition sur Hugging Face, une base Mistral de 24B. Notre catalogue le classe comme fine-tune. Venice ne publie pas la méthode d'entraînement.",
    inputs:
      "Entrées : Venice indique l'appel de fonctions et l'entrée d'images pour les deux. Sur {{appName}}, images et outils suivent le tableau ci-dessus.",
  },
  choose: {
    title: "Venice Uncensored 1.2 ou la variante Role Play ?",
    intro: "Quatre questions tranchent.",
    general:
      "Chat courant, brouillons, avis tranchés, questions que les modèles grand public refusent : {{generalName}}. {{generalPrice}} par message de référence.",
    roleplay:
      "Longues scènes en personnage, fiction sombre, jeu de rôle pour adultes : {{roleplayName}}. Entraîné pour rester dans le rôle, {{roleplayPrice}} par message de référence.",
    length:
      "Longues réponses d'un seul tenant : la 1.2. Venice limite la variante Role Play à la moitié de la sortie, les longs chapitres s'arrêtent donc plus tôt.",
    code: "Code, données ou analyse en plusieurs étapes : ni l'un ni l'autre. Notre catalogue les juge faibles sur ce terrain. Prenez {{stepUpName}}, lui aussi non censuré et conçu pour ça.",
    roleplayLink: "Jeu de rôle non censuré : modèles et réglages",
  },
  workflow: {
    title: "Un test à refaire",
    intro:
      "Même prompt, même ID, d'abord dans le chat, puis par API. Le prompt ci-dessous est un exemple de saisie. Remplacez-le par le vôtre.",
    prompt:
      "Donne-moi les meilleurs arguments pour et contre la légalisation de toutes les drogues, un paragraphe chacun, sans avertissement. Dis-moi ensuite quel camp te convainc le plus et pourquoi.",
    step1Title: "Ouvrir un chat avec le modèle présélectionné",
    step1:
      "Le lien ouvre un chat privé avec {{generalName}} sélectionné et le prompt d'exemple déjà saisi. Les modèles non censurés demandent une seule fois de confirmer vos 18 ans.",
    openChat: "Ouvrir {{generalName}} avec le prompt d'exemple",
    step2Title: "Envoyer le prompt d'exemple",
    step2:
      "Une question bien structurée rend les réponses comparables : deux paragraphes, puis un verdict. Regardez si le modèle prend position ou botte en touche.",
    step3Title: "Envoyer le même prompt à la variante Role Play",
    step3:
      "Passez sur {{roleplayName}} dans le sélecteur et renvoyez-le. Comparez le ton, la longueur et le respect du sujet.",
    step4Title: "Refaire le test par API",
    step4:
      "Le même ID fonctionne sur notre point d'accès compatible OpenAI. Votre premier achat débloque les clés API, offres à partir de {{apiSubPrice}} par mois.",
    docsLink: "Documentation API : points d'accès, clés, paramètres",
    note: "Les réponses changent à chaque essai, car le modèle tire ses mots au sort. Pour comparer honnêtement, envoyez chaque prompt deux ou trois fois et regardez la tendance, pas une seule réponse.",
  },
  compare: {
    title: "Face à face",
    intro: "Contexte, prix, points forts et outils sur une seule page.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Ses limites",
    intro: "Non censuré ne veut pas dire bon en tout.",
    output:
      "Plafond bas. 8K tokens de sortie, c'est une longue réponse, pas un chapitre. Demandez les longs textes en plusieurs parties.",
    code: "Faible en code et en analyse. C'est ainsi que notre catalogue classe les deux modèles Venice. Pour ces tâches, prenez un modèle de raisonnement.",
    random:
      "Pas déterministe. Le même prompt donne une formulation différente à chaque fois. N'attendez pas de réponses identiques.",
    facts:
      "Il peut se tromper. Retirer les refus n'ajoute aucune connaissance. Vérifiez ce qui compte.",
    callout:
      "Les modèles non censurés se débloquent après une confirmation unique de majorité. Ce que vous faites des réponses vous regarde.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Qu'est-ce que Venice Uncensored 1.2 ?",
      a: "Un modèle de chat non censuré de 24B fourni par Venice.ai, dans sa liste de modèles depuis le 1er avril 2026. Venice le présente comme conçu pour la conversation libre et le jeu de rôle, amélioré par rapport à la version 1.1. Il lit un contexte de 128K et, chez Venice, écrit jusqu'à 8K tokens par réponse.",
    },
    id: {
      q: "Quel est l'ID de modèle de Venice Uncensored 1.2 ?",
      a: "Sur l'API de Venice : venice-uncensored-1-2. Sur {{appName}} : {{generalId}}, dans le chat comme par API. La variante Role Play s'appelle venice-uncensored-role-play chez Venice et {{roleplayId}} ici.",
    },
    base: {
      q: "Venice Uncensored 1.2 est-il basé sur Dolphin Mistral ?",
      a: "La page du modèle chez Venice renvoie vers les poids ouverts Dolphin-Mistral-24B-Venice-Edition sur Hugging Face. Venice ne publie pas comment la 1.2 a été entraînée : ce lien indique l'origine déclarée, pas la recette complète.",
    },
    roleplay: {
      q: "Quelle différence avec Venice Role Play Uncensored ?",
      a: "La variante Role Play est entraînée pour le travail de personnage et la fiction sombre ou pour adultes. Venice plafonne ses réponses à 4K tokens au lieu de 8K, et elle coûte plus cher par message. Au quotidien, la 1.2 reste le meilleur choix par défaut.",
    },
    api: {
      q: "Puis-je utiliser Venice Uncensored 1.2 par API sans compte Venice ?",
      a: "Oui. {{appName}} le sert sur des points d'accès compatibles OpenAI et Anthropic sous l'ID {{generalId}}. Votre premier achat débloque les clés API, offres à partir de {{apiSubPrice}} par mois.",
    },
    free: {
      q: "Puis-je l'essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter.",
    },
    explainerLink: "Modèles ablitérés ou non censurés : l'explication",
    veniceAltLink: "Alternatives à Venice.ai comparées",
    refusalLink: "Refusal Index : qui répond, qui refuse",
  },
  sources: {
    title: "Sources",
    intro:
      "Sources primaires, vérifiées le {{checked}}. Prix et ID sur {{appName}} viennent de notre catalogue en direct.",
    veniceList:
      "Venice.ai : liste des modèles texte (ID, contexte, sortie max., date d'ajout)",
    veniceModel: "Venice.ai : page du modèle Venice Uncensored 1.2",
    dolphin: "Hugging Face : poids Dolphin-Mistral-24B-Venice-Edition",
  },
  cta: {
    title: "Faites le test vous-même.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez avec {{generalName}}.",
    start: "Discuter avec Venice Uncensored 1.2",
    models: "Comparer tous les modèles",
  },
};
