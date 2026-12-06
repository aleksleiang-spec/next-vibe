import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "GLM 4.7 Flash Heretic en ligne : quel modèle | {{appName}}",
    description:
      "GLM 4.7 Flash Heretic en ligne : les poids derrière le nom, ce que la fiche documente, fp8 hébergé ou GGUF local, et son format de chat sur un exemple.",
    category: "Guide des modèles",
    imageAlt: "GLM 4.7 Flash Heretic : modèle de base, poids Heretic et GGUF",
    keywords:
      "glm 4.7 flash heretic, glm-4.7 flash heretic en ligne, glm 4.7 flash non censuré, GLM-4.7-Flash-heretic gguf, olafangensan glm heretic, ablitération heretic, template de chat glm 4.7 flash, format de prompt glm 4.7 flash, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "8 min de lecture",
    title: "GLM 4.7 Flash Heretic en ligne. Sachez quel checkpoint tourne.",
    subtitle:
      "Un seul nom, plusieurs modèles différents sur Hugging Face. Voici la chaîne exacte des poids, ce qui est documenté à leur sujet, l'écart entre la version hébergée et un fichier local, et le format du prompt.",
  },
  intro: {
    lead: "GLM 4.7 Flash Heretic est une version non censurée, ablitérée, de GLM-4.7-Flash de Z.ai. Cherchez le nom sur Hugging Face et vous obtenez une longue liste de dépôts qui le portent. Seuls certains sont le modèle qu'un service hébergé fait réellement tourner.",
    p2: "Ce guide fixe le checkpoint, sépare ce que sa fiche documente de ce que personne n'a mesuré, et montre le format de chat sur un exemple anodin. Chaque fait renvoie à une source primaire en bas de page.",
  },
  checkpoint: {
    title: "Le checkpoint exact",
    intro:
      "Trois dépôts forment la chaîne. Les dates sont celles de création sur Hugging Face, vérifiées le {{checked}}.",
    colStep: "Étape",
    colRepo: "Dépôt",
    colCreated: "Créé le",
    colWhat: "Ce que c'est",
    base: {
      step: "Base",
      what: "L'original de Z.ai. La fiche le décrit comme un modèle à mélange d'experts 30B-A3B, sous licence MIT.",
    },
    heretic: {
      step: "Poids Heretic",
      what: "La version ablitérée, produite avec Heretic v1.1.0. Safetensors en BF16.",
    },
    gguf: {
      step: "Fichiers GGUF",
      what: "Les mêmes poids en GGUF, publiés par le même compte : de Q4_K_M à BF16.",
    },
    params:
      "Un détail à connaître : Hugging Face compte 31,22 milliards de paramètres pour le dépôt de base et 29,94 milliards pour le dépôt Heretic. La fiche n'explique pas l'écart. Si une parité exacte avec la base compte pour vous, interrogez l'auteur avant de vous y fier.",
    lookalikesTitle: "Des noms identiques pour d'autres modèles",
    lookalikes: {
      sameName:
        "D'autres dépôts nommés GLM-4.7-Flash-heretic sur d'autres comptes. Même nom, paramètres d'ablitération peut-être différents. Vérifiez le tableau des paramètres de chaque fiche.",
      expanded:
        'Une variante "Grande" annoncée en 42B-A3B. Un autre modèle, plus gros, d\'un autre auteur.',
      distill:
        'Des modèles Gemma 3 et Qwen3-VL avec "GLM-4.7-Flash-Heretic" dans le nom. Des modèles de base totalement différents, étiquetés comme distillations de GLM 4.7 Flash.',
    },
    callout:
      "L'identifiant fiable, c'est le dépôt, pas le nom : Olafangensan/GLM-4.7-Flash-heretic. Un hébergeur qui cite sa source pointe vers ce dépôt, sinon il sert autre chose.",
  },
  online: {
    title: 'Ce que veut dire "en ligne" pour ce modèle',
    intro:
      "Venice référence le modèle dans son API publique de modèles et cite sa source. Relevé dans cette API le {{checked}} :",
    veniceId:
      "Identifiant olafangensan-glm-4.7-flash-heretic, avec pour source huggingface.co/Olafangensan/GLM-4.7-Flash-heretic. C'est le checkpoint ci-dessus.",
    venicePrecision:
      "Quantification indiquée : fp8. Le modèle hébergé tourne en virgule flottante 8 bits, ni dans le BF16 du dépôt ni dans le Q4_K_M qu'un GPU personnel chargerait.",
    veniceContext:
      "Contexte : 200 000 tokens, jusqu'à 24 000 tokens par réponse.",
    veniceReasoning:
      "Raisonnement pris en charge, niveaux none, low, medium et high. Par défaut : low.",
    oursTitle: "Sur {{appName}}",
    oursName:
      "Référencé sous le nom {{name}}, marqué ablitéré dans notre catalogue.",
    oursContext: "Fenêtre de contexte dans notre registre : {{tokens}} tokens.",
    oursProviders: "Routes : {{providers}}.",
    oursLegacy:
      "Marqué legacy : il tourne toujours, mais ne fait plus partie de nos choix actuels.",
    oursLegacySuccessor:
      "Marqué legacy : il tourne toujours, mais notre choix actuel dans cette lignée est {{successor}}.",
    oursCurrent: "Un modèle actuel de notre catalogue.",
    unavailable:
      "Ce modèle n'est pas disponible pour le moment sur cette instance de {{appName}}.",
    modelLink: "{{name}} : contexte, prix par message et fournisseurs",
    compareLink: "{{name}} face à {{successor}}",
  },
  documented: {
    title: "Ce qui est documenté, et ce qui ne l'est pas",
    intro:
      "La différence entre une affirmation sourcée et une affirmation sans source.",
    yesTitle: "Documenté sur la fiche du modèle",
    yes: {
      base: "Le modèle de base : zai-org/GLM-4.7-Flash, avec lien.",
      tool: "L'outil et sa version : Heretic v1.1.0, un outil d'ablitération open source. Son dépôt GitHub est désormais archivé.",
      params:
        "Les paramètres d'ablitération, dans un tableau, pour comparer avec une autre passe.",
      evals:
        "Refus : 15 sur 100 prompts de test, contre 50 pour l'original. Divergence KL par rapport à l'original : 0,0039. Les deux mesurés avec les propres évaluateurs de Heretic, pas avec un benchmark indépendant.",
      license: "La licence : MIT, comme la base.",
    },
    noTitle: "Documenté nulle part, à notre connaissance",
    no: {
      benchmarks:
        "Des benchmarks de la version Heretic. La fiche reprend sous sa propre section la fiche de l'original : les chiffres AIME, GPQA et SWE-bench qu'on y voit sont ceux de l'original.",
      creative:
        "La qualité d'écriture. Venice présente le modèle comme optimisé pour la liberté créative. C'est la description de l'hébergeur, pas une mesure.",
      hosted:
        "Si l'hébergement en fp8 change les réponses par rapport au BF16. Personne n'a publié de comparaison pour ce modèle.",
    },
  },
  format: {
    title: "Le format du prompt, sur un exemple anodin",
    intro:
      "En ligne, vous envoyez une liste de messages. En local, votre moteur transforme cette liste en une seule chaîne grâce au template de chat. Même entrée, deux vues.",
    input: "Donne-moi trois titres pour une nouvelle sur un gardien de phare.",
    inputLabel:
      'Exemple de saisie (en anglais dans le code ci-dessous) : "{{input}}"',
    codeMessages:
      "Ce que vous envoyez à une API hébergée (messages au format OpenAI)",
    messagesNote:
      "L'hébergeur applique le template à votre place. Vous ne tapez jamais les tokens spéciaux.",
    codeRendered: "Ce que le template produit en local (raisonnement activé)",
    codeRenderedNoThink: "Raisonnement désactivé",
    prefix:
      "[gMASK]<sop> ouvre chaque prompt. Les moteurs l'ajoutent depuis le template : ne le tapez pas dans le message.",
    roles:
      "<|system|>, <|user|> et <|assistant|> marquent les tours de parole. Aucun saut de ligne ni token de fin entre eux.",
    think:
      "Le template termine le prompt par <think> pour que le modèle raisonne d'abord, ou par </think> pour sauter le raisonnement quand il est désactivé.",
    same: "Le chat_template.jinja du dépôt Heretic est identique octet pour octet à celui du modèle de base (3 120 octets chacun), et les métadonnées GGUF portent le même template. L'ablitération n'a pas modifié le format.",
    noOutput:
      "Nous ne montrons volontairement aucune réponse du modèle. Collez l'entrée dans le modèle hébergé ou dans votre version locale et comparez vous-même.",
  },
  choose: {
    title: "Hébergé ou local : comment trancher",
    intro: "Cinq questions suffisent.",
    hardware:
      "Matériel : le plus petit GGUF du dépôt, Q4_K_M, est un fichier de 18,1 Go. Sans GPU de 24 Go ou Mac avec autant de mémoire unifiée, la version hébergée est la voie pratique.",
    context:
      "Contexte : l'hébergé offre 200 000 tokens. En local, chaque token de contexte supplémentaire coûte de la mémoire en plus des 18,1 Go.",
    precision:
      "Précision : l'hébergé tourne en fp8, une installation locale courante en 4 bits. Les réponses peuvent différer avec les mêmes poids.",
    privacy:
      "Confidentialité : en local, chaque prompt reste sur votre machine. Hébergé, les prompts partent chez le fournisseur qui fait tourner le modèle.",
    legacy:
      "Fraîcheur : des modèles GLM ablitérés plus récents existent. Si vous n'avez pas de raison de vouloir précisément ce checkpoint, comparez-le d'abord avec l'actuel.",
  },
  next: {
    title: "Guides liés",
    intro: "Chacun répond à une autre question.",
    gguf: "Choisir une quantification GGUF et lire la fiche d'un modèle",
    ollama: "Un modèle non censuré dans Ollama, étape par étape",
    methods:
      "Ablitéré, réentraîné ou vision du monde propre : ce qui distingue les modèles non censurés",
    hosted:
      "Tous les modèles ablitérés que nous hébergeons, avec contexte et prix",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Qu'est-ce que GLM 4.7 Flash Heretic ?",
      a: "Une version ablitérée de GLM-4.7-Flash de Z.ai, produite avec l'outil Heretic (v1.1.0) et publiée sous Olafangensan/GLM-4.7-Flash-heretic. Les refus ont été réduits, le format de chat est inchangé, et la fiche indique une divergence KL de 0,0039 par rapport à l'original.",
    },
    online: {
      q: "Où utiliser GLM 4.7 Flash Heretic en ligne ?",
      a: "Venice le propose avec ce dépôt comme source, et {{appName}} l'offre dans le chat après une confirmation unique de majorité (18+), sans téléchargement.",
    },
    same: {
      q: "La version hébergée est-elle la même que le GGUF que je télécharge ?",
      a: "Même checkpoint, précision différente. Venice indique fp8, les fichiers GGUF vont de Q4_K_M à BF16. Attendez-vous à de petites différences dans les réponses.",
    },
    format: {
      q: "Quel template de chat utilise GLM 4.7 Flash Heretic ?",
      a: "Celui de GLM-4.7-Flash, inchangé : [gMASK]<sop>, puis les tours <|system|>, <|user|> et <|assistant|>, avec <think> ou </think> après la dernière balise assistant.",
    },
    refusals: {
      q: "GLM 4.7 Flash Heretic refuse-t-il encore quelque chose ?",
      a: "Sa fiche annonce 15 refus sur 100 prompts de test, mesurés avec l'évaluateur de Heretic. Moins que les 50 de l'original, mais pas zéro. Nous ne l'avons pas retesté.",
    },
    successor: {
      q: "Existe-t-il un modèle plus récent à utiliser à la place ?",
      a: "Sur {{appName}}, le choix actuel dans cette lignée est {{successor}}. Comparez les deux côte à côte avant de changer.",
    },
  },
  sources: {
    title: "Sources",
    intro:
      "Uniquement des sources primaires. Chaque lien a été ouvert et chaque chiffre relevé le {{checked}}.",
    base: "zai-org/GLM-4.7-Flash : fiche du modèle de base, 30B-A3B, MIT",
    heretic:
      "Olafangensan/GLM-4.7-Flash-heretic : fiche, paramètres d'ablitération, refus, divergence KL",
    ggufRepo: "Olafangensan/GLM-4.7-Flash-heretic-GGUF : fichiers et notes",
    tool: "Heretic sur GitHub : l'outil d'ablitération et ses évaluateurs",
    venice: "Doc Venice : liste des modèles de texte",
    veniceApi:
      "API publique des modèles Venice : identifiant, source, fp8, contexte, réglages de raisonnement",
    template: "chat_template.jinja dans le dépôt Heretic",
    search: "Résultats de recherche Hugging Face pour GLM-4.7-Flash-heretic",
  },
  cta: {
    title: "Testez le checkpoint exact dans le navigateur",
    subtitle:
      "L'exemple est déjà saisi. Confirmation unique 18+ sur {{appName}}, rien à télécharger.",
    start: "Ouvrir le chat avec l'exemple",
    successor: "Voir {{successor}}",
    models: "Comparer tous les modèles",
  },
};
