import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  related: "Guides et comparatifs sur le même sujet",
  topics: {
    home: {
      title: "Chat IA sans censure : choisissez votre modèle",
      description:
        "Lancez un chat IA sans censure dans votre navigateur avec des crédits offerts. Choisissez le modèle et gardez l’historique incognito sur cet appareil.",
      heading: "Comment lancer un chat sans censure ?",
      answer:
        "Ouvrez une conversation incognito et choisissez un modèle sans censure. Confirmez une fois que vous avez au moins 18 ans. Vos crédits d’invité sont disponibles dès le départ.",
      link: "Ouvrir le chat IA sans censure",
    },
    guest: {
      title: "Chat IA sans censure et sans compte",
      description:
        "Essayez l’IA sans censure, sans adresse e-mail ni carte. Découvrez comment fonctionnent les crédits d’invité et où reste l’historique de vos échanges.",
      heading: "Que faire si mes crédits d’invité sont épuisés ?",
      answer:
        "Les crédits d’invité se renouvellent chaque mois. Vous pouvez patienter ou ouvrir un compte gratuit pour obtenir des crédits supplémentaires. Votre historique incognito reste dans ce navigateur.",
      link: "Discuter sans s’inscrire",
    },
    api: {
      title: "API LLM sans censure pour les SDK OpenAI et Anthropic",
      description:
        "Appelez des modèles sans censure avec les SDK d’OpenAI ou d’Anthropic. Retrouvez leurs identifiants, les tarifs par jeton et un exemple de requête.",
      heading: "Comment envoyer ma première requête à l’API ?",
      answer:
        "Un achat active l’accès à l’API. Créez une clé, indiquez l’adresse ci-dessous dans votre SDK et reprenez un identifiant du tableau. Confirmez une fois que vous avez 18 ans ou plus avant d’appeler un modèle sans censure.",
      link: "Utiliser l’API LLM sans censure",
    },
    platforms: {
      title: "Comparatif des IA sans censure : chat, API et prix",
      description:
        "Comparez les plateformes d’IA sans censure selon le chat invité, le jeu de rôle et l’API. Vérifiez les prix, les modèles et les données conservées.",
      heading: "Par quelle plateforme commencer ?",
      answer:
        "Pour un essai dans le navigateur, repérez les services qui acceptent les invités. Si vous développez une application, vérifiez les identifiants, la facturation et l’accès à l’API. Pour un usage local, cherchez des poids téléchargeables.",
      link: "Comparer les plateformes d’IA sans censure",
    },
    gpt5: {
      title: "OpenAI GPT-5 : fiche du modèle et son successeur",
      description:
        "Retrouvez les caractéristiques du GPT-5 d’origine, son successeur sur {{appName}} et les différences de contexte, d’entrées et de prix.",
      heading: "Puis-je encore choisir le GPT-5 d’origine ?",
      answer:
        "Non. GPT-5 est retiré sur {{appName}} : les conversations et appels API qui le demandent passent par le successeur indiqué plus haut. Cette fiche garde ses caractéristiques d’origine. Pour discuter sans censure, choisissez un modèle sans censure dans le sélecteur.",
      link: "Voir la fiche de GPT-5 et son successeur",
    },
    lustify: {
      title: "Lustify v8 : images sans censure et prix par image",
      description:
        "Créez des images sans censure à partir d’un texte avec Lustify v8. Consultez le prix par image et les entrées acceptées, puis lancez un portrait en ligne.",
      heading: "Quelles entrées Lustify v8 accepte-t-il ?",
      answer:
        "Décrivez le sujet, la lumière et le cadrage dans votre texte. Lustify v8 produit une image à chaque requête. Si vous partez d’une photo, choisissez un modèle de retouche d’image.",
      link: "Voir le modèle Lustify v8 et son prix",
    },
    venice: {
      title: "Venice Uncensored 1.2 : chat, identifiant API et prix",
      description:
        "Essayez Venice Uncensored 1.2 en ligne. Consultez le prix, le contexte et l’identifiant API, puis voyez quand choisir la version Role Play.",
      heading: "Quelle version de Venice choisir ?",
      answer:
        "Venice Uncensored 1.2 convient à la conversation et aux brouillons. Pour de longs dialogues en restant dans le rôle d’un personnage, prenez la version Role Play. Pour un appel API, copiez l’identifiant de la fiche.",
      link: "Voir la fiche de Venice Uncensored 1.2",
    },
    deepseek: {
      title: "DeepSeek R1 ou V4 Pro ? Prix et contexte comparés",
      description:
        "Comparez DeepSeek R1 et V4 Pro sur le prix, le contexte et le raisonnement. Voyez ce qui remplace R1 sur {{appName}} et où trouver DeepSeek sans censure.",
      heading: "Peut-on encore utiliser DeepSeek R1 ?",
      answer:
        "R1 est retiré sur {{appName}} : les conversations et appels API qui le demandent passent désormais par DeepSeek V4.1 Flash. Pour les longues tâches de raisonnement, prenez V4 Pro, avec 1 million de jetons de contexte contre 164 000 pour R1. Pour des réponses sans censure, choisissez DeepSeek V4.1 Flash Uncensored.",
      link: "Comparer DeepSeek R1 et V4 Pro",
    },
    wan30: {
      title: "Wan 3.0 sans censure ? Ce qu’il permet, prix par clip",
      description:
        "Wan 3.0 d’Alibaba crée une vidéo avec son natif à partir d’un texte ou d’une image, jusqu’à 30 secondes. Filtres sur {{appName}} et prix d’un clip.",
      heading: "Wan 3.0 est-il sans censure ?",
      answer:
        "Pas sur {{appName}}. Wan 3.0 fait partie de notre niveau Ouvert : nous n’ajoutons aucun filtre, mais le fournisseur qui l’héberge garde sa modération, et une tâche refusée ne coûte rien. Venice.ai présente ses propres variantes de Wan 3.0 comme non censurées, mais nous ne faisons pas passer Wan 3.0 par Venice. Pour du contenu explicite, utilisez les modèles d’image sans censure.",
      link: "Wan 3.0 : filtres et prix par clip",
    },
    seedance25: {
      title: "Seedance 2.5 Flash sans censure ? Filtres et prix",
      description:
        "Seedance 2.5 Flash, de ByteDance, crée des vidéos avec son à partir d’un texte ou d’une image, jusqu’à 30 secondes en 480p ou 720p. Filtres et prix détaillés.",
      heading: "Seedance 2.5 Flash est-il sans censure ?",
      answer:
        "Non. Seedance 2.5 Flash passe par Venice.ai et fait partie de notre niveau Ouvert. Nous n’ajoutons aucun filtre, la modération du fournisseur s’applique toujours, et une tâche refusée ne coûte rien. Venice ne présente pas ses variantes de Seedance comme non censurées. {{appName}} ne propose pas de vidéo explicite pour l’instant.",
      link: "Seedance 2.5 Flash : filtres et prix",
    },
    seedream45: {
      title: "Seedream 4.5 : règles NSFW, prix par image, retouche",
      description:
        "Seedream 4.5, de ByteDance, crée et retouche des images à partir d’un texte et de photos de référence. Limites NSFW, prix par image et options sans censure.",
      heading: "Seedream 4.5 peut-il créer des images NSFW ?",
      answer:
        "Pas de façon fiable. Seedream 4.5 fait partie de notre niveau Ouvert : filtres légers, et ByteDance comme l’hébergeur appliquent leurs propres règles de contenu, donc une demande explicite peut être refusée en amont. Nous n’ajoutons aucun filtre par-dessus. Pour des images explicites, passez à Lustify v8 ou Chroma dans le niveau Non censuré. Seedream 5.5 est la version plus récente de ce modèle.",
      link: "Seedream 4.5 : limites NSFW et prix",
    },
    liberty: {
      title: "FreedomGPT Liberty : chat en ligne, sans l’application",
      description:
        "Discutez avec FreedomGPT Liberty dans le navigateur, sans appli ni compte FreedomGPT. Comparez-le aux autres modèles sans censure, prix par message affiché.",
      heading: "Est-ce l’application FreedomGPT ?",
      answer:
        "Non. {{appName}} fait tourner Liberty, le modèle maison de FreedomGPT, via l’API de FreedomGPT : vous discutez avec lui dans le navigateur, sans l’application ni compte FreedomGPT. FreedomGPT ne précise pas sur quel modèle Liberty repose. Il fait partie de notre niveau Non censuré : confirmez une fois que vous avez 18 ans ou plus, puis confrontez ses réponses à d’autres modèles sans censure dans le même fil.",
      link: "FreedomGPT Liberty dans le navigateur",
    },
    arya: {
      title: "Gab AI Arya : chat en ligne, identifiant API et prix",
      description:
        "Discutez avec Gab AI Arya dans votre navigateur ou appelez-le par API sous gab-ai-arya. Confrontez ses réponses à UncensoredLM et aux modèles grand public.",
      heading: "Peut-on utiliser Arya via une API ?",
      answer:
        "Oui. L’API de Gab exige un forfait Plus actif. Sur {{appName}}, n’importe quel achat ouvre l’API compatible OpenAI, et Arya répond sous l’identifiant de modèle gab-ai-arya, servi par l’API de Gab elle-même. Dans le navigateur, confirmez une fois que vous avez 18 ans ou plus, puis interrogez Arya à côté d’autres modèles dans un même chat.",
      link: "Gab AI Arya : chat et API",
    },
    fable52: {
      title: "Claude Fable 5.2 : caractéristiques, prix et ID API",
      description:
        "Claude Fable 5.2 est le modèle de pointe d’Anthropic pour le raisonnement, avec 1M de jetons de contexte. Prix par message, entrées, ID API et chat en ligne.",
      heading: "Qu’est-ce que Claude Fable 5.2 ?",
      answer:
        "Le modèle de raisonnement de pointe d’Anthropic, conçu pour la synthèse approfondie et la planification sur le long terme. Il remplace Fable 5.1 sur {{appName}} : les conversations et appels API qui demandent Fable 5.1 ou Fable 5 tournent sur 5.2. Il lit le texte et les images, appelle des outils et tient 1M de jetons de contexte. Son identifiant API est claude-fable-5.2. Il conserve les filtres d’Anthropic ; choisissez un modèle sans censure pour des réponses qui s’en passent.",
      link: "Claude Fable 5.2 : fiche et prix",
    },
    deepseekR1: {
      title: "DeepSeek R1 : fiche, remplaçant et chat en ligne",
      description:
        "DeepSeek R1 est le modèle de raisonnement ouvert de janvier 2025. Sa fiche, ce qui traite les requêtes R1 sur {{appName}} et quand prendre V4 Pro.",
      heading: "Qu’est-ce que DeepSeek R1, et qui l’a remplacé ?",
      answer:
        "Le modèle de raisonnement à poids ouverts lancé par DeepSeek en janvier 2025 : 671 milliards de paramètres, 164 000 jetons de contexte, texte uniquement. Sur {{appName}}, c’est un modèle hérité : les conversations et appels API qui demandent R1 passent par DeepSeek V4.1 Flash, le choix économique du quotidien. Pour les longs raisonnements, prenez DeepSeek V4 Pro et son million de jetons de contexte. Pour des réponses sans refus, choisissez DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek R1 : fiche et remplaçant",
    },
    deepseekV4Pro: {
      title: "DeepSeek V4 Pro en ligne : contexte 1M, ID deepseek-v4-pro",
      description:
        "Discutez avec DeepSeek V4 Pro en ligne ou appelez-le via deepseek-v4-pro : MoE de 1 600 milliards de paramètres, contexte 1M, outils. Le Pro actuel.",
      heading: "Existe-t-il un DeepSeek V4.1 Pro ou un V4 Pro sans censure ?",
      answer:
        "Non, ni l’un ni l’autre. V4 Pro est le modèle Pro actuel de DeepSeek : un mixture-of-experts de 1 600 milliards de paramètres sous licence MIT, avec 1 million de jetons de contexte et des appels d’outils, texte uniquement. Il fait partie de notre niveau Ouvert : nous n’ajoutons aucun filtre, mais l’entraînement de DeepSeek influence encore certaines réponses. Il n’existe pas de V4 Pro sans censure ; pour des réponses sans refus, utilisez DeepSeek V4.1 Flash Uncensored.",
      link: "DeepSeek V4 Pro : contexte 1M et API",
    },
    deepseekFlashUncensored: {
      title: "DeepSeek V4.1 Flash Uncensored : abliteré, en ligne",
      description:
        "Discutez en ligne avec DeepSeek V4.1 Flash Uncensored : DeepSeek abliteré, contexte 1M, images et ID d’API venice-deepseek-v4.1-flash-uncensored.",
      heading: "Qu’est-ce que DeepSeek V4.1 Flash Uncensored ?",
      answer:
        "La version abliterée de DeepSeek V4.1 Flash proposée par Venice.ai : le modèle grand public, légèrement modifié pour ne plus esquiver. Même entraînement, même vision du monde : le cadrage de DeepSeek marque toujours les réponses politiques. Il lit les images, appelle des outils et gère 1 million de jetons de contexte. ID d’API : venice-deepseek-v4.1-flash-uncensored. Vous confirmez une seule fois avoir 18 ans ou plus. Alternative sans censure moins chère : GLM 5.3 Flash Uncensored.",
      link: "DeepSeek V4.1 Flash Uncensored dans le navigateur",
    },
    glmFlashUncensored: {
      title: "GLM 5.3 Flash Uncensored : GLM sans censure, chat et API",
      description:
        "GLM 5.3 Flash Uncensored, le GLM de Z.AI non censuré : MoE de 320 milliards, 1M de contexte, lit les images, appelle des outils. Chat ou API.",
      heading: "Qu’est-ce que GLM 5.3 Flash Uncensored ?",
      answer:
        "Le GLM 5.3 Flash de Z.AI, abliteré : les refus sont retirés, l’entraînement et la vision du monde restent, politique comprise. Un mixture-of-experts de 320 milliards de paramètres qui lit les images, appelle des outils et gère 1 million de jetons de contexte, servi par Venice.ai, NanoGPT et d’autres hébergeurs. ID d’API : glm-5.3-flash-uncensored. Vous confirmez une seule fois avoir 18 ans ou plus. Pour les raisonnements les plus durs, passez à GLM 5.3 Uncensored.",
      link: "GLM 5.3 Flash Uncensored : chat et API",
    },
  },
};
