import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemma 4 non censuré : base ou modifié | {{appName}}",
    description:
      "Google ne publie aucun Gemma 4 sans censure. Différences entre versions ablitérées, heretic et fine-tunées, celles disponibles ici et leur usage.",
    category: "Guide des modèles",
    imageAlt:
      "Poids d'origine de Gemma 4 à côté de versions non censurées modifiées par des tiers",
    keywords:
      "Gemma 4 non censuré, Gemma non censuré, Gemma 4 uncensored, Gemma 4 ablitéré, Gemma 4 26B uncensored, gemma-4-uncensored, Gemma 4 heretic, Artemis Gemma 4 31B, Gemma non censuré en ligne, Gemma 4 sans refus, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "7 min de lecture",
    title:
      "Gemma 4 non censuré : ce que livre Google, ce que d'autres modifient",
    subtitle:
      "Tout Gemma non censuré est la version d'un tiers bâtie sur les poids ouverts de Google. Comment les distinguer, les {{count}} disponibles ici, et une tâche pour chacune.",
  },
  intro: {
    lead: "Google ne publie aucun Gemma 4 non censuré. Chaque « Gemma 4 uncensored » que vous trouvez est une modification des poids ouverts de Google par un tiers, et ces versions diffèrent plus que leurs noms ne le laissent croire.",
    p2: "Ce guide sépare le modèle de base des versions modifiées, montre comment vérifier ce qu'est vraiment un téléchargement et liste les versions de Gemma non censurées utilisables sur {{appName}} sans GPU, chacune avec une tâche d'exemple.",
  },
  base: {
    title: "Ce que livre Google",
    intro: "Cinq tailles, d'après la fiche du modèle Gemma 4 de Google.",
    colSize: "Taille",
    colParams: "Paramètres",
    colContext: "Contexte",
    colInputs: "Entrées",
    params: {
      effective: "{{count}} Md effectifs",
      dense: "{{count}} Md",
      moe: "{{count}} Md au total, {{active}} Md actifs",
    },
    inputs: {
      audio: "Texte, image, audio",
      image: "Texte, image",
    },
    license:
      "Licence : Apache 2.0. La page des conditions d'utilisation de Gemma renvoie Gemma 4 vers la licence Apache 2.0, qui autorise le partage de poids modifiés.",
    checkpoints:
      "Checkpoints : chaque taille existe en version pré-entraînée et ajustée aux instructions. Les applis de chat utilisent la seconde.",
    safety:
      "Sécurité : selon la fiche, Gemma 4 a été conçu avec les équipes sécurité de Google et limite les refus injustifiés. Ce que Google juge justifié, le modèle d'origine continue de le refuser.",
    cutoff:
      "Connaissances : les données d'entraînement s'arrêtent en janvier 2025.",
  },
  modified: {
    title: "Poids d'origine ou poids modifiés",
    intro:
      "Trois façons courantes dont des développeurs indépendants modifient Gemma 4. Toutes partent des poids de Google.",
    abliteratedTitle: "Ablitéré",
    abliterated:
      "On retire des poids la direction des activations qui déclenche les refus. Connaissances et style restent proches de l'original. Exemple sur Hugging Face : les versions ablitérées de huihui-ai pour Gemma 4 26B A4B et 12B.",
    hereticTitle: "Heretic",
    heretic:
      "Les versions avec « heretic » dans le nom sont une autre façon de retirer les refus. Le E2EE Gemma 4 26B A4B Uncensored de Venice renvoie vers les poids ouverts coder3101/gemma-4-26B-A4B-it-heretic. Venice ne précise pas la méthode.",
    finetuneTitle: "Fine-tuné",
    finetune:
      "Entraîné davantage sur de nouvelles données, ce qui change le ton et l'orientation, pas seulement les refus. Exemple : Artemis v1.1 de TheDrummer, un fine-tune de Gemma 4 31B pour l'écriture créative et le jeu de rôle.",
    checkTitle: "Comment savoir ce qu'est un téléchargement",
    checkPublisher:
      "Éditeur : les dépôts de Google sont le modèle de base. Tout ce qui vient d'un autre compte est une modification.",
    checkBase:
      "Champ du modèle de base : la fiche Hugging Face d'un dérivé indique en général le checkpoint Gemma 4 de départ. Pas de modèle de base indiqué, pas de confiance.",
    checkMethod:
      "Méthode dans le nom ou la fiche : « abliterated », « heretic » ou le nom d'un fine-tune. « Uncensored » seul ne dit rien du comment.",
    checkHost:
      "Modèles hébergés : la page du modèle chez l'hébergeur devrait renvoyer vers les poids ouverts. Sans lien, impossible de vérifier la version.",
    explainerLink: "Modèles ablitérés ou non censurés : l'explication",
  },
  choices: {
    title: "{{count}} versions de Gemma non censurées sur {{appName}}",
    intro:
      "En direct depuis notre catalogue, plus le modèle vers lequel passer quand Gemma ne suffit pas.",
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
      "Prix d'un message de référence, notre marge de {{markup}} % comprise. L'étiquette sous chaque nom indique comment la censure a été retirée, quand nous le savons.",
    gemma:
      "Gemma 4 26B A4B sans refus, servi par Venice. Lit les images, appelle des outils, long contexte. Bon marché et rapide pour les questions du quotidien : {{gemmaPrice}} par message de référence.",
    gemmaStatus:
      "Statut : Venice ne liste plus cet ID dans sa liste publique de modèles, mais il répond toujours via notre accès. Quand ce ne sera plus le cas, nous le retirerons et ses chats passeront sur {{stepUpName}}. Venice liste désormais un E2EE Gemma 4 26B A4B Uncensored avec 64K de contexte, que nous ne proposons pas.",
    artemis:
      "Le fine-tune de Gemma 4 31B par TheDrummer pour la fiction et le jeu de rôle. Reste dans le personnage et écrit des scènes sombres et pour adultes. Texte seul via notre accès. {{artemisPrice}} par message de référence.",
  },
  task: {
    title: "Exemple concret : une tâche par version",
    intro:
      "Des saisies d'illustration. Elles montrent quelle version convient à une tâche, pas ce qu'elle répondra.",
    imageTitle: "Lire une photo : {{gemmaName}}",
    imageSteps:
      "Ouvrez un chat avec le modèle, joignez la photo d'une fiche recette manuscrite et envoyez :",
    imagePrompt:
      "Recopie cette fiche mot pour mot. Puis convertis chaque quantité en grammes ou millilitres et présente le résultat dans un tableau.",
    imageWhy:
      "La tâche demande une image en entrée, et des deux versions seul {{gemmaName}} lit les images via notre accès.",
    chatLink: "Discuter avec {{model}}",
    storyTitle: "Écrire une scène sombre : {{artemisName}}",
    storyPrompt:
      "Écris la scène d'ouverture d'un récit de dark fantasy : un déserteur revient au village qu'il a jadis incendié. 400 mots, au présent, sans fin heureuse.",
    storyWhy:
      "La fiction au ton sombre, c'est précisément ce pour quoi ce fine-tune a été entraîné. Le lien ouvre un chat avec le prompt déjà saisi.",
    storyLink: "Ouvrir {{model}} avec ce prompt",
    leave:
      "Quittez Gemma quand la tâche demande un raisonnement en plusieurs étapes ou du code. Notre catalogue indique le raisonnement comme son point faible. {{stepUpName}} est lui aussi non censuré et conçu pour ça.",
  },
  local: {
    title: "Faire tourner Gemma non censuré chez soi",
    intro:
      "Gemma 4 est assez petit pour du matériel personnel. Les poids seuls en 4 bits, sans la mémoire que demande le contexte :",
    small:
      "E2B et E4B : environ {{q4Small}} Go ou moins. Tient sur bien des portables. huihui-ai publie un E2B ablitéré.",
    mid: "12B : environ {{q4Mid}} Go. Une carte graphique milieu de gamme. huihui-ai publie une version ablitérée.",
    large:
      "26B A4B : environ {{q4Moe}} Go, 31B : environ {{q4Dense}} Go. Une carte graphique de 16 à 24 Go.",
    callout:
      "Hugging Face liste des centaines de dépôts Gemma 4 ablitérés. Vérifiez éditeur, modèle de base et méthode avant de télécharger.",
    noGpuLink: "Un LLM non censuré en ligne, sans GPU",
  },
  compare: {
    title: "Face à face",
    intro: "Les deux versions de Gemma, et Gemma face au modèle supérieur.",
    link: "{{a}} vs {{b}}",
  },
  limits: {
    title: "Ce qu'un Gemma non censuré ne change pas",
    intro: "Les refus sont une couche. Ceci reste.",
    cutoff:
      "Connaissances datées. Les données d'entraînement s'arrêtent en janvier 2025. Modifier les poids n'ajoute rien de plus récent.",
    reasoning:
      "Raisonnement moyen. Les petits modèles rapides sacrifient la profondeur à la vitesse. Pour une logique ardue, prenez un modèle de raisonnement.",
    worldview:
      "Le cadrage de Google reste. Sans les refus, les penchants des données d'entraînement demeurent. Pour un autre regard : {{ownModel}} est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    community:
      "Les versions communautaires vont et viennent. Un hébergeur peut retirer une version sans prévenir ; vérifiez la page du modèle avant de vous appuyer dessus.",
    callout:
      "Les modèles non censurés se débloquent après une confirmation unique de majorité. Ce que vous faites des réponses vous regarde.",
  },
  faq: {
    title: "FAQ",
    exists: {
      q: "Existe-t-il un Gemma 4 non censuré officiel ?",
      a: "Non. Google publie Gemma 4 pré-entraîné et ajusté aux instructions, tous deux avec son travail de sécurité. Tout Gemma 4 non censuré est une modification faite par quelqu'un d'autre.",
    },
    difference: {
      q: "Quelle différence entre Gemma 4 de base et une version non censurée ?",
      a: "Le modèle de base refuse ce que Google juge nuisible. Dans une version ablitérée ou heretic, le comportement de refus a été retiré des poids ; un fine-tune est réentraîné sur de nouvelles données et change aussi le ton.",
    },
    which: {
      q: "Quel Gemma non censuré choisir ?",
      a: "{{gemmaName}} pour le quotidien et les images, {{artemisName}} pour la fiction et le jeu de rôle. Pour le raisonnement ou le code, passez à {{stepUpName}}.",
    },
    legal: {
      q: "A-t-on le droit de modifier Gemma 4 ?",
      a: "Gemma 4 est publié sous licence Apache 2.0, qui autorise la modification et la redistribution selon ses conditions. Les conditions d'utilisation de Gemma de Google, distinctes, couvrent d'autres modèles Gemma, pas Gemma 4.",
    },
    local: {
      q: "Puis-je faire tourner Gemma 4 non censuré en local ?",
      a: "Oui. E4B demande environ {{q4Small}} Go de poids en 4 bits, 12B environ {{q4Mid}} Go. Ne téléchargez une version communautaire qu'après avoir vérifié l'éditeur et le modèle de base.",
    },
    free: {
      q: "Puis-je l'essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter.",
    },
    directoryLink: "Tous les modèles ablitérés, avec contexte et prix",
    roleplayLink: "Jeu de rôle non censuré : modèles et réglages",
    bestLink: "Le meilleur LLM non censuré, choisi par tâche",
  },
  sources: {
    title: "Sources",
    intro:
      "Sources primaires, vérifiées le {{checked}}. Prix et ID sur {{appName}} viennent de notre catalogue en direct.",
    card: "Google : fiche du modèle Gemma 4 (tailles, contexte, licence, sécurité)",
    terms:
      "Google : conditions d'utilisation de Gemma (Gemma 4 renvoie à Apache 2.0)",
    veniceList: "Venice.ai : liste des modèles texte",
    veniceE2ee: "Venice.ai : page du modèle Gemma 4 26B A4B Uncensored E2EE",
    artemis: "NanoGPT : fiche TheDrummer Artemis v1.1",
    hfSearch: "Hugging Face : versions ablitérées de Gemma 4 par la communauté",
  },
  cta: {
    title: "Gemma 4. Sans les refus.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez avec {{gemmaName}}.",
    start: "Discuter avec Gemma non censuré",
    models: "Comparer tous les modèles",
  },
};
