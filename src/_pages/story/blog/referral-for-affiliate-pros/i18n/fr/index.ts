import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Affiliation IA : ce qui change avec les abonnements",
    description:
      "Affiliés aguerris : pourquoi recommander des abonnements IA rapporte plus sur la durée que la plupart des programmes d'affiliation classiques.",
    category: "Programme d'affiliation",
    imageAlt:
      "Un graphique montrant la croissance des revenus récurrents dans le temps",
    keywords:
      "marketing d'affiliation IA, commission récurrente, programme d'affiliation SaaS, parrainage unbottled ai",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Pour les pros de l'affiliation",
    readTime: "6 min de lecture",
    title: "Je suis affilié. Qu'est-ce qui change avec les abonnements IA ?",
    subtitle:
      "Vous savez comment fonctionne l'affiliation. Voici pourquoi ce programme-ci mérite votre attention.",
  },
  recurringMath: {
    title: "Le calcul des revenus récurrents",
    p1: "La plupart des programmes d'affiliation paient une seule fois. E-commerce : une commission par vente. Essai logiciel : un forfait au passage payant. {{appName}} verse 10 % de chaque paiement d'abonnement, chaque mois, pour toujours. Le calcul n'a plus rien à voir.",
    p2: "La base, c'est la formule Starter à {{planPrice}}/mois. À {{directPct}}, cela fait {{planEarn}}/mois par filleul. Mais voici ce qui fait bouger le chiffre :",
    powerUserTitle: "Le multiplicateur des gros utilisateurs",
    powerUserBody:
      "Les développeurs et les gros consommateurs d'IA font tourner des agents, l'API et la génération d'images ou de vidéos en plus de la formule, et achètent des packs de crédits au fil de l'eau. Un gros utilisateur à {{powerSpend}}/mois vous rapporte {{powerEarn}}/mois, en récurrent. Soit {{powerVsPlan}} filleuls sur la formule de base en un seul.",
    floorTitle: "Le revenu par utilisateur grandit avec la plateforme",
    floorBody:
      "Chaque fois que {{appName}} ajoute des modèles, des capacités ou des modes de génération, les abonnés existants dépensent davantage. Les filleuls d'il y a six mois valent plus aujourd'hui qu'au moment où vous les avez apportés, sans le moindre effort supplémentaire.",
    tableHeaderProfile: "Profil utilisateur",
    tableHeaderSpend: "Dépense mensuelle",
    tableHeaderYouEarn: "Vous gagnez/mois",
    row1Profile: "Abonné Starter",
    row1Spend: "{{planPrice}}",
    row1Earn: "{{planEarn}}",
    row2Profile: "Starter + 1 pack de crédits",
    row2Spend: "{{plusPackSpend}}",
    row2Earn: "{{plusPackEarn}}",
    row3Profile: "Utilisateur intensif : Starter + {{heavyPacks}} packs",
    row3Spend: "{{heavySpend}}",
    row3Earn: "{{heavyEarn}}",
    row4Profile: "Gros utilisateur : Starter + {{powerPacks}} packs",
    row4Spend: "{{powerSpend}}",
    row4Earn: "{{powerEarn}}",
  },
  structure: {
    title: "La structure de commission complète",
    p1: "Parrainage direct : 10 % de chaque paiement des personnes que vous parrainez directement. Il vous revient toujours, à vie, quoi qu'il arrive.",
    p2: "Bonus compétence : si quelqu'un s'inscrit via le lien d'un autre membre vers une compétence que vous avez publiée, vous touchez 5 % sur ses paiements, en plus des 10 % de ce membre. Les compétences sont des préréglages d'IA partageables que tout le monde peut créer et publier. Détail essentiel pour les pros de l'affiliation : vous touchez les 5 % en tant qu'auteur de la compétence, même quand c'est quelqu'un d'autre qui partage son lien. Un utilisateur découvre votre compétence dans l'annuaire et la partage : vous êtes quand même crédité. La plateforme suit l'auteur de la compétence, pas celui qui a diffusé le lien. Une attribution passive que vous n'avez pas à gérer.",
    p3: "Chaîne multiniveau : une enveloppe supplémentaire de 10 % est répartie sur jusqu'à 5 niveaux de votre chaîne de parrainage, avec une décroissance géométrique : chaque niveau touche la moitié du niveau supérieur. Les filleuls de vos filleuls vous rapportent environ 5 %, les leurs environ 2,5 %, et ainsi de suite. Versement total maximal, tous bénéficiaires confondus : environ 20 % d'un paiement donné.",
    p4: "Pour être honnête : les bonus de chaîne fondent vite. Les vrais revenus viennent des 10 % directs et des 5 % liés aux compétences. Ne bâtissez pas votre stratégie sur la profondeur multiniveau. Misez sur des filleuls directs de qualité et des compétences publiables.",
  },
  audience: {
    title: "Qui convertit sur cette plateforme",
    intro:
      "La proposition de {{appName}} : une IA non censurée avec {{modelCount}} modèles, un filtrage du contenu contrôlé par l'utilisateur, open source, respectueuse de la vie privée. Cela parle surtout à :",
    group1Title: "Développeurs et profils techniques",
    group1Body:
      "Ils paient déjà plusieurs outils d'IA. Ils veulent moins de restrictions. Revenu par utilisateur élevé, forte rétention, ils parrainent leur entourage. La meilleure cible.",
    group2Title: "Utilisateurs soucieux de leur vie privée",
    group2Body:
      "Les utilisateurs de Signal, les abonnés à un VPN et les adeptes de l’auto-hébergement. Le code ouvert et un historique incognito qui reste dans le navigateur les intéressent. Ils se méfient des plateformes fermées.",
    group3Title: "Créateurs de contenu",
    group3Body:
      "Auteurs, YouTubeurs, blogueurs qui utilisent l'IA pour leurs brouillons, leurs recherches, leurs scripts. Les modèles non censurés les servent pour la fiction, les cas limites ou les sujets sensibles.",
    group4Title: "Curieux de l'IA sans bagage technique",
    group4Body:
      "Des gens qui suivent la vague IA mais se perdent dans les options. Une seule plateforme avec tous les grands modèles plus des alternatives non censurées. Les tutoriels convertissent bien ici.",
  },
  promotion: {
    title: "Les angles qui convertissent",
    angle1Title: "« J'ai comparé 10 outils d'IA : voici celui que j'ai gardé »",
    angle1Body:
      "Les comparatifs sont le meilleur levier d'affiliation dans cette catégorie. Mettez en avant la variété des modèles, les prix et le positionnement liberté d'expression face aux outils à modèle unique.",
    angle2Title: "Communautés de développeurs",
    angle2Body:
      "READMEs GitHub, Discords de devs, r/LocalLLaMA, Hacker News. Les profils techniques ont un revenu par utilisateur plus élevé et parrainent naturellement leur communauté. Publiez-y aussi une compétence : vous gagnez quand d'autres la partagent.",
    angle3Title: "Communautés vie privée et auto-hébergement",
    angle3Body:
      "r/selfhosted, forums vie privée, Mastodon. Le code open source et l'option d'auto-hébergement font mouche. Ces utilisateurs détestent les plateformes fermées.",
    angle4Title: "Tutoriels avec l'outil",
    angle4Body:
      "« Comment utiliser l'IA pour X » avec {{appName}} comme outil. Assistant de code, écriture, recherche : les cas d'usage précis convertissent mieux que les avis génériques sur l'IA.",
  },
  payouts: {
    title: "Fonctionnement des versements",
    p1: "Versement minimum : {{minPayout}}. Soit {{payoutPlanMonths}} mois d'abonnés sur Starter, ou environ {{payoutPowerMonths}} mois d'un seul gros utilisateur.",
    p2: "Options : BTC, USDC (traités sous 48 heures après validation) ou crédits sur la plateforme (instantané). Aucun compte bancaire nécessaire.",
    p3: "Suivi : tableau de bord en temps réel avec visiteurs, inscriptions, revenus et gains par code. Créez plusieurs codes pour vos différentes campagnes.",
  },
  close: {
    title: "À ajouter à votre arsenal",
    p1: "Ce n'est pas le programme le plus rémunérateur que vous ferez tourner. Mais des commissions récurrentes dans une catégorie en pleine croissance, avec un segment de gros utilisateurs qui dépense déjà beaucoup et de plus en plus : c'est une autre classe d'actifs que les commissions ponctuelles.",
    p2: "Si votre audience recoupe l'un des profils ci-dessus, cela vaut un code et un post.",
    createCode: "Créer votre code de parrainage",
    joinDiscord: "Rejoindre le Discord",
  },
};
