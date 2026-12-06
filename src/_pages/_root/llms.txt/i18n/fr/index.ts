import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "Sur {{appName}}, vous avez le choix entre {{modelCountClaim}} modèles de chat de {{providerCount}} laboratoires, des modèles grand public aux modèles ouverts ou sans censure. Vous réglez le filtre pour chaque conversation et payez à l’usage, en crédits. Le code est libre et vous pouvez héberger la plateforme vous-même.",
  intro:
    "Modèles de chat, d'image, de vidéo, de musique, de voix et de transcription sur un seul solde de crédits. Utilisez-les dans le navigateur, en ligne de commande, comme serveur MCP ou via une API compatible OpenAI et Anthropic. Construit sur next-vibe, un framework TypeScript open source où une seule définition d'endpoint devient l'interface web, la commande CLI, l'outil IA et l'outil MCP.",
  facts: {
    heading: "Détails",
    models:
      "Modèles : {{modelCount}} modèles de chat ({{currentCount}} actuels : {{mainstream}} grand public, {{open}} open source, {{uncensored}} non censurés ; plus {{legacyCount}} anciens) issus de {{providerCount}} laboratoires, plus {{mediaCount}} modèles d'image, de vidéo, de musique, de synthèse vocale et de transcription.",
    free: "Crédits gratuits chaque mois : {{guest}} sans compte, {{signedIn}} avec un compte gratuit, {{max}} avec un compte gratuit et un abonnement confirmé à la newsletter. Aucune carte requise.",
    paid: "Formules payantes : {{plans}}. Chaque formule existe aussi à l'année au prix de {{yearMonths}} mois (Starter : {{subYearPrice}} par an). Les abonnés rechargent avec un pack de crédits unique à {{packPrice}} pour {{packCredits}} crédits. Les crédits des packs n'expirent jamais.",
    planItem: "{{name}} à {{price}} par mois pour {{credits}} crédits",
    credit:
      "1 crédit = {{creditValue}}. Chaque page de modèle indique son prix par message.",
    api: "API : formats OpenAI chat completions, OpenAI Responses et Anthropic Messages sur une seule URL de base ({{apiBaseUrl}}). La même clé appelle {{mediaCount}} modèles média via des endpoints au format OpenAI : /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (vidéo et musique en tâches asynchrones). Embeddings de texte pour la recherche et le RAG : /v1/embeddings. Elle nécessite un compte payant : n'importe quelle formule, dès {{subPrice}} par mois. Les comptes gratuits reçoivent HTTP 402. Aucune limite de débit fixe : facturation à la requête sur vos crédits, avec une protection anti-abus généreuse.",
    uncensored:
      "Niveau sans censure : deux types de modèles. Les modèles ablitérés sont des modèles grand public dont les refus ont été retirés des poids, ils répondent donc au lieu d'esquiver. UncensoredLM est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant. Le niveau sans censure demande une confirmation unique de majorité (18+).",
    consent:
      "Confirmation 18+ et filtres : au premier modèle sans censure, {{appName}} demande une seule fois si la personne a 18 ans ou plus et accepte que ces modèles puissent écrire des contenus choquants ou faux. La réponse est enregistrée sur le compte (ou dans la session invité jusqu’à l’inscription) et vaut pour le chat, la génération d’images et l’API. Les modèles grand public et ouverts n’en ont pas besoin. {{appName}} n’ajoute ni couche de refus ni filtre de contenu par-dessus les modèles sans censure.",
    uncensoredLineup:
      "Modèles sans censure disponibles maintenant ({{count}}, du moins cher au plus cher) : {{models}}.",
    lineupItem: "{{name}} ({{credits}} crédits par message)",
    selfHost:
      "Auto-hébergement : clonez le dépôt, installez avec Bun et lancez-le. La configuration se fait dans le navigateur. Guide : {{url}}",
    openSource:
      "Open source : le code de l'application est sous licence MIT, le cœur du framework next-vibe sous GPL-3.0. Code source : {{repoUrl}}",
    referral:
      "Programme de parrainage : {{direct}} % de commission récurrente sur les paiements des filleuls, plus une cagnotte de {{upline}} % partagée sur {{levels}} niveaux de parrains. Versement en crédits ou en BTC/USDC, versement minimum {{minPayout}}.",
    languages:
      "Langues du site : anglais ({{en}}), allemand ({{de}}), polonais ({{pl}}), français ({{fr}}), italien ({{it}}), espagnol ({{es}}), slovaque ({{sk}}), hindi ({{hi}}), portugais ({{pt}}) et indonésien ({{id}}).",
    founded:
      "Fondation : {{foundedYear}}. Construit sur le framework open source next-vibe.",
  },
  languages: {
    heading: "Langues et pages locales",
    uncensoredHub: "IA non censurée",
    row: "{{name}} ({{locale}}) : [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Anglais",
      de: "Allemand",
      pl: "Polonais",
      fr: "Français",
      it: "Italien",
      es: "Espagnol",
      sk: "Slovaque",
      hi: "Hindi",
      pt: "Portugais",
      id: "Indonésien",
    },
  },
  pages: {
    heading: "Pages principales",
    home: "Accueil",
    homeDesc:
      "chat IA sans censure : modèles grand public, ouverts et sans censure sur un seul solde de crédits",
    models: "Modèles",
    modelsDesc:
      "chaque modèle avec son prix par message, sa fenêtre de contexte, son niveau de contenu et des comparaisons face à face",
    modelsCompare: "Comparatifs de modèles",
    modelsCompareDesc:
      "prix, fenêtre de contexte et niveau de contenu comparés face à face entre deux modèles",
    modelsChangelog: "Changelog des modèles",
    modelsChangelogDesc:
      "journal daté des nouveaux modèles, retraits, ajustements de prix et de niveau",
    pricing: "Tarifs",
    pricingDesc:
      "crédits gratuits, les {{planCount}} formules et le pack de crédits en recharge",
    api: "Documentation de l'API",
    apiDesc:
      "URL de base, authentification, endpoints chat et média, exemples de code",
    blog: "Blog",
    blogDesc: "guides, comparatifs de modèles et notes de développement",
    partners: "Partenaires",
    partnersDesc: "programme pour créateurs, newsletters et annuaires",
    earn: "Programme de parrainage",
    earnDesc: "fonctionnement des commissions et des versements",
    selfHost: "Auto-hébergement",
    selfHostDesc:
      "faites tourner votre propre instance sur votre propre matériel",
    framework: "Framework next-vibe",
    frameworkDesc: "la stack open source derrière {{appName}}",
    refusalIndex: "Indice de refus",
    refusalIndexDesc:
      "les mêmes questions à chaque modèle, chaque semaine : qui répond, qui esquive, qui refuse",
    skills: "Skills",
    skillsDesc:
      "spécialistes et personnages prêts à l'emploi, chacun avec son prompt, son modèle et ses outils",
    help: "Aide",
    helpDesc: "FAQ et contact",
  },
  answers: {
    heading: "Réponses rapides",
    intro:
      "Des réponses courtes aux questions qu'on se pose sur l'IA sans censure. Chacune renvoie à la réponse complète, avec tableaux et sources.",
    more: "Réponse complète",
  },
  compare: {
    heading: "Comparatifs",
  },
  blog: {
    heading: "Articles du blog",
  },
  optional: {
    heading: "Facultatif",
    full: "Version complète",
    fullDesc: "ce fichier plus la liste complète des modèles",
    sitemap: "Plan du site",
    sitemapDesc: "toutes les pages publiques dans toutes les langues",
    about: "À propos",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    imprint: "Mentions légales",
  },
  full: {
    chatHeading: "Modèles de chat",
    chatIntro:
      "Modèles de chat actuels. Le prix par message correspond à un échange de chat normal ({{inputTokens}} tokens d'entrée, {{outputTokens}} tokens de sortie) chez le fournisseur le moins cher.",
    chatLine:
      "{{lab}}, {{tier}}, contexte de {{context}} tokens, environ {{credits}} crédits par message",
    legacyHeading: "Anciens modèles de chat, toujours disponibles",
    legacySuccessor: "remplacé par {{successor}}",
    mediaHeading: "Modèles de médias",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "génération d'images",
      video: "génération de vidéos",
      audio: "génération de musique",
      tts: "synthèse vocale",
      stt: "transcription",
    },
  },
};
