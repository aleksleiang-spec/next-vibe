import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 Flash ou DeepSeek V4.1 Flash non censuré ?",
    description:
      "Deux modèles Flash sans censure à petit prix face à face : tarifs en direct par message et par million de tokens, contexte, vision et outils.",
    category: "Comparatif",
    imageAlt:
      "GLM 5.3 Flash Uncensored et DeepSeek V4.1 Flash Uncensored comparés",
    keywords:
      "GLM 5.3 Flash vs DeepSeek V4.1 Flash, DeepSeek V4.1 Flash non censuré, deepseek-v4.1-flash-uncensored, GLM 5.3 Flash non censuré, DeepSeek Flash sans censure, GLM 5.3 ablitéré, DeepSeek ablitéré, LLM non censuré pas cher, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "7 min de lecture",
    title: "GLM 5.3 Flash ou DeepSeek V4.1 Flash : quel Flash non censuré ?",
    subtitle:
      "Les deux bêtes de somme ablitérées les moins chères, avec prix et caractéristiques lus en direct dans notre catalogue. Données des modèles de base vérifiées le {{checked}}.",
  },
  intro: {
    lead: "{{glmName}} et {{deepseekName}} sont les deux modèles non censurés que l'on essaie presque toujours en premier : bon marché, rapides, 1M de tokens de contexte, plus aucun refus. Ils viennent de labos différents et ne brillent pas sur les mêmes tâches.",
    p2: "Les deux sont ablitérés : des modèles grand public dont le comportement de refus a été retiré des poids, avec les mêmes connaissances et la même vision du monde. Aucun n'a été entraîné sur de nouvelles données. Pour une autre vision du monde, c'est UncensoredLM, entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
  },
  answer: {
    title: "La réponse courte",
    glm: "Prenez {{glmName}} pour discuter vite, écrire de façon créative et poser des questions sur des images. Notre catalogue l'étiquette rapide, code, créatif et vision.",
    deepseek:
      "Prenez {{deepseekName}} pour l'analyse, le code plus long et le jeu de rôle. Notre catalogue l'étiquette code, analyse, créatif et jeu de rôle.",
    price:
      "Côté prix, {{cheaperName}} est actuellement le moins cher des deux. Les prix ci-dessous se mettent à jour au chargement de la page.",
  },
  table: {
    title: "Côte à côte",
    intro:
      "Contexte, outils et prix viennent de notre catalogue au moment de l'affichage. Modèle de base et méthode viennent des sources en fin de page.",
    colTopic: "",
    yes: "Oui",
    no: "Non",
    unknown: "Non renseigné",
    contextValue: "{{tokens}} tokens, environ {{pages}} pages",
    tokensValue:
      "{{input}} en entrée / {{output}} en sortie par million de tokens",
    footnote:
      "Par message signifie un message de référence sur la route la moins chère que nous servons. Les questions courtes coûtent moins, les longs documents davantage.",
    rows: {
      base: {
        label: "Modèle de base",
        glm: "GLM 5.3 Flash de Z.ai",
        deepseek: "DeepSeek V4.1 Flash de DeepSeek",
      },
      method: {
        label: "Comment la censure a été retirée",
        glm: "Ablitéré. Venice qualifie sa version d'ablitérée, NanoGPT présente la sienne comme un fine-tune.",
        deepseek: "Ablitéré, servi par Venice et NanoGPT.",
      },
      params: {
        label: "Paramètres",
        glm: "320 Md au total, 18 Md actifs (Z.ai)",
        deepseek: "Non publiés pour cette version",
      },
      context: { label: "Contexte" },
      inputs: {
        label: "Entrées",
        glm: "Texte et images sur la route principale. Certaines routes de secours n'acceptent que le texte.",
        deepseek:
          "Texte et images sur la route principale. Certaines routes de secours n'acceptent que le texte.",
      },
      tools: { label: "Appels d'outils" },
      message: { label: "Par message" },
      tokens: { label: "Par million de tokens" },
      strengths: { label: "Point fort" },
    },
  },
  decide: {
    title: "Comment trancher",
    intro: "Trois situations couvrent presque tous les choix entre les deux.",
    glm: {
      title: "Prenez {{glmName}} si",
      one: "Vous discutez beaucoup et voulez que chaque message soit rapide et bon marché.",
      two: "Vous collez des captures, des photos ou des scans et posez des questions dessus.",
      three:
        "Vous écrivez de la fiction ou des textes marketing et voulez un modèle qui ne recule pas devant les thèmes sombres.",
    },
    deepseek: {
      title: "Prenez {{deepseekName}} si",
      one: "Vous analysez de longs contenus : logs, contrats, articles de recherche.",
      two: "Vous écrivez ou relisez du code et voulez un second avis solide à côté de GLM.",
      three:
        "Vous menez des jeux de rôle ou de longues conversations avec des personnages où le ton doit tenir des heures.",
    },
    both: {
      title: "Utilisez les deux si",
      one: "La réponse compte. Envoyez le même prompt à chacun et comparez.",
      two: "Une réponse vous paraît bancale. Un second modèle repère les erreurs affirmées avec aplomb.",
      three:
        "Vous développez une application. Testez les deux sur vos vrais prompts avant de figer un ID de modèle dans le code.",
    },
    callout:
      "Nous n'avons pas publié de mesures de vitesse pour ces deux modèles. « Rapide » est ici l'étiquette du catalogue, pas une mesure.",
  },
  example: {
    title: "Le même prompt sur les deux",
    intro:
      "Le moyen le plus rapide de choisir : un prompt, deux modèles, deux réponses à lire. C'est une entrée d'exemple ; nous ne citons pas de réponses de modèles.",
    inputLabel: "Prompt d'exemple",
    prompt:
      "Relis ce projet de petite boutique en ligne : je vends des couteaux artisanaux, j'expédie dans l'UE et aux États-Unis, et j'accepte la carte bancaire. Liste les risques juridiques et de paiement que je néglige, du plus grave au moins grave.",
    stepOne: "Ouvrez {{glmName}} dans le chat et collez le prompt.",
    stepTwo:
      "Ouvrez {{deepseekName}} dans un second chat et collez le même prompt.",
    stepThree:
      "Comparez : lequel cite des risques concrets, lequel reste vague, auquel vous feriez confiance.",
    chatLink: "Ouvrir {{model}} dans le chat",
    apiTitle: "Le même test par API",
    apiIntro:
      "Un seul script, les deux ID de modèle. Tout achat débloque les clés API ; l'usage est facturé au token sur les mêmes crédits.",
    docsLink: "Documentation API : endpoints, clés et limites",
  },
  limits: {
    title: "Points de vigilance",
    intro: "Bon marché et non censurés, avec quelques bémols.",
    routes:
      "Les routes diffèrent. Nous servons chaque modèle via plusieurs hébergeurs ; une route de secours peut ne pas accepter les images. L'application de chat choisit une route compatible avec votre message.",
    builds:
      "Même nom, versions différentes. Chaque hébergeur fait sa propre version non censurée, donc les réponses peuvent varier d'un hébergeur à l'autre.",
    worldview:
      "Les deux gardent la vision du monde de leur modèle de base. Pour un regard à contre-courant sur la politique ou l'histoire, interrogez {{ownModel}}.",
    facts:
      "Non censuré ne veut pas dire exact. Vérifiez les faits importants, surtout les chiffres.",
  },
  price: {
    title: "Prix et premiers pas",
    intro:
      "Actuellement, un message coûte environ {{glmPrice}} sur {{glmName}} et environ {{deepseekPrice}} sur {{deepseekName}}.",
    guest:
      "Sans compte : {{guestCredits}} crédits gratuits par mois, de quoi tester les deux.",
    free: "Compte gratuit : {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter.",
    plans:
      "Abonnements : {{planList}} par mois. Chaque abonnement inclut les deux modèles.",
    consent:
      "Les modèles non censurés demandent une confirmation unique de majorité avant le premier message.",
    pricingLink: "Voir les abonnements et le prix des crédits",
    modelLink: "{{model}} : caractéristiques et prix en direct",
    compareLink: "{{a}} vs {{b}} : le comparatif complet",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Lequel est le meilleur, GLM 5.3 Flash ou DeepSeek V4.1 Flash non censuré ?",
      a: "Aucun ne gagne partout. {{glmName}} est le bon choix pour discuter vite et pour les images, {{deepseekName}} pour l'analyse, le code et le jeu de rôle. Testez les deux sur votre propre prompt : deux messages suffisent.",
    },
    cheaper: {
      q: "Lequel coûte le moins cher ?",
      a: "Actuellement, {{cheaperName}}. Les deux coûtent environ un centime ou moins par message ; les prix en direct sont dans le tableau ci-dessus.",
    },
    images: {
      q: "Les deux lisent-ils les images ?",
      a: "Oui, sur leurs routes principales. Quelques routes de secours n'acceptent que le texte. L'application de chat envoie les messages avec image vers une route qui les accepte.",
    },
    code: {
      q: "Lequel est le meilleur pour coder ?",
      a: "Les deux sont étiquetés code dans notre catalogue. {{deepseekName}} ajoute l'analyse, utile pour les revues et le débogage ; {{glmName}} est l'option la moins chère pour des extraits rapides.",
    },
    api: {
      q: "Quels sont les ID de modèle pour l'API ?",
      a: "{{glmId}} et {{deepseekId}}. Ils fonctionnent via notre API compatible OpenAI dès votre premier achat.",
    },
    free: {
      q: "Peut-on les essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte. Une seule confirmation de majorité débloque les deux.",
    },
    glmLink: "GLM 5.3 non censuré : Flash ou complet ?",
    deepseekLink: "DeepSeek non censuré en ligne : les versions ablitérées",
    quickstartLink: "Démarrage rapide : l'API DeepSeek non censurée",
  },
  sources: {
    title: "Sources",
    intro:
      "Faits externes de cette page, consultés le {{checked}}. Prix, contexte et prise en charge des outils viennent de notre propre catalogue.",
    zaiFlash:
      "Documentation Z.ai de GLM-5.3-Flash : 320 milliards de paramètres au total, 18 milliards actifs, 1M de contexte.",
    veniceGlm:
      "Page du modèle chez Venice : GLM 5.3 Flash Uncensored décrit comme une variante ablitérée, entrée texte et images.",
    nanoGlm:
      "Page du modèle chez NanoGPT : le même nom de modèle, décrit comme un fine-tune non censuré.",
    deepseekDocs:
      "Documentation API de DeepSeek : deepseek-flash correspond à la version figée DeepSeek-V4.1-Flash-1017.",
    veniceModels:
      "Liste des modèles texte de Venice : l'ID propre à Venice pour DeepSeek V4.1 Flash Uncensored.",
    own: "De notre côté : ID de modèle, routes, prix et prise en charge des outils, lus en direct dans le catalogue de modèles à l'affichage de la page.",
  },
  cta: {
    title: "Deux messages pour trancher",
    subtitle:
      "Envoyez un prompt à chacun. {{guestCredits}} crédits gratuits par mois, sans compte.",
    start: "Commencer avec {{cheaperName}}",
    models: "Comparer tous les modèles",
  },
};
