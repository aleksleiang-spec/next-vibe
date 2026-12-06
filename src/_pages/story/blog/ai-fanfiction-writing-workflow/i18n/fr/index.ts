import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Fanfiction et IA : de la bible à la révision | {{appName}}",
    description:
      "Des fanfics IA fidèles au canon : une bible relue à chaque tour, un contrôle de continuité par chapitre et une passe de révision. Prompts inclus.",
    category: "Guide d'écriture",
    imageAlt:
      "Bible de l'histoire, contrôle de continuité et révision pour fanfiction IA",
    keywords:
      "fanfiction IA, écrire une fanfic avec l'IA, IA fanfic sans filtre, IA écrivain non censurée, IA pour histoires sans censure, bible de l'histoire IA, continuité IA, fanfic IA, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide d'écriture",
    readTime: "9 min de lecture",
    title:
      "Fanfiction avec l'IA sans trahir le canon : bible, contrôle, révision",
    subtitle:
      "Une méthode en quatre étapes pour les longues fanfics avec une IA non censurée, montrée sur un univers inventé de toutes pièces. Chaque prompt est prêt à copier.",
  },
  intro: {
    lead: "Les fanfics écrites avec l'IA déraillent toujours pour les mêmes raisons. Le modèle connaît le canon à moitié, les personnages perdent leur voix, et le jour six arrive avant le jour trois. Un meilleur prompt d'une ligne n'y change rien. Une bible de l'histoire, un contrôle de continuité après chaque chapitre et une révision que vous pilotez, si.",
    p2: "Ci-dessous : la méthode en quatre étapes, appliquée à un univers inventé pour ce guide, avec les prompts exacts. Ensuite : lequel des {{fictionCount}} modèles de fiction de {{appName}} choisir pour chaque étape, ce que disent les archives et le droit d'auteur des fanfics écrites avec l'aide de l'IA, et où la méthode montre ses limites.",
  },
  problems: {
    title: "Pourquoi les longues fanfics IA se délitent",
    intro: "Quatre défauts, tous corrigeables par la structure.",
    canon:
      "Dérive du canon. Le modèle connaît le fandom par morceaux et comble les trous avec des inventions très sûres d'elles. Une mauvaise couleur d'yeux au chapitre deux devient une intrigue au chapitre dix.",
    voice:
      "Personnages hors de leur caractère. Sans guide de voix écrit, tous finissent par parler comme le même narrateur poli.",
    timeline:
      "Chronologie cassée. Les longues conversations font sortir les premiers chapitres de la mémoire du modèle. Les événements se répètent ou arrivent dans le désordre.",
    soften:
      "Canon édulcoré. Si l'œuvre d'origine montre la guerre, le deuil ou un méchant brutal, les assistants grand public coupent. Un modèle non censuré écrit le canon aussi sombre qu'il l'est.",
  },
  example: {
    title: "L'exemple : un univers original",
    intro:
      "Nous prenons une série inventée pour n'emprunter les personnages de personne.",
    premise:
      "Tidewater Lanterns est une série imaginaire autour d'un phare sur l'île de Gullrock. Dans le canon, l'apprentie Wren quitte l'île après la mort de la gardienne Maren Hale dans une tempête. Notre fanfic est un univers alternatif : Wren reste et garde la lumière seule. Public adolescent. Deuil, tempêtes, une mort hors champ.",
    note: "Remplacez par votre fandom. La structure ne change pas : les faits du canon que vous ne briserez pas, le point où votre histoire bifurque et les règles de chaque personnage.",
  },
  workflow: {
    title: "La méthode en quatre étapes",
    intro:
      "Une conversation par histoire. La bible d'abord, les chapitres ensuite.",
    branch:
      "Avant une scène délicate, ouvrez le menu d'un message et créez une branche de la conversation à partir de là. Le fil d'origine reste intact, la branche teste l'autre version. Pour comparer des modèles, relancez une seule réponse avec un autre modèle depuis le même menu.",
    illustrative:
      "Tous les prompts de cette page sont des entrées d'exemple que nous avons rédigées. Nous ne montrons aucune réponse de modèle : elles varient selon le modèle et l'exécution.",
  },
  bible: {
    title: "Rédiger la bible de l'histoire",
    body: "La bible est la seule source de vérité que le modèle relit à chaque tour. Gardez-la assez courte pour l'envoyer à chaque fois, environ une page. Les faits y sont des règles, pas de la prose.",
    filename: "bible-histoire.txt",
    template:
      "BIBLE DE L'HISTOIRE : Tidewater Lanterns, \"Garder la lumière\" (AU)\nSource : série inventée (exemple pour ce guide)\n\nBIFURCATION\nCanon, saison 2, épisode 9 : Wren quitte Gullrock après l'enterrement de Maren.\nCette histoire : Wren reste et garde la lumière seule.\n\nPUBLIC : adolescent. Deuil, tempêtes, une mort hors champ. Rien d'explicite.\n\nFAITS DU CANON (ne jamais modifier)\n- Maren Hale a gardé le phare de Gullrock pendant 22 ans. Elle est morte dans la tempête d'octobre.\n- La lampe fonctionne à l'huile. La radio de l'île est morte depuis l'épisode 4.\n- Wren a 17 ans, est gauchère et a peur de la cave.\n\nPERSONNAGES\n- Wren : phrases courtes, humour pince-sans-rire, ne dit jamais \"ça va\".\n  Veut : prouver qu'elle peut garder la lumière. Secret : elle a raté l'alerte tempête.\n- Tobias Reed : contrebandier. Poli. Ne ment que sur des détails.\n\nCHRONOLOGIE\nJour 1 enterrement. Jour 3 le bateau de ravitaillement ne vient pas. Jour 6 Tobias accoste.\n\nSTYLE\nPassé, troisième personne au plus près de Wren, 2 500 mots maximum par chapitre.\n\nFILS OUVERTS (ne pas encore résoudre)\n- Qui a coupé le câble de la radio.\n- La dernière page manquante du journal de bord de Maren.",
    where:
      "Deux endroits pour la garder. Collez-la comme premier message de la conversation. Ou créez un skill avec la bible comme prompt système et votre modèle d'écriture épinglé : chaque nouveau chapitre démarre alors avec la bible déjà chargée.",
    skillLink: "Comment créer un skill",
  },
  scene: {
    title: "Une scène par demande",
    body: "Précisez le point de vue, le temps fort, la longueur et ce qui doit rester ouvert. Les petites demandes gardent la voix nette et rendent le contrôle de l'étape 3 bon marché.",
    filename: "prompt-scene.txt",
    prompt:
      "À partir de la bible de l'histoire, écris le chapitre 3, scène 2.\nPoint de vue : Wren.\nTemps fort : Tobias demande à rester pour la nuit. Wren le laisse entrer mais cache le journal de bord.\nLongueur : environ 900 mots.\nTermine sur une réplique.\nNe résous pas le fil du câble de la radio.",
  },
  check: {
    title: "Lancer un contrôle de continuité",
    body: "Après chaque chapitre, demandez une liste de problèmes, pas une réécriture. Une liste montre ce qui cloche. Une réécriture le cache.",
    filename: "controle-continuite.txt",
    prompt:
      "Vérifie le chapitre ci-dessous par rapport à la bible de l'histoire. Ne réécris rien.\nListe chaque problème sous cette forme :\ncitation | ligne de la bible enfreinte | pourquoi\nVérifie : faits du canon, jours de la chronologie, voix de chaque personnage, fils ouverts résolus trop tôt.\nSi tu ne trouves rien, dis-le.\n\n[collez le chapitre]",
    secondModel:
      "Faites le contrôle avec un autre modèle que celui qui a écrit le chapitre. Un modèle passe facilement à côté de ses propres erreurs.",
  },
  revise: {
    title: "Réviser en trois passes",
    body: "Un sujet par passe. Tout mélanger, c'est laisser le modèle tout réécrire d'un coup.",
    pass1: "Continuité : corriger uniquement ce que le contrôle a signalé.",
    pass2:
      "Voix : chaque ligne sonne-t-elle comme la bible décrit ce personnage ?",
    pass3:
      "Relecture : rythme, répétitions, verbes faibles. L'intrigue reste intacte.",
    filename: "passe-revision.txt",
    prompt:
      "Passe 2, voix uniquement.\nRepère chaque ligne où Wren ne ressemble pas à la bible de l'histoire.\nPropose un remplacement pour chacune.\nNe change ni l'intrigue ni la longueur.",
  },
  models: {
    title: "Quel modèle pour quelle étape",
    intro:
      "{{fictionCount}} modèles non censurés de {{appName}} sont marqués pour la fiction. Deux tâches comptent surtout ici. Données en direct de notre registre de modèles.",
    longTitle: "La bible et beaucoup de chapitres : {{longestName}}",
    long: "La plus grande mémoire des modèles de fiction : environ {{longestPages}} pages. Bible, plan et chapitres déjà écrits tiennent ensemble. {{longestPrice}} par message de référence.",
    cheapTitle: "Brouillons et contrôles pas chers : {{cheapestName}}",
    cheap:
      "Le moins cher des autres modèles de fiction, environ {{cheapestPages}} pages de mémoire. Idéal pour dix débuts différents ou un contrôle de continuité en second avis. {{cheapestPrice}} par message de référence.",
    chatLink: "Écrire avec {{model}}",
    ruleFit:
      "Test de place : la bible et les derniers chapitres doivent tenir dans la mémoire du modèle. Sinon, prenez un modèle avec plus de pages ou résumez.",
    ruleSummary:
      "Tous les quelques chapitres, demandez un résumé des événements et ajoutez-le à la chronologie de la bible. Puis ouvrez une nouvelle conversation avec la bible à jour.",
    ruleDark:
      "Canon avec guerre, deuil ou cruauté : écrivez le premier jet de ces scènes avec un modèle non censuré pour que rien ne soit coupé, puis révisez comme d'habitude.",
    writerSkill: "Skill Uncensored Writer : fiction sombre sans édulcorer",
    storytellerSkill:
      "Skill Storyteller : structure et rythme des longs récits",
  },
  posting: {
    title: "Publier une fanfic écrite avec l'IA : ce que disent les règles",
    intro: "Vérifiez les règles du site où vous publiez. Deux repères actuels.",
    ao3: "Archive of Our Own : selon son annonce du 13 mai 2023, rien dans ses conditions d'utilisation n'interdit les fanworks générés en tout ou partie avec des outils d'IA, s'ils sont par ailleurs des fanworks.",
    spam: "La même annonce prévient que des œuvres générées par IA peuvent enfreindre ses règles anti-spam, par exemple en cas de nombreuses publications en peu de temps.",
    copyright:
      "US Copyright Office, janvier 2025 : les prompts seuls ne donnent pas assez de contrôle pour une protection. Votre propre écriture, ainsi que votre sélection, votre agencement et vos retouches créatives du texte de l'IA, peuvent être protégés.",
    canon:
      "Une fanfic utilise l'univers de quelqu'un d'autre. Cette question se pose avec ou sans IA, et c'est la politique de l'ayant droit qui tranche. Cette page n'est pas un conseil juridique.",
  },
  limits: {
    title: "Là où la méthode échoue encore",
    intro: "La structure aide. Elle ne rend pas le modèle fiable.",
    invent:
      "Le modèle peut encore inventer du canon. Tout ce qui n'est pas dans la bible est une supposition. Écrivez ce qui compte pour vous.",
    miss: "Un contrôle de continuité peut rater des problèmes ou en signaler de faux. La décision finale vous revient.",
    memory:
      "Les très longues histoires dépassent toute mémoire. Les résumés perdent des détails. Tenez la bible à jour au lieu de vous fier à l'historique.",
    privacy:
      "Les conversations en navigation privée sont stockées dans votre navigateur, pas sur nos serveurs. Le fournisseur qui fait tourner le modèle voit quand même chaque prompt pour y répondre.",
    callout:
      "Les modèles non censurés demandent une confirmation 18+ unique. Nos conditions interdisent toujours les contenus illégaux et tout ce qui vise de vraies personnes, quel que soit le fandom.",
  },
  faq: {
    title: "FAQ",
    best: {
      q: "Quelle est la meilleure IA sans censure pour écrire des fanfics ?",
      a: "Pour les longues fanfics, celle qui garde la bible et les derniers chapitres en même temps : sur {{appName}}, c'est {{longestName}}, environ {{longestPages}} pages. Pour les brouillons et les contrôles, un modèle moins cher comme {{cheapestName}} suffit. Les {{fictionCount}} modèles de fiction sont non censurés et tournent dans la même conversation.",
    },
    canon: {
      q: "Comment empêcher l'IA de trahir le canon ?",
      a: "Écrivez les faits du canon dans une bible de l'histoire et dites au modèle de ne jamais les changer. Après chaque chapitre, lancez un contrôle de continuité qui liste les problèmes par rapport à la bible au lieu de réécrire.",
    },
    length: {
      q: "Quelle longueur avant qu'une fanfic IA perde le fil ?",
      a: "Tant que la bible et les derniers chapitres tiennent dans la mémoire du modèle. Le plus grand modèle de fiction ici garde environ {{longestPages}} pages. Au-delà, résumez les anciens chapitres dans la chronologie de la bible et ouvrez une nouvelle conversation.",
    },
    ao3: {
      q: "Puis-je publier sur AO3 une fanfic écrite avec l'IA ?",
      a: "Selon l'annonce d'AO3 du 13 mai 2023, ses conditions n'interdisent pas les fanworks générés en tout ou partie avec l'IA s'ils sont des fanworks. Beaucoup de publications en peu de temps peuvent être traitées comme du spam. Vérifiez les règles en vigueur avant de publier.",
    },
    rights: {
      q: "Une fanfic écrite avec l'IA m'appartient-elle ?",
      a: "Sur {{appName}}, vous gardez les droits sur votre texte. Selon l'US Copyright Office (janvier 2025), votre écriture et vos retouches créatives comptent, les prompts seuls non. Les personnages restent à leur ayant droit.",
    },
    adult: {
      q: "Puis-je écrire des fanfics sombres ou pour adultes ?",
      a: "Oui, après une confirmation 18+ unique. Les modèles non censurés écrivent le canon sombre sans le couper. Les contenus illégaux restent interdits par nos conditions, quel que soit le fandom.",
    },
    writerLink: "IA non censurée pour écrire des histoires : modèles et prix",
    roleplayLink: "Jeu de rôle IA sans censure",
    bestLink: "Le meilleur LLM non censuré, choisi selon la tâche",
  },
  sources: {
    title: "Sources",
    intro:
      "Faits externes de cette page, vérifiés le {{date}}. Noms de modèles, pages et prix viennent de notre registre de modèles.",
    ao3Policy:
      'Archive of Our Own, "AI and Data Scraping on the Archive", 13 mai 2023 : fanworks générés par IA autorisés, mise en garde sur le spam.',
    ao3Content:
      "Content Policy d'Archive of Our Own, en vigueur depuis le 19 novembre 2024 : les œuvres doivent être des fanworks, règles anti-spam.",
    copyright:
      "US Copyright Office, Copyright and Artificial Intelligence, Part 2: Copyrightability, janvier 2025.",
    own: "De notre côté : le registre des modèles et les skills intégrés Writer et Storyteller, lus en direct au rendu de cette page.",
  },
  cta: {
    title: "D'abord la bible. Ensuite l'histoire.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez avec le modèle qui garde le plus de pages.",
    start: "Commencer votre fanfic",
    skills: "Voir les skills d'écriture",
  },
};
