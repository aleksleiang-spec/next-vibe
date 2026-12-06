import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Chub AI ou Character.AI : qui laisse partir vos persos ?",
    description:
      "Chub suit les champs ouverts des cartes Tavern et accepte le NSFW. Character.AI interdit le porno, sans export de carte. Formats, publication, vie privée.",
    category: "Comparatif",
    imageAlt:
      "Chub AI ou Character.AI : portabilité des personnages, publication et vie privée",
    keywords:
      "Chub AI vs Character.AI, Character.AI vs Chub, Chub AI ou Character.AI, exporter personnage Character.AI, télécharger données Character.AI, carte de personnage Chub, Tavern Card V2, transférer personnages Character.AI, chat de personnages non censuré, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "8 min de lecture",
    title: "Chub AI ou Character.AI : qui laisse partir vos personnages",
    subtitle:
      "Formats de carte, publication, règles sur le contenu adulte et vie privée, d'après la documentation et le centre d'aide des deux plateformes au {{date}}.",
  },
  intro: {
    lead: "Un personnage peut vous coûter des mois. La vraie question n'est pas de savoir quel site discute le mieux aujourd'hui. C'est de savoir si ce personnage vous suivra quand les règles ou les prix changeront.",
    p2: "Chub AI construit ses personnages avec les mêmes champs que le format ouvert des cartes Tavern, lu par SillyTavern et RisuAI. Character.AI a son propre format et le garde chez lui. Ce guide compare les deux sur la portabilité, la publication, le contenu adulte et la vie privée, avec un exemple concret de déménagement d'un personnage.",
  },
  answer: {
    title: "En bref",
    a: "Chub AI si vous voulez du jeu de rôle adulte et des personnages sur des champs de carte ouverts. Ses modèles Mars coûtent {{mars}} par mois, sinon vous branchez votre propre clé API.",
    b: "Character.AI si vous voulez une grande appli grand public, avec voix et sans réglage, et que vous acceptez ses règles : aucun contenu pornographique et une vérification d'âge pour tous.",
    c: "Si la portabilité compte, gardez votre propre copie de chaque personnage en fichier, quel que soit le site.",
  },
  table: {
    title: "Face à face",
    intro:
      "Au {{date}}, d'après la documentation de Chub et le centre d'aide de Character.AI.",
    colTopic: "Sujet",
    colA: "Chub AI",
    colB: "Character.AI",
    rows: {
      what: {
        label: "Ce que c'est",
        a: "Plateforme de personnages et frontend de chat. Se dit non censurée.",
        b: "Appli grand public de chat avec des personnages, sur le web, iOS et Android.",
      },
      adult: {
        label: "Contenu adulte",
        a: "Autorisé. Chaque personnage est classé SFW ou NSFW.",
        b: "Le contenu pornographique enfreint les conditions et, selon Character.AI, ne sera jamais pris en charge.",
      },
      age: {
        label: "Vérification d'âge",
        a: "Aucun âge minimum indiqué dans la documentation.",
        b: "Tous les utilisateurs passent une vérification d'âge via Persona. Les moins de 18 ans ont un mode lecture sans chat avec les personnages.",
      },
      models: {
        label: "Modèles",
        a: "Les modèles Mars de Chub, ou votre clé OpenAI, Anthropic, OpenRouter, Google ou NovelAI, ou un backend local Kobold ou Ooba.",
        b: "Les styles de chat maison de Character.AI, comme PipSqueak 2 sur toutes les offres, DeepSqueak et LongSqueak sur les offres payantes.",
      },
      price: {
        label: "Prix",
        a: "Gratuit avec votre propre backend. Mars : {{mars}} par mois, messages illimités.",
        b: "Gratuit avec messages illimités et publicités. lite et c.ai+ ajoutent styles premium, mémoire et moins ou pas de pub. c.ai+ coûte {{caiPlus}} par an.",
      },
      format: {
        label: "Format du personnage",
        a: "Champs de carte Tavern : description, scénario, dialogues d'exemple, prompt système, character book. Les champs V2 demandent l'option Use V2 Spec.",
        b: "Format maison. Le champ Definition contient jusqu'à {{definitionChars}} caractères, visible ou non par les autres selon votre choix.",
      },
      publish: {
        label: "Publication",
        a: "Public, Non répertorié (lien uniquement) ou Privé.",
        b: "Public, Non répertorié (lien uniquement) ou Privé. Modifiable à tout moment.",
      },
      export: {
        label: "Récupérer ses données",
        a: "Les conversations s'exportent en JSONL pour SillyTavern, en PNG ou en texte.",
        b: "Demande d'export des données du compte. Comptez {{exportWeeks}} semaines, le lien de téléchargement reste valable {{linkDays}} jours.",
      },
      training: {
        label: "Entraînement sur les conversations",
        a: "La politique de confidentialité de Chub ne s'est pas affichée pour nous : aucune affirmation.",
        b: "Le contenu des conversations sert à entraîner les modèles. Les utilisateurs de l'EEE et du Royaume-Uni peuvent s'y opposer dans les réglages.",
      },
    },
  },
  cost: {
    title: "Faire sortir un personnage",
    intro:
      "Les trois mêmes étapes valent pour les deux plateformes. Seule la première change.",
    a: "Récupérez le texte brut. Sur Chub, ouvrez l'éditeur et copiez les champs de définition, ou exportez la conversation en JSONL pour SillyTavern. Sur Character.AI, copiez votre propre Definition, ou demandez l'export des données et patientez {{exportWeeks}} semaines.",
    b: "Mettez-le dans une carte. Un fichier Character Card V2 ou V3 (JSON, ou PNG avec les données intégrées) est ce que lisent SillyTavern, RisuAI et Chub. Nom, description, personnalité, scénario, premier message et dialogue d'exemple passent tels quels.",
    c: "Gardez le fichier. Une carte sur votre disque survit aux hausses de prix, aux nouvelles règles et aux comptes supprimés.",
    math: "Character.AI importe des lorebooks en JSON ou en texte brut jusqu'à {{lorebookMb}} Mo, mais ne documente aucun export de personnage. Chub documente l'export des conversations, pas le téléchargement du fichier de carte : vérifiez la page du personnage avant de compter dessus.",
  },
  example: {
    title: "Exemple : un personnage, deux plateformes",
    intro:
      "Disons que vous avez écrit ce personnage et le voulez sur les deux sites, plus une sauvegarde :",
    inputLabel:
      "Saisie d'utilisateur à titre d'illustration, pas une réponse du modèle",
    input:
      "Sœur Ilse, nonne archiviste dans une abbaye inondée, échange des livres interdits contre des ragots. Phrases courtes et sèches. Accueil : Vous gouttez sur mes manuscrits.",
    aTitle: "Sur Chub AI",
    aOne: "Create Character, remplissez description, scénario, message initial et dialogues d'exemple, classez en SFW ou NSFW.",
    aTwo: "Choisissez Public, Non répertorié ou Privé, puis Mars ou votre propre clé API.",
    aThree:
      "Vos champs suivent déjà la structure des cartes Tavern : le même texte passe tel quel dans SillyTavern ou RisuAI.",
    bTitle: "Sur Character.AI",
    bOne: "Créez le personnage, rédigez l'accueil et la Definition, choisissez une voix.",
    bTwo: "Gardez la Definition sans contenu sexuel : la plateforme ne l'accepte pas.",
    bThree:
      "Décidez si la Definition est visible. Masquée, vous seul pourrez la copier plus tard.",
    bFour:
      "Collez le même texte dans votre propre fichier de carte en guise de sauvegarde.",
  },
  criteria: {
    title: "Comment choisir",
    aTitle: "Chub AI vous va si",
    aOne: "vous écrivez de la fiction adulte ou sombre et refusez tout filtre de contenu sur vos personnages.",
    aTwo: "vous utilisez déjà SillyTavern ou RisuAI et voulez les mêmes champs de carte partout.",
    aThree:
      "vous voulez choisir le modèle, y compris avec votre clé API ou en local.",
    bTitle: "Character.AI vous va si",
    bOne: "vous voulez une appli mobile soignée, des voix et un immense public pour vos personnages publics.",
    bTwo: "vos histoires restent dans ses règles de contenu.",
    bThree: "vous acceptez que vos personnages restent sur Character.AI.",
  },
  limits: {
    title: "Ce que ce comparatif ne dit pas",
    intro:
      "Nous ne citons que ce que les plateformes publient. Il manque des choses.",
    one: "La politique de confidentialité et les conditions de Chub ne s'affichent que via un script du navigateur et ne nous ont rendu aucun texte : la durée de conservation des conversations chez Chub n'est donc pas vérifiée ici.",
    two: "La documentation de Chub ne décrit pas de téléchargement du fichier de carte. Beaucoup d'utilisateurs en signalent un sur les pages de personnage ; nous ne l'avons pas vérifié.",
    three:
      "Les prix mensuels et le prix de lite chez Character.AI n'étaient pas lisibles sur sa page d'offres publique. Nous ne citons que le prix annuel de c.ai+.",
    four: "Copier le personnage public de quelqu'un d'autre vers un autre site dépend de son accord et des conditions de chaque site. Vos propres personnages, déplacez-les librement.",
  },
  us: {
    title: "Où se place {{appName}}",
    intro:
      "Portable par conception. {{modelCount}} modèles dans un seul chat, dont {{uncensored}} non censurés.",
    cards:
      "Cartes en entrée : importez une Character Card V1, V2 ou V3 en .json ou .png. Les lorebooks et scripts de la carte ne sont pas importés, rien ne s'y exécute.",
    models:
      "Character.AI en entrée : collez un lien public Character.AI ou Talkie. Nous copions ce que la page montre publiquement (nom, avatar, accueil, description, définition, tags) et créditons l'auteur d'origine. Connexion requise.",
    privacy:
      "Cartes en sortie : exportez n'importe lequel de vos personnages en Character Card V2, PNG et JSON, pour SillyTavern, RisuAI ou Chub.",
    api: "Publication : Privé, Non répertorié ou Public, comme sur les deux plateformes. Les modèles non censurés demandent une confirmation unique de majorité, et les conversations incognito restent dans votre navigateur.",
    weak: "Là où les autres gagnent : la bibliothèque de cartes de Chub et le catalogue public de Character.AI sont tous deux bien plus grands que le nôtre, et l'appli mobile de Character.AI est plus aboutie.",
    skillsLink: "Parcourir personnages et skills",
    buildLink: "Créer ou importer un personnage",
    modelLink: "Guide : jeu de rôle IA sans censure",
    versusLink: "{{appName}} vs Character.AI : comparatif complet",
  },
  faq: {
    title: "FAQ",
    which: {
      q: "Chub AI ou Character.AI, lequel est le meilleur ?",
      a: "Pour le jeu de rôle adulte et les formats de carte ouverts, Chub AI. Pour une appli grand public avec voix et des règles de contenu strictes, Character.AI. Ils répondent à des besoins différents.",
    },
    export: {
      q: "Peut-on exporter un personnage de Character.AI ?",
      a: "Character.AI ne documente aucun export en carte de personnage. Vous pouvez demander vos données de compte, ce qui prend {{exportWeeks}} semaines, ou copier à la main la Definition de votre propre personnage.",
    },
    move: {
      q: "Comment passer un personnage de Character.AI à Chub ou SillyTavern ?",
      a: "Copiez le nom, l'accueil et la Definition dans une nouvelle carte. L'accueil devient le premier message, la Definition la description et le dialogue d'exemple. Importez ensuite la carte là où vous la voulez.",
    },
    adult: {
      q: "Character.AI autorise-t-il le NSFW ?",
      a: "Non. Son centre d'aide indique que le contenu pornographique enfreint ses conditions et ne sera pas pris en charge. Chub autorise les personnages NSFW et classe chacun en SFW ou NSFW.",
    },
    private: {
      q: "Character.AI s'entraîne-t-il sur mes conversations ?",
      a: "Oui, selon son centre d'aide, le contenu des conversations sert à entraîner ses modèles. Les utilisateurs de l'EEE et du Royaume-Uni peuvent désactiver Improve the Model for Everyone dans les réglages.",
    },
  },
  sources: {
    title: "Sources",
    intro: "Uniquement des sources primaires, toutes lues le {{date}}.",
    items: {
      chubStart: "Documentation Chub : prise en main.",
      chubApi: "Documentation Chub : connexions API et prix de Mars.",
      chubCreate:
        "Documentation Chub : création de personnage, visibilité et champs V2.",
      chubLore: "Documentation Chub : lorebooks.",
      chubChat: "Documentation Chub : page de chat et export.",
      chubThirdParty:
        "Documentation Chub : modèles Chub dans d'autres interfaces.",
      caiNsfw: "Aide Character.AI : What about NSFW?",
      caiAge: "Aide Character.AI : vérification d'âge.",
      caiPlans: "Character.AI : page des offres.",
      caiLite: "Aide Character.AI : About (c.ai) lite.",
      caiDefinition: "Aide Character.AI : Character Definition.",
      caiSharing: "Aide Character.AI : partage et visibilité.",
      caiDownload: "Aide Character.AI : télécharger ses données.",
      caiLorebook: "Aide Character.AI : importer des lorebooks.",
      caiTraining: "Aide Character.AI : réglages d'entraînement des modèles.",
      cardV2: "Spécification Character Card V2.",
      cardV3: "Spécification Character Card V3 (brouillon).",
    },
  },
  cta: {
    title: "Vos personnages. Vos fichiers.",
    subtitle:
      "Importez une carte, choisissez un modèle, discutez. {{guestCredits}} crédits gratuits par mois, sans compte pour essayer.",
    start: "Lancer un jeu de rôle",
    chat: "Ouvrir un chat incognito",
  },
};
