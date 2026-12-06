import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Seedance 2.5 ou Wan 3.0 : quel modèle ? | {{appName}}",
    description:
      "Seedance 2.5, Seedance 2.5 Flash ou Wan 3.0 ? Les mêmes travaux chiffrés, durées, résolutions, images clés, règles des fournisseurs et le bon choix.",
    category: "Comparatif de modèles",
    imageAlt: "{{appName}} : Seedance 2.5 et Wan 3.0 comparés",
    keywords:
      "Seedance vs Wan, Seedance 2.5 vs Wan 3.0, Seedance 2.5, Seedance 2.5 Flash, Wan 3.0, Seedance 2.5 non censuré, Wan 3 uncensored, meilleur modèle vidéo IA pour artistes, prix vidéo IA à la seconde, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif de modèles",
    readTime: "8 min de lecture",
    title: "Seedance 2.5 ou Wan 3.0 : lequel pour votre plan",
    subtitle:
      "Deux familles de modèles vidéo, trois routes, un seul solde. Les prix des mêmes travaux, les caractéristiques qui comptent pour un artiste et qui filtre quoi.",
  },
  intro: {
    lead: "En bref. Esquisse la moins chère : {{cheapSketch}}. Résolution la plus haute ici : {{hiResPick}}. Dernière image imposée : {{endFramePick}}. Les {{count}} tournent dans notre niveau ouvert avec les filtres de leurs fournisseurs : aucun n'est donc non censuré sur {{appName}}.",
    p2: "Ci-dessous : les caractéristiques côte à côte depuis notre registre, les quatre mêmes travaux chiffrés sur chaque modèle, des choix pour les travaux artistiques courants, les règles des fournisseurs derrière les recherches « uncensored » et les limites.",
    unavailable:
      "Certains de ces modèles ne sont pas disponibles sur cette instance pour le moment. Les tableaux ne listent que les modèles disponibles.",
  },
  specs: {
    title: "Côte à côte",
    intro:
      "En direct depuis notre registre de modèles. Tarifs avec notre marge de {{markup}} %. 1 crédit = {{creditValue}}.",
    colSpec: "Caractéristique",
    rows: {
      provider: "Passe par",
      tier: "Niveau de filtre ici",
      input: "Entrée",
      frames: "Contrôle des images clés",
      length: "Durée",
      resolution: "Résolution",
      aspect: "Formats",
      audio: "Son",
      negative: "Prompt négatif",
      rateLow: "Crédits par seconde, résolution la plus basse",
      rateHigh: "Crédits par seconde, résolution la plus haute",
    },
    inputText: "Texte",
    inputImage: "Texte ou image de départ",
    framesBoth: "Première et dernière image",
    framesFirst: "Première image seulement",
    framesNone: "Aucun",
    seconds: "{{min}} à {{max}} s",
    audioYes: "Propre, à chaque clip",
    audioNo: "Muet",
    negativeYes: "Transmis",
    negativeNo: "Non transmis",
    higherTiers:
      "OpenRouter liste aussi des niveaux 1080p et 4K pour Seedance 2.5. Notre route ne les propose pas encore, ils ne figurent donc pas dans ce tableau.",
  },
  jobs: {
    title: "Les quatre mêmes travaux, chiffrés sur chaque modèle",
    intro:
      "Prix catalogue par clip, marge comprise. Les durées s'alignent sur ce que chaque modèle accepte.",
    colJob: "Travail",
    sketch: "Esquisse : {{seconds}} s en {{resolution}}",
    social: "Clip réseaux sociaux : {{seconds}} s en {{resolution}}",
    long: "Plan long : {{seconds}} s en {{resolution}}",
    top: "Le maximum de cette route : clip le plus long, résolution la plus haute",
    topCell: "{{seconds}} s en {{resolution}}",
    note: "Les routes OpenRouter facturent le coût réel communiqué par le fournisseur plus notre marge ; la route Venice facture son tarif catalogue. Le montant final peut s'écarter un peu de ces chiffres. Les travaux échoués ou refusés ne coûtent rien.",
  },
  test: {
    title: "Testez vous-même avant de vous engager",
    intro:
      "Les caractéristiques ne vous disent pas quel rendu vous plaît. Lancez un même prompt sur chaque modèle en réglages d'esquisse et comparez.",
    label: "Prompt de test d'exemple (votre saisie, pas un résultat du modèle)",
    prompt:
      "A paper-cut fox walks across a pop-up book landscape, camera slowly tracks right, warm desk-lamp light, soft rustle of paper.",
    cost: "Une esquisse sur chacun des {{count}} modèles coûte {{testTotal}} crédits ({{testTotalPrice}}) au total.",
    generatorLink: "Ouvrir le générateur vidéo",
  },
  picks: {
    title: "Quel modèle pour quel travail",
    intro:
      "Des règles, pas des goûts. Chaque choix est calculé à partir des caractéristiques ci-dessus et reste juste quand l'offre change.",
    pickLine: "Choix : {{names}}",
    none: "Aucun des trois sur nos routes aujourd'hui.",
    hiRes: {
      title: "Pièce de portfolio à la plus haute résolution",
      body: "Quand le clip est le livrable et que la résolution compte avant tout.",
    },
    endFrame: {
      title: "Un plan qui doit finir sur une image précise",
      body: "Boucles, révélations, transitions vers le plan suivant. Il vous faut le contrôle de la dernière image.",
    },
    wide: {
      title: "Cinémascope 21:9",
      body: "Un cadre de cinéma avec bandes, sans recadrer après coup.",
    },
    sketch: {
      title: "Les esquisses les moins chères",
      body: "Tester mouvement et cadrage en volume avant le vrai rendu.",
    },
    longCheap: {
      title: "Plan long à petit budget",
      body: "Le prix catalogue le plus bas pour un plan long en 720p.",
    },
    negative: {
      title: "Vous comptez sur un prompt négatif",
      body: "Seulement les routes qui transmettent le champ prompt négatif au fournisseur.",
    },
  },
  claims: {
    title: "Ce que les labos annoncent, et ce que nos routes proposent",
    intro:
      "Descriptions des éditeurs, vérifiées le 3 décembre 2026. Elles décrivent les modèles, pas ce que vous obtenez sur chaque service.",
    seedance:
      "ByteDance Seed présente Seedance 2.5 comme conçu pour raconter en 30 secondes, avec contrôle par références, édition et la possibilité de prolonger un clip deux fois.",
    wan: "OpenRouter présente Wan 3.0 comme texte vers vidéo, image vers vidéo et vidéo guidée par références, de 2 à 30 secondes, de 480p à 1080p.",
    ours: "Sur {{appName}}, les trois routes prennent du texte plus une image de départ ; Seedance 2.5 et Wan 3.0 prennent aussi une image de fin. L'édition vidéo, la prolongation de clips et les vidéos de référence ne sont pas proposées ici.",
  },
  policy: {
    title:
      "« Seedance uncensored », « Wan 3 uncensored » : les règles des fournisseurs",
    intro:
      "C'est le service qui exécute le travail qui filtre. Vérifié le 3 décembre 2026 :",
    ours: "Sur {{appName}} : les {{count}} modèles sont dans notre niveau ouvert. Nous n'ajoutons aucune censure, la modération du fournisseur s'applique, et un travail refusé ne coûte rien.",
    openrouter:
      "OpenRouter (Seedance 2.5 via ByteDance Seed, Wan 3.0 via Alibaba) : ses conditions exigent de respecter celles du modèle et du fournisseur, et l'autorisent à contrôler les entrées.",
    venice:
      "Venice.ai (notre route pour Seedance 2.5 Flash) : sa liste publique de modèles marque ses propres variantes de Wan 3.0 comme non censurées, mais pas ses variantes Seedance. Nous ne faisons pas passer Wan 3.0 par Venice, ce marquage ne s'applique donc pas sur {{appName}}.",
    takeaway:
      "Des résultats non censurés sur {{appName}}, aujourd'hui, ce sont les modèles de chat non censurés et les modèles d'image dédiés non censurés. La vidéo explicite n'est pas proposée.",
    lustifyLink: "Guide Lustify v8 : images photoréalistes non censurées",
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "À connaître avant de dépenser.",
    chat: "Dans le chat, durée, résolution et format restent par défaut ({{chatSeconds}} secondes). Le générateur vidéo règle tout.",
    time: "Un clip prend d'environ une minute à plusieurs minutes. Un délai dépassé ne coûte rien.",
    stitch:
      "Un clip par requête. Les films plus longs, c'est vous qui les montez.",
    taste:
      "Nous ne notons pas la qualité visuelle. Lancez le prompt de test et jugez vous-même.",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Seedance 2.5 ou Wan 3.0 : lequel est le meilleur ?",
      a: "Tout dépend du plan. Résolution la plus haute ici : {{hiResPick}}. Dernière image imposée : {{endFramePick}}. Esquisse la moins chère : {{cheapSketch}}. Lancez le même prompt sur chacun en réglages d'esquisse, pour {{testTotal}} crédits au total, et décidez à l'œil.",
    },
    uncensored: {
      q: "Seedance 2.5 ou Wan 3.0 sont-ils non censurés ?",
      a: "Pas sur {{appName}}. Les {{count}} routes sont dans notre niveau ouvert avec les filtres de leurs fournisseurs. Venice.ai marque ses propres variantes de Wan 3.0 comme non censurées, mais {{appName}} ne fait pas passer Wan 3.0 par Venice.",
    },
    flash: {
      q: "Quelle différence entre Seedance 2.5 et Seedance 2.5 Flash ?",
      a: "Ici, Flash passe par Venice.ai, ne prend qu'une image de départ et transmet le prompt négatif. Seedance 2.5 passe par OpenRouter et prend une image de départ et de fin. Comparez leurs tarifs dans le tableau ci-dessus.",
    },
    length: {
      q: "Lequel fait les clips les plus longs ?",
      a: "Les trois atteignent {{longest}} secondes par clip sur nos routes. Réglez la durée dans le générateur vidéo ; le chat demande {{chatSeconds}} secondes.",
    },
    artist: {
      q: "Puis-je utiliser les clips commercialement ?",
      a: "Nos pages de modèles indiquent l'usage commercial des trois comme incertain, car les conditions ne sont pas confirmées ou l'hébergeur les limite. Lisez les conditions des fournisseurs avant de vendre un travail réalisé avec.",
    },
    wanLink: "Guide Wan 3.0 : du storyboard à la vidéo",
    imageLink:
      "Générateur d'images IA sans censure : tous les modèles et leur prix par image",
    allLink: "Tous les modèles vidéo comparés, avec les prix",
    faqLink: "FAQ sur l'IA non censurée : des réponses claires",
  },
  sources: {
    title: "Sources",
    intro: "Sources primaires, vérifiées le 3 décembre 2026.",
    items: {
      seed: "ByteDance Seed, page Seedance 2.5 : description de l'éditeur, clips de 30 secondes, prolongation.",
      openrouterSeedance:
        "OpenRouter, page du modèle Seedance 2.5 : fournisseur, entrées, niveaux de résolution, prix catalogue.",
      openrouterWan:
        "OpenRouter, page du modèle Wan 3.0 : fournisseur, entrées, durées, prix catalogue.",
      openrouterTerms:
        "Conditions d'utilisation d'OpenRouter : conditions du modèle et du fournisseur applicables, contrôle des entrées.",
      veniceModels:
        "API Venice, liste en direct des modèles vidéo : fiche Seedance 2.5 Flash, marquages uncensored.",
      registry:
        "Notre registre de modèles vidéo (open source) : routes, niveaux, durées, tarifs.",
    },
  },
  cta: {
    title: "Testez d'abord. Choisissez ensuite.",
    subtitle:
      "Les trois modèles sur un seul solde, avec le contrôle complet dans le générateur vidéo.",
    generate: "Ouvrir le générateur vidéo",
    wan: "Lire le guide Wan 3.0",
  },
};
