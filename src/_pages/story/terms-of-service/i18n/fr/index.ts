import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Conditions d'utilisation : {{appName}}",
    category: "Juridique",
    description:
      "Conditions d'utilisation de {{appName}} : abonnements, packs de crédits sans expiration, droit de rétractation de 14 jours et droit applicable.",
    imageAlt: "Conditions d'utilisation",
    keywords:
      "conditions d'utilisation, conditions générales, contrat d'utilisation, conditions {{appName}}",
    ogTitle: "Conditions d'utilisation : {{appName}}",
    ogDescription:
      "Conditions d'utilisation de {{appName}} : abonnements, packs de crédits sans expiration, droit de rétractation de 14 jours et droit applicable.",
    twitterTitle: "Conditions d'utilisation : {{appName}}",
    twitterDescription:
      "Conditions d'utilisation de {{appName}} : abonnements, packs de crédits sans expiration, droit de rétractation de 14 jours et droit applicable.",
  },
  printAriaLabel: "Imprimer les conditions d'utilisation",
  onThisPage: "Sur cette page",
  printButton: "Imprimer",
  title: "Conditions d'utilisation",
  lastUpdated: "Dernière mise à jour : 8 décembre 2026",
  bindingVersionNotice:
    "Cette traduction est fournie à titre informatif. Seule la version allemande de ce document fait foi.",
  introduction:
    "Les présentes conditions régissent l’utilisation de la plateforme de chat IA {{appName}}, proposée par {{operator}}, en Allemagne.",
  sections: {
    agreement: {
      title: "Acceptation des conditions",
      content:
        "En créant un compte, vous acceptez les présentes conditions. Si vous utilisez {{appName}} sans compte, le lien vers les conditions figure à côté du champ de saisie du chat. En envoyant un message, vous acceptez ces conditions.",
    },
    description: {
      title: "Description du service",
      content:
        "{{appName}} donne accès à des modèles de chat IA non censurés provenant de divers fournisseurs. Nous proposons des formules gratuites et payantes, avec des fonctionnalités et des limites d'utilisation différentes. Les modèles d'IA peuvent donner des réponses fausses ou incomplètes. Vérifiez vous-même les informations importantes avant de vous y fier.",
    },
    age: {
      title: "Âge minimum et mineurs",
      content:
        "Vous devez avoir au moins 13 ans pour utiliser {{appName}}. Les modèles non censurés, y compris les modèles ablitérés, ainsi que les contenus destinés aux adultes sont réservés aux personnes majeures (18 ans et plus). Avant d'utiliser un modèle non censuré pour la première fois, vous confirmez une seule fois que vous avez au moins 18 ans. Si vous êtes plus jeune, vous ne devez pas donner cette confirmation ni demander de contenus destinés aux adultes.",
      minors:
        "Si vous avez moins de 18 ans, vous ne pouvez conclure de contrat payant (abonnements et packs de crédits) qu'avec l'accord de vos parents ou d'un autre représentant légal (§§ 106 et suivants du Code civil allemand, BGB). Si vous avez moins de 16 ans, le consentement que vous donnez au traitement de vos données, par exemple pour la newsletter, n'est valable que s'il est donné ou autorisé par le titulaire de l'autorité parentale (article 8 du RGPD). Les détails figurent dans la politique de confidentialité.",
    },
    subscriptions: {
      title: "Abonnements et facturation",
      plans: {
        title: "Formules d'abonnement",
        content:
          "Nous proposons des abonnements à plusieurs niveaux et des packs de crédits. Les packs de crédits n'expirent jamais, même après la fin de l'abonnement.",
      },
      billing: {
        title: "Facturation",
        content:
          "Les abonnements sont facturés au mois ou à l'année ; les formules annuelles reçoivent leurs crédits mensuels chaque mois. Les packs de crédits sont des recharges uniques réservées aux abonnés actifs et n'expirent jamais. Les nouveaux paiements par carte passent par Whop, les paiements en cryptomonnaies par NOWPayments. Les abonnements souscrits auparavant via Stripe continuent d'être facturés par Stripe jusqu'à leur fin ou jusqu'à leur transfert vers Whop.",
      },
      cancellation: {
        title: "Résiliation",
        content:
          "Vous pouvez résilier votre abonnement à tout moment. La résiliation prend effet à la fin de la période de facturation en cours. Les packs de crédits ne sont pas remboursables, sauf si le droit légal de rétractation s'applique (voir la section Droit de rétractation des consommateurs). Les droits légaux en cas de défaut restent applicables. Pour les professionnels, la rubrique sur la responsabilité et les recours pour défauts dans les contrats avec les professionnels s’applique également.",
      },
    },
    withdrawal: {
      title: "Droit de rétractation des consommateurs",
      intro:
        "Si vous êtes un consommateur (article 13 du Code civil allemand, BGB), vous disposez d'un droit légal de rétractation pour les contrats portant sur des packs de crédits et des abonnements que vous concluez avec nous via {{appName}}, dans les conditions prévues par les informations sur la rétractation ci-dessous.",
      notice: {
        title: "Informations sur le droit de rétractation",
        right:
          "Vous avez le droit de vous rétracter du présent contrat sans donner de motif dans un délai de quatorze jours. Le délai de rétractation est de quatorze jours à compter du jour de la conclusion du contrat.",
        exercise:
          "Pour exercer le droit de rétractation, vous devez nous notifier ({{operator}}, {{address}}, e-mail : {{email}}) votre décision de vous rétracter du présent contrat au moyen d'une déclaration dénuée d'ambiguïté (par exemple, une lettre envoyée par la poste ou un e-mail). Vous pouvez utiliser le modèle de formulaire de rétractation ci-dessous, mais ce n'est pas obligatoire. Un simple e-mail suffit.",
        deadline:
          "Pour que le délai de rétractation soit respecté, il suffit que vous transmettiez votre communication relative à l'exercice du droit de rétractation avant l'expiration du délai de rétractation.",
      },
      effects: {
        title: "Effets de la rétractation",
        refund:
          "En cas de rétractation de votre part du présent contrat, nous vous rembourserons tous les paiements reçus de vous, sans retard excessif et au plus tard quatorze jours à compter du jour où nous avons reçu la notification de votre rétractation du présent contrat. Nous procéderons au remboursement en utilisant le même moyen de paiement que celui que vous avez utilisé pour la transaction initiale, sauf accord exprès contraire avec vous ; en aucun cas ce remboursement n'occasionnera de frais pour vous.",
        compensation:
          "Si vous avez demandé que la prestation de services commence pendant le délai de rétractation, vous devez nous payer un montant raisonnable correspondant à la part des services déjà fournis jusqu'au moment où vous nous informez de l'exercice du droit de rétractation pour ce contrat, par rapport à l'ensemble des services prévus par le contrat.",
        end: "Fin des informations sur le droit de rétractation",
      },
      expiry: {
        title: "Remarques sur l'expiration anticipée du droit de rétractation",
        digitalContent:
          "Pour un contrat de fourniture de contenu numérique non fourni sur un support matériel, le droit de rétractation expire en vertu de l'article 356, paragraphe 5, du BGB lorsque nous avons commencé l'exécution du contrat après que vous avez expressément consenti à ce que nous commencions l'exécution avant l'expiration du délai de rétractation, que vous avez confirmé avoir pris connaissance du fait que votre consentement entraîne la perte de votre droit de rétractation dès le début de l'exécution, et que nous vous avons remis une confirmation du contrat.",
        services:
          "Pour un contrat de prestation de services, le droit de rétractation expire en vertu de l'article 356, paragraphe 4, du BGB lorsque nous avons pleinement exécuté le service et n'en avons commencé l'exécution qu'après que vous y avez expressément consenti et avez confirmé en même temps avoir pris connaissance du fait que votre droit de rétractation expire dès que nous avons pleinement exécuté le contrat.",
        credits:
          "Lorsque votre droit de rétractation n'a pas expiré en vertu de ces dispositions, les règles suivantes s'appliquent aux crédits : nous remboursons intégralement le prix correspondant aux crédits non utilisés issus du contrat rétracté, et ces crédits sont retirés de votre compte lors de la rétractation. Pour les crédits déjà utilisés, nous facturons, dans la mesure permise par la loi, un montant proportionnel calculé selon le rapport entre les crédits utilisés et les crédits acquis au titre du contrat. La rétractation d'un abonnement met également fin à l'abonnement.",
      },
      form: {
        title: "Modèle de formulaire de rétractation",
        intro:
          "(Veuillez compléter et renvoyer le présent formulaire uniquement si vous souhaitez vous rétracter du contrat.)",
        recipient:
          "À l'attention de {{operator}}, {{address}}, e-mail : {{email}}",
        statement:
          "Je/Nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation du contrat portant sur la fourniture du contenu numérique (*)/la prestation de services (*) ci-dessous :",
        orderedOn: "Commandé le (*)/reçu le (*)",
        name: "Nom du (des) consommateur(s)",
        address: "Adresse du (des) consommateur(s)",
        signature:
          "Signature du (des) consommateur(s) (uniquement en cas de notification du présent formulaire sur papier)",
        date: "Date",
        footnote: "(*) Rayez la mention inutile.",
        accountHint:
          "Pour que nous puissions identifier rapidement votre achat, indiquez l'adresse e-mail de votre compte. Ce n'est pas une condition de validité de la rétractation.",
      },
    },
    userAccounts: {
      title: "Comptes utilisateur",
      creation: {
        title: "Création de compte",
        content:
          "Vous devez fournir des informations exactes lors de la création d'un compte. Vous êtes responsable de la sécurité de vos identifiants de connexion.",
      },
      responsibilities: {
        title: "Obligations de l'utilisateur",
        content:
          "Vous êtes responsable de l'activité effectuée depuis votre compte lorsqu'elle vous est imputable, par exemple parce que vous avez communiqué vos identifiants ou ne les avez pas conservés en sécurité. Vous ne devez pas partager votre compte avec d'autres personnes ni utiliser le service à des fins illégales.",
      },
    },
    userContent: {
      title: "Contenu de l'utilisateur",
      ownership: {
        title: "Propriété du contenu",
        content:
          "Vous conservez tous les droits sur vos conversations et vos données. Nous ne revendiquons aucun droit de propriété sur votre contenu. Vos dossiers privés ne sont accessibles qu'à vous.",
      },
      guidelines: {
        title: "Règles relatives au contenu",
        intro:
          "Bien que nous offrions un accès non censuré à l'IA, vous ne devez pas utiliser le service pour :",
        items: {
          item1: "Vous livrer à des activités illégales",
          item2: "Harceler, menacer ou nuire à autrui",
          item3: "Porter atteinte à des droits de propriété intellectuelle",
          item4: "Tenter de pirater ou de compromettre la plateforme",
        },
      },
    },
    illegalUse: {
      title: "Usages illicites et personnes réelles",
      stance:
        "Nous n'ajoutons aucun filtre de contenu ni aucune couche de refus de notre part. Vous décidez de ce que vous demandez, lisez et créez, dans le respect des règles d'âge de la section Âge minimum et mineurs. Les contenus choquants, provocateurs ou controversés mais licites sont autorisés. Vous êtes responsable de ce que vous générez et de l'usage que vous en faites, en particulier lorsque vous le publiez.",
      intro:
        "Certains usages sont illicites, quel que soit le comportement d'un modèle. Ils sont interdits sur {{appName}} :",
      items: {
        csam: "Toute représentation sexuelle de mineurs, sous quelque forme que ce soit, y compris dessinée, fictive ou générée par l'IA.",
        intimate:
          "Les images, vidéos ou enregistrements audio intimes ou sexuels d'une personne réelle et identifiable sans son consentement, y compris les deepfakes.",
        deepfakes:
          "Les deepfakes ou clones vocaux de personnes réelles présentés comme authentiques afin de tromper, diffamer, harceler ou faire chanter.",
        impersonation:
          "L'usurpation de l'identité de personnes réelles, d'entreprises ou d'autorités pour commettre une fraude, du phishing ou toute autre tromperie.",
        otherLaw:
          "Tout autre usage contraire à la loi qui vous est applicable ou qui nous est applicable, par exemple la provocation à la violence.",
      },
      labelling:
        "Si vous publiez des images, vidéos ou enregistrements audio réalistes générés ou modifiés par l'IA représentant des personnes, des lieux ou des événements réels, signalez-les comme générés par l'IA lorsque la loi l'exige (par exemple en vertu de l'article 50 du règlement européen sur l'IA).",
      enforcement:
        "Si nous avons connaissance d'un tel usage, nous pouvons supprimer le contenu et fermer le compte sans préavis. Lorsque la loi l'exige, en particulier pour les contenus pédopornographiques, nous le signalons aux autorités.",
    },
    aiOutput: {
      title: "Contenus générés par l'IA",
      ownership:
        "Nous ne revendiquons aucun droit de propriété sur les textes, images, vidéos, sons ou autres contenus que vous générez sur {{appName}}. Les droits qui existent sur ces contenus vous appartiennent.",
      licenses:
        "Les contenus sont produits par des modèles tiers. En plus des présentes conditions, la licence de chaque modèle et les conditions de son fournisseur s'appliquent. Certains modèles n'autorisent qu'un usage non commercial ou limitent certains usages. Nous signalons ces modèles dans l'application.",
      copyright:
        "Les contenus générés par l'IA peuvent ne pas être protégés par le droit d'auteur et peuvent ressembler à des œuvres existantes ou à des contenus générés pour d'autres utilisateurs. Il vous appartient de vérifier la licence du modèle utilisé avant d'en exploiter les contenus, en particulier à des fins commerciales.",
    },
    providerPolicies: {
      title: "Règles des fournisseurs de modèles",
      compliance:
        "Lorsque vous utilisez des modèles tiers, dans le chat ou via l'API, vous devez aussi respecter les règles d'utilisation du fournisseur du modèle (par exemple Anthropic, OpenAI ou Google).",
      training:
        "Il est interdit d'utiliser les contenus générés pour développer ou entraîner des modèles concurrents de ces fournisseurs.",
    },
    intellectualProperty: {
      title: "Propriété intellectuelle",
      content:
        "La plateforme {{appName}}, y compris son design, ses fonctionnalités et son code, est protégée par le droit de la propriété intellectuelle. Vous ne pouvez pas copier, modifier ni distribuer notre plateforme sans autorisation.",
    },
    limitation: {
      title: "Limitation de responsabilité",
      content:
        "Nous sommes responsables sans limitation en cas de faute intentionnelle et de négligence grave, d'atteinte à la vie, à l'intégrité physique ou à la santé, en vertu de la loi allemande sur la responsabilité du fait des produits (Produkthaftungsgesetz), en cas de dissimulation dolosive d’un défaut et lorsque nous avons accordé une garantie. En cas de négligence légère, nous ne sommes responsables qu'en cas de manquement à une obligation contractuelle essentielle. Il s'agit des obligations dont l'exécution conditionne la bonne exécution du contrat et au respect desquelles vous pouvez normalement vous fier. Dans ce cas, notre responsabilité est limitée au dommage prévisible lors de la conclusion du contrat et typique de ce type de contrat. Pour le reste, notre responsabilité pour négligence légère est exclue. Ces règles s'appliquent également à nos représentants légaux et aux personnes auxquelles nous faisons appel pour exécuter le contrat. Les droits légaux en cas de défaut restent applicables. Pour les professionnels, le paragraphe suivant s’applique également.",
      businessTitle:
        "Responsabilité et recours pour défauts dans les contrats avec les professionnels",
      businessLiability:
        "Les règles de responsabilité ci-dessus s’appliquent aussi aux professionnels au sens de l’article 14 du Code civil allemand (BGB). En cas de faute légère, nous sommes responsables seulement si nous manquons à une obligation contractuelle essentielle et dans la limite du préjudice normalement lié au contrat et prévisible à sa conclusion. Les cas de responsabilité illimitée exposés ci-dessus continuent de s’appliquer.",
      businessWarranty:
        "Les actions des professionnels fondées sur un défaut se prescrivent par un an à compter du point de départ légal de la prescription. Ce délai réduit ne s’applique ni en cas de dissimulation dolosive d’un défaut, ni à une garantie que nous avons accordée, ni aux demandes de dommages-intérêts dans les cas de responsabilité illimitée exposés ci-dessus. Les délais légaux impératifs plus longs restent applicables.",
    },
    indemnification: {
      title: "Garantie contre les réclamations de tiers",
      content:
        "Si un tiers fait valoir une réclamation contre nous parce que vous avez violé de manière fautive les présentes conditions ou la loi applicable, par exemple par des contenus que vous avez publiés, vous nous garantissez contre cette réclamation. Cela inclut les frais raisonnables de notre défense juridique.",
    },
    termination: {
      title: "Résiliation du compte",
      content:
        "Si vous violez les présentes conditions, nous pouvons suspendre temporairement votre compte ou résilier le contrat sans préavis pour motif grave. Pour les manquements moins graves, nous vous adressons d'abord un avertissement. Vous pouvez supprimer votre compte à tout moment dans les paramètres. Vos droits légaux ne sont pas affectés.",
    },
    changes: {
      title: "Modification des conditions",
      content:
        "Nous pouvons modifier les présentes conditions d'utilisation pour l'avenir. Les modifications ne s'appliquent aux contrats que vous avez déjà conclus avec nous que si vous les acceptez. Jusque-là, ces contrats restent régis par les conditions précédentes.",
    },
    governingLaw: {
      title: "Droit applicable",
      content:
        "Les présentes conditions d'utilisation sont régies par le droit de la République fédérale d'Allemagne. Si vous êtes un consommateur, ce choix de loi ne vous prive pas de la protection que vous assurent les dispositions impératives du droit du pays dans lequel vous avez votre résidence habituelle. Si vous êtes commerçant (Kaufmann au sens du Code de commerce allemand, HGB), personne morale de droit public ou établissement public doté d'un patrimoine distinct (Sondervermögen), le tribunal compétent pour tout litige découlant des présentes conditions est celui du siège de l'exploitant à Simbach am Inn, Allemagne. Dans tous les autres cas, la compétence juridictionnelle légale s'applique.",
    },
  },
  post: {
    title: "Conditions d'utilisation",
    description: "Endpoint des conditions d'utilisation",
    form: {
      title: "Configuration des conditions d'utilisation",
      description: "Configurer les paramètres des conditions d'utilisation",
    },
    response: {
      title: "Réponse",
      description: "Données de réponse des conditions d'utilisation",
    },
    errors: {
      unauthorized: {
        title: "Non autorisé",
        description: "Authentification requise",
      },
      validation: {
        title: "Erreur de validation",
        description: "Paramètres de requête invalides",
      },
      server: {
        title: "Erreur serveur",
        description: "Une erreur interne du serveur s'est produite",
      },
      unknown: {
        title: "Erreur inconnue",
        description: "Une erreur inconnue s'est produite",
      },
      network: {
        title: "Erreur réseau",
        description: "Une erreur réseau s'est produite",
      },
      forbidden: {
        title: "Accès interdit",
        description: "Accès refusé",
      },
      notFound: {
        title: "Introuvable",
        description: "Ressource introuvable",
      },
      conflict: {
        title: "Conflit",
        description: "Un conflit de données s'est produit",
      },
    },
    success: {
      title: "Succès",
      description: "Opération réussie",
    },
  },
};
