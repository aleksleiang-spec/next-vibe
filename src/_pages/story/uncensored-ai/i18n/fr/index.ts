import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "IA non censurée : chat IA sans censure dans votre navigateur",
  metaTitle: "IA non censurée : chat sans censure gratuit | {{appName}}",
  description:
    "Chat IA sans censure dans votre navigateur, sans inscription et avec crédits gratuits. Choisissez modèles ablitérés ou UncensoredLM, prix clairs.",
  keywords:
    "IA non censurée, IA non censurée chat, IA sans censure, chat IA sans censure, chat IA sans filtre, ChatGPT sans censure, chatbot sans censure, IA ablitérée, IA abliterated",
  intro:
    "Une IA non censurée en chat IA sans censure : des modèles qui répondent au lieu de bloquer. Discutez dans votre navigateur en invité, sans inscription, avec crédits offerts et une seule vérification 18+. Pas de leçon de morale. Vous décidez de ce que vous lisez.",
  tryModel: "Essayer {{model}}",
  chooseModel: "Comparer les modèles",
  choose:
    "Pour une question courte, essayez un modèle économique en haut de la liste. Pour un long document ou une longue conversation, une fenêtre de contexte plus large permet au modèle de traiter davantage de texte à la fois.",
  start:
    "Ouvrez le chat du modèle choisi. Si on vous le demande, confirmez que vous avez au moins 18 ans et acceptez les conditions, puis remplacez la question proposée par la vôtre.",
  models: "Les modèles d’IA non censurés disponibles",
  order:
    "Les modèles sont classés par coût estimé croissant, pour {{input}} jetons en entrée et {{output}} en sortie au tarif disponible le plus bas. Une conversation plus longue peut coûter davantage.",
  empty:
    "Aucun modèle de chat sans censure n’est disponible sur cette instance pour le moment.",
  context: "Fenêtre de contexte : {{tokens}} jetons",
  price: "Coût estimé par échange : {{credits}} crédits",
  chat: "Discuter avec {{model}}",
  questions: "IA sans censure : vos questions",
  faq: {
    cost: {
      q: "Combien coûte le chat IA sans censure ?",
      a: "D’abord les crédits gratuits, renouvelés chaque mois. Ensuite, les abonnements coûtent {{planList}} par mois, à partir de {{subCredits}} crédits. Les packs de crédits ({{packPrice}} pour {{packCredits}} crédits) rechargent un abonnement actif et n’expirent jamais.",
      cheapest:
        "Le modèle sans censure le moins cher, {{model}}, revient à environ {{credits}} crédits par message : l’abonnement à {{subPrice}} couvre donc environ {{messages}} messages.",
    },
    models: {
      q: "Quels modèles d’IA sans censure puis-je utiliser ?",
      a: "Modèles de chat sans censure disponibles en ce moment ({{count}}), du moins cher au plus cher : {{models}}. Chaque page de modèle indique le prix par message, la fenêtre de contexte et le type de modèle sans censure.",
    },
    ownFilter: {
      q: "{{appName}} filtre-t-il les modèles sans censure ?",
      a: "Non. Nous n’ajoutons ni couche de refus ni filtre de contenu par-dessus les modèles sans censure. Les modèles grand public comme GPT et Claude gardent les filtres de leur éditeur, et seul l’éditeur peut les retirer.",
    },
    consent: {
      q: "Comment fonctionne la confirmation 18+ ?",
      a: "La première fois que vous choisissez un modèle sans censure, {{appName}} vous pose une seule question : avez-vous 18 ans ou plus et acceptez-vous que ces modèles puissent écrire des contenus choquants ou faux ? Votre réponse est enregistrée sur votre compte, ou dans votre session invité jusqu’à l’inscription. Elle vaut pour le chat, la génération d’images et l’API. Les modèles grand public et ouverts n’en ont pas besoin. Vous pouvez la retirer à tout moment.",
    },
    access: {
      q: "Peut-on utiliser une IA sans censure gratuitement ?",
      a: "Sans compte, vous pouvez recevoir jusqu’à {{credits}} crédits gratuits par mois. Le nombre de messages dépend du modèle et de la longueur de la conversation.",
    },
    noSignUp: {
      q: "Peut-on utiliser une IA non censurée sans inscription ?",
      a: "Oui. En invité, vous disposez de jusqu’à {{credits}} crédits gratuits par mois, sans compte, sans e-mail et sans carte. Confirmez une seule fois avoir au moins 18 ans, choisissez un modèle non censuré et discutez directement dans votre navigateur.",
    },
    outOfCredits: {
      q: "Que se passe-t-il quand j’ai épuisé mes crédits sans compte ?",
      a: "Vous pouvez attendre le mois suivant ou créer un compte gratuit et confirmer votre adresse e-mail. Une fois l’adresse confirmée, vous pouvez recevoir jusqu’à {{credits}} crédits gratuits par mois. Les crédits déjà dépensés sans compte au cours du même mois sont déduits de ce total.",
    },
    chatgpt: {
      q: "Existe-t-il un ChatGPT sans censure ?",
      a: "Non. Les modèles GPT d’OpenAI gardent leurs filtres partout, ici aussi. Les prompts de jailbreak ne tiennent que jusqu’à la prochaine mise à jour. La voie fiable, c’est un autre modèle : choisissez-en un dans la catégorie sans censure et posez votre question directement.",
    },
    kinds: {
      q: "Ablitéré ou vraiment non censuré : quelle différence ?",
      a: "Les modèles ablitérés sont des modèles grand public dont on a retiré les refus. Même entraînement, même vision du monde : ils répondent, c’est tout. {{model}} est un vrai modèle non censuré : entraîné sur des livres et des documents bannis de l’internet grand public, avec pour résultat des opinions politiques à contre-courant. La fiche de chaque modèle indique son type.",
    },
    filters: {
      q: "Que veut dire chat IA sans censure ici ?",
      a: "Ici, vous choisissez un modèle de la catégorie sans censure. Les modèles grand public comme GPT gardent leurs propres filtres. Un modèle sans censure peut encore refuser une demande ou se tromper. Vérifiez vous-même les faits importants.",
    },
    privacy: {
      q: "Mes conversations restent-elles privées ?",
      a: "Les chats en mode incognito restent dans votre navigateur, pas sur nos serveurs. Le fournisseur d’IA reçoit chaque message pour y répondre. Aucun traqueur tiers, aucun pixel publicitaire. Avec un compte, vous exportez vos données en JSON ou supprimez votre compte depuis les paramètres.",
    },
    legal: {
      q: "Une IA non censurée, est-ce légal ?",
      a: "Utiliser un modèle qui refuse moins n’est pas interdit. Ce que vous faites des réponses ou ce que vous publiez reste soumis aux mêmes lois que n’importe quel autre texte. Avant le premier modèle non censuré, vous confirmez une seule fois avoir au moins 18 ans.",
    },
    local: {
      q: "Faut-il une carte graphique pour utiliser ces modèles ?",
      a: "Un navigateur et une connexion internet suffisent. Le fournisseur traite votre demande. Pour exécuter entièrement un modèle sur votre machine, vous devez l’installer en local.",
    },
    askAnything: {
      q: "Peut-on tout demander à une IA sans censure ?",
      a: "Vous pouvez poser n’importe quelle question. Les modèles du niveau non censuré sautent les formules de refus habituelles, la plupart des questions obtiennent donc une réponse directe. Un modèle peut quand même refuser ou se tromper : vérifiez les faits importants. Ce que vous faites des réponses relève de votre responsabilité.",
    },
    online: {
      q: "Ça marche en ligne, sans application ?",
      a: "Oui. Chaque modèle tourne dans le navigateur, sur ordinateur comme sur mobile. Rien à installer, pas de GPU. Après n’importe quel achat, les mêmes modèles sont aussi accessibles via une API compatible OpenAI.",
    },
    pick: {
      q: "Quel chatbot IA sans censure choisir ?",
      a: "Pour une question rapide, commencez par {{cheapest}}, le modèle le moins cher de la liste. Pour de longs documents, prenez un modèle avec une fenêtre de contexte de {{context}}.",
      aWorldview:
        "Pour une question rapide, commencez par {{cheapest}}, le modèle le moins cher de la liste. Pour de longs documents, prenez un modèle avec une fenêtre de contexte de {{context}}. Pour des réponses hors de l’opinion dominante, essayez {{model}} : entraîné sur des livres et des documents bannis de l’internet grand public, avec pour résultat des opinions politiques à contre-courant.",
    },
  },
  guides: "Comparer les modèles et les plateformes",
  chatgptGuide: "Alternative à ChatGPT sans censure",
  abliteratedChat: "Essayer en chat un modèle modifié par ablitération",
  compare: "Comparer les plateformes de chat IA sans censure",
  benchmark: "Voir comment les modèles répondent aux mêmes questions",
  breadcrumb: "IA non censurée",
  guidesTitle: "Guides sur l’IA sans censure",
  guidesIntro:
    "Quel modèle pour quelle tâche, ce que l’ablitération change dans un modèle, et comment discuter ou appeler une API sans GPU ni compte.",
  comparisons: "Comparatifs face à face",
  comparisonsIntro:
    "Deux modèles par page, côte à côte. Voyez ce qui les distingue avant de choisir.",
  versus: "{{a}} vs {{b}}",
};
