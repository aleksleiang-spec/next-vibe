import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatives à Grok Imagine pour la vidéo | {{appName}}",
    description:
      "Grok Imagine face à Wan 3.0, Seedance, Hailuo et Veo : première/dernière image, références, plans longs et montage. Wan 3.0 est-il sans censure ?",
    category: "Guide médias",
    imageAlt: "Grok Imagine à côté de ses alternatives, comparées par contrôle",
    keywords:
      "alternative à Grok pour la vidéo, alternative Grok Imagine, Grok vidéo alternative, Wan 3.0 non censuré, Wan 3.0 uncensored, vidéo IA première et dernière image, vidéo IA image de référence, Seedance vs Grok, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide médias",
    readTime: "9 min de lecture",
    title:
      "Alternatives à Grok Imagine pour la vidéo : quel modèle, quel contrôle",
    subtitle:
      "Ce que Grok Imagine fait chez xAI, ce qu'il fait ici, et {{count}} alternatives classées selon le contrôle dont vous avez vraiment besoin.",
  },
  intro: {
    lead: "Chercher une alternative à Grok pour la vidéo, c'est souvent chercher une seule fonction : fixer la dernière image, un plan plus long, une référence qui garde un visage, ou retoucher un clip existant. Grok Imagine en propose une partie sur l'API de xAI. Ce guide montre quels autres modèles vidéo les ont, et lesquels tournent aujourd'hui sur {{appName}}.",
    p2: "D'abord : ce que propose Grok Imagine d'après la documentation de xAI. Puis un tableau en direct de {{grokName}} et {{count}} alternatives tirées de notre registre, les contrôles comparés un par un, une entrée d'exemple et une réponse nette à la question la plus recherchée : Wan 3.0 est-il non censuré ?",
  },
  grok: {
    title: "Ce que Grok Imagine fait chez xAI",
    intro:
      "D'après la documentation de l'API xAI. Tout ne tourne pas chez tous les hébergeurs.",
    modes:
      "Texte vers vidéo, image vers vidéo (l'image devient la première image) et références vers vidéo : jusqu'à 14 images de référence sur grok-imagine-video-1.5, jusqu'à 7 sur le modèle classique.",
    frames:
      "Sur les modèles 1.5 : une dernière image, première et dernière image, et jusqu'à 4 images clés à des instants fixés. Le modèle classique refuse dernières images et images clés.",
    reference:
      "Audio de référence : jusqu'à 3 voix prédéfinies. Votre propre audio est réservé à des partenaires de confiance.",
    edit: "Le montage et l'extension passent par le grok-imagine-video classique. Il retouche des clips de 8,7 secondes au plus et rend au maximum du 720p. Une extension ajoute de 2 à 10 secondes.",
    specs:
      "Clips de 1 à 15 secondes, de 480p à 1080p, 9 formats d'image, piste audio par défaut. Aucun paramètre de caméra ou de mouvement : le mouvement vient du prompt.",
    hereFirstOnly:
      "Sur {{appName}}, {{grokName}} passe par une route qui n'accepte qu'une première image, jusqu'à {{grokMax}} secondes. Dernière image, images clés, références multi-images, montage et extension sont des fonctions de l'API xAI que nous ne transmettons pas pour Grok. Les alternatives ci-dessous couvrent première et dernière image, plans longs et montage avec le même solde.",
    hereBookends:
      "Sur {{appName}}, {{grokName}} accepte une première et une dernière image, jusqu'à {{grokMax}} secondes. Images clés, références multi-images, montage et extension sont des fonctions de l'API xAI que nous ne transmettons pas pour Grok.",
  },
  table: {
    title: "Grok Imagine et {{count}} alternatives en un coup d'œil",
    intro:
      "En direct depuis notre registre vidéo. Cliquez sur un nom pour la fiche du modèle.",
    colModel: "Modèle",
    colFirst: "Première image",
    colLast: "Dernière image",
    colFootage: "Retouche des vidéos",
    colAudio: "Son natif",
    colMax: "Clip le plus long",
    colPrice: "Un clip",
    yes: "Oui",
    no: "Non",
    seconds: "{{seconds}} s",
    clip: "{{price}} ({{seconds}} s)",
    footnote:
      "Les colonnes images, vidéo et son montrent ce que nos routes transmettent aujourd'hui, pas toutes les fonctions d'un labo. Un clip correspond à la durée par défaut d'une requête, marge comprise. Le clip le plus long est le maximum par requête.",
  },
  controls: {
    title: "Choisir selon le contrôle voulu",
    intro: "Six fonctions qui manquent dans Grok. Qui propose quoi.",
    bookendsTitle: "Image de début et de fin",
    bookends:
      "Ici, {{bookendNames}} acceptent une première et une dernière image. Vous fixez où le plan commence et finit, le modèle remplit le mouvement entre les deux. Grok Imagine 1.5 le fait sur l'API xAI, pas via notre route.",
    longTitle: "Plans longs d'une traite",
    long: "Le clip unique le plus long ici : {{longestName}}, jusqu'à {{longestSeconds}} secondes. Modèles pour plans longs dans cette liste : {{longNames}}. Grok Imagine s'arrête à 15 secondes.",
    referenceTitle: "Références pour visages, style et voix",
    reference:
      "Ce que documentent les labos : Grok Imagine 1.5 accepte jusqu'à 14 images de référence. Alibaba indique plusieurs images, vidéos et audios de référence pour Wan 3.0. L'API H3 de MiniMax accepte jusqu'à 9 images, 3 vidéos et 3 audios de référence, mais pas en même temps que l'image vers vidéo. ByteDance indique que Seedance 2.0 utilise images, audio et vidéo comme références.",
    referenceHere:
      "Ici, le générateur vidéo accepte des fichiers de référence : une image, un clip ou un audio. Sur les routes servies via OpenRouter, nous les transmettons comme références et le modèle décide de leur usage. Nous ne publions pas encore la prise en charge modèle par modèle : testez d'abord avec un clip court et bon marché. Si vous fixez aussi la première ou la dernière image, les images l'emportent et la tâche part en image vers vidéo.",
    motionTitle: "Caméra et mouvement",
    motion:
      "Aucune des API consultées n'a de paramètre de trajectoire de caméra. Le mouvement vient du prompt : nommez le mouvement, la vitesse et la direction. ByteDance indique que Seedance 2.0 peut reprendre le mouvement de caméra d'une vidéo de référence.",
    editTitle: "Modifier un clip existant",
    edit: "{{editNames}} prennent une vidéo existante en entrée. Ils servent à modifier un clip plutôt qu'à en générer un nouveau.",
    audioTitle: "Le son dans la même passe",
    audio:
      "{{audioNames}} peuvent rendre le son avec la vidéo. Chez xAI, Grok Imagine ajoute une piste audio par défaut.",
  },
  example: {
    title: "Exemple : un plan avec image de début et de fin",
    intro: "Une tâche avec les deux images fixées, rédigée comme entrée.",
    filename: "plan-deux-images.txt",
    prompt:
      "Première image : photo d'un port vide à l'aube (votre fichier)\nDernière image : le même port avec un bateau de pêche rouge au ponton (votre fichier)\nPrompt : Lent travelling avant depuis le bout du ponton. Un bateau de pêche rouge entre par la gauche et s'amarre. Mouettes, vent léger, eau calme. Personne à l'écran.\nDurée : 8 secondes. Format : 16:9.",
    step1:
      "Ouvrez le générateur vidéo et choisissez un modèle avec Oui dans les deux colonnes d'images.",
    step2:
      "Chargez les deux photos en première et dernière image, collez le prompt.",
    step3:
      "Faites un brouillon à la durée la plus courte sur le modèle compatible le moins cher, puis rendez la bonne version.",
    illustrative:
      "C'est une entrée d'exemple que nous avons rédigée. Nous ne montrons aucun clip généré : le résultat varie selon le modèle et l'exécution.",
  },
  wan: {
    title: "Wan 3.0 est-il non censuré ?",
    intro: "Non. Trois faits l'expliquent.",
    weights:
      "Wan 3.0 n'existe que via API. Alibaba le propose dans Model Studio sous les noms wan3.0-video et wan3.0-video-prime : de 2 à 30 secondes, jusqu'en 1080p, avec son.",
    open: "Aucun poids de Wan 3.0 n'est téléchargeable. Le GitHub Wan-Video d'Alibaba ne compte aucun dépôt Wan 3.0 au {{date}}. Le modèle de génération Wan ouvert le plus récent y est Wan 2.2, sous licence Apache 2.0.",
    here: "Wan 3.0 tourne ici via une route hébergée, jusqu'à {{wanMax}} secondes, avec première et dernière image et son. Comme tous nos modèles vidéo, il passe par la modération de son fournisseur.",
    callout:
      "Non censuré sur {{appName}} désigne les modèles de chat et d'image. La vidéo tourne sur des modèles grand public avec les filtres de leurs fournisseurs, Wan 3.0 compris. Seuls des poids ouverts sur votre propre matériel échappent à la modération d'un hébergeur.",
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "À savoir avant de dépenser des crédits.",
    filters:
      "Chaque modèle vidéo ici vient d'un labo grand public et passe par la modération de son fournisseur. Contenus sexuels explicites, personnalités publiques réelles, mineurs et violence crue peuvent être refusés en amont. Une tâche échouée ne coûte rien.",
    reference:
      "Les fichiers de référence doivent être accessibles au fournisseur. Un lien vers une page web ou un hébergeur bloqué échoue.",
    time: "Un clip prend d'environ une minute à plusieurs minutes.",
    changes:
      "Les API vidéo évoluent vite. Les fonctions des labos ci-dessus ont été vérifiées le {{date}}. Consultez leur documentation avant de vous appuyer dessus.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Quelle est la meilleure alternative à Grok pour la vidéo ?",
      a: "Celle qui a le contrôle qui vous manque. Première et dernière image : {{bookendNames}}. Plans longs : {{longestName}}, jusqu'à {{longestSeconds}} secondes. Retouche de clips existants : {{editNames}}. Tous tournent sur un seul solde {{appName}}.",
    },
    bookends: {
      q: "Existe-t-il une alternative à Grok Imagine avec première et dernière image ?",
      a: "Oui. Ici, {{bookendNames}} acceptent les deux. Grok Imagine 1.5 le permet sur l'API propre de xAI.",
    },
    here: {
      q: "Puis-je utiliser Grok Imagine pour la vidéo sur {{appName}} ?",
      a: "Oui. {{grokName}} tourne ici, jusqu'à {{grokMax}} secondes, avec une image comme première image. Images clés, références multi-images, montage et extension sont des fonctions xAI que nous ne transmettons pas pour Grok.",
    },
    wan: {
      q: "Wan 3.0 est-il non censuré ?",
      a: "Non. Wan 3.0 est un modèle d'API hébergé par Alibaba, sans poids publics. Tous les hébergeurs le font tourner avec modération, nous compris. Non censuré sur {{appName}} désigne les modèles de chat et d'image.",
    },
    local: {
      q: "Puis-je faire tourner Wan 3.0 en local ?",
      a: "Pas au {{date}} : le GitHub Wan-Video d'Alibaba ne contient aucun poids de Wan 3.0. Le modèle de génération Wan ouvert le plus récent y est Wan 2.2, sous licence Apache 2.0.",
    },
    reference: {
      q: "Quel modèle vidéo accepte une vidéo de référence ?",
      a: "Côté API des labos : Wan 3.0 et MiniMax H3 acceptent des vidéos de référence, et selon ByteDance, Seedance 2.0 en reprend le mouvement de caméra. Ici, les clips de référence passent sur les routes OpenRouter. Testez avec un clip court, car nous ne publions pas encore la prise en charge par modèle.",
    },
    compareLink: "Tous les générateurs vidéo IA d'ici, comparés",
    grokChatLink: "Alternatives à Grok pour le chat",
    imageLink: "Générateur d'images IA non censuré : modèles et prix en direct",
  },
  sources: {
    title: "Sources",
    intro:
      "Faits externes de cette page, vérifiés le {{date}}. Prise en charge des images, durées et prix viennent de notre registre vidéo.",
    xaiGeneration:
      "Documentation xAI, génération vidéo : modèles, de 1 à 15 secondes, résolutions, formats, dernière image et images clés sur 1.5, son par défaut, montage et extension.",
    xaiReference:
      "Documentation xAI, références vers vidéo : jusqu'à 14 images de référence sur 1.5, 7 sur le classique, voix de référence prédéfinies.",
    wanDocs:
      "Alibaba Cloud Model Studio, génération vidéo : wan3.0-video et wan3.0-video-prime, première et dernière image, références, de 2 à 30 secondes, son.",
    wanGithub:
      "Wan-Video sur GitHub : dépôts ouverts jusqu'à Wan 2.2 (Apache 2.0), pas de Wan 3.0.",
    minimax:
      "Documentation de l'API MiniMax, génération vidéo V2 : première et dernière image, jusqu'à 9 images, 3 vidéos et 3 audios de référence.",
    seedance:
      "ByteDance Seed, Seedance 2.0 : références image, audio et vidéo pour le jeu, la lumière, l'ombre et le mouvement de caméra.",
    openrouter:
      "Documentation OpenRouter, génération vidéo : images de cadrage et entrées de référence, les images de cadrage priment.",
    own: "De notre côté : le registre des modèles vidéo et la logique de routes et de facturation du générateur, lus en direct au rendu de cette page.",
  },
  cta: {
    title: "Choisissez le contrôle. Tournez le plan.",
    subtitle:
      "Chaque modèle du tableau tourne dans le générateur vidéo avec un seul solde. Brouillons pas chers, bonne version à la fin.",
    create: "Ouvrir le générateur vidéo",
    models: "Comparer tous les modèles",
  },
};
