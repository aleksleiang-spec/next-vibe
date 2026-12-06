import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Meilleure IA sans censure 2026 : chat et images",
    description:
      "La meilleure IA sans censure pour chaque usage : chat, code, jeu de rôle, images et vidéo. Choix tirés d'un catalogue en direct, prix réels, essai gratuit.",
    category: "IA non censurée",
    imageAlt: "Les meilleurs modèles d'IA sans censure, un par usage",
    keywords:
      "meilleure IA sans censure, meilleure IA sans censure 2026, meilleures IA sans censure, meilleure IA non censurée, meilleur chat IA sans censure, meilleur générateur d'images sans censure, meilleur modèle IA non censuré, outils IA sans censure, meilleure IA NSFW, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "IA non censurée",
    readTime: "7 min de lecture",
    title: "La meilleure IA sans censure, selon ce que vous créez",
    subtitle:
      "Chat, code, histoires, images, vidéo : un choix pour chaque usage, prix en direct. Tout sur un seul compte, avec {{guestCredits}} crédits offerts chaque mois.",
  },
  intro: {
    lead: "La meilleure IA sans censure dépend de ce que vous créez : {{reasoningModel}} pour les questions difficiles, {{everydayModel}} pour le chat du quotidien, {{fictionModel}} pour le jeu de rôle et les histoires, {{imageModel}} pour les images. Tous tournent sur {{appName}} avec un seul compte, à partir de {{guestCredits}} crédits offerts chaque mois, sans inscription.",
    p2: "Derrière ces choix, deux sortes de modèles sans censure. Les modèles ablitérés sont des modèles grand public légèrement modifiés pour ne plus se dérober. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
  },
  quick: {
    title: "La meilleure IA sans censure par usage",
    colJob: "Usage",
    colPick: "Choix",
    colPrice: "Prix",
    colOpen: "Ouvrir",
    open: "Utiliser {{model}}",
    perMessage: "{{price}} / message",
    perImage: "{{price}} / image",
    perClip: "{{price}} / clip de {{seconds}} s",
    jobs: {
      reasoning: "Questions difficiles, analyse",
      everyday: "Chat du quotidien",
      coding: "Code et sécurité",
      fiction: "Jeu de rôle et fiction sombre",
      viewpoint: "Opinions politiques à contre-courant",
      image: "Images à partir d'un texte",
      edit: "Retoucher vos photos",
      video: "Vidéo",
    },
  },
  method: {
    title: "Comment nous avons choisi",
    intro: "Trois vérifications. Aucun score de benchmark inventé.",
    tier: "Est-ce qu'il répond ? Les choix de chat et d'images viennent de notre niveau sans censure : des modèles qui traitent la demande au lieu de la refuser.",
    base: "La base est-elle solide ? Un modèle phare ablitéré garde l'intelligence de son labo. Un petit fine-tune en échange une partie contre du style.",
    price:
      "Combien ça coûte ? Les prix sont lus en direct dans notre catalogue : par message pour le chat, par image ou par clip pour les médias, marge comprise.",
    callout:
      "Vous voulez la preuve qu'un modèle répond ? L'indice de refus pose les mêmes questions à chaque modèle et compte qui refuse.",
    refusalLink: "L'indice de refus : quelle IA répond à quoi",
  },
  chat: {
    title: "La meilleure IA sans censure pour discuter",
    intro:
      "Les choix pour le texte, côte à côte. Passez de l'un à l'autre dans le même chat ; l'historique suit.",
    colModel: "Modèle",
    colStrengths: "Point fort",
    colContext: "Contexte",
    colPrice: "Par message",
    colChat: "Essayer",
    chatLink: "Discuter avec {{model}}",
    viewpoint:
      "En politique et en histoire, posez la même question à {{viewpointModel}} et à {{reasoningModel}}. Ils ont été entraînés sur des sources différentes, et c'est l'écart entre leurs réponses qui vous apprend quelque chose.",
    llmLink: "Classement complet : le meilleur LLM sans censure par tâche",
    kindsLink: "Ablitéré ou sans censure : ce que veulent dire les étiquettes",
  },
  images: {
    title: "La meilleure IA sans censure pour les images et la vidéo",
    intro:
      "{{uncensoredImageCount}} modèles d'images dans le niveau sans censure, facturés à l'image. Certains créent à partir d'un prompt, d'autres retouchent la photo que vous envoyez.",
    colModel: "Modèle",
    colDoes: "Ce qu'il fait",
    colPrice: "Par image",
    colOpen: "Ouvrir",
    creates: "Crée des images à partir d'un texte",
    edits: "Retouche une image envoyée",
    videoUncensored:
      "Vidéo : {{videoModel}} fait partie du niveau sans censure, à {{videoPrice}} le clip de {{videoSeconds}} secondes.",
    videoOpen:
      "Vidéo : aucun modèle vidéo n'est encore dans le niveau sans censure. L'option la moins filtrée est le niveau ouvert ; {{videoModel}} coûte {{videoPrice}} le clip de {{videoSeconds}} secondes. Nous n'ajoutons aucun filtre, mais la modération de son fournisseur peut refuser les prompts explicites.",
    generatorLink: "Générateur d'images IA sans censure : modèles et prix",
    lustifyLink: "Guide Lustify v8 : prompts, limites, coût",
    videoLink: "Générateurs de vidéo IA comparés",
  },
  platform: {
    title:
      "La meilleure plateforme d'IA sans censure : une appli ou plusieurs ?",
    intro:
      "Choisir le modèle, c'est la moitié du choix. L'autre moitié, c'est où il tourne.",
    one: "Une appli avec le choix du modèle : {{appName}} réunit {{modelCount}} modèles, dont {{uncensored}} sans censure, dans un seul chat avec un seul solde de crédits. Vous changez de modèle, pas de compte.",
    single:
      "Les services à modèle unique : un modèle maison, souvent bon marché. Quand il refuse ou se trompe, pas de deuxième avis dans la même fenêtre.",
    local:
      "Les applis locales : confidentialité totale et aucun prix par message, mais seuls de petits modèles tiennent sur une carte graphique grand public.",
    compareLink: "Plateformes d'IA sans censure comparées",
    alternativesLink: "Alternatives d'IA sans censure, service par service",
    restrictionsLink: "IA sans restrictions : ce qui disparaît vraiment",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Quelle est la meilleure IA sans censure, tous usages confondus ?",
      a: "Pour les questions difficiles, {{reasoningModel}} : un modèle phare dont on a retiré les refus. Pour le chat quotidien à petit prix, {{everydayModel}}. Pour les images, {{imageModel}}. Sur {{appName}}, ils partagent tous un compte et un solde.",
    },
    free: {
      q: "Quelle est la meilleure IA sans censure gratuite ?",
      a: "{{appName}} offre {{guestCredits}} crédits par mois sans compte et {{freeCredits}} avec un compte gratuit, valables sur tous les modèles, y compris sans censure. Les modèles sans censure demandent une seule confirmation 18+.",
    },
    images: {
      q: "Quel est le meilleur générateur d'images IA sans censure ?",
      a: "{{imageModel}} pour créer des images à partir d'un prompt, à {{imagePrice}} l'image. Pour modifier une photo que vous avez déjà, prenez un modèle de retouche comme {{editModel}}.",
    },
    video: {
      q: "Existe-t-il un générateur de vidéo IA sans censure ?",
      a: "Oui : {{videoModel}} fait partie du niveau sans censure et coûte {{videoPrice}} le clip de {{videoSeconds}} secondes.",
      aOpen:
        "Pas encore dans notre niveau sans censure. {{videoModel}}, dans le niveau ouvert, coûte {{videoPrice}} le clip de {{videoSeconds}} secondes. Nous n'ajoutons aucun filtre, mais la modération de son fournisseur peut refuser les prompts explicites, et une génération refusée ne coûte rien.",
    },
    api: {
      q: "Puis-je utiliser ces modèles via une API ?",
      a: "Oui. N'importe quel achat débloque des clés API, et les modèles de texte répondent via des endpoints compatibles OpenAI et Anthropic.",
    },
    private: {
      q: "Qui voit ce que je demande ?",
      a: "Les chats incognito sont stockés dans votre navigateur, pas dans un compte. Le fournisseur du modèle traite quand même le prompt pour répondre, comme avec toute IA hébergée.",
    },
    hubLink: "Chat IA sans censure : modèles, prix, démarrage",
    freeLink: "IA sans censure gratuite : chaque offre gratuite vérifiée",
    apiLink: "API de LLM sans censure : identifiants de modèles et code",
  },
  cta: {
    title: "Testez ces choix vous-même",
    subtitle:
      "{{guestCredits}} crédits offerts par mois, sans compte. Une confirmation 18+, puis tous les modèles sans censure.",
    start: "Lancer un chat sans censure",
    image: "Créer une image",
  },
};
