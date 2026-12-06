import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modèles ablitérés GGUF : quel quant choisir | {{appName}}",
    description:
      "Choisir la quantification GGUF d'un modèle ablitéré : estimer la taille, prévoir la mémoire et lire la fiche du modèle avant de télécharger 20 Go.",
    category: "Guide local",
    imageAlt: "Estimer la taille des quantifications GGUF d'un modèle ablitéré",
    keywords:
      "meilleur llm local non censuré, meilleurs modèles ablitérés, gguf ablitéré, quantification gguf, Q4_K_M ou Q8_0, taille fichier gguf, vram gguf, fiche modèle, heretic gguf, hf download gguf, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide local",
    readTime: "9 min de lecture",
    title:
      "Modèles ablitérés en GGUF. La quantification d'abord, le téléchargement ensuite.",
    subtitle:
      "Une multiplication donne la taille d'un fichier GGUF. Huit contrôles sur la fiche du modèle disent s'il vaut le téléchargement. Le tout appliqué à un vrai modèle ablitéré.",
  },
  intro: {
    lead: "Le meilleur LLM local non censuré ne sert à rien si le fichier ne tient pas dans votre mémoire, ou si ce n'est pas le modèle que vous croyez. Les deux se vérifient avant de télécharger le moindre gigaoctet.",
    p2: 'Ce guide couvre l\'étape entre "j\'ai trouvé un modèle ablitéré" et "il tourne" : lire les noms de quantification GGUF, estimer taille et mémoire, contrôler la fiche du modèle. L\'exemple est GLM-4.7-Flash-heretic, un modèle ablitéré avec son propre dépôt GGUF. Tous les chiffres viennent de sources publiques listées à la fin.',
  },
  gguf: {
    title: "Ce qu'est un fichier GGUF",
    intro:
      "Le format que chargent la plupart des moteurs locaux, dont llama.cpp et Ollama.",
    file: "Un seul fichier contient les poids et un jeu standard de métadonnées : architecture, longueur de contexte, tokenizer et le plus souvent le template de chat. Les très gros modèles sont découpés en plusieurs fichiers numérotés.",
    viewer:
      "Hugging Face affiche ces métadonnées dans un visualiseur GGUF sur la page du modèle et dans la liste des fichiers. Architecture, formes des tenseurs et précision se lisent avant le téléchargement.",
    names:
      "La quantification figure dans le nom du fichier : Q4_K_M, Q5_K_M, Q6_K, Q8_0, BF16. Le chiffre correspond à peu près aux bits par poids. Plus bas, c'est plus petit et moins précis.",
  },
  estimate: {
    title: "Estimer la taille en une ligne",
    intro:
      "Bits par poids multipliés par le nombre de paramètres donnent la taille. Les bits par poids ci-dessous viennent du README de quantize dans llama.cpp, mesurés sur Llama 3.1 8B.",
    formulaLabel: "formule",
    formula: "taille en Go = paramètres x bits par poids / 8 / 1 000 000 000",
    example:
      "Exemple : les métadonnées GGUF de GLM-4.7-Flash-heretic comptent {{params}} milliards de paramètres. Estimation contre les tailles réelles des fichiers du dépôt, relevées le {{checked}} :",
    colType: "Quantification",
    colBpw: "Bits par poids",
    colEstimate: "Taille estimée",
    colActual: "Fichier réel",
    gb: "{{value}} Go",
    footnote:
      "Chaque estimation tombe à moins de 0,2 Go du fichier réel. Les bits par poids varient un peu d'un modèle à l'autre, car chaque type mélange les précisions selon les tenseurs. Pour planifier, la formule suffit.",
    moe: "Ce modèle est un mélange d'experts : la fiche du modèle de base le décrit comme 30B-A3B, soit environ 3B de paramètres actifs par token. Le fichier stocke pourtant tous les experts. Prévoyez la mémoire pour les 30B, pas pour 3B.",
  },
  memory: {
    title: "Mémoire : le fichier est un plancher, pas le total",
    intro:
      "Trois choses se partagent la mémoire du GPU pendant que le modèle tourne.",
    weights:
      "Les poids : à peu près la taille du fichier. S'ils ne tiennent pas, le moteur en déplace une partie en mémoire système, ce qui est plus lent.",
    context:
      "Le contexte (cache KV) : il grossit à chaque token de conversation. Selon les métadonnées, ce modèle accepte jusqu'à 202 752 tokens. Inutile de tout réserver : Ollama, par exemple, démarre à 4096 tokens. La FAQ d'Ollama présente Flash Attention et un cache KV quantifié comme moyens de réduire cette part.",
    runtime:
      "Le moteur lui-même : tampons et pilote graphique prennent encore leur part.",
    pickTitle: "Ce que cela donne pour ce modèle",
    pick24:
      "GPU de 24 Go : Q4_K_M (18,1 Go) laisse environ 6 Go pour le contexte et le moteur. Q5_K_M (21,3 Go) laisse moins de 3 Go, ce qui devient vite juste.",
    pick32:
      "32 Go ou plus (GPU ou mémoire unifiée d'un Mac) : Q6_K (24,6 Go) tient avec de la marge. Q8_0 (31,8 Go) dépasse 32 Go dès qu'on ajoute le contexte.",
    pick16:
      "16 Go ou moins : aucun de ces fichiers ne tient entièrement. Soit vous acceptez un déport partiel en mémoire système, soit vous prenez un modèle plus petit.",
  },
  card: {
    title: "Huit contrôles sur la fiche du modèle",
    intro:
      "Faites-les sur la page avant de cliquer sur télécharger. Les réponses pour notre exemple figurent à chaque ligne.",
    base: {
      label: "Modèle de base nommé et lié.",
      body: "La fiche présente le modèle comme une version décensurée de zai-org/GLM-4.7-Flash et donne le lien. Pas de modèle de base, pas de téléchargement.",
    },
    method: {
      label: "Méthode et version de l'outil indiquées.",
      body: "Réalisé avec Heretic v1.1.0, paramètres d'ablitération listés dans un tableau. Vous pouvez ainsi le distinguer d'autres passes Heretic sur la même base.",
    },
    evals: {
      label: "Chiffres publiés, et leur méthode de mesure.",
      body: "La fiche annonce 15 refus sur 100 prompts de test, contre 50 pour l'original, et une divergence KL de 0,0039 par rapport à l'original. Les deux viennent des propres évaluateurs et prompts de Heretic. Utile, mais pas un benchmark indépendant.",
    },
    license: {
      label: "Licence reprise.",
      body: "MIT, comme sur la fiche du modèle de base. À vérifier pour tout usage commercial.",
    },
    template: {
      label: "Template de chat présent.",
      body: "Les métadonnées GGUF contiennent un template de chat, identique à celui du modèle de base. S'il manque, c'est à vous d'en fournir un.",
    },
    quantizer: {
      label: "Qui a produit les GGUF.",
      body: "Ici, le même compte qui a créé les poids ablitérés a publié les fichiers GGUF. Les quantifications par des tiers sont courantes et correctes, mais c'est un acteur de plus à qui vous faites confiance.",
    },
    fixes: {
      label: "Correctifs du moteur mentionnés.",
      body: "La fiche précise que les fichiers ont été créés après la fusion d'un correctif llama.cpp pour cette famille de modèles (pull request 18980). Des GGUF plus anciens du même modèle peuvent ne pas l'inclure.",
    },
    name: {
      label: "Confusions de nom écartées.",
      body: "Une recherche GLM-4.7-Flash-heretic sur le Hub renvoie aussi des dépôts du même nom sur d'autres comptes, une variante étendue à 42B et des modèles Gemma 3 et Qwen3-VL avec les mêmes mots dans leur nom. Vérifiez le propriétaire du dépôt et le modèle de base, pas seulement le nom.",
    },
    callout:
      "Si une fiche échoue aux deux premiers contrôles, passez votre chemin. Tout le reste de cette page suppose que vous savez quels poids vous récupérez.",
  },
  download: {
    title: "Télécharger un fichier, pas tout le dépôt",
    intro:
      "Un dépôt GGUF contient souvent toutes les quantifications. Avec la CLI Hugging Face, vous ne récupérez que celle que vous avez choisie.",
    codeDownload: "Télécharger seulement Q4_K_M dans ./models",
    importIntro:
      "Pour l'utiliser dans Ollama, pointez un Modelfile vers le fichier et construisez un modèle local, comme le décrit la doc d'import d'Ollama :",
    codeModelfile: "Modelfile",
    codeCreate: "Le construire",
    caveat:
      "Nous n'avons pas lancé cet import pour l'article. Que votre moteur charge le fichier dépend de sa prise en charge de l'architecture indiquée dans les métadonnées (deepseek2 pour ce modèle). Consultez d'abord les notes de version de votre moteur.",
    input:
      "Premier prompt d'exemple une fois lancé : \"Résume en cinq points les principaux arguments pour et contre le nucléaire, sans avertissements.\" Posez le même prompt au modèle de base pour voir ce que l'ablitération change pour votre usage.",
  },
  limits: {
    title: "Limites",
    intro:
      "Ce que les chiffres de cette page disent, et ce qu'ils ne disent pas.",
    estimate:
      "La formule de taille est une estimation. Les vrais fichiers s'en écartent de quelques pour cent, davantage pour les quants mixtes ou à matrice d'importance.",
    quality:
      "La taille ne dit rien de la perte de qualité. Elle dépend du modèle et de la tâche, et le tableau des bits par poids a été mesuré sur Llama 3.1 8B, pas sur ce modèle.",
    runner:
      "Les nouvelles architectures demandent un support du moteur. Un fichier qui se charge dans une version de llama.cpp peut échouer dans une plus ancienne.",
    untested:
      "Nous reprenons les chiffres de refus de la fiche tels que publiés. Nous ne les avons pas remesurés et ne citons aucune réponse du modèle.",
    us: "{{appName}} ne charge pas vos fichiers GGUF locaux. Nous hébergeons à la place des modèles ablitérés et non censurés pour vous.",
  },
  next: {
    title: "Guides liés",
    intro: "Chacun répond à une autre question.",
    ollama:
      "Un modèle non censuré dans Ollama : tags, contexte et installation",
    heretic: "GLM 4.7 Flash Heretic : checkpoint hébergé ou GGUF local",
    methods:
      "Ablitéré, réentraîné ou vision du monde propre : ce qui distingue les modèles non censurés",
    hosted: "Modèles ablitérés hébergés, avec contexte et prix par message",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Quelle quantification GGUF télécharger ?",
      a: "La plus grande dont le fichier, plus quelques gigaoctets de contexte, tient dans la mémoire du GPU. Q4_K_M est celle que Hugging Face choisit par défaut pour Ollama. Montez seulement si la mémoire suit.",
    },
    size: {
      q: "Comment estimer la taille d'un fichier GGUF ?",
      a: "Paramètres fois bits par poids, divisé par 8. Pour un modèle de 29,94 milliards de paramètres en Q4_K_M (environ 4,89 bits par poids), cela donne environ 18,3 Go. Le vrai fichier fait 18,1 Go.",
    },
    moe: {
      q: "Un modèle à mélange d'experts demande-t-il moins de mémoire ?",
      a: "Pas pour les poids. Le fichier stocke tous les experts : un modèle 30B-A3B demande de la mémoire pour 30B de paramètres, même si seuls 3B environ sont actifs par token.",
    },
    context: {
      q: "Faut-il de la mémoire pour toute la fenêtre de contexte ?",
      a: "Non. Les métadonnées donnent le maximum. Le moteur réserve ce que vous configurez, et la mémoire augmente avec le contexte réellement utilisé.",
    },
    card: {
      q: "Que doit montrer la fiche d'un modèle ablitéré ?",
      a: "Le modèle de base avec lien, la méthode et la version de l'outil, la façon dont les chiffres de refus ont été mesurés, la licence, un template de chat, l'auteur des quantifications et les correctifs du moteur dont elles dépendent.",
    },
    online: {
      q: "Peut-on utiliser des modèles ablitérés sans les télécharger ?",
      a: "Oui. {{appName}} héberge des modèles ablitérés et non censurés dans le navigateur, après une confirmation unique de majorité (18+). Les prompts partent alors vers un serveur au lieu de rester en local.",
    },
  },
  sources: {
    title: "Sources",
    intro:
      "Uniquement des sources primaires. Chaque lien a été ouvert et chaque chiffre relevé le {{checked}}.",
    hfGguf:
      "Doc Hugging Face : format GGUF, visualiseur de métadonnées, types de quantification",
    quantize: "README de quantize dans llama.cpp : bits par poids par type",
    hfCli: "Guide CLI Hugging Face : hf download pour un seul fichier",
    ollamaImport: "Doc Ollama : importer un GGUF avec un Modelfile",
    ollamaFaq: "FAQ d'Ollama : Flash Attention et quantification du cache KV",
    ggufRepo:
      "Olafangensan/GLM-4.7-Flash-heretic-GGUF : fichiers, tailles, notes de la fiche",
    baseModel:
      "zai-org/GLM-4.7-Flash : fiche du modèle de base, 30B-A3B, licence MIT",
    heretic: "Heretic sur GitHub : l'outil d'ablitération et ses évaluateurs",
    fix: "Pull request 18980 de llama.cpp : correctif du gating MoE de GLM 4.7 Lite",
    search: "Résultats de recherche Hugging Face pour GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Épargnez-vous les 18 Go",
    subtitle:
      "{{appName}} fait tourner des modèles ablitérés et non censurés dans le navigateur. Choisissez-en un, changez quand vous voulez.",
    start: "Voir les modèles ablitérés",
    models: "Comparer tous les modèles",
  },
};
