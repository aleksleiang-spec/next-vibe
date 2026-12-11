import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatives à uncensored.ai (2026) : modèles, prix, API",
    description:
      "Comparez les alternatives à uncensored.ai : {{appName}} (avec UncensoredLM), Venice, NanoGPT, FreedomGPT, Gab AI et LM Studio. Modèles, API, médias, prix.",
    category: "Comparatif",
    imageAlt: "Comparatif des alternatives à uncensored.ai côte à côte",
    keywords:
      "alternatives uncensored.ai, alternative uncensored.ai, alternative UncensoredLM, chat IA sans censure, API IA sans censure, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Comparatif",
    readTime: "8 min de lecture",
    title: "Alternatives à uncensored.ai avec plus de modèles et médias",
    subtitle:
      "{{count}} alternatives et {{appName}}, comparées d'après les pages officielles de tarifs, d'API et de confidentialité.",
  },
  intro: {
    lead: "uncensored.ai propose un seul modèle sans détour (UncensoredLM) avec 32K de contexte et un forfait Pro fixe. Si vous voulez aussi des modèles ablitérés pour le raisonnement, de la génération d'images ou de vidéos, ou une API multimodèle standard, une app mono-modèle montre vite ses limites.",
    p2: "Voici les vraies alternatives vérifiées sur leurs propres pages. Données concurrents au {{date}}, uncensored.ai revérifié le {{uaiDate}}. Transparence complète : nous intégrons UncensoredLM via l'API d'uncensored.ai dans {{appName}}, aux côtés de {{veniceModels}} modèles Venice et de grands modèles classiques, et nous indiquons clairement où uncensored.ai reste meilleur.",
  },
  uai: {
    title: "Ce que propose uncensored.ai",
    intro:
      "D'après les pages et bundles d'uncensored.ai, vérifiés le {{uaiDate}}.",
    model:
      "Modèle : un seul modèle (uncensored-lm) avec 32 768 tokens de contexte. Aucun sélecteur pour d'autres modèles ablitérés ou classiques.",
    price:
      "Prix : offre gratuite plafonnée par jour (3 réponses/jour par défaut). Pro coûte {{proPrice}}/mois ou {{annualPrice}}/an, annoncé à prix garanti à vie.",
    api: "API : format proche d'OpenAI sur un endpoint Supabase à {{apiPrice}} par requête (1 $ = 20 crédits, recharge minimale 5 $), facturée hors forfait Pro.",
    media:
      "Médias : mode vocal et analyse d'images ou de documents dans l'app. Aucune génération d'images ni de vidéos annoncée.",
    privacy:
      "Confidentialité : indique ne jamais vendre ni louer les données et n'envoyer au modèle que le texte sans nom ni e-mail. Les durées exactes de conservation n'étaient pas accessibles le {{uaiDate}} car les pages légales dépendent du rendu client.",
    why: "Pourquoi chercher une alternative : obtenir plus de contexte, de meilleurs modèles en code ou analyse, la génération d'images et de vidéos, ou une seule API standard OpenAI et Anthropic.",
  },
  criteria: {
    title: "Ce qu'il faut comparer avant de changer",
    intro: "Cinq critères concrets font la différence.",
    models:
      "Modèles : un seul modèle maison, ou des modèles ablitérés et des modèles majeurs classiques dans le même espace ?",
    context:
      "Contexte : 32K tokens suffisent pour des échanges courts, mais romans, bases de code et longs roleplays exigent 128K à 1M.",
    api: "API : tarif fixe par requête ou facturation au token, et compatibilité directe avec les SDK OpenAI et Anthropic.",
    media:
      "Médias : besoin éventuel de génération d'images sans censure, clips vidéo, voix ou transcription audio.",
    privacy:
      "Vie privée : historique incognito local dans le navigateur, règles de conservation publiées ou exécution locale sur votre GPU.",
  },
  table: {
    title: "Toutes les plateformes côte à côte",
  },
  us: {
    title:
      "{{appName}} : UncensoredLM et {{modelCount}} modèles dans un seul chat",
    intro:
      "Gardez UncensoredLM et ajoutez des modèles ablitérés, les grands modèles classiques et les outils médias sur un seul solde.",
    models:
      "Modèles : {{uncensored}} modèles sans censure à côté de {{mainstream}} modèles classiques et {{open}} ouverts. {{ownModel}} est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui produit un modèle aux opinions politiques contraires.",
    switch:
      "Changez de modèle en pleine conversation : interrogez {{ownModel}}, puis vérifiez le code ou les faits avec Claude, GPT, Gemini ou un modèle ablitéré 1M.",
    media:
      "Médias intégrés : génération d'images sans censure, vidéos, synthèse vocale, musique et transcription audio sur le même solde.",
    price:
      "Tarifs : {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec compte gratuit, {{maxCredits}} avec la newsletter. Forfaits dès {{subPrice}}/mois.",
    api: "API : OpenAI Chat Completions, Responses et Anthropic Messages sur une clé, débloquée avec n'importe quel forfait, dès {{apiSubPrice}}/mois.",
    weak: "Là où uncensored.ai gagne : si vous discutez intensivement chaque jour uniquement avec UncensoredLM, son forfait Pro fixe à {{proPrice}} et son app mobile vocale peuvent coûter moins cher qu'au message.",
    versusLink: "{{appName}} vs uncensored.ai : comparatif complet",
    ownLink: "Voir les caractéristiques et le prix de {{ownModel}}",
    hubLink: "IA sans censure : tous les modèles avec contexte et tarif",
  },
  list: {
    title: "Les {{count}} alternatives, une par une",
    intro:
      "Vérifiées sur les pages officielles de chaque service au {{date}}. Modèles, filtres, vie privée et tarifs actuels.",
    heading: "{{number}}. {{name}} : {{kind}}",
    models: "Modèles :",
    filter: "Filtre :",
    privacy: "Vie privée :",
    price: "Tarif :",
    priceValue: "Gratuit : {{free}}. Payant : {{plans}}.",
    pro: "Point fort :",
    con: "Limite :",
    forWho: "Choisissez-le si :",
    versusLink: "{{appName}} vs {{name}} : comparatif complet",
    visit: "Visiter {{name}}",
  },
  privacy: {
    title: "Confidentialité : promesses cloud face au contrôle local",
    intro:
      "Vérifiez où l'historique est stocké et quel serveur traite vos prompts.",
    uai: "uncensored.ai retire vos identifiants des requêtes modèle et chiffre les échanges entre utilisateurs, mais son API demande un compte et des crédits.",
    us: "Sur {{appName}}, les chats incognito restent dans le stockage local de votre navigateur sans inscription. Effacer le navigateur supprime tout.",
    transit:
      "Tout service hébergé envoie votre prompt au serveur qui exécute le modèle. Seuls LM Studio ou Ollama en local gardent chaque token sur votre machine.",
    callout:
      "L'historique local évite le stockage sur serveur tiers, mais le serveur d'inférence reçoit toujours le prompt pour rédiger la réponse.",
  },
  faq: {
    title: "Questions fréquentes",
    best: {
      q: "Quelle est la meilleure alternative à uncensored.ai ?",
      a: "Pour garder UncensoredLM tout en ajoutant des modèles ablitérés, les grands modèles classiques, l'image, la vidéo et une API OpenAI/Anthropic, {{appName}} est l'évolution la plus complète. Pour des fine-tunes maison avec historique local, Venice ; pour le paiement crypto au token, NanoGPT ; pour du 100 % hors ligne, LM Studio.",
    },
    sameModel: {
      q: "Puis-je continuer à utiliser UncensoredLM ailleurs ?",
      a: "Oui. {{appName}} propose directement {{ownModel}} aux côtés de {{uncensored}} modèles sans censure et {{mainstream}} modèles classiques dans une même conversation, sans payer deux abonnements.",
    },
    free: {
      q: "Quelle alternative offre le meilleur accès gratuit ?",
      a: "uncensored.ai limite par défaut à 3 réponses gratuites par jour. {{appName}} offre {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec compte et {{maxCredits}} avec la newsletter. LM Studio est gratuit sur votre propre GPU.",
    },
    api: {
      q: "Quelle alternative propose une meilleure API sans censure ?",
      a: "uncensored.ai facture {{apiPrice}} par requête pour un modèle 32K sur un endpoint dédié. {{appName}}, Venice, NanoGPT et OpenRouter proposent des API standard compatibles OpenAI sur des dizaines de modèles, et {{appName}} gère aussi Anthropic Messages.",
    },
    media: {
      q: "Des alternatives génèrent-elles des images ou vidéos ?",
      a: "Oui. {{appName}}, Venice et NanoGPT incluent tous génération d'images, de vidéos et d'audio avec le chat sans censure, alors qu'uncensored.ai reste centré sur le texte et le vocal.",
    },
    private: {
      q: "Puis-je tester une alternative sans créer de compte ?",
      a: "Oui. {{appName}} ouvre immédiatement un chat incognito avec {{guestCredits}} crédits gratuits et historique local dans le navigateur. LM Studio et Ollama tournent en local sans compte.",
    },
    kindsLink: "Ablitéré, ajusté ou base dédiée : les trois approches",
    apiLink: "API IA sans censure : compatible OpenAI et Anthropic",
  },
  cta: {
    title: "Gardez UncensoredLM. Ajoutez Claude, GPT et des modèles ablitérés.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans inscription. Testez {{ownModel}}, les modèles ablitérés et les grands modèles dans un seul onglet.",
    start: "Lancer un chat incognito",
    models: "Voir les modèles sans censure",
  },
};
