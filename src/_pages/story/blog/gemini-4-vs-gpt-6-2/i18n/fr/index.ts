import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Gemini 4 ou GPT-6.2 : Hydrogen, Argon, Carbon, Sol",
    description:
      "Gemini 4 Hydrogen, Argon et Carbon face à GPT-6.2 Sol et Astra : prix en direct par million de tokens, entrées, contexte, et quel modèle pour quelle tâche.",
    category: "Comparatif",
    imageAlt: "Modèles Gemini 4 et GPT-6.2 comparés sur le prix et les entrées",
    keywords:
      "Gemini 4 vs GPT-6.2, Gemini 4 Hydrogen vs GPT-6.2 Sol, Gemini 4 Argon vs Carbon, prix Gemini 4 Argon, coût Gemini 4 Argon, prix GPT-6.2 Astra, GPT-6.2 Sol vs Astra, Gemini 4 Hydrogen vs Argon, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "8 min de lecture",
    title: "Gemini 4 ou GPT-6.2 : quel modèle pour quelle tâche",
    subtitle:
      "Hydrogen, Argon et Carbon face à Sol et Astra. Prix lus en direct dans notre catalogue ; tarifs publics des labos vérifiés le {{checked}}.",
  },
  intro: {
    lead: "Google vend trois modèles Gemini 4, OpenAI deux modèles GPT-6.2, et leurs noms ne disent rien du prix ni de la puissance. Cette page réunit les cinq dans un seul tableau et vous dit lequel ouvrir pour chaque tâche.",
    p2: "Les cinq sont des modèles grand public, avec les filtres de sécurité des grands labos. Quand l'un d'eux refuse, {{appName}} propose {{uncensored}} modèles non censurés dans le même chat, à une confirmation de majorité près.",
  },
  answer: {
    title: "La réponse courte",
    cheap:
      "Chat et code du quotidien : {{hydrogen}} ou {{sol}}. Le moins cher des cinq en ce moment : {{cheapestName}}.",
    media:
      "Vidéo ou audio dans le prompt : Gemini 4. Les trois modèles Gemini 4 lisent la vidéo et l'audio ; GPT-6.2 accepte le texte et les images.",
    hard: "Le raisonnement, le code et le travail d'agent les plus durs : {{carbon}} ou {{astra}}. {{priciestName}} est le plus cher des cinq.",
    refuse:
      "Refus ou réponse édulcorée : interrogez un modèle non censuré comme {{kimi}} au lieu de reformuler le prompt cinq fois.",
  },
  models: {
    title: "Les cinq, avec les prix en direct",
    intro:
      "Lus dans notre catalogue de modèles au chargement de la page. Les prix au token incluent notre marge ; par message signifie un message de référence.",
    colModel: "Modèle",
    colInputs: "Lit",
    colContext: "Contexte",
    colTokens: "Par million de tokens",
    colMessage: "Par message",
    tokensValue: "{{input}} en entrée / {{output}} en sortie",
    modality: {
      text: "texte",
      image: "images",
      video: "vidéo",
      audio: "audio",
    },
    footnote:
      "Chaque nom renvoie à sa fiche complète. Quand les labos changent leurs prix, ce tableau suit.",
    longPrompt:
      "Les longs prompts coûtent plus cher sur GPT-6.2 : au-delà de {{longPrompt}} tokens de prompt, un tarif plus élevé s'applique. Gemini 4 garde un tarif unique sur tout son contexte.",
  },
  families: {
    title: "Ce que recouvre chaque nom",
    intro: "Comment chaque labo positionne ses modèles, en bref.",
    geminiTitle: "Gemini 4 (Google)",
    hydrogen:
      "{{hydrogen}} : la bête de somme. Code et analyse rapides, lit tous les types de médias, environ {{hydrogenPrice}} par message.",
    argon:
      "{{argon}} : le modèle phare de Google, au raisonnement de pointe, environ {{argonPrice}} par message.",
    carbon:
      "{{carbon}} : le Gemini le plus fort de Google pour le code, les agents et le raisonnement les plus durs, environ {{carbonPrice}} par message.",
    gptTitle: "GPT-6.2 (OpenAI)",
    sol: "{{sol}} : lit le texte et les images, écrit du code et appelle des outils. Environ {{solPrice}} par message.",
    astra:
      "{{astra}} : conçu pour l'ingénierie et l'analyse complexes. Environ {{astraPrice}} par message, le haut de gamme d'OpenAI.",
  },
  jobs: {
    title: "Quel modèle pour quelle tâche",
    intro:
      "Commencez par le modèle le moins cher. Montez en gamme seulement si la réponse ne suffit pas.",
    colJob: "Tâche",
    colPick: "Choix",
    colWhy: "Pourquoi",
    rows: {
      everyday: {
        job: "Chat du quotidien, e-mails, résumés",
        pick: "{{hydrogen}} ou {{sol}}",
        why: "Les modèles solides les moins chers de chaque labo. Plus de puissance change rarement la réponse ici.",
      },
      media: {
        job: "Vidéo, mémos vocaux, enregistrements",
        pick: "{{hydrogen}}",
        why: "Gemini 4 lit directement la vidéo et l'audio. GPT-6.2 n'accepte que le texte et les images.",
      },
      hardest: {
        job: "Code difficile, agents, raisonnement en plusieurs étapes",
        pick: "{{carbon}} ou {{astra}}",
        why: "Le meilleur modèle de chaque labo. Il vaut son prix quand les modèles moins chers calent.",
      },
      longDocs: {
        job: "Documents très longs",
        pick: "{{hydrogen}} ou {{argon}}",
        why: "Gemini 4 garde un tarif unique au token sur tout son contexte ; GPT-6.2 facture plus cher les longs prompts.",
      },
      budget: {
        job: "Petit budget, gros volume",
        pick: "{{cheapestName}}",
        why: "Le moins cher des cinq par message en ce moment.",
      },
      refused: {
        job: "Le modèle a refusé ou s'est défilé",
        pick: "{{kimi}}",
        why: "Un modèle de raisonnement ablitéré : capacités comparables, sans les refus.",
      },
    },
  },
  refusals: {
    title: "Quand Gemini ou GPT dit non",
    intro:
      "Les deux labos filtrent : doses médicales, recherche en sécurité, fiction pour adultes, sujets politiques sensibles.",
    p1: "Pas besoin de jailbreak. Changez de modèle dans le même chat. {{kimi}} est un modèle de raisonnement débarrassé de ses refus, environ {{kimiPrice}} par message. {{glm}} est la grande version de GLM, traitée de la même façon.",
    p2: "Vous voulez une autre vision du monde, pas seulement moins de refus ? UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    chatLink: "Interroger {{model}} ({{price}} par message)",
    indexLink: "Qui refuse quoi : l'index des refus",
    callout:
      "Nous n'ajoutons aucune censure aux modèles sans censure. Ils demandent une confirmation unique de majorité.",
  },
  price: {
    title: "Ce que ça coûte sur {{appName}}",
    intro:
      "Un seul solde de crédits paie les cinq et tous les autres modèles. Pas d'abonnement Google ou OpenAI à part.",
    guest:
      "Sans compte : {{guestCredits}} crédits gratuits par mois, de quoi tester plusieurs fois les modèles les moins chers.",
    free: "Compte gratuit : {{freeCredits}} crédits par mois, {{maxCredits}} avec la newsletter.",
    plans:
      "Abonnements : {{planList}} par mois. Chaque abonnement inclut tous les modèles.",
    api: "Tout achat débloque les clés API : les mêmes modèles via un endpoint compatible OpenAI.",
    pricingLink: "Voir les abonnements et le prix des crédits",
    compareLink: "{{a}} vs {{b}} : côte à côte",
  },
  faq: {
    title: "FAQ",
    better: {
      q: "Gemini 4 ou GPT-6.2 : lequel est le meilleur ?",
      a: "Aucun ne gagne sur toutes les tâches. Gemini 4 lit la vidéo et l'audio et garde un prix unique sur les longs prompts. GPT-6.2 est fort en code et en appels d'outils. Pour les problèmes difficiles, comparez {{carbon}} et {{astra}} sur votre propre prompt.",
    },
    argonCarbon: {
      q: "Quelle différence entre Gemini 4 Argon et Carbon ?",
      a: "Google présente {{argon}} comme son modèle phare au raisonnement de pointe, et {{carbon}} comme son modèle le plus fort pour le code et les agents les plus exigeants. Actuellement, ils coûtent environ {{argonPrice}} et {{carbonPrice}} par message.",
    },
    solAstra: {
      q: "GPT-6.2 Sol ou Astra ?",
      a: "{{sol}} pour le code, l'analyse et les appels d'outils du quotidien, environ {{solPrice}} par message. {{astra}} pour l'ingénierie complexe, environ {{astraPrice}}. Essayez d'abord Sol.",
    },
    price: {
      q: "Combien coûte Gemini 4 Argon ?",
      a: "Environ {{argonPrice}} par message de référence ici ; les prix au token sont dans le tableau ci-dessus. Vous payez avec les mêmes crédits que pour tous les autres modèles.",
    },
    video: {
      q: "Quel modèle peut regarder une vidéo ?",
      a: "Les modèles Gemini 4 : {{hydrogen}}, {{argon}} et {{carbon}} lisent la vidéo et l'audio. GPT-6.2 lit le texte et les images.",
    },
    refuse: {
      q: "Que faire quand Gemini ou GPT refuse ?",
      a: "Passez à un modèle non censuré dans le même chat, par exemple {{kimi}}. Après une confirmation unique de majorité, il répond sans refuser.",
    },
    chatgptLink: "Alternatives non censurées à ChatGPT qui fonctionnent",
    claudeLink: "Alternatives à Claude : grand public et non censurées",
    bestLink: "Les meilleurs LLM non censurés, par tâche et par prix",
  },
  sources: {
    title: "Sources",
    intro:
      "Tarifs publics des labos consultés le {{checked}}. Nos prix, entrées et contextes viennent du catalogue de modèles à l'affichage de la page.",
    openrouter:
      "API des modèles d'OpenRouter : tarifs publics, entrées et contexte des modèles Gemini 4 et GPT-6.2.",
    registry:
      "Notre catalogue de modèles (open source) : routes, entrées, paliers pour longs prompts et positionnement de chaque modèle.",
  },
  cta: {
    title: "Essayez les cinq dans un seul chat",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Changez de modèle en pleine conversation et comparez.",
    start: "Commencer avec {{hydrogen}}",
    models: "Comparer tous les modèles",
  },
};
