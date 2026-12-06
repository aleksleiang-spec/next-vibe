import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "DeepSeek V4 sans censure : versions ablitérées, sans GPU",
    description:
      "DeepSeek V4.1 Flash sans censure en ligne, sans GPU ni compte : quelles versions V4 lèvent les refus, où en est V4 Pro, prix en direct. Essai gratuit.",
    category: "Guide des modèles",
    imageAlt:
      "DeepSeek non censuré : DeepSeek d'origine à côté de ses versions ablitérées",
    keywords:
      "DeepSeek non censuré, DeepSeek sans censure, DeepSeek V4 sans censure, DeepSeek V4 Pro sans censure, DeepSeek V4.1 sans censure, DeepSeek Flash sans censure, DeepSeek ablitéré, DeepSeek abliterated, DeepSeek sans filtre, DeepSeek V4.1 Flash Uncensored, censure DeepSeek, DeepSeek Tiananmen, DeepSeek non censuré en ligne, alternative au jailbreak DeepSeek, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide des modèles",
    readTime: "7 min de lecture",
    title: "DeepSeek sans censure : quelles versions V4 enlèvent le filtre",
    subtitle:
      "{{count}} versions non censurées de DeepSeek face au DeepSeek d'origine. À partir de {{buildPrice}} le message, dans le navigateur.",
  },
  intro: {
    lead: "DeepSeek sans censure, aujourd'hui, c'est DeepSeek V4.1 Flash : {{count}} versions débarrassées de leurs refus, à partir de {{buildName}} à {{buildPrice}} le message, dans votre navigateur. {{proName}} n'a pas encore de version sans censure ; il tourne tel quel, avec les refus appris à l'entraînement.",
    leadNone:
      "DeepSeek est rapide, bon marché et redoutable en code. Posez-lui la mauvaise question et il se tait, change de sujet ou efface sa propre réponse.",
    p2: "Ce comportement a deux sources, et la plupart des solutions n'en traitent qu'une. Ci-dessous : où se trouve la censure, les trois façons de la contourner, et les versions non censurées de DeepSeek qui tournent en ce moment sur {{appName}}, prix en direct.",
  },
  versions: {
    title: "Quelle version de DeepSeek existe sans censure ?",
    intro: "En bref, modèle par modèle.",
    flash:
      "{{flashName}} : oui. {{count}} versions sans censure, listées plus bas avec leurs prix en direct. Même fenêtre de contexte que l'original, refus retirés.",
    pro: "{{proName}} : pas encore de version sans censure. Il tourne tel quel dans notre niveau {{proTier}} : nous n'ajoutons aucun filtre, mais les refus appris à l'entraînement restent.",
    proUnlisted:
      "{{proName}} : pas encore de version sans censure. Prenez plutôt une version sans censure de V4.1 Flash.",
    r1: "DeepSeek R1 : un modèle ancien désormais. Les modèles DeepSeek plus récents ont repris son travail de raisonnement, et les versions sans censure ci-dessus en sont dérivées.",
    api: "Par API : envoyez l'identifiant de modèle {{buildId}} à un endpoint compatible OpenAI. Les clés se débloquent avec n'importe quel achat.",
    r1Link: "DeepSeek R1 en 2026 : vaut-il encore le coup ?",
    apiLink: "API DeepSeek sans censure : première requête en cinq minutes",
    glmLink: "GLM 5.3 Flash vs DeepSeek V4.1 Flash sans censure",
  },
  where: {
    title: "Où se trouve la censure de DeepSeek",
    intro: "Deux couches. Elles ne s'enlèvent pas de la même façon.",
    app: "La couche appli. L'appli et le site de DeepSeek ajoutent une modération par-dessus le modèle. Les réponses sur les sujets sensibles en Chine s'arrêtent en pleine phrase ou sont remplacées par une formule toute faite.",
    weights:
      "Les poids. Le modèle lui-même a été entraîné à esquiver certains sujets et à en refuser d'autres, comme tout modèle grand public. Ça le suit partout où il tourne.",
    hosts:
      "Les autres hébergeurs. Comme DeepSeek publie ses poids, d'autres entreprises font tourner le même modèle sans la couche appli. Les suppressions en direct cessent. Les refus appris restent.",
    callout:
      "Faire tourner DeepSeek ailleurs retire le filtre de l'appli. Seule une version modifiée retire les refus appris par le modèle.",
  },
  ways: {
    title: "Trois façons d'avoir DeepSeek sans censure",
    intro: "Du plus laborieux au plus simple.",
    localTitle: "1. Faire tourner les poids ouverts vous-même",
    local:
      "Les modèles DeepSeek complets sont bien trop gros pour un GPU domestique. La plupart des petits téléchargements estampillés DeepSeek sont des distillations : une base Qwen ou Llama entraînée sur des sorties de DeepSeek. Utile, mais c'est un autre modèle, avec d'autres refus.",
    hostedTitle: "2. Le DeepSeek d'origine chez un autre hébergeur",
    hosted:
      "Fini les suppressions en direct, les esquives apprises restent. Très bien pour le code et le quotidien. Pas la solution si ce sont les refus qui vous gênent.",
    buildTitle: "3. Une version non censurée",
    build:
      "Quelqu'un a pris les poids de DeepSeek et retiré le comportement de refus, en général par ablitération. Même modèle, même vitesse, même fenêtre de contexte. Il arrête d'esquiver. Hébergé, donc rien à installer.",
    noGpuLink: "Un LLM non censuré en ligne, sans GPU",
  },
  models: {
    title: "Les modèles DeepSeek sur la plateforme",
    intro:
      "D'abord les versions non censurées, puis les modèles d'origine dont elles viennent. En direct depuis notre catalogue.",
    colModel: "Modèle",
    colContext: "Contexte",
    colStrengths: "Points forts",
    colPrice: "Par message",
    colChat: "Essayer",
    chatLink: "Discuter avec {{model}}",
    footnote:
      "Prix d'un message de référence, notre marge de {{markup}} % comprise. L'étiquette sous chaque nom indique comment la version a été obtenue.",
  },
  builds: {
    title: "Les {{count}} versions non censurées de DeepSeek",
    intro: "Même famille, d'autres mains.",
    venice:
      "Servie par Venice.ai, refus retirés, appels d'outils intacts. Points forts : {{strengths}}. Un message de référence coûte {{price}}.",
    csf: "Une version ablitérée du développeur indépendant jcartu, avec raisonnement et appels d'outils. Points forts : {{strengths}}. Un message de référence coûte {{price}}.",
    chatLink: "Discuter avec {{model}}",
    abliteration:
      "L'ablitération repère dans les activations du modèle la direction qui déclenche un refus et la retire des poids. Le reste de ce que le modèle a appris ne bouge pas. C'est pourquoi un DeepSeek ablitéré code toujours comme DeepSeek.",
    explainerLink: "Modèles ablitérés et non censurés, expliqués",
  },
  compare: {
    title: "D'origine contre non censuré, côte à côte",
    intro:
      "Contexte, prix, points forts et refus sur une seule page. Puis envoyez le même prompt aux deux.",
    link: "{{a}} contre {{b}}",
  },
  limits: {
    title: "Ce qu'une version non censurée ne change pas",
    intro: "Retirer les refus règle un problème. Pas tous.",
    knowledge:
      "Les connaissances. Le modèle sait ce que contenaient ses données d'entraînement. Retirer un refus n'ajoute pas les faits qu'il n'a jamais vus.",
    slant:
      "L'orientation. L'ablitération retire les refus, pas les penchants des données d'entraînement. Si vous voulez un modèle qui contredit le courant dominant exprès : {{ownModel}} est entraîné sur des livres et des documents bannis de l'internet grand public, ce qui en fait un modèle aux opinions politiques à contre-courant.",
    mistakes:
      "Les erreurs. Un modèle non censuré se trompe aussi souvent que l'original. Vérifiez ce qui compte.",
    callout:
      "Les modèles non censurés se débloquent après une confirmation unique de majorité. Ce que vous faites des réponses vous regarde.",
  },
  faq: {
    title: "FAQ",
    censored: {
      q: "DeepSeek est-il censuré ?",
      a: "Oui, sur deux couches. L'appli de DeepSeek modère les réponses sur les sujets sensibles en Chine, et le modèle lui-même a appris à esquiver ou refuser certaines demandes. Les autres hébergeurs retirent la première couche. Seule une version non censurée retire la seconde.",
    },
    exists: {
      q: "Existe-t-il un DeepSeek non censuré ?",
      a: "Oui. {{appName}} fait tourner {{count}} versions non censurées de DeepSeek, à commencer par {{buildName}}. Elles gardent les compétences et la fenêtre de contexte de DeepSeek, sans les esquives.",
    },
    local: {
      q: "Puis-je faire tourner DeepSeek non censuré en local ?",
      a: "Seulement avec du matériel sérieux. Les modèles complets demandent bien plus de mémoire qu'un PC de jeu. Les petits téléchargements DeepSeek sont surtout des distillations sur d'autres bases. Les versions hébergées évitent la question du matériel.",
    },
    china: {
      q: "DeepSeek non censuré répond-il aux questions sur la Chine ?",
      a: "Les esquives apprises sur ces sujets sont exactement le genre de refus que l'ablitération retire. La qualité de la réponse dépend toujours de ce que le modèle a appris. Posez la même question à {{stockName}} et à une version non censurée, puis comparez.",
    },
    api: {
      q: "Puis-je utiliser DeepSeek non censuré via une API ?",
      a: "Oui. Les mêmes versions tournent sur des endpoints compatibles OpenAI et Anthropic. Votre premier achat débloque les clés API, les formules démarrent à {{apiSubPrice}} par mois.",
    },
    free: {
      q: "Puis-je l'essayer gratuitement ?",
      a: "Oui. {{guestCredits}} crédits gratuits par mois sans compte, {{freeCredits}} avec un compte gratuit, {{maxCredits}} avec la newsletter. De quoi envoyer de nombreux messages aux versions les moins chères.",
    },
    directoryLink: "Tous les modèles ablitérés, avec contexte et prix",
    bestLink: "Le meilleur LLM non censuré, choisi par tâche",
    refusalLink: "Refusal Index : qui répond, qui refuse",
  },
  cta: {
    title: "Le cerveau de DeepSeek. Sans les esquives.",
    subtitle:
      "{{guestCredits}} crédits gratuits par mois, sans compte. Commencez avec {{buildName}}.",
    start: "Discuter avec DeepSeek non censuré",
    models: "Comparer tous les modèles",
  },
};
