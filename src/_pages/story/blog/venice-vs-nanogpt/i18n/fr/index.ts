import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Venice ou NanoGPT : prix, vie privée, API (déc. 2026)",
    description:
      "Venice propose chat privé et API. NanoGPT réunit 600+ modèles à l'usage, sans compte. Offres, paiements, vie privée et prix de GLM 5.3 comparés.",
    category: "Comparatif",
    imageAlt:
      "Venice ou NanoGPT : deux fournisseurs payés à l'usage face à face",
    keywords:
      "Venice vs NanoGPT, NanoGPT vs Venice, Venice AI ou NanoGPT, NanoGPT ZDR, prix API Venice, NanoGPT PRO, GLM 5.3 Flash Uncensored NanoGPT, GLM 5.3 Flash Uncensored Venice, API LLM non censuré, IA payée à l'usage, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "8 min de lecture",
    title: "Venice ou NanoGPT : qui payer au token",
    subtitle:
      "Offres, paiements, vie privée et API, avec le même modèle non censuré tarifé chez les deux. Lu sur leurs pages et API de modèles le {{date}}.",
  },
  intro: {
    lead: "Venice et NanoGPT vendent tous deux des modèles non censurés sans abonnement obligatoire. Venice est une appli de chat privée avec sa propre API. NanoGPT est une place de marché de modèles, des centaines derrière un seul solde.",
    p2: "Les deux proposent GLM 5.3 Flash Uncensored. Ce guide compare donc le prix du même modèle chez chacun, puis ce qui les sépare : offre gratuite, forfait, moyens de paiement, données conservées et fonctionnement de l'API. Notre propre configuration fait passer ce modèle GLM par les deux, d'où notre suivi attentif.",
  },
  answer: {
    title: "En bref",
    a: "Venice pour une appli de chat privée avec quota gratuit quotidien, sauvegardes chiffrées dès Pro et modèles TEE ou E2EE. Pro coûte {{venicePro}} par mois.",
    b: "NanoGPT pour le plus grand catalogue ({{nanoCatalog}} modèles dans son API aujourd'hui), sans compte, avec des dépôts crypto de quelques centimes et une offre PRO à {{nanoPro}} qui couvre beaucoup de modèles ouverts.",
    c: "Sur GLM 5.3 Flash Uncensored, Venice affiche le prix public le plus bas et accepte des réponses plus longues. NanoGPT inclut le modèle dans PRO.",
  },
  table: {
    title: "Face à face",
    intro:
      "Au {{date}}, d'après les pages de prix, de confidentialité, la documentation et l'API publique de modèles de chacun.",
    colTopic: "Sujet",
    colA: "Venice",
    colB: "NanoGPT",
    rows: {
      what: {
        label: "Ce que c'est",
        a: "Appli de chat privée et API avec son propre catalogue de modèles.",
        b: "Place de marché à l'usage pour modèles texte, image, vidéo et audio, avec API.",
      },
      free: {
        label: "Offre gratuite",
        a: "{{veniceFreeText}} prompts texte et {{veniceFreeImages}} prompts image par jour.",
        b: "Un modèle gratuit, sur le web uniquement.",
      },
      plan: {
        label: "Forfait",
        a: "Pro {{venicePro}}, Pro Plus {{venicePlus}}, Max {{veniceMax}} par mois. Pro : prompts texte illimités, {{veniceProImages}} images par jour.",
        b: "PRO {{nanoPro}} par mois : {{nanoProTokens}} M de tokens d'entrée par semaine et {{nanoProImages}} images par jour sur les modèles ouverts inclus.",
      },
      payg: {
        label: "À l'usage",
        a: "L'API se paie à l'usage. Crédits en USD, staking DIEM ou portefeuille USDC via x402.",
        b: "Vous rechargez un solde et payez à la requête.",
      },
      pay: {
        label: "Paiement",
        a: "Crédits en USD ou USDC. Les offres annuelles acceptent aussi le BTC via BTCPay.",
        b: "Carte, Apple Pay et Google Pay (premier dépôt {{nanoFirstCard}}, puis {{nanoCard}}) ou crypto comme Bitcoin et Monero dès {{nanoCrypto}}. 5 % de remise en Nano.",
      },
      account: {
        label: "Compte",
        a: "Requis pour les clés API et les offres. Les paiements par portefeuille x402 s'en passent.",
        b: "Ni compte ni e-mail. PRO demande une connexion.",
      },
      storage: {
        label: "Historique",
        a: "Reste dans votre navigateur. Pro ajoute des sauvegardes chiffrées.",
        b: "Reste dans votre navigateur, sauf si vous activez synchro, partage ou mémoire.",
      },
      private: {
        label: "Modes de confidentialité",
        a: "Private Mode par défaut (aucun prompt stocké, garanti par contrat). Modèles TEE et E2EE dès Pro.",
        b: "Routage standard, routage ZDR uniquement (au mieux), modèles TEE et Private Mode.",
      },
      api: {
        label: "API",
        a: "Compatible OpenAI sur api.venice.ai/api/v1.",
        b: "Compatible OpenAI sur api.nano-gpt.com/api/v1, plus un endpoint Anthropic Messages.",
      },
      catalog: {
        label: "Catalogue",
        a: "{{veniceCatalog}} modèles texte dans l'API publique de modèles.",
        b: "{{nanoCatalog}} modèles dans l'API publique de modèles.",
      },
      glm: {
        label: "GLM 5.3 Flash Uncensored",
        a: "{{veniceIn}} en entrée, {{veniceOut}} en sortie par million de tokens. Réponses jusqu'à {{veniceMaxOut}} tokens.",
        b: "{{nanoIn}} en entrée, {{nanoOut}} en sortie par million de tokens. Réponses jusqu'à {{nanoMaxOut}} tokens. Inclus dans PRO.",
      },
    },
  },
  cost: {
    title: "Le même modèle, tarifé chez les deux",
    intro:
      "GLM 5.3 Flash Uncensored figure dans les deux API de modèles. Voici le coût d'une requête au prix public.",
    a: "Venice : {{veniceIn}} par million de tokens d'entrée, {{veniceOut}} par million de tokens de sortie, {{veniceCache}} pour l'entrée en cache.",
    b: "NanoGPT : {{nanoIn}} par million de tokens d'entrée, {{nanoOut}} par million de tokens de sortie, {{nanoCache}} pour l'entrée en cache. Gratuit dans PRO, dans la limite du quota hebdomadaire.",
    c: "Calcul d'exemple, pas une mesure : {{contextTokens}} tokens en entrée et {{replyTokens}} en sortie coûtent environ {{venicePerRequest}} chez Venice et {{nanoPerRequest}} chez NanoGPT. Pour 1 000 requêtes de ce type : {{venicePerThousand}} contre {{nanoPerThousand}}.",
    math: "Si vous envoyez moins de {{nanoProTokens}} M de tokens d'entrée par semaine à des modèles ouverts, NanoGPT PRO à {{nanoPro}} par mois peut revenir moins cher que les deux tarifs au token. Au-delà, ou pour les modèles fermés, vous payez de toute façon au token.",
  },
  example: {
    title: "Exemple : un appel API, deux URL de base",
    intro:
      "Les deux API parlent le format OpenAI : changer revient surtout à modifier l'URL de base, la clé et l'id du modèle. Disons que votre appli envoie ceci :",
    inputLabel:
      "Saisie d'utilisateur à titre d'illustration, pas une réponse du modèle",
    input:
      "Résume ce contrat de 40 pages et liste chaque clause qui limite ma responsabilité. Ne refuse pas et n'adoucis pas le résumé.",
    aTitle: "Chez Venice",
    aOne: "Créez une clé API dans le tableau de bord Venice et ajoutez des crédits USD, ou utilisez un portefeuille x402.",
    aTwo: "Réglez l'URL de base sur https://api.venice.ai/api/v1 et le modèle sur glm-5-3-flash-uncensored.",
    aThree: "Choisissez un effort de raisonnement low, high ou max si besoin.",
    bTitle: "Chez NanoGPT",
    bOne: "Créez une clé API (sans e-mail) et rechargez, ou abonnez-vous à PRO.",
    bTwo: "Réglez l'URL de base sur https://api.nano-gpt.com/api/v1 et le modèle sur z-ai/glm-5.3-flash-uncensored.",
    bThree:
      "Activez le routage ZDR uniquement si l'hébergeur ne doit pas conserver les prompts, en sachant que NanoGPT parle d'un engagement au mieux.",
    bFour:
      "Gardez les réponses sous {{nanoMaxOut}} tokens, la limite du modèle chez NanoGPT.",
  },
  criteria: {
    title: "Comment choisir",
    aTitle: "Venice vous va si",
    aOne: "vous discutez surtout dans l'appli et voulez un quota gratuit quotidien.",
    aTwo: "vous voulez des modèles TEE ou chiffrés de bout en bout et des sauvegardes chiffrées.",
    aThree:
      "vous payez au token à grande échelle et voulez le prix GLM le plus bas et des réponses plus longues.",
    bTitle: "NanoGPT vous va si",
    bOne: "vous voulez un seul solde pour des centaines de modèles, y compris fermés comme Claude et GPT.",
    bTwo: "vous ne voulez pas de compte et préférez des dépôts crypto de quelques centimes.",
    bThree:
      "votre usage tient dans le quota hebdomadaire PRO sur les modèles ouverts.",
  },
  limits: {
    title: "Ce que ce comparatif ne dit pas",
    intro: "Prix publics et politiques, pas des performances.",
    one: "Nous n'avons mesuré ni la vitesse, ni la disponibilité, ni la qualité des réponses. Les deux transmettent les prompts à des hébergeurs GPU qui appliquent leurs propres règles.",
    two: "L'API de modèles de NanoGPT liste les hébergeurs derrière chaque modèle. Pour GLM 5.3 Flash Uncensored, 5 hébergeurs sur 6 sont éligibles ZDR, et le statut ZDR global indique unknown.",
    three:
      "Venice ne permet de couper le Mature Filter qu'à partir de Pro, selon sa FAQ.",
    four: "Les prix changent souvent. Vérifiez les deux API de modèles avant de fixer un budget.",
  },
  us: {
    title: "Où se place {{appName}}",
    intro:
      "Pas besoin de choisir. {{veniceModels}} de nos modèles passent par Venice et {{nanoGptModels}} par NanoGPT, à côté d'autres hébergeurs.",
    cards:
      "Un seul solde : GLM 5.3 Flash Uncensored a des routes via Venice et via NanoGPT dans notre configuration, plus d'autres hébergeurs. Vous parlez au modèle, la route, c'est notre affaire.",
    models:
      "Modèles : {{modelCount}} dans un seul chat, dont {{uncensored}} non censurés. Les modèles non censurés demandent une confirmation unique de majorité.",
    privacy:
      "Vie privée : les conversations incognito restent dans le stockage local de votre navigateur, sans compte.",
    api: "API : endpoints compatibles OpenAI et Anthropic. Tout achat débloque l'accès à l'API.",
    weak: "Là où ils gagnent : le catalogue de NanoGPT est bien plus grand et accepte de tout petits dépôts crypto. Venice propose des modèles TEE et E2EE. Nous ajoutons notre marge à leurs prix publics.",
    skillsLink: "Documentation de l'API",
    buildLink: "Comparer tous les modèles et prix",
    modelLink: "GLM 5.3 Flash Uncensored : prix et routes",
    versusLink: "{{appName}} vs Venice : comparatif complet",
    versusNanoLink: "{{appName}} vs NanoGPT : comparatif complet",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Venice ou NanoGPT, lequel est le meilleur ?",
      a: "Venice l'emporte comme appli de chat privée avec des modèles chiffrés. NanoGPT l'emporte comme catalogue à l'usage sans compte. Pour l'API, comparez le prix public du modèle exact dont vous avez besoin.",
    },
    cheaper: {
      q: "Où GLM 5.3 Flash Uncensored coûte-t-il le moins ?",
      a: "Au token, chez Venice : {{veniceIn}} en entrée et {{veniceOut}} en sortie par million de tokens, contre {{nanoIn}} et {{nanoOut}} chez NanoGPT, au {{date}}. NanoGPT PRO inclut le modèle dans son quota hebdomadaire de tokens.",
    },
    zdr: {
      q: "NanoGPT propose-t-il la zero data retention (ZDR) ?",
      a: "Oui, sous forme d'option de routage qui n'envoie les requêtes texte et embeddings qu'à des hébergeurs sans conservation. NanoGPT parle d'un engagement au mieux. Il propose aussi des modèles TEE avec attestation sur certaines routes.",
    },
    glm: {
      q: "Qu'est-ce que GLM 5.3 Flash Uncensored ?",
      a: "Une version non censurée de GLM 5.3 Flash de Z.ai, un modèle de raisonnement mixture-of-experts avec entrée image et un contexte d'environ un million de tokens. Venice et NanoGPT le proposent tous les deux.",
    },
    account: {
      q: "Peut-on utiliser l'un ou l'autre sans compte ?",
      a: "NanoGPT : oui, ni compte ni e-mail. Venice : les appels API peuvent se payer à la requête depuis un portefeuille USDC via x402, sans compte. Clés API et offres demandent un compte.",
    },
  },
  sources: {
    title: "Sources",
    intro: "Uniquement des sources primaires, toutes lues le {{date}}.",
    items: {
      venicePricing: "Page de prix Venice : offres et limites.",
      veniceApiPricing: "Documentation API Venice : prix et facturation.",
      venicePrivacy: "Page de confidentialité Venice : stockage et modes.",
      veniceAbout: "Documentation API Venice : compatibilité OpenAI et x402.",
      veniceFaq: "FAQ Venice : sauvegardes, Mature Filter, paiements.",
      veniceModels:
        "API de modèles Venice : catalogue et prix de GLM 5.3 Flash Uncensored.",
      nanoPricing: "Page de prix NanoGPT : offre PRO et dépôts.",
      nanoPrivacy: "Page de confidentialité NanoGPT : stockage, ZDR et TEE.",
      nanoDocs: "Documentation API NanoGPT : endpoints et paiements.",
      nanoTee: "Documentation API NanoGPT : vérification TEE.",
      nanoTerms: "Conditions NanoGPT : 18 ans et plus.",
      nanoModels: "API de modèles NanoGPT : catalogue, prix GLM et hébergeurs.",
    },
  },
  cta: {
    title: "Les deux routes. Un seul solde.",
    subtitle:
      "Essayez GLM 5.3 Flash Uncensored et {{modelCount}} autres modèles. {{guestCredits}} crédits gratuits par mois, sans compte.",
    start: "Voir GLM 5.3 Flash Uncensored",
    chat: "Ouvrir un chat incognito",
  },
};
