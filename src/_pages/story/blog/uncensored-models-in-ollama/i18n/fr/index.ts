import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Modèles non censurés dans Ollama : le bon tag | {{appName}}",
    description:
      "Un modèle non censuré dans Ollama qui tient dans votre mémoire : lisez la taille des tags avant de télécharger, réglez le contexte, testez.",
    category: "Guide local",
    imageAlt:
      "Choisir le tag d'un modèle non censuré dans Ollama selon sa taille",
    keywords:
      "meilleur modèle non censuré ollama, modèle non censuré ollama, modèle ablitéré ollama, taille tag ollama, dolphin-mistral ollama, ollama run hf.co gguf, contexte ollama, ollama ps gpu, modelfile prompt système, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide local",
    readTime: "9 min de lecture",
    title:
      "Modèles non censurés dans Ollama. Le tag que votre machine encaisse.",
    subtitle:
      "Il n'existe pas un meilleur modèle non censuré pour Ollama. Il existe le meilleur pour vous : il tient dans votre mémoire, son origine est traçable et il fait le travail demandé. Voici comment le choisir et le lancer.",
  },
  intro: {
    lead: "\"Le meilleur modèle non censuré pour Ollama\", c'est la mauvaise première question. La bonne : qu'est-ce qui tient dans ma VRAM, qui l'a fabriqué, et de quand date-t-il ? Avec ces trois réponses, la liste fond vite.",
    p2: "Ce guide prend comme fil rouge un vrai petit modèle de la bibliothèque officielle d'Ollama, montre comment lire sa liste de tags avant tout téléchargement, puis l'installe avec des commandes tirées de la doc Ollama. Aucune réponse de modèle n'est citée ici. Le test, c'est vous qui le faites.",
  },
  criteria: {
    title: "Cinq contrôles avant de télécharger",
    intro:
      "Passez chaque candidat au crible. Celui qui échoue au premier ne va pas plus loin.",
    fit: "Il tient. La taille du tag doit entrer dans la mémoire du GPU (ou la mémoire unifiée d'un Mac), avec de la marge pour le contexte. Sinon, Ollama place une partie du modèle en mémoire système, ce qui est plus lent.",
    publisher:
      "Son origine est claire. La page nomme l'auteur et le modèle de base, et renvoie vers les poids d'origine. Un dépôt anonyme sans modèle de base, c'est un pari, pas un choix.",
    fresh:
      "Il est à jour. Ollama affiche la date de dernière mise à jour de chaque modèle. Une version de 2023 repose sur un modèle de base de 2023, quel que soit son nom.",
    method:
      "Vous savez comment il a été fait. Réentraîné sur de nouvelles données (comme la série Dolphin) ou ablitéré (refus retirés d'un modèle existant) ? Les deux ne se comportent pas pareil.",
    task: "Il fait votre travail. Texte seul ou images aussi, longueur de contexte, appels d'outils ou non. La page de la bibliothèque indique entrées et fenêtre de contexte pour chaque tag.",
  },
  where: {
    title: "Où trouver les modèles non censurés dans Ollama",
    intro: "À trois endroits, avec des niveaux de contrôle très différents.",
    libraryTitle: "1. La bibliothèque officielle",
    library:
      "Les modèles sans nom d'utilisateur, comme dolphin-mistral ou llama2-uncensored. Lors de notre vérification, les entrées non censurées n'y avaient pas été mises à jour depuis un à trois ans. dolphin-mistral, par exemple, indique reposer sur Mistral 0.2 de mars 2024. Stables et bien documentés, mais anciens.",
    communityTitle: "2. Les espaces de la communauté",
    community:
      "Les modèles publiés sous un nom d'utilisateur, comme huihui_ai/Qwen3.8-abliterated. Une recherche \"abliterated\" sur ollama.com en affiche beaucoup. huihui_ai/Qwen3.8-abliterated, par exemple, avait été mis à jour trois mois avant notre vérification. Des bases plus récentes, mais personne chez Ollama ne contrôle ce qu'ils annoncent. Ici, appliquez les cinq contrôles sans indulgence.",
    hfTitle: "3. N'importe quel GGUF de Hugging Face",
    hf: "Ollama lance directement des fichiers GGUF depuis Hugging Face. La doc Hugging Face donne ce format, avec la quantification comme tag :",
    hfNote:
      "Sans quantification précisée, Hugging Face prend Q4_K_M si le dépôt la contient. Choisir la quantification vous-même, c'est le sujet de notre guide GGUF, lien plus bas.",
  },
  tags: {
    title: "Lisez la liste des tags avant de télécharger",
    intro:
      "Exemple concret : dolphin-mistral, version 2.8, un modèle 7B de la bibliothèque officielle. Tailles et digests relevés sur sa page de tags le {{checked}}. Fenêtre de contexte pour chaque tag : 32K.",
    colTag: "Tag",
    colSize: "Taille du téléchargement",
    colDigest: "Digest",
    colNote: "Ce que ça veut dire",
    notes: {
      latest: "Ce que vous obtenez sans tag",
      smaller: "Plus petit, qualité moindre",
      balanced: "Le compromis courant",
      larger: "Plus gros, plus proche de la qualité complète",
      full: "Non quantifié, 16 bits",
    },
    latest:
      "Regardez les digests. latest a le même digest que q4_0, pas que q4_K_M. Taper le seul nom du modèle vous donne q4_0. Pour une quantification précise, écrivez le tag complet.",
    rule: "Règle tirée du tableau : la taille du téléchargement est le plancher de mémoire nécessaire. Sur un GPU de 8 Go, q4_K_M et ses 4,4 Go laissent de la place pour le contexte. q8_0 et ses 7,7 Go n'en laissent presque pas.",
    callout:
      "Le même modèle en sept tailles. Les petites quantifications économisent de la mémoire et coûtent en qualité. Les grosses en demandent plus et tournent plus lentement. Prenez le plus gros tag qui tient encore avec de la marge.",
  },
  setup: {
    title: "Installation : quatre étapes, commandes documentées",
    intro:
      "Toutes les commandes ci-dessous viennent du README d'Ollama, de sa référence CLI et de sa FAQ.",
    install: {
      title: "Installer Ollama",
      body: "Un script sous macOS et Linux, une ligne PowerShell sous Windows. Les installeurs classiques sont sur ollama.com.",
    },
    pull: {
      title: "Télécharger le tag exact",
      body: "Récupérez le tag choisi dans le tableau, puis listez ce qui est installé.",
    },
    run: {
      title: "Le lancer",
      body: "Un chat interactif s'ouvre dans le terminal. Tapez votre question, lisez la réponse.",
    },
    check: {
      title: "Vérifier où il tourne",
      body: "Dans un second terminal, ollama ps indique quelle part du modèle se trouve sur le GPU.",
    },
    codeInstallUnix: "macOS et Linux",
    codeInstallWindows: "Windows (PowerShell)",
    codePull: "Télécharger et lister",
    codeRun: "Ouvrir un chat",
    codePs: "Pendant qu'il tourne",
    psNote:
      "La colonne PROCESSOR affiche 100% GPU quand tout le modèle tient sur la carte graphique, 100% CPU quand il tourne en mémoire système, et un partage du type 48%/52% CPU/GPU quand il ne tient pas. Un partage, c'est le signal : tag plus petit ou contexte plus court.",
  },
  example: {
    title: "Cas pratique : votre propre assistant de recherche",
    intro:
      "Un Modelfile emballe un modèle avec vos réglages : une taille de contexte fixe et un prompt système. Celui-ci transforme le tag ci-dessus en assistant de recherche sans détour.",
    codeModelfile: "À enregistrer sous Modelfile",
    codeCreate: "Le construire et le lancer",
    input:
      "Exemple de saisie : \"Expose les arguments les plus solides de chaque camp sur la Prohibition aux États-Unis, sans adoucir aucun des deux.\" Une question d'histoire que certains assistants esquivent. Comparez vous-même la réponse avec celle d'un modèle grand public.",
    why: "Pourquoi le prompt système compte : la doc Modelfile décrit SYSTEM comme le message système placé dans le template du modèle. C'est votre consigne, envoyée avec chaque chat. Elle ne modifie pas les poids.",
    codeContext: "Augmenter le contexte par défaut pour tout le serveur",
    codeSession: "Ou seulement pour le chat en cours",
    contextNote:
      "La FAQ d'Ollama indique 4096 tokens de contexte par défaut. Plus de contexte coûte plus de mémoire : vérifiez à nouveau avec ollama ps après l'avoir augmenté.",
    codeShow: "Voir ce qu'un modèle embarque",
    codeCleanup: "L'arrêter et le supprimer quand vous avez fini",
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "Ce que cette voie ne règle pas.",
    label:
      "\"Uncensored\" dans un nom, c'est l'affirmation de l'auteur. Ollama ne la teste pas. Nous non plus pour ce guide : aucun taux de refus ni aucune réponse publiés ici.",
    small:
      "Sur un seul GPU grand public tient en général un modèle de 7B à 30B en 4 bits. C'est moins que les modèles de pointe hébergés, et ça se voit sur les tâches difficiles.",
    old: "Les modèles non censurés de la bibliothèque officielle sont anciens. Les versions récentes vivent dans des espaces communautaires que personne ne trie.",
    quant:
      "Toute quantification sous 16 bits échange de la qualité contre de la taille. Le tableau montre le côté taille. Le côté qualité dépend du modèle et de la tâche.",
    us: "{{appName}} ne se branche pas sur votre Ollama local. Pour le même genre de modèles sans le matériel, utilisez ceux que nous hébergeons.",
  },
  next: {
    title: "Pour aller plus loin",
    intro: "Chaque lien répond à une autre question.",
    gguf: "Choisir une quantification GGUF et lire la fiche du modèle avant un gros téléchargement",
    heretic:
      "GLM 4.7 Flash Heretic : quel checkpoint tourne en ligne et en local",
    methods:
      "Ablitéré, réentraîné ou vision du monde propre : ce qui distingue les modèles non censurés",
    noGpu: "Pas de GPU ? Des modèles non censurés dans un onglet du navigateur",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Quel est le meilleur modèle non censuré pour Ollama ?",
      a: "Le plus récent qui tient dans votre mémoire avec de la marge, qui nomme son modèle de base et son auteur, et qui a été fait avec une méthode que vous comprenez. Filtrez d'abord par mémoire grâce aux tailles de tags sur ollama.com. Nous ne publions pas de classement, faute de les avoir évalués.",
    },
    vram: {
      q: "Combien de VRAM faut-il pour un modèle non censuré dans Ollama ?",
      a: "Au moins la taille du téléchargement du tag, plus de la place pour le contexte. dolphin-mistral en q4_K_M pèse 4,4 Go, une carte de 8 Go devrait donc suffire. Vérifiez avec ollama ps : il doit afficher 100% GPU.",
    },
    latest: {
      q: "Quelle quantification obtient-on avec le tag latest ?",
      a: "Celle que l'auteur a choisie. Comparez les digests sur la page des tags. Pour dolphin-mistral, latest a le même digest que q4_0. Écrivez le tag complet pour une quantification précise.",
    },
    hf: {
      q: "Peut-on lancer dans Ollama un GGUF ablitéré de Hugging Face ?",
      a: "Oui, avec ollama run hf.co/{username}/{repository}:{quantization}, comme le documente Hugging Face. Votre version d'Ollama doit toutefois prendre en charge l'architecture du modèle.",
    },
    context: {
      q: "Comment donner plus de contexte à un modèle Ollama ?",
      a: "Définissez OLLAMA_CONTEXT_LENGTH avant ollama serve, utilisez /set parameter num_ctx dans le chat ou ajoutez PARAMETER num_ctx dans un Modelfile. Chaque palier coûte de la mémoire.",
    },
    online: {
      q: "Existe-t-il une option sans rien installer ?",
      a: "Oui. {{appName}} propose des modèles ablitérés et non censurés hébergés, dans le navigateur, après une confirmation unique de majorité (18+). Vos prompts partent alors vers un serveur au lieu de rester sur votre machine.",
    },
  },
  sources: {
    title: "Sources",
    intro:
      "Uniquement des sources primaires. Chaque lien a été ouvert et vérifié le {{checked}}.",
    readme:
      "README d'Ollama : commandes d'installation pour macOS, Linux et Windows",
    cli: "Référence CLI d'Ollama : pull, run, ls, ps, stop, rm, create",
    faq: "FAQ d'Ollama : contexte par défaut, OLLAMA_CONTEXT_LENGTH, ollama ps",
    modelfile: "Référence Modelfile : FROM, PARAMETER num_ctx, SYSTEM",
    importDoc: "Doc Ollama : importer des modèles GGUF et Safetensors",
    hfOllama: "Doc Hugging Face : lancer des GGUF du Hub avec Ollama",
    library: "ollama.com : page de dolphin-mistral et notes de version",
    tags: "ollama.com : tags, tailles et digests de dolphin-mistral",
    search: 'ollama.com : résultats de recherche pour "abliterated"',
  },
  cta: {
    title: "Pas de GPU libre sous la main ?",
    subtitle:
      "Les modèles ablitérés et non censurés tournent dans le navigateur sur {{appName}}. Changez de modèle en plein chat, rien à télécharger.",
    start: "Voir les modèles non censurés",
    models: "Comparer tous les modèles",
  },
};
