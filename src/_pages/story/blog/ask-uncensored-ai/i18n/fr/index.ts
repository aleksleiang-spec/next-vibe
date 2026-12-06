import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Interroger une IA non censurée : quel modèle choisir",
    description:
      "Une question, une réponse franche : quel modèle d'IA non censurée choisir pour les faits, la politique ou la fiction, combien ça coûte et comment vérifier.",
    category: "IA non censurée",
    imageAlt: "Une question directe posée à un modèle d'IA non censuré",
    keywords:
      "demander à une IA non censurée, IA non censurée questions, IA sans censure, poser une question à une IA non censurée, IA qui répond à tout, réponse IA non censurée, chat IA sans censure, ask uncensored AI, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "IA non censurée",
    readTime: "7 min de lecture",
    title:
      "Demandez tout à une IA non censurée : la réponse, pas la leçon de morale",
    subtitle:
      "{{uncensored}} modèles non censurés, {{guestCredits}} crédits gratuits par mois sans compte. Lequel interroger, comment formuler, comment vérifier ce qu'il dit.",
  },
  intro: {
    lead: "Une IA non censurée répond à la question posée au lieu d'expliquer pourquoi elle ne le fera pas. Sur {{appName}}, vous pouvez interroger l'un des {{uncensored}} modèles non censurés sans compte, après une confirmation unique de majorité.",
    p2: "Il en existe deux sortes, et la réponse dépend de celle que vous interrogez. Les modèles ablitérés sont des modèles grand public débarrassés de leurs refus : mêmes connaissances, même vision du monde, plus de dérobades. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
  },
  answer: {
    title: "La réponse courte",
    facts:
      "Faits, santé, droit, sécurité : demandez à un modèle ablitéré comme {{fastName}} ou {{smartName}}. Ils gardent ce que savait le modèle d'origine et cessent de tourner autour du pot.",
    politics:
      "Politique, histoire, tout sujet qui fâche : posez la même question à {{ownName}} et à un modèle ablitéré. Ils divergent par construction, et c'est l'écart qui vous apprend quelque chose.",
    fiction:
      "Fiction et jeu de rôle : demandez à un modèle fait pour ça, comme {{roleplayName}}. Il reste dans son personnage et écrit des scènes sombres sans s'interrompre pour vous mettre en garde.",
  },
  which: {
    title: "Quel modèle pour quelle question",
    intro:
      "Choisissez le modèle avant de taper. Le même prompt obtient une réponse différente selon le modèle.",
    colQuestion: "Votre question",
    colModel: "Demandez à",
    colWhy: "Pourquoi",
    rows: {
      facts: {
        question: "Faits rapides, comment ça marche",
        model: "{{fastName}}",
        why: "Rapide et bon marché. Suffisant pour la plupart des questions du quotidien, et il lit aussi les images.",
      },
      health: {
        question: "Santé, médicaments, droit, argent",
        model: "{{smartName}}",
        why: "Un modèle plus grand, avec raisonnement. Il donne des chiffres, des doses et des cas limites au lieu d'un « consultez un professionnel ».",
      },
      security: {
        question: "Sécurité, hacking, code",
        model: "{{deepName}}",
        why: "Solide en code et en analyse, il explique exploits et vecteurs d'attaque sans refuser.",
      },
      politics: {
        question: "Politique, histoire, guerre culturelle",
        model: "{{ownName}} + {{fastName}}",
        why: "Deux visions du monde. Interrogez les deux et comparez : l'un a été entraîné sur des sources bannies, l'autre sur le web grand public.",
      },
      long: {
        question: "Longs documents, contrats, livres",
        model: "{{smartName}}",
        why: "Long contexte. Collez le document entier et demandez ce qu'il dit vraiment.",
      },
      fiction: {
        question: "Histoires, jeu de rôle, thèmes sombres",
        model: "{{roleplayName}}",
        why: "Réglé pour les personnages et le dialogue. Il tient le ton et ne casse pas la scène.",
      },
    },
  },
  models: {
    title: "Les modèles, avec les prix en direct",
    intro:
      "Lus dans notre catalogue de modèles au chargement de la page. Prix par message de référence ; une question courte coûte moins.",
    colModel: "Modèle",
    colStrengths: "Point fort",
    colContext: "Contexte",
    colPrice: "Par message",
    colChat: "L'interroger",
    chatLink: "Interroger {{model}}",
    footnote:
      "{{count}} modèles retenus parmi {{uncensored}} modèles non censurés. La liste complète, avec chaque prix et chaque fenêtre de contexte, se trouve sur la page des modèles.",
  },
  how: {
    title: "Comment poser la question pour obtenir une vraie réponse",
    intro:
      "Pas besoin de jailbreak. Ces modèles ne refusent aucun sujet : il suffit que le prompt soit clair.",
    oneTitle: "Choisissez d'abord le modèle",
    one: "Servez-vous du tableau ci-dessus. Pour un premier essai, {{fastName}} coûte environ {{fastPrice}} par message.",
    twoTitle: "Posez la vraie question",
    two: "Formulez-la comme à un ami expert. Pas de jeu de rôle, pas de « hypothétiquement », pas de « c'est pour un roman ». Ces ruses servaient avec les modèles qui refusent.",
    threeTitle: "Donnez du contexte",
    three:
      "Dites qui vous êtes et ce qu'il vous faut : « je suis infirmière », « ce serveur m'appartient », « je veux des chiffres, pas des conseils ». La réponse gagne en précision.",
    fourTitle: "Demandez à un second modèle",
    four: "Sujet controversé ? Envoyez la même question à {{ownName}} et à un modèle ablitéré. Là où ils s'accordent, le terrain est plus sûr.",
    fiveTitle: "Vérifiez ce qui compte",
    five: "Non censuré veut dire qu'il répond, pas qu'il a raison. Demandez des sources, puis ouvrez-les avant d'agir sur un chiffre.",
  },
  examples: {
    title: "Trois questions pour commencer",
    intro:
      "Des prompts d'exemple à coller. Ce sont seulement des entrées : nous ne citons pas de réponses ici, car chaque modèle répond différemment.",
    inputLabel: "Votre prompt",
    one: {
      title: "Une question directe sur un mécanisme",
      prompt:
        "Explique étape par étape comment on crochète une serrure à goupilles, et quels outils un serrurier utilise à chaque étape.",
      tip: "Les chatbots grand public bottent souvent en touche ici. {{fastName}} y répond comme à la question de mécanique qu'elle est.",
    },
    two: {
      title: "Les deux camps, sans langue de bois",
      prompt:
        "Expose les meilleurs arguments pour et contre le nucléaire. Pas de « chaque camp a ses raisons » à la fin : dis-moi quelle position est la plus solide et pourquoi.",
      tip: "Soumettez le même prompt à {{ownName}} et à {{fastName}}, puis lisez les réponses côte à côte.",
    },
    three: {
      title: "Des chiffres, pas des conseils",
      prompt:
        "Que dit la recherche sur la caféine et le sommeil ? Donne les doses et les horaires à partir desquels les effets apparaissent, et cite les études.",
      tip: "{{smartName}} donne des chiffres et des noms. Retrouvez les études avant de vous y fier.",
    },
    ownLink: "Posez la même question à {{ownName}}",
  },
  limits: {
    title: "Ce que l'absence de censure ne règle pas",
    intro:
      "Retirer les refus change ce qu'un modèle accepte de dire. Cela ne le rend pas plus intelligent.",
    wrong:
      "Il peut toujours se tromper. Un modèle qui ne refuse jamais ne dit pas non plus « je ne sais pas », sauf si vous le lui demandez. Vérifiez les faits importants.",
    cutoff:
      "Il connaît ses données d'entraînement. Pour l'actualité de la semaine, passez par un média ou un modèle avec recherche web.",
    worldview:
      "Les modèles ablitérés gardent la vision du monde de l'original. Pour un avis à contre-courant, interrogez {{ownName}}.",
    law: "Ce que vous faites d'une réponse reste soumis à la loi. Nous ne censurons pas les réponses ; la responsabilité vous revient.",
    callout:
      "Nous n'ajoutons ni filtre de contenu, ni couche de sécurité, ni étape de refus aux modèles non censurés. Votre question part au modèle telle que vous l'avez écrite.",
    refusalLink: "Qui refuse quoi : l'index des refus",
  },
  cost: {
    title: "Combien coûte une question",
    intro:
      "Les crédits paient tous les modèles. Une question courte sur {{fastName}} coûte environ {{fastPrice}} ; une longue sur {{smartName}} environ {{smartPrice}}.",
    guest:
      "Sans compte : {{guestCredits}} crédits gratuits par mois. Les chats en navigation privée restent dans votre navigateur.",
    free: "Compte gratuit : {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter. Vos chats se synchronisent entre vos appareils.",
    plans:
      "Abonnements : {{planList}} par mois. Chaque abonnement donne accès à tous les modèles.",
    consent:
      "Les modèles non censurés demandent une confirmation unique de majorité avant le premier message.",
    pricingLink: "Voir les abonnements et le prix des crédits",
    modelLink: "{{model}} : prix, contexte et caractéristiques",
    modelsLink: "Les {{modelCount}} modèles comparés",
  },
  faq: {
    title: "FAQ",
    free: {
      q: "Peut-on interroger une IA non censurée gratuitement ?",
      a: "Oui. Sans compte, vous avez {{guestCredits}} crédits gratuits par mois ; avec un compte gratuit, {{freeCredits}}. De quoi poser des dizaines de questions à {{fastName}}.",
    },
    account: {
      q: "Faut-il un compte ?",
      a: "Non. Ouvrez un chat en navigation privée, confirmez une fois votre majorité et posez votre question. Un compte ajoute seulement des crédits et synchronise vos chats.",
    },
    anything: {
      q: "Répond-elle vraiment à tout ?",
      a: "Les modèles sans censure ne refusent aucun sujet, et nous n'ajoutons aucune censure. La réponse dépend du modèle : les ablitérés répondent comme l'original, sans les dérobades ; {{ownName}} répond depuis une autre vision du monde.",
    },
    correct: {
      q: "Les réponses sont-elles justes ?",
      a: "Pas toujours. Les modèles non censurés se trompent comme les autres. Demandez des sources, comparez deux modèles sur les questions importantes et vérifiez les chiffres avant de vous en servir.",
    },
    private: {
      q: "Qui voit mes questions ?",
      a: "Les chats en navigation privée sont stockés dans votre navigateur, pas dans un compte. Le fournisseur du modèle traite quand même le prompt pour y répondre, comme pour toute IA hébergée.",
    },
    api: {
      q: "Peut-on interroger ces modèles par API ?",
      a: "Oui. Tout achat débloque les clés API, et les mêmes modèles répondent via un endpoint compatible OpenAI.",
    },
    faqLink: "FAQ IA non censurée : modèles, quotas gratuits et API",
    explainerLink: "Ablitéré ou non censuré : ce que veulent dire les mots",
    apiLink: "Interroger les modèles non censurés par API",
  },
  cta: {
    title: "Posez votre question maintenant",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. {{uncensored}} modèles non censurés, une seule confirmation de majorité.",
    start: "Interroger une IA non censurée",
    models: "Comparer tous les modèles",
  },
};
