import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 5.3 non censuré : Flash ou complet ? | {{appName}}",
    description:
      "GLM 5.3 Uncensored face à GLM 5.3 Flash Uncensored : vitesse, prix par message, contexte et images, avec les ID de modèle vérifiés pour le chat et l'API.",
    category: "Guide des modèles",
    imageAlt:
      "GLM 5.3 Flash Uncensored et GLM 5.3 Uncensored comparés : vitesse, coût, contexte",
    keywords:
      "GLM 5.3 non censuré, GLM 5.3 uncensored, GLM 5.3 Flash uncensored, GLM 5.3 ablitéré, glm-5.3-uncensored, glm-5.3-flash-uncensored, GLM sans censure, API GLM 5.3 non censuré, ID modèle GLM 5.3, Z.ai GLM 5.3, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "7 min de lecture",
    title: "GLM 5.3 non censuré : Flash ou le modèle complet ?",
    subtitle:
      "{{count}} versions non censurées de GLM 5.3. L'une rapide et bon marché, l'autre poids lourd. Choisissez selon la vitesse, le prix et le contexte, puis appelez le bon ID.",
  },
  intro: {
    lead: "GLM 5.3 est le modèle de raisonnement de Z.ai, et ses versions non censurées répondent à ce que le modèle d'origine refuse. Il y en a deux, et elles ne règlent pas le même problème.",
    p2: "GLM 5.3 Flash Uncensored, c'est le choix du quotidien : {{flashPrice}} par message de référence, et il lit les images. GLM 5.3 Uncensored, c'est le modèle complet à {{fullPrice}} : texte seul, plus lent, plus solide sur le travail exigeant. Ci-dessous : les chiffres en direct, un tableau de décision, un exemple concret et les identifiants qui fonctionnent vraiment chez Z.ai, sur Hugging Face et sur {{appName}}.",
  },
  models: {
    title: "Les modèles GLM 5.3 sur {{appName}}",
    intro:
      "D'abord les versions non censurées, puis les modèles d'origine. En direct depuis notre catalogue.",
    colModel: "Modèle",
    colId: "ID du modèle",
    colParams: "Paramètres",
    colContext: "Contexte",
    colTools: "Outils",
    colPrice: "Par message",
    colChat: "Essayer",
    chatLink: "Discuter avec {{model}}",
    yes: "Oui",
    no: "Non",
    unknown: "Absent du catalogue",
    paramsValue: "{{count}} Md",
    footnote:
      "Prix d'un message de référence, notre marge de {{markup}} % comprise. L'étiquette sous chaque nom indique comment la censure a été retirée. Les paramètres sont les poids totaux ; Flash n'en utilise qu'une fraction par token.",
  },
  decide: {
    title: "Lequel : vitesse, coût, contexte",
    intro:
      "Six critères. La plupart restent sur Flash et changent pour les tâches difficiles.",
    colCriterion: "Critère",
    speed: {
      label: "Vitesse",
      flash:
        "Plus rapide. GLM-5.3-Flash de Z.ai compte 320 milliards de poids mais n'en active que 18 milliards par token.",
      full: "Plus lent. Z.ai ne publie pas combien de paramètres le modèle complet active par token.",
    },
    cost: {
      label: "Coût",
      flash: "{{flashPrice}} par message de référence.",
      full: "{{fullPrice}} par message de référence.",
    },
    context: {
      label: "Contexte",
      flash:
        "1M de tokens. Z.ai annonce jusqu'à 128K en sortie pour le modèle de base.",
      full: "1M de tokens. Z.ai annonce jusqu'à 128K en sortie pour le modèle de base.",
    },
    images: {
      label: "Images",
      flash: "Lit les images.",
      full: "Texte seul.",
    },
    reasoning: {
      label: "Raisonnement",
      flash:
        "Toujours actif. Z.ai propose les niveaux low, high et max ; impossible de couper la réflexion.",
      full: "Toujours actif, mêmes niveaux. Comptez une pause plus longue avant la réponse.",
    },
    bestFor: {
      label: "Idéal pour",
      flash:
        "Chat courant, gros volume, captures d'écran, boucles d'outils, brouillons.",
      full: "Code ardu, longues analyses, textes longs où la qualité passe avant la vitesse.",
    },
    callout:
      "Nous n'avons pas publié de mesures de latence. Chronométrez les deux sur votre propre prompt : même entrée, les deux ID, puis comparez l'attente et le résultat.",
  },
  example: {
    title: "Exemple concret : une tâche chacun",
    intro:
      "Deux tâches d'illustration. Elles montrent quelle variante convient, pas ce que le modèle répondra.",
    flashTitle: "Capture et configuration : {{flashName}}",
    flashTask:
      "Exemple de saisie : une capture d'un message d'erreur et un docker-compose.yml collé, avec la question « Quelle ligne provoque cette erreur, et comment la corriger ? »",
    flashWhy:
      "La tâche demande une image en entrée, et le modèle complet ne lit que du texte. Flash répond aussi plus vite et coûte {{flashPrice}} par message de référence.",
    fullTitle: "Trois longs contrats : {{fullName}}",
    fullTask:
      "Exemple de saisie : trois contrats fournisseurs collés, environ 150 pages au total, avec la consigne « Liste chaque clause où ces contrats se contredisent, avec les numéros d'article. »",
    fullWhy:
      "Du texte pur, long et exigeant : c'est le terrain du modèle complet. Les deux lisent 1M de tokens, mais une analyse longue et minutieuse se confie plutôt au grand modèle.",
    chatLink: "Discuter avec {{model}}",
    apiTitle: "Lancer les deux par API",
    apiIntro:
      "Le même prompt vers les deux ID, puis comparez réponse et consommation de tokens. Votre premier achat débloque les clés API, offres à partir de {{apiSubPrice}} par mois.",
    apiPrompt:
      "Explique en cinq points comment un résolveur DNS trouve l'adresse IP d'un domaine, puis cite une erreur de configuration courante.",
    docsLink: "Documentation API : points d'accès, clés, paramètres",
  },
  identifiers: {
    title: "Identifiants vérifiés",
    intro:
      "Trois endroits, trois façons de nommer. Chaque ID ci-dessous a été vérifié à la source.",
    colVariant: "Variante",
    colZai: "API Z.ai (d'origine)",
    colHf: "Hugging Face (poids d'origine)",
    colOurs: "{{appName}} (non censuré)",
    flash: "GLM 5.3 Flash",
    full: "GLM 5.3",
    none: "Indisponible",
    base: "Les ID de Z.ai et les dépôts Hugging Face sont les modèles d'origine, refus compris. La page Flash de Z.ai liste aussi glm-5.3-flashx et glm-5.3-flashx-legal ; ce sont aussi des modèles d'origine. Hugging Face publie les poids de Flash sous licence MIT.",
    local:
      "Le faire tourner soi-même : la communauté publie sur Hugging Face des versions GGUF ablitérées des deux, par exemple huihui-ai. Flash seul demande environ {{flashQ4}} Go de poids en 4 bits, bien au-delà d'un PC de jeu.",
    noGpuLink: "Un LLM non censuré en ligne, sans GPU",
  },
  builds: {
    title: "Un nom, plusieurs versions",
    intro:
      "« GLM 5.3 Uncensored » n'est pas un fichier unique. Chaque hébergeur sert sa propre version.",
    venice:
      "Venice décrit son GLM 5.3 Flash Uncensored comme une variante ablitérée de GLM-5.3 Flash qui lit images et texte.",
    nano: "NanoGPT décrit son offre Flash comme un fine-tune non censuré et qualifie son GLM 5.3 Uncensored complet d'expérimental, avec un comportement parfois inhabituel ou une qualité inégale.",
    ours: "{{appName}} peut servir un même ID de modèle via plusieurs hébergeurs. Notre catalogue classe les deux ID comme ablitérés.",
    callout:
      "La longueur maximale des réponses dépend de l'hébergeur qui traite la requête. La fenêtre de contexte reste à 1M de tokens.",
    explainerLink: "Modèles ablitérés ou non censurés : l'explication",
  },
  compare: {
    title: "Face à face",
    intro: "Flash contre le complet, et chacun contre son modèle d'origine.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Ce qu'un GLM non censuré ne règle pas",
    intro: "Plus de refus. Le reste ne change pas.",
    experimental:
      "La version complète est expérimentale. Une réponse bizarre peut arriver ; renvoyez alors le prompt.",
    thinking:
      "Impossible de couper la réflexion. Même une question courte passe d'abord par une pause de raisonnement.",
    worldview:
      "La vision du monde reste. L'ablitération retire les refus, pas les penchants des données d'entraînement. Pour un autre regard : {{ownModel}} est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    facts:
      "Il peut se tromper. Retirer les refus n'ajoute aucune connaissance. Vérifiez ce qui compte.",
    callout:
      "Les modèles non censurés se débloquent après une confirmation unique de majorité. Ce que vous faites des réponses vous regarde.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Quelle variante non censurée de GLM 5.3 choisir ?",
      a: "Commencez par {{flashName}} : plus rapide, moins cher, lit les images. Passez à {{fullName}} pour un long travail de texte exigeant, comme une revue de code ou une analyse de contrats.",
    },
    ids: {
      q: "Quels sont les ID de modèle de GLM 5.3 non censuré ?",
      a: "Sur {{appName}} : {{flashId}} et {{fullId}}, dans le chat comme par API. Les ID de Z.ai, glm-5.3-flash et glm-5.3, sont les modèles d'origine avec refus.",
    },
    abliterated: {
      q: "GLM 5.3 Uncensored est-il ablitéré ?",
      a: "Notre catalogue classe les deux versions comme ablitérées. Les hébergeurs décrivent les leurs différemment : Venice dit sa version Flash ablitérée, NanoGPT présente son offre Flash comme un fine-tune.",
    },
    local: {
      q: "Puis-je faire tourner GLM 5.3 non censuré en local ?",
      a: "La communauté publie des versions GGUF ablitérées sur Hugging Face, mais Flash seul demande environ {{flashQ4}} Go de poids en 4 bits. Les versions hébergées vous évitent le matériel.",
    },
    api: {
      q: "Existe-t-il une API GLM 5.3 non censuré ?",
      a: "Oui. Les deux ID tournent sur {{appName}} via des points d'accès compatibles OpenAI et Anthropic. Votre premier achat débloque les clés API, offres à partir de {{apiSubPrice}} par mois.",
    },
    free: {
      q: "Puis-je l'essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter.",
    },
    directoryLink: "Tous les modèles ablitérés, avec contexte et prix",
    apiLink: "API LLM non censurée : modèles, clés, code",
    deepseekLink: "DeepSeek non censuré : les versions comparées",
  },
  sources: {
    title: "Sources",
    intro:
      "Sources primaires, vérifiées le {{checked}}. Prix et ID sur {{appName}} viennent de notre catalogue en direct.",
    zaiFull: "Documentation Z.ai : GLM-5.3 (contexte, sortie, raisonnement)",
    zaiFlash: "Documentation Z.ai : GLM-5.3-Flash (paramètres, entrées, ID)",
    hfFull: "Hugging Face : poids zai-org/GLM-5.3",
    hfFlash: "Hugging Face : poids et licence zai-org/GLM-5.3-Flash",
    veniceFlash: "Venice.ai : page du modèle GLM 5.3 Flash Uncensored",
    nanoFull: "NanoGPT : fiche GLM 5.3 Uncensored",
    nanoFlash: "NanoGPT : fiche GLM 5.3 Flash Uncensored",
    hfSearch: "Hugging Face : versions ablitérées de GLM 5.3 par la communauté",
  },
  cta: {
    title: "GLM 5.3. Sans les refus.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez avec {{flashName}}.",
    start: "Discuter avec GLM 5.3 Flash Uncensored",
    models: "Comparer tous les modèles",
  },
};
