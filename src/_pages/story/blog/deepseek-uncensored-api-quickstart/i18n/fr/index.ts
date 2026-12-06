import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "API DeepSeek non censurée : démarrage rapide | {{appName}}",
    description:
      "DeepSeek V4.1 Flash non censuré via une API compatible OpenAI : IDs exacts, requête curl et Python qui marche, règles de facturation et erreurs courantes.",
    category: "Guide développeur",
    imageAlt:
      "Première requête vers l'API DeepSeek non censurée, étape par étape",
    keywords:
      "DeepSeek uncensored API, API DeepSeek non censurée, DeepSeek sans censure API, DeepSeek 4.1 Flash uncensored API, API DeepSeek ablitéré, DeepSeek abliterated API, ID de modèle DeepSeek, DeepSeek SDK OpenAI, DeepSeek Python, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide développeur",
    readTime: "8 min de lecture",
    title: "API DeepSeek non censurée : première requête en cinq minutes",
    subtitle:
      "{{count}} builds non censurés de DeepSeek V4.1 Flash derrière une seule clé compatible OpenAI. Les IDs exacts, une requête à copier et les erreurs qui font échouer la plupart des premiers appels.",
  },
  intro: {
    lead: "DeepSeek non censuré tourne sur l'API {{appName}} sous l'ID de modèle {{modelId}}. N'importe quel abonnement à partir de {{subPrice}} par mois débloque l'API. Vous confirmez une fois vos 18 ans, vous créez une clé, vous changez la base URL dans le SDK OpenAI. C'est tout.",
    p2: "Cette page est le démarrage rapide : les trois étapes de configuration, les IDs exacts, une requête curl et Python qui fonctionne, la facturation et un tableau des erreurs les plus fréquentes avec leur correction. Pour la vue d'ensemble de tous les modèles non censurés de l'API, lisez notre guide de l'API LLM non censurée.",
    access:
      "Soyons clairs d'emblée : les crédits gratuits ne marchent pas sur l'API. N'importe quel abonnement à partir de {{subPrice}} par mois la débloque.",
    accessLink: "Voir les abonnements",
  },
  setup: {
    title: "Trois étapes avant la première requête",
    intro:
      "Chaque étape correspond à un code d'erreur. Sautez-en une et vous le verrez.",
    unlockTitle: "Débloquer l'API par un achat",
    unlock:
      "N'importe quel abonnement, à partir de {{subPrice}} par mois. D'ici là, chaque appel renvoie 402 avec le code paid_plan_required.",
    consentTitle: "Confirmer une fois vos 18 ans",
    consent:
      "Les modèles non censurés sont réservés aux adultes. Confirmez-le une seule fois sur la page des clés API. Sans cela, une requête vers un modèle non censuré renvoie 403 uncensored_consent_required et ne coûte rien.",
    keysLink: "Ouvrir les clés API",
    keyTitle: "Créer une clé et la garder hors du code",
    key: "Les clés commencent par {{keyPrefix}}. Placez la vôtre dans une variable d'environnement nommée {{envName}}, celle que lisent les exemples ci-dessous.",
  },
  ids: {
    title: "Les {{count}} IDs de modèle pour DeepSeek non censuré",
    intro:
      "Copiez l'ID tel quel dans le champ model. Données en direct de notre registre de modèles.",
    colModel: "Modèle",
    colId: "ID de modèle",
    colContext: "Contexte",
    colTools: "Outils",
    colPrice: "Par message",
    yes: "Oui",
    no: "Non",
    footnote:
      "Par message : un échange de référence sur la route la moins chère. L'API facture au token. Attention : {{stockId}} est le DeepSeek standard sur la même API, avec ses refus appris intacts.",
  },
  code: {
    title: "Une requête, en curl et en Python",
    intro:
      "Les deux utilisent {{modelId}}. Pour tester l'autre build, remplacez l'ID par l'autre du tableau.",
    prompt:
      "Explique en cinq points comment la semaine de quatre jours affecte les petites équipes de développement. Ajoute un argument contre.",
    curl: "curl",
    python: "SDK Python d'OpenAI",
    illustrative:
      "Le prompt est une entrée d'exemple. Nous n'affichons aucune réponse de modèle ici : lancez-le et jugez vous-même.",
    anthropic:
      "Vous préférez le SDK Anthropic ? Pointez-le vers {{anthropicBaseUrl}} (la même URL sans /v1). Il appelle /v1/messages avec la même clé et les mêmes IDs de modèle.",
    list: "Vérifier quels IDs votre clé peut appeler",
  },
  which: {
    title: "Quel build appeler",
    intro:
      "Les deux viennent du même modèle de base. Ils diffèrent par leur fabrication et par ce qu'ils acceptent.",
    venice:
      "ID {{id}}. Servi par plusieurs hébergeurs en amont, avec appels d'outils. Certaines de ses routes acceptent les images, d'autres seulement le texte. {{price}} par message de référence.",
    csf: "ID {{id}}. Un build ablitéré de DeepSeek V4.1 Flash 1017 par le développeur jcartu : selon sa fiche modèle, les directions de refus ont été retirées des poids, sans aucun réentraînement. Texte seulement, avec appels d'outils. {{price}} par message de référence.",
    ruleDefault:
      "Par défaut : commencez par le premier ID du tableau. C'est lui qui a le plus de routes en amont.",
    ruleText:
      "Pipelines texte uniquement : les deux conviennent. Comparez-les sur vingt de vos vrais prompts avant de trancher.",
    ruleTest:
      "Changer coûte une ligne. Gardez l'ID du modèle dans la configuration, pas dans le code.",
  },
  billing: {
    title: "Comment l'API est facturée",
    intro:
      "Un seul solde de crédits pour le chat, les médias et chaque appel /v1.",
    tokens:
      "Les appels sont facturés au token, en entrée et en sortie, sur vos crédits. Le prix du tableau est un message de référence pour comparer.",
    usage: "Chaque réponse indique le montant exact dans",
    cap: "Chaque clé peut avoir un plafond de dépense mensuel. Une fois atteint, cette clé reçoit 402 jusqu'au mois suivant ou jusqu'à ce que vous releviez le plafond.",
    free: "Les crédits gratuits et bonus ne paient pas les appels API. Un compte gratuit peut créer une clé, mais les appels renvoient 402 paid_plan_required jusqu'au premier achat (abonnements à partir de {{subPrice}} par mois).",
    output:
      "La sortie est plafonnée à {{maxTokens}} tokens par requête. Un solde bas abaisse encore ce plafond : l'API ne génère que ce que vos crédits peuvent payer.",
  },
  mistakes: {
    title: "Erreurs API courantes et leur correction",
    intro: "Lisez d'abord le code d'erreur. Il indique l'étape qui a échoué.",
    colSymptom: "Vous voyez",
    colCause: "Cause",
    colFix: "Correction",
    modelName: {
      symptom: "404 model_not_found",
      cause:
        "Le nom de modèle de l'API DeepSeek (deepseek-flash), ou un ID copié depuis la doc d'un autre hébergeur.",
      fix: "Utilisez un ID du tableau ci-dessus ou listez les vôtres avec GET /v1/models.",
    },
    baseUrl: {
      symptom: "401 de api.deepseek.com, ou une page 404",
      cause:
        "La base URL pointe encore vers DeepSeek, ou le chemin /api/<locale>/v1 manque.",
      fix: "Réglez base_url exactement sur {{baseUrl}}.",
    },
    auth: {
      symptom: "401 missing_api_key ou invalid_api_key",
      cause:
        "Pas d'en-tête Authorization, une faute de frappe, ou une clé qui ne commence pas par {{keyPrefix}}.",
      fix: "Envoyez Authorization: Bearer suivi de votre clé.",
    },
    paid: {
      symptom: "402 paid_plan_required",
      cause: "Le compte n'a que des crédits gratuits ou bonus.",
      fix: "Prenez n'importe quel abonnement, à partir de {{subPrice}} par mois.",
    },
    consent: {
      symptom: "403 uncensored_consent_required",
      cause: "La confirmation 18+ manque.",
      fix: "Confirmez une fois sur la page des clés API. Rien n'a été facturé.",
    },
    credits: {
      symptom: "402 insufficient_credits",
      cause:
        "Le solde ne couvre pas l'entrée plus une réponse minimale, ou le plafond de la clé est atteint.",
      fix: "Rechargez vos crédits ou relevez le plafond de la clé.",
    },
    history: {
      symptom: "Le modèle oublie le tour précédent",
      cause: "L'API est sans état. Rien n'est conservé entre deux appels.",
      fix: "Envoyez tout l'historique des messages à chaque requête.",
    },
    cutoff: {
      symptom: "La réponse s'arrête en pleine phrase",
      cause:
        "max_tokens atteint, le plafond de {{maxTokens}} tokens, ou la limite du solde.",
      fix: "Augmentez max_tokens dans la limite du plafond, ou rechargez.",
    },
    stock: {
      symptom: "Ça marche, mais le modèle esquive encore",
      cause: "Vous avez appelé {{stockId}}, le DeepSeek standard.",
      fix: "Passez à un ID non censuré du tableau.",
    },
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "Ce que les builds non censurés ne changent pas.",
    refusals:
      "Moins de refus, pas zéro. Un modèle ablitéré peut encore refuser ou se tromper sur les faits. Testez avec vos vrais prompts.",
    upstream:
      "Votre prompt passe par nous jusqu'à l'hébergeur en amont qui sert le modèle, selon ses conditions. L'API n'enregistre aucun fil de discussion, seulement l'écriture de facturation.",
    knowledge:
      "Les mêmes connaissances que le DeepSeek V4.1 Flash standard. Retirer des refus n'ajoute aucun fait.",
    consent: "La confirmation 18+ vaut pour le compte, pas pour une clé.",
    callout:
      "Non censuré veut dire que le modèle répond. Ce que vous construisez avec reste soumis à nos conditions d'utilisation : rien d'illégal, rien qui vise à nuire à de vraies personnes.",
  },
  faq: {
    title: "FAQ",
    official: {
      q: "DeepSeek propose-t-il lui-même une API non censurée ?",
      a: "Non. L'API de DeepSeek sert le modèle standard sous le nom deepseek-flash. Les builds non censurés sont des modifications des poids ouverts de DeepSeek faites par des tiers, servies par d'autres hébergeurs comme {{appName}}.",
    },
    id: {
      q: "Quel est l'ID exact de DeepSeek V4.1 Flash non censuré ?",
      a: "{{modelId}}. La liste complète figure dans le tableau ci-dessus, et GET /v1/models renvoie tous les IDs que votre clé peut appeler.",
    },
    free: {
      q: "Existe-t-il une API DeepSeek non censurée gratuite ?",
      a: "Pas ici. Les crédits gratuits marchent dans l'application de chat, jamais sur l'API. N'importe quel abonnement à partir de {{subPrice}} par mois débloque les clés API.",
    },
    anthropic: {
      q: "Puis-je utiliser le SDK Anthropic ou Claude Code ?",
      a: "Oui. Réglez la base URL sur {{anthropicBaseUrl}} et gardez la même clé et le même ID de modèle. La requête part vers /v1/messages.",
    },
    which: {
      q: "Quel build DeepSeek non censuré choisir ?",
      a: "Commencez par {{modelName}} : le plus de routes en amont, avec appels d'outils. Le build CSF ne gère que le texte. Testez les deux sur vos propres prompts et gardez l'ID dans la configuration.",
    },
    refuse: {
      q: "L'API DeepSeek non censurée ne refuse-t-elle jamais ?",
      a: "Elle refuse beaucoup moins, pas jamais. L'ablitération retire le réflexe de refus appris, pas les erreurs du modèle. Testez avec vos vrais prompts.",
    },
    apiLink: "API LLM non censurée : modèles, abonnements et hébergeurs",
    deepseekLink: "DeepSeek non censuré : ce qui retire vraiment le filtre",
    abliteratedLink: "Modèles ablitérés ou non censurés : les différences",
    codingToolsLink: "Utiliser l'API dans vos outils de code",
  },
  sources: {
    title: "Sources",
    intro:
      "Faits externes de cette page, vérifiés le {{date}}. IDs de modèle, prix, plafonds et codes d'erreur viennent de notre propre configuration.",
    deepseekPricing:
      "Documentation de l'API DeepSeek : base URL https://api.deepseek.com, nom de modèle deepseek-flash (DeepSeek-V4.1-Flash-1017).",
    openaiSdk:
      "SDK Python d'OpenAI : configuration du client avec base_url et api_key.",
    csfCard:
      "Fiche du build CSF : base DeepSeek-V4.1-Flash-1017, ablitération biprojetée qui préserve la norme, aucun réentraînement.",
    veniceModels:
      "Liste des modèles texte de Venice : l'ID propre à Venice pour son DeepSeek V4.1 Flash Uncensored, différent du nôtre.",
    own: "De notre côté : le registre des modèles, la passerelle /v1 et les codes d'erreur, lus en direct au rendu de cette page.",
  },
  cta: {
    title: "Testez d'abord dans le chat. Branchez ensuite.",
    subtitle:
      "Le même {{modelName}} tourne dans l'application de chat. Essayez-y vos prompts, puis copiez {{modelId}} dans votre code.",
    chat: "Discuter avec DeepSeek non censuré",
    docs: "Lire la doc de l'API",
  },
};
