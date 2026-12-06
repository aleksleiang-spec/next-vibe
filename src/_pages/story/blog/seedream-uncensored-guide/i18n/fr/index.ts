import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedream 4.5 NSFW : ce qu'il permet, quoi utiliser",
    description:
      "Seedream est-il sans censure ? Comment Seedream 4.5 et 5.5 traitent le NSFW, pourquoi ils sont classés Ouvert et quels modèles choisir en explicite.",
    category: "Modèles d'image",
    imageAlt:
      "Les modèles d'image Seedream à côté de modèles d'image non censurés",
    keywords:
      "Seedream 4.5 NSFW, Seedream non censuré, Seedream sans censure, Seedream uncensored, Seedream 5.5, Seedream v4.5, Seedream NSFW, alternative NSFW à Seedream, générateur d'images non censuré, Lustify v8, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Modèles d'image",
    readTime: "6 min de lecture",
    title:
      "Seedream non censuré ? Ce que permettent 4.5 et 5.5, et quoi prendre à la place",
    subtitle:
      "Seedream est un excellent éditeur, pas un modèle non censuré. Niveaux et prix par image en direct, plus les modèles qui acceptent vraiment les prompts explicites.",
  },
  intro: {
    lead: "Seedream n'est pas non censuré. {{newName}} et {{oldName}} sont des modèles d'image de ByteDance aux filtres légers ; pour les images explicites, {{appName}} propose des modèles d'image non censurés dans la même application.",
    p2: "Cela ne rend pas Seedream inutile pour les créateurs de contenu adulte. Il excelle en retouche, sur les visages et pour assembler plusieurs images de référence. Servez-vous-en pour ce qu'il fait bien, et changez de modèle pour le reste.",
  },
  answer: {
    title: "La réponse courte",
    tier: "Les deux modèles Seedream sont dans notre niveau Ouvert : moins de restrictions que les modèles grand public, mais pas non censurés. Les prompts explicites peuvent être refusés en amont.",
    instead:
      "Pour les images NSFW, prenez {{lustifyName}} (environ {{lustifyPrice}} par image) ou {{chromaName}} (environ {{chromaPrice}}). Les deux sont dans le niveau Non censuré.",
    edit: "Pour retoucher une image existante sans censure, prenez {{editName}}. Il accepte votre image en entrée.",
  },
  models: {
    title: "Les modèles, avec les prix en direct",
    intro:
      "Niveau, retouche et prix par image lus dans notre catalogue de médias au chargement de la page.",
    colModel: "Modèle",
    colTier: "Niveau",
    colEdits: "Accepte des images",
    colPrice: "Par image",
    colTry: "Essayer",
    yes: "Oui",
    no: "Non",
    legacy: "Ancienne génération : remplacé par un modèle plus récent",
    tryLink: "Ouvrir dans Créer",
    footnote:
      "Chaque nom renvoie à sa fiche complète. Prix par image générée, à la taille par défaut.",
  },
  seedream: {
    title: "Là où Seedream excelle",
    intro:
      "Utilisez Seedream là où il est fort : {{newName}} coûte environ {{newPrice}} par image.",
    edit: "Des retouches qui gardent le sujet intact : changez le fond, la lumière ou la tenue sans toucher au visage.",
    refs: "{{newName}} accepte plusieurs images de référence à la fois et les assemble en une seule : un produit, un mannequin et un décor.",
    old: "{{oldName}} est la version précédente. Nous la gardons pour les flux de travail existants ; {{newName}} l'a remplacée et coûte moins cher.",
    weak: "Là où il s'arrête : nudité explicite et contenu sexuel. Ce genre de prompt peut revenir refusé.",
  },
  tiers: {
    title: "Ouvert ou Non censuré : ce que disent les étiquettes",
    intro:
      "Chaque modèle de notre catalogue appartient à l'un de trois niveaux. Seedream et les modèles NSFW ne sont pas dans le même.",
    openTitle: "Ouvert (Seedream)",
    open: "Filtres légers. Accepte la plupart des sujets osés, mais ByteDance et l'hébergeur par lequel nous passons gardent leurs propres règles de contenu. Nous n'ajoutons rien, et nous ne pouvons pas désactiver les leurs.",
    uncensoredTitle:
      "Non censuré ({{lustifyName}}, {{chromaName}}, {{editName}})",
    uncensored:
      "Aucune restriction de contenu côté modèle. Ces modèles sont entraînés ou réglés pour le contenu adulte et prennent les prompts explicites tels quels, après une confirmation unique de majorité.",
    callout:
      "Nous n'ajoutons jamais de filtre de contenu ni de couche de refus. Si un modèle Ouvert refuse, cela vient du modèle ou de l'hébergeur en amont, pas de nous. Passez à un modèle Non censuré plutôt que de reformuler.",
  },
  workflow: {
    title: "Un flux de travail qui combine les deux",
    intro:
      "Beaucoup de créateurs associent un bon éditeur à un générateur non censuré. Quatre étapes.",
    oneTitle: "Générez la scène",
    one: "Prenez {{lustifyName}} ou {{chromaName}} pour l'image explicite. Décrivez la pose, la lumière et le style avec des mots simples.",
    twoTitle: "Corrigez les détails sans censure",
    two: "Besoin de modifier cette image ? Envoyez-la à {{editName}} : il retouche votre image au lieu de repartir de zéro.",
    threeTitle: "Gardez Seedream pour le tout public",
    three:
      "Photos produit, couvertures, teasers et tout ce qui doit passer sur les plateformes grand public : {{newName}} est bon marché et garde les visages cohérents.",
    fourTitle: "Une seule modification par essai",
    four: "Les modèles d'image ont leur part de hasard. Gardez le prompt, changez un détail, comparez. C'est plus efficace que de tout réécrire.",
    createLink: "Ouvrir {{lustifyName}} dans Créer",
    chatLink: "Ou demandez des images dans un chat",
  },
  price: {
    title: "Ce que ça coûte",
    intro:
      "Les images se paient avec les mêmes crédits que le chat. {{newName}} coûte environ {{newPrice}}, {{lustifyName}} environ {{lustifyPrice}} par image.",
    guest:
      "Sans compte : {{guestCredits}} crédits gratuits par mois, de quoi faire quelques images de test.",
    free: "Compte gratuit : {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter.",
    plans:
      "Abonnements : {{planList}} par mois. Chaque abonnement inclut tous les modèles d'image.",
    consent:
      "Les modèles non censurés demandent une confirmation unique de majorité avant la première utilisation.",
    pricingLink: "Voir les abonnements et le prix des crédits",
    modelLink: "{{model}} : caractéristiques et prix en direct",
  },
  faq: {
    title: "FAQ",
    nsfw: {
      q: "Seedream 4.5 peut-il créer des images NSFW ?",
      a: "Pas de façon fiable. Nous classons {{oldName}} et {{newName}} dans le niveau Ouvert : filtres légers, et le modèle comme l'hébergeur en amont gardent leurs propres règles de contenu. Pour les images explicites, prenez {{lustifyName}} ou {{chromaName}}.",
    },
    filter: {
      q: "{{appName}} ajoute-t-il un filtre à Seedream ?",
      a: "Non. Nous n'ajoutons de filtre de contenu à aucun modèle. Les refus de Seedream viennent du modèle ou de l'hébergeur qui le fait tourner.",
    },
    which: {
      q: "Quel modèle d'image est non censuré ?",
      a: "{{lustifyName}} et {{chromaName}} pour les nouvelles images, {{editName}} pour les retouches. Les trois sont dans notre niveau Non censuré.",
    },
    legacy: {
      q: "Seedream 4.5 ou 5.5 ?",
      a: "{{newName}}. Il a remplacé {{oldName}}, accepte plusieurs images de référence et coûte moins cher par image.",
    },
    edit: {
      q: "Puis-je retoucher ma propre photo sans censure ?",
      a: "Oui, avec {{editName}}. Importez l'image et dites ce qu'il faut changer. Il demande d'abord la confirmation unique de majorité.",
    },
    free: {
      q: "Peut-on l'essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte. De quoi faire plusieurs images de test sur les modèles les moins chers.",
    },
    lustifyLink: "Guide Lustify v8 : réglages, prix, limites",
    imageLink: "Générateurs d'images IA non censurés, avec les prix",
    videoLink: "Seedance 2.5 ou Wan 3.0 pour la vidéo",
  },
  sources: {
    title: "Sources",
    intro:
      "D'où viennent les faits de cette page. Niveaux et prix sont lus en direct dans notre catalogue.",
    registry:
      "Notre catalogue de modèles d'image (open source) : niveaux, statut ancienne génération, limites d'images de référence et routes.",
    openrouter:
      "API des modèles d'OpenRouter : les modèles Seedream et leur tarif public par image.",
    veniceModels:
      "Liste des modèles d'image de Venice : Lustify v8, Chroma et le modèle de retouche non censuré.",
  },
  cta: {
    title: "Créez l'image que Seedream refuse",
    subtitle:
      "{{lustifyName}} et {{chromaName}} acceptent les prompts explicites. {{guestCredits}} crédits gratuits par mois, sans compte.",
    start: "Ouvrir {{lustifyName}}",
    chat: "Lancer un chat",
  },
};
