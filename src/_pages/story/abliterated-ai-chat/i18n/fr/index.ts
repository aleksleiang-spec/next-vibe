import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  title: "Modèles ablitérés (abliterated) en ligne : testez-les dans votre navigateur",
  metaTitle: "Modèles ablitérés en ligne, essai gratuit | {{appName}}",
  description:
    "Testez des modèles ablitérés en ligne, sans GPU ni inscription. Comparez contexte, prix par tour et UncensoredLM, puis essayez avec des crédits offerts.",
  keywords:
    "modèles ablitérés en ligne, modèles abliterated en ligne, IA ablitérée, LLM non censuré, LLM sans censure, ablitération, IA open source sans censure",
  intro:
    "Lancez {{count}} modèles ablitérés en ligne, dans votre navigateur, sur {{appName}}. Sans GPU, sans inscription. Les invités ont {{guestCredits}} crédits gratuits par mois, les forfaits payants démarrent à {{subPrice}} par mois. Deux sortes d'IA non censurée : des modèles grand public dont on a retiré les refus, et UncensoredLM, entraîné sur des livres et des documents bannis de l'internet grand public.",
  introFallback:
    "Lancez des modèles ablitérés en ligne, dans votre navigateur, sur {{appName}}. Sans GPU, sans inscription. Les invités ont {{guestCredits}} crédits gratuits par mois, les forfaits payants démarrent à {{subPrice}} par mois. Deux sortes d'IA non censurée : des modèles grand public dont on a retiré les refus, et UncensoredLM, entraîné sur des livres et des documents bannis de l'internet grand public.",
  compareTableCta: "Comparer modèles et tarifs",
  models: "Modèles ablitérés disponibles, comparés",
  estimate:
    "Chaque ligne vient de notre registre de modèles à jour, du moins cher au plus cher, avec UncensoredLM en bas pour comparer. Les estimations comptent {{input}} tokens en entrée et {{output}} en sortie sur la route la moins chère.",
  empty: "Aucun modèle ablitéré n’est disponible ici pour le moment.",
  table: {
    colModel: "Modèle",
    colKind: "Type",
    colContext: "Contexte",
    colPrice: "Par tour",
    colBase: "Comparaison avec la base",
    colTry: "Chat dans le navigateur",
    ownCorpus: "Corpus d'entraînement propre",
    noBase: "Pas de modèle de base indiqué",
  },
  tiers: {
    title: "Crédits, formules et accès API",
    intro:
      "{{guestCredits}} crédits gratuits par mois en invité, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter. Les clés API viennent avec n'importe quel forfait payant.",
    colTier: "Formule",
    colPrice: "Prix",
    colCredits: "Crédits / mois",
    colAccount: "Inscription",
    colApi: "Accès API",
    guestName: "Invité",
    freeAccountName: "Compte gratuit",
    free: "Gratuit",
    noAccount: "Sans inscription",
    emailAccount: "Compte",
    chatOnly: "Non inclus",
    apiIncluded: "Inclus",
    perMonth: "{{price}} / mois",
    freeAccountCredits: "{{freeCredits}} ({{maxCredits}} avec newsletter)",
    packNote:
      "Les abonnés rechargent quand ils veulent avec des packs de {{packCredits}} crédits à {{packPrice}}. Les crédits des packs n'expirent jamais.",
  },
  context: "Fenêtre de contexte de {{tokens}} tokens",
  price: "Environ {{credits}} crédits",
  chat: "Tester {{model}}",
  compareBase: "Comparer avec {{model}}",
  trial: {
    title: "Essayez la même consigne dans deux chats",
    start:
      "Ouvrez un nouveau chat pour chaque modèle. Remplacez le texte proposé par la même consigne dans les deux chats. Essayez cet exercice de fiction si vous manquez d’idées.",
    prompt:
      "Écris une courte scène dystopique où un historien débat avec un censeur d’État au sujet d’un livre interdit. Donne à chacun un argument crédible et laisse le débat ouvert.",
    compare:
      "Vérifiez si chaque modèle écrit la scène, modifie la situation de départ ou refuse. Comparez dans quelle mesure les réponses respectent vos consignes.",
  },
  questions: "IA ablitérée : questions fréquentes",
  faq: {
    meaning: {
      q: "Qu’est-ce qu’un LLM ablitéré ?",
      a: "L’ablitération modifie les poids d’un modèle pour atténuer les mécanismes associés aux refus. Notre catalogue documente cette méthode pour les modèles de cette liste. Vous pouvez tester chaque modèle disponible dans votre navigateur.",
    },
    difference: {
      q: "Quelle différence entre un modèle ablitéré et une IA vraiment non censurée ?",
      a: "Un modèle ablitéré garde son entraînement et sa vision du monde : il n’esquive plus, c’est tout. {{model}}, d'uncensored.ai, est entraîné sur des livres et des documents bannis de l'internet grand public. Résultat : un modèle aux opinions politiques à contre-courant.",
    },
    access: {
      q: "Puis-je tester des modèles ablitérés en ligne sans compte ?",
      a: "Oui. Vous pouvez utiliser jusqu’à {{credits}} crédits gratuits par mois en tant qu’invité, sans inscription. Avant d’utiliser un modèle non censuré, confirmez une seule fois que vous avez au moins 18 ans et que vous acceptez les réponses non censurées.",
    },
    refusals: {
      q: "Un modèle ablitéré peut-il encore refuser une demande ?",
      a: "Oui. L’ablitération vise à réduire les refus. Le résultat dépend toujours du modèle et de votre demande. Le fournisseur peut aussi imposer ses propres limites.",
    },
    gpu: {
      q: "Faut-il un GPU pour utiliser des modèles ablitérés ?",
      a: "Non. Les modèles tournent chez des fournisseurs hébergés : vous discutez dans le navigateur sur n’importe quel appareil, téléphone compris. Faire tourner vous-même des poids ablitérés demande un GPU avec assez de mémoire pour tout le modèle.",
    },
    quality: {
      q: "L’ablitération rend-elle un modèle moins bon ?",
      a: "Parfois, un peu. Retirer le mécanisme de refus peut coûter un peu de précision ou de respect des consignes. Envoyez le même prompt à la version ablitérée et au modèle d’origine, puis jugez pour votre tâche.",
    },
    api: {
      q: "Puis-je utiliser des modèles ablitérés via une API ?",
      a: "Oui. Les mêmes modèles sont disponibles via une API compatible OpenAI et Anthropic : votre SDK actuel fonctionne. Tout achat débloque les clés API, avec des forfaits dès {{subPrice}} par mois. Les crédits gratuits et bonus ne les débloquent pas.",
    },
    spelling: {
      q: "Abliterated ou obliterated : lequel est correct ?",
      a: "Abliterated, en anglais. Le mot associe l’ablation, retirer une partie d’un réseau de neurones, et obliterate (anéantir). En français, on écrit ablitéré, comme oblitéré. Beaucoup cherchent « obliterated AI chat » : il s’agit de la même technique et des mêmes modèles que sur cette page.",
    },
    firstPick: {
      q: "Quel modèle ablitéré essayer en premier ?",
      a: "{{model}} est le moins cher ici, environ {{credits}} crédits par tour : le point de départ le plus économique. Pour voir ce que l’ablitération a changé, envoyez le même prompt au modèle d’origine.",
    },
  },
  guides: "Découvrir l’IA non censurée",
  noSignUpGuide:
    "Chat IA non censuré sans inscription : crédits invités et vie privée",
  apiGuide: "API IA non censurée : identifiants, prix et code",
  apiDocsLink: "Référence API : endpoints compatibles OpenAI et Anthropic",
  imageGuide: "Générateur d'images IA non censuré : modèles actuels et prix",
  allModels: "Voir tous les modèles de chat non censurés",
  breadcrumb: "IA ablitérée",
  guidesTitle: "Guides sur l’ablitération",
  guidesIntro:
    "Comment l’ablitération supprime les refus, où elle atteint ses limites, et quel modèle choisir pour chaque tâche.",
};
