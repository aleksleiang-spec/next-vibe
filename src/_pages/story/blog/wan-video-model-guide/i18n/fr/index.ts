import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Wan 3.0 : entrées, coûts et limites | {{appName}}",
    description:
      "Wan 3.0 sur {{appName}} : du storyboard au clip, les entrées qui marchent, le coût à la seconde et au clip, et pourquoi le filtre dépend du fournisseur.",
    category: "Guide de modèle",
    imageAlt: "{{appName}} : guide du modèle vidéo Wan 3.0",
    keywords:
      "Wan 3.0, Wan 3.0 non censuré, Wan 3 uncensored, Wan vidéo, Alibaba Wan 3.0, Wan 3.0 image vers vidéo, Wan 3.0 prix, Wan 3.0 durée, Wan 3.0 première et dernière image, storyboard vers vidéo IA, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide de modèle",
    readTime: "8 min de lecture",
    title: "Wan 3.0 : du storyboard à la vidéo",
    subtitle:
      "Le modèle vidéo d'Alibaba sur un seul solde : ce qu'il accepte en entrée, ce que coûte un clip, et pourquoi la question du filtre dépend de qui le fait tourner.",
  },
  intro: {
    lead: "Wan 3.0 est le modèle vidéo d'Alibaba. Sur {{appName}}, il passe par {{provider}} dans notre niveau ouvert : du texte ou une image de départ en entrée, {{minSeconds}} à {{maxSeconds}} secondes en sortie, {{resolutions}}, avec son propre son. À partir de {{lowRate}} crédits la seconde.",
    p2: "Réponse nette à la recherche qui amène ici la plupart des gens : Wan 3.0 n'est pas non censuré sur {{appName}}. Le même modèle est servi par différents fournisseurs selon des règles différentes. Ci-dessous : ces règles, un storyboard sage transformé en clips étape par étape, chaque entrée, les vrais coûts et les limites.",
    unavailable:
      "Wan 3.0 n'est pas disponible sur cette instance pour le moment. Les faits sur les règles des fournisseurs restent valables ; les prix ne s'affichent que pour les modèles disponibles.",
  },
  policy: {
    title: "Wan 3.0 est-il non censuré ? Tout dépend du fournisseur",
    intro:
      "Les poids d'un modèle sont une chose. Les règles du service qui les fait tourner en sont une autre. Vérifié le 3 décembre 2026 :",
    ours: "Sur {{appName}} : Wan 3.0 passe par {{provider}} et se trouve dans notre niveau ouvert. Nous n'ajoutons aucune censure, mais la modération du fournisseur s'applique. Un travail refusé ne vous coûte rien.",
    openrouter:
      "OpenRouter : ses conditions exigent de respecter les conditions du modèle et du fournisseur utilisés, et l'autorisent à contrôler les entrées. Pour Wan 3.0, OpenRouter indique Alibaba comme fournisseur.",
    venice:
      "Venice.ai : sa liste publique de modèles marque ses propres variantes de Wan 3.0 comme non censurées. {{appName}} ne fait pas passer Wan 3.0 par Venice aujourd'hui, ce marquage ne s'applique donc pas ici.",
    takeaway:
      "« Wan 3.0 non censuré » est donc une propriété du service, pas du nom du modèle. Vérifiez qui exécute réellement votre travail.",
    uncensoredHere:
      "Besoin de résultats non censurés sur {{appName}} aujourd'hui ? Utilisez les modèles d'image non censurés (Lustify v8, Chroma) et les modèles de chat non censurés. La vidéo explicite n'est pas proposée.",
    lustifyLink: "Guide Lustify v8 : images photoréalistes non censurées",
  },
  inputs: {
    title: "Entrées et réglages, un par un",
    intro:
      "Ce que le générateur vidéo transmet à Wan 3.0 sur cette route. Dans le chat, l'IA peut transmettre le prompt, le modèle et les images ; durée, résolution et format restent par défaut.",
    colInput: "Entrée",
    colStatus: "Statut",
    colNote: "À savoir",
    status: {
      works: "Actif",
      notAvailable: "Indisponible",
      generatorOnly: "Générateur vidéo uniquement",
      notForwarded: "Non transmis",
      notCovered: "Hors de ce guide",
      alwaysOn: "Toujours actif",
      off: "Désactivé",
    },
    rows: {
      prompt: {
        name: "Prompt texte",
        note: "Jusqu'à 2 000 caractères. Sujet, action, caméra, lumière, son.",
      },
      firstFrame: {
        name: "Image de départ",
        note: "Devient la première image. C'est l'image vers vidéo.",
      },
      lastFrame: {
        name: "Image de fin",
        note: "Fixe la dernière image. Le modèle anime du début à la fin.",
      },
      references: {
        name: "Vidéo ou audio de référence",
        note: "OpenRouter liste des entrées vidéo et audio pour Wan 3.0. Nous ne les avons pas vérifiées sur cette route, ce guide ne s'appuie donc pas dessus.",
      },
      negative: {
        name: "Prompt négatif",
        note: "Le champ existe dans le générateur vidéo, mais n'est pas transmis sur cette route. Formulez plutôt ce que vous voulez voir.",
      },
      duration: {
        name: "Durée",
        note: "{{minSeconds}} à {{maxSeconds}} secondes. Le chat demande {{chatSeconds}} secondes.",
      },
      resolution: {
        name: "Résolution",
        note: "{{resolutions}}. Plus haut coûte plus cher à la seconde.",
      },
      aspect: {
        name: "Format",
        note: "{{aspects}}.",
      },
      audio: {
        name: "Son",
        note: "Sur cette route, chaque clip reçoit un son généré en même temps que l'image.",
      },
    },
  },
  workflow: {
    title: "Méthode : un storyboard sage devient trois clips",
    intro:
      "Projet d'exemple : une ouverture en trois plans pour un court métrage sur un gardien de phare. Rien de choquant. La liste de plans ci-dessous est une saisie d'exemple ; nous ne montrons pas de résultat, car chaque essai diffère.",
    storyboardLabel: "Storyboard d'exemple (votre saisie)",
    shots: {
      one: "Plan 1, large : un phare blanc sur une pointe rocheuse au crépuscule, les vagues en contrebas, lent travelling avant, vent et mouettes.",
      two: "Plan 2, serré : des mains burinées frottent une allumette et allument une lampe à huile, lueur chaude et vacillante, le sifflement de la flamme.",
      three:
        "Plan 3, large : le faisceau balaie la mer sombre, caméra fixe, un bourdonnement sourd et le ressac au loin.",
    },
    steps: {
      write: {
        title: "Un plan, un prompt",
        body: "Écrivez chaque plan comme un clip à part : sujet, action, mouvement de caméra, lumière, son. Wan 3.0 produit du son, nommez donc celui que vous voulez.",
      },
      frames: {
        title: "Option : une image de départ par plan",
        body: "Créez une image fixe par plan avec un modèle d'image et joignez-la comme image de départ. La même palette sur chaque image garde les plans cohérents. Ajoutez une image de fin quand la dernière image doit tomber pile.",
      },
      draft: {
        title: "Esquissez à bas coût",
        body: "Lancez d'abord les trois plans en {{lowRes}} et {{draftSeconds}} secondes. Le lot coûte {{draftTotal}} crédits ({{draftTotalPrice}}). Corrigez les prompts ici, pas au rendu final.",
      },
      final: {
        title: "Rendez les bons",
        body: "Relancez les prompts validés dans le générateur vidéo en {{finalRes}} et {{finalSeconds}} secondes : {{finalTotal}} crédits ({{finalTotalPrice}}) pour trois plans.",
      },
      edit: {
        title: "Montez dans votre logiciel",
        body: "Téléchargez les clips et montez-les dans n'importe quel logiciel de montage. {{appName}} n'assemble pas les clips.",
      },
    },
    generatorLink: "Ouvrir le générateur vidéo avec Wan 3.0",
  },
  cost: {
    title: "Ce que coûte Wan 3.0 ici",
    intro:
      "Crédits par seconde fois secondes. Les tarifs ci-dessous incluent notre marge de {{markup}} %. 1 crédit = {{creditValue}}.",
    colResolution: "Résolution",
    colRate: "Crédits par seconde",
    colChat: "Clip de {{chatSeconds}} s",
    colLong: "Clip de {{maxSeconds}} s",
    defaultResolution: "Défaut du fournisseur",
    reported:
      "Wan 3.0 passe par OpenRouter, qui communique le coût réel du fournisseur pour chaque travail. Nous facturons ce coût plus notre marge : le montant final peut donc être inférieur ou supérieur à ces tarifs.",
    failed:
      "Les crédits ne sont débités qu'une fois le clip livré. Travail échoué, prompt refusé, délai dépassé : rien n'est facturé.",
    plans:
      "Abonnements dès {{subPrice}} par mois. Les packs de crédits rechargent tout abonnement.",
    pricingLink: "Voir les abonnements et packs de crédits",
  },
  decide: {
    title: "Wan 3.0 ou un autre modèle vidéo ?",
    intro:
      "Choisissez selon les caractéristiques dont vous avez besoin, pas selon le buzz.",
    use: "Prenez Wan 3.0 pour des plans longs jusqu'à {{maxSeconds}} secondes, une image de départ et de fin, le son dans la même passe et {{highRes}} au maximum.",
    compare:
      "Vous hésitez avec Seedance 2.5 ? Le face-à-face les met côte à côte avec les mêmes travaux chiffrés.",
    compareLink: "Seedance ou Wan : le guide pour choisir",
    allLink: "Tous les modèles vidéo comparés, avec les prix",
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "À connaître avant de dépenser.",
    filter:
      "Niveau ouvert : nous n'ajoutons aucune censure, mais la modération du fournisseur s'applique. Le contenu explicite peut être refusé en amont.",
    chat: "Dans le chat, durée, résolution et format restent par défaut. Le générateur vidéo donne le contrôle complet.",
    time: "Un clip prend d'environ une minute à plusieurs minutes.",
    references:
      "Seules l'image de départ et l'image de fin sont couvertes ici. Les autres entrées de référence listées par les fournisseurs ne sont pas vérifiées sur cette route.",
    legacy:
      "Les anciennes versions de Wan ({{legacyNames}}) sont marquées comme obsolètes et exclues de ce guide.",
    stitch:
      "Un clip par requête. Les films en plusieurs plans, c'est vous qui les montez.",
    callout:
      "Non censuré, c'est notre promesse pour le chat et pour les modèles d'image dédiés non censurés. La vidéo sur {{appName}} tourne sur des modèles de grands labos, avec les filtres de leurs fournisseurs.",
  },
  faq: {
    title: "FAQ",
    uncensored: {
      q: "Wan 3.0 est-il non censuré ?",
      a: "Pas sur {{appName}}. Ici, il passe par {{provider}} dans notre niveau ouvert, avec la modération du fournisseur. Venice.ai marque ses propres variantes de Wan 3.0 comme non censurées, mais {{appName}} n'utilise pas cette route. Pour des résultats non censurés, utilisez ici les modèles d'image et de chat non censurés.",
    },
    length: {
      q: "Quelle durée peut avoir un clip Wan 3.0 ?",
      a: "{{minSeconds}} à {{maxSeconds}} secondes par clip sur cette route. Une demande depuis le chat vise {{chatSeconds}} secondes ; réglez une durée plus longue dans le générateur vidéo.",
    },
    cost: {
      q: "Combien coûte Wan 3.0 ?",
      a: "De {{lowRate}} crédits la seconde en {{lowRes}} à {{highRate}} en {{highRes}}, marge comprise. Un clip de {{chatSeconds}} secondes en {{lowRes}} coûte {{chatLowCredits}} crédits ({{chatLowPrice}}).",
    },
    image: {
      q: "Wan 3.0 peut-il animer mon image ?",
      a: "Oui. Joignez l'image dans un chat ou définissez-la comme image de départ dans le générateur vidéo. Une seconde image comme image de fin fixe la conclusion.",
    },
    audio: {
      q: "Wan 3.0 produit-il du son ?",
      a: "Oui. Cette route génère un son propre pour chaque clip. Décrivez le son dans le prompt.",
    },
    negative: {
      q: "Le prompt négatif fonctionne-t-il avec Wan 3.0 ?",
      a: "Pas sur cette route : le champ n'est pas transmis. Décrivez plutôt ce que vous voulez voir.",
    },
    older: {
      q: "Qu'est devenu Wan 2.x ?",
      a: "Les anciennes versions de Wan sont marquées comme obsolètes sur {{appName}}. Dans l'offre actuelle, Wan 3.0 les remplace.",
    },
    imageLink: "Générateur d'images IA non censuré : modèles et prix en direct",
    faqLink: "FAQ sur l'IA non censurée : des réponses claires",
  },
  sources: {
    title: "Sources",
    intro: "Sources primaires, vérifiées le 3 décembre 2026.",
    items: {
      openrouterModel:
        "OpenRouter, page du modèle Wan 3.0 : fournisseur, entrées, durées, résolutions, prix catalogue.",
      openrouterTerms:
        "Conditions d'utilisation d'OpenRouter : conditions du modèle et du fournisseur applicables, contrôle des entrées.",
      veniceModels:
        "API Venice, liste en direct des modèles vidéo : marquage uncensored sur ses propres variantes de Wan 3.0.",
      registry:
        "Notre registre de modèles vidéo (open source) : route, niveau, durées, tarifs, son.",
    },
  },
  cta: {
    title: "D'abord le storyboard. Ensuite le rendu.",
    subtitle:
      "Wan 3.0 est déjà sélectionné dans le générateur vidéo. Esquisse en {{lowRes}}, version finale en {{highRes}}.",
    generate: "Ouvrir Wan 3.0",
    compare: "Seedance ou Wan",
  },
};
