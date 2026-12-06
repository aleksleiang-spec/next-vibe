import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Politique de confidentialité : {{appName}}",
    category: "Juridique",
    description:
      "Comment {{appName}} protège votre vie privée, gère vos discussions, le mode incognito et détaille chaque fournisseur d'IA et de paiement.",
    imageAlt: "Politique de confidentialité",
    keywords:
      "politique de confidentialité, protection des données, vie privée, confidentialité {{appName}}",
    ogTitle: "Politique de confidentialité : {{appName}}",
    ogDescription:
      "Comment {{appName}} protège votre vie privée, gère vos discussions, le mode incognito et détaille chaque fournisseur d'IA et de paiement.",
    twitterTitle: "Politique de confidentialité : {{appName}}",
    twitterDescription:
      "Comment {{appName}} protège votre vie privée, gère vos discussions, le mode incognito et détaille chaque fournisseur d'IA et de paiement.",
  },
  printAriaLabel: "Imprimer la politique de confidentialité",
  onThisPage: "Sur cette page",
  printButton: "Imprimer",
  title: "Politique de confidentialité",
  lastUpdated: "Dernière mise à jour : 5 décembre 2026",
  bindingVersionNotice:
    "Cette traduction est fournie à titre informatif. Seule la version allemande de ce document fait foi.",
  introduction:
    "Chez {{appName}}, nous prenons votre vie privée au sérieux. La présente politique de confidentialité explique comment nous collectons, utilisons et protégeons vos données personnelles lorsque vous utilisez notre plateforme de chat IA non censurée.",
  sections: {
    informationCollect: {
      title: "Informations que nous collectons",
      description:
        "Nous collectons les informations que vous nous fournissez directement ainsi que des informations recueillies automatiquement lorsque vous utilisez notre service.",
    },
    personalData: {
      title: "Données personnelles",
      description:
        "Nous pouvons collecter les données personnelles suivantes :",
      items: {
        name: "Nom et coordonnées",
        email: "Adresse e-mail",
        phone: "Numéro de téléphone (facultatif)",
        company: "Nom de l'entreprise (facultatif)",
        billing: "Informations de facturation et de paiement",
        payment: "Moyen de paiement et détails des transactions",
        idDocument:
          "Photo d’une pièce d’identité et selfie avec ce document (uniquement si vous choisissez la vérification d’identité pour l’API ; supprimés juste après la décision)",
      },
    },
    socialMediaData: {
      title: "Données des réseaux sociaux",
      description:
        "Si vous connectez des comptes de réseaux sociaux, nous pouvons collecter les informations de profil et les données associées, dans la mesure permise par ces plateformes.",
    },
    derivativeData: {
      title: "Données dérivées",
      description:
        "Nous pouvons produire, à partir de votre utilisation, des données anonymisées et agrégées afin d'améliorer nos services.",
    },
    useOfInformation: {
      title: "Utilisation de vos informations",
      description:
        "Nous utilisons les informations collectées à diverses fins, notamment :",
      items: {
        provide: "Fournir et maintenir nos services de chat IA",
        process: "Traiter vos transactions et gérer votre compte",
        send: "Vous envoyer des mises à jour, des newsletters et des communications marketing",
        respond: "Répondre à vos demandes et assurer le support client",
        monitor:
          "Surveiller et analyser les usages afin d'améliorer notre plateforme",
        personalize:
          "Personnaliser votre expérience et vous proposer des contenus pertinents",
        fraud:
          "Pour prévenir la fraude au paiement et les rétrofacturations, y compris la limite de l’API pour les nouveaux paiements par carte et la vérification d’identité facultative examinée par notre assistante IA",
      },
    },
    hosting: {
      title: "Où vos données sont stockées",
      servers:
        "Votre compte, vos conversations, vos souvenirs, vos fichiers et vos données de paiement sont stockés sur des serveurs virtuels que nous louons à Hostinger dans des centres de données situés en Allemagne. La base de données (PostgreSQL), le stockage de fichiers (MinIO) et le cache (Redis) tournent sur ces serveurs et sont exploités par nous. Nous n'utilisons aucun autre stockage cloud.",
      replica:
        "Une sauvegarde quotidienne est conservée sur du matériel contrôlé par l'exploitant en Allemagne.",
      email:
        "Notre serveur de messagerie tourne sur un serveur virtuel en Suisse. La Commission européenne reconnaît que la Suisse assure un niveau de protection des données adéquat.",
    },
    disclosure: {
      title: "Divulgation des informations",
      description:
        "Nous pouvons divulguer vos informations lorsque la loi l'exige ou pour protéger nos droits et notre sécurité.",
    },
    businessTransfers: {
      title: "Changement d'exploitant",
      description:
        "Si le service est transféré à un nouvel exploitant, vos données peuvent lui être transmises.",
    },
    thirdParty: {
      title: "Services tiers",
      description:
        "Hormis les cas décrits plus haut de communication exigée par la loi ou de changement d’exploitant, nous transmettons des données personnelles aux seuls prestataires ci-dessous, dans la mesure nécessaire à leurs services. Votre compte, vos conversations et vos fichiers sont stockés sur nos propres serveurs en Allemagne.",
      aiNotice:
        "Quand vous discutez ou générez des médias, la requête part chez le fournisseur du modèle choisi. Elle contient ce dont le modèle a besoin pour répondre : votre message, les messages précédents de la conversation, les pièces jointes, les instructions et souvenirs utilisés par l'IA, ainsi que le nom d'affichage de votre profil. Nous n'envoyons ni votre adresse e-mail ni l'identifiant de votre compte. Des intermédiaires comme OpenRouter, NanoGPT et Venice transmettent la requête à l'entreprise qui exploite le modèle, par exemple OpenAI, Anthropic, Google, xAI, DeepSeek ou Mistral. La durée de conservation d'une requête et l'usage qu'un fournisseur peut en faire relèvent de ses propres conditions. Nous n'entraînons aucun modèle d'IA sur vos conversations (voir la section consacrée à l'entraînement de l'IA).",
      transfers:
        "Les transferts à hosttech GmbH en Suisse et à Mojeek Limited au Royaume-Uni reposent sur les décisions d’adéquation de la Commission européenne (art. 45 du RGPD). Stripe Payments Europe, Ltd. est établie en Irlande. Pour les transferts ultérieurs à Stripe, LLC, entité américaine certifiée, Stripe s’appuie sur la décision d’adéquation relative au cadre de protection des données UE-États-Unis, dans la mesure où la certification couvre les données. Google LLC peut recevoir des requêtes d’un intermédiaire d’IA lorsqu’elle exploite le modèle choisi. Google LLC est également certifiée au titre de ce cadre.",
      transferClauses:
        "Les conditions publiques de traitement d’OpenRouter, Inc., de Brave Search API (Brave Software, Inc.) et de Yep (Ahrefs Pte. Ltd.) prévoient les clauses contractuelles types de la Commission européenne pour les transferts vers des pays tiers dans la mesure où ces conditions s’appliquent (art. 46, par. 2, point c du RGPD). Eden AI SAS est établie en France. Son accord de traitement prévoit notamment ces clauses pour les transferts ultérieurs nécessaires hors de l’EEE. Les garanties en cas de transfert ultérieur dépendent du destinataire et du circuit emprunté. Écrivez-nous à {{email}} pour connaître les garanties utilisées ou obtenir une copie des clauses applicables.",
      transferExceptions:
        "NanoGPT LLC indique ne pas proposer de clauses contractuelles types. Les documents publics de Venice.ai, Uncensored AI (uncensored.ai), OpenUncensored, FreedomGPT Inc., Gab AI Inc., ModelsLab, Kagi Inc. et NOWPayments (FD Transfers LLC) ne confirment pas de certification ou de garantie appropriée applicable à nos transferts. Whop, Inc. cite les clauses contractuelles types comme garantie possible. Sa politique de confidentialité ne précise pas si elles s’appliquent à ces paiements. En l’absence de décision d’adéquation et de garanties appropriées, l’art. 49, par. 1, point b du RGPD ne permet qu’à titre exceptionnel un transfert occasionnel nécessaire à l’exécution de votre contrat avec nous ou à des mesures précontractuelles prises à votre demande. Cette dérogation ne couvre pas les transferts réguliers. Aux États-Unis, en Inde et à Saint-Vincent-et-les-Grenadines, les autorités peuvent accéder aux données en vertu du droit local. Vos droits et voies de recours peuvent y être limités.",
      labels: {
        purpose: "Finalité",
        data: "Données transmises",
        privacyPolicy: "Politique de confidentialité",
        training: "Conservation et entraînement",
      },
      groups: {
        hosting: "Hébergement et stockage",
        email: "E-mail",
        payments: "Paiements",
        ai: "Modèles d'IA",
        web: "Recherche web et chargement de pages",
      },
      providers: {
        hostinger: {
          purpose:
            "Nous loue les serveurs virtuels qui font tourner la plateforme. Nous exploitons nous-mêmes la base de données, le stockage de fichiers (MinIO) et le cache (Redis) sur ces serveurs. Aucun service de stockage cloud séparé n'intervient.",
          data: "Tout ce qui est stocké sur la plateforme : données de compte, conversations, souvenirs, fichiers envoyés et générés, historique des paiements.",
          location: "Serveurs en Allemagne, société en Lituanie (UE)",
        },
        hosttech: {
          purpose:
            "Nous loue le serveur virtuel sur lequel nous exploitons notre propre serveur de messagerie (mailcow). Celui-ci envoie les codes d'inscription, reçus et newsletters, et reçoit les e-mails que vous nous écrivez.",
          data: "Adresse e-mail, nom, contenu des e-mails. Pour la vérification d’identité pour l’API, également la photo de votre document et votre selfie jusqu’à la décision.",
          location: "Suisse (décision d'adéquation de l'UE)",
        },
        whop: {
          purpose:
            "Paiements par carte des abonnements et des packs de crédits, et factures correspondantes. Pour la vérification d’identité pour l’API, nous récupérons le nom du titulaire et les données de carte que Whop a enregistrés pour vos paiements.",
          data: "Nom, adresse e-mail, adresse de facturation, données de paiement, montants, l'identifiant de votre compte. Nous ne voyons jamais votre numéro de carte complet.",
          location: "États-Unis",
        },
        stripe: {
          purpose:
            "Paiements par carte des abonnements souscrits via Stripe. Les nouveaux paiements passent actuellement par Whop.",
          data: "Nom, adresse e-mail, adresse de facturation, données de paiement, montants, l'identifiant de votre compte. Nous ne voyons jamais votre numéro de carte complet.",
          location:
            "Stripe Payments Europe, Ltd., Irlande (UE) ; société mère aux États-Unis",
        },
        paypal: {
          purpose:
            "Uniquement si vous avez payé avec PayPal lors du paiement Stripe.",
          data: "Nom, adresse e-mail, données de paiement, montants.",
          location: "PayPal (Europe) S.à r.l. et Cie, S.C.A., Luxembourg (UE)",
        },
        nowpayments: {
          purpose: "Paiements en cryptomonnaies.",
          data: "L'identifiant de votre compte dans le numéro de commande, produit et montant, données de portefeuille et de transaction. Pour les paiements crypto récurrents, aussi votre adresse e-mail.",
          location: "Saint-Vincent-et-les-Grenadines",
        },
        anthropic: {
          purpose:
            "Notre assistante IA Thea fonctionne avec les modèles Claude d’Anthropic. Thea effectue les vérifications d’identité pour l’API et statue sur elles.",
          data: "Lors d’une vérification : photo du document, selfie, données du compte et des paiements par carte, comme décrit dans la section Vérification d’identité pour l’API.",
          location: "États-Unis",
          training:
            "Anthropic déclare ne pas entraîner de modèles d’IA sur les données de son API commerciale et les supprimer après une durée de conservation limitée.",
        },
        openrouter: {
          purpose:
            "Achemine la plupart des modèles de chat (par exemple d'OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral et Qwen) et certains modèles d'image et de vidéo vers l'entreprise qui les exploite.",
          data: "Contenu de la requête IA décrit ci-dessus. L'entreprise qui exploite le modèle reçoit le même contenu.",
          location: "États-Unis",
          training:
            "OpenRouter indique ne pas entraîner de modèles sur les requêtes. L'entreprise qui exploite le modèle peut conserver les requêtes et, pour certains modèles, les utiliser pour l'entraînement selon ses propres conditions. Nous ne limitons pas actuellement l'acheminement aux fournisseurs qui excluent la conservation ou l'entraînement.",
        },
        nanogpt: {
          purpose: "Modèles de chat, d'image et de vidéo, synthèse vocale.",
          data: "Contenu de la requête IA, texte que vous faites lire à voix haute.",
          location: "États-Unis",
          training:
            "NanoGPT indique ne pas entraîner de modèles sur les requêtes et ne conserver par défaut aucun contenu des prompts. Selon NanoGPT, quelques modèles et routes spécialement signalés font exception.",
        },
        venice: {
          purpose: "Modèles de chat, d'image et de vidéo non censurés.",
          data: "Contenu de la requête IA.",
          location: "États-Unis",
          training:
            "Venice indique ne pas conserver le contenu des prompts ni des réponses. Pour certains modèles, elle transmet les requêtes à d'autres fournisseurs, qui peuvent les conserver selon leurs propres conditions.",
        },
        uncensoredAi: {
          purpose: "Modèle de chat UncensoredLM.",
          data: "Contenu de la requête IA.",
          location: "États-Unis",
          training:
            "uncensored.ai indique que vos données ne sont pas utilisées pour entraîner des modèles d'IA. Elle transmet les requêtes à son fournisseur de calcul Parasail AI, qui peut conserver des données temporairement.",
        },
        openuncensored: {
          purpose: "Modèles de chat ablitérés et non censurés.",
          data: "Contenu de la requête IA.",
          location: "États-Unis",
          training:
            "OpenUncensored indique ne pas journaliser le texte des prompts ni des réponses, mais uniquement les métadonnées des requêtes, comme l'heure, le modèle et le nombre de tokens. Sa politique ne traite pas de l'entraînement ; les hébergeurs vers lesquels il achemine les requêtes appliquent leurs propres conditions.",
        },
        freedomgpt: {
          purpose: "Modèles de chat FreedomGPT.",
          data: "Contenu de la requête IA.",
          location: "États-Unis",
          training:
            "La politique de FreedomGPT ne précise pas si les requêtes API sont conservées ou utilisées pour l'entraînement. Elle indique utiliser les données pour améliorer son service.",
        },
        gabAi: {
          purpose: "Modèles de chat Gab AI.",
          data: "Contenu de la requête IA.",
          location: "États-Unis",
          training:
            "Gab AI déclare utiliser les données de conversation pour améliorer ses modèles. Sa politique de confidentialité ne précise aucune durée de conservation des requêtes API.",
        },
        modelslab: {
          purpose: "Modèles d'image, de vidéo et de musique.",
          data: "Votre prompt et les images jointes.",
          location: "Inde",
          training:
            "La politique de ModelsLab ne traite pas de la conservation des requêtes ni de leur utilisation pour l'entraînement.",
        },
        edenAi: {
          purpose:
            "Transcription vocale et synthèse vocale. Transmet l'audio ou le texte au moteur vocal utilisé.",
          data: "Enregistrements vocaux que vous transcrivez, texte que vous faites lire à voix haute.",
          location: "France (UE)",
          training:
            "Eden AI indique que les données des clients ne sont jamais utilisées pour entraîner des modèles d'IA et que le contenu des requêtes n'est pas conservé par défaut. Elle est certifiée ISO/IEC 27001.",
        },
        braveSearch: {
          purpose: "Recherche web quand l'IA cherche sur internet.",
          data: "La requête de recherche rédigée par l'IA. Aucune donnée de compte.",
          location: "États-Unis",
          training:
            "Brave conserve les requêtes de recherche pendant 90 jours au maximum. Sa politique ne traite pas de l'entraînement.",
        },
        mojeekSearch: {
          purpose: "Recherche web quand l'IA cherche sur internet.",
          data: "La requête de recherche rédigée par l'IA. Aucune donnée de compte.",
          location: "Royaume-Uni",
          training:
            "Mojeek indique ne pas utiliser les requêtes API à ses propres fins et les conserver pendant 90 jours au maximum pour corriger des erreurs.",
        },
        yepSearch: {
          purpose: "Recherche web quand l'IA cherche sur internet.",
          data: "La requête de recherche rédigée par l'IA. Aucune donnée de compte.",
          location: "Singapour",
          training:
            "Nous n'avons pas pu vérifier ce que Yep publie sur la conservation des requêtes ; ses propres conditions s'appliquent.",
        },
        kagi: {
          purpose:
            "Recherche web et réponses web courtes quand l'IA cherche sur internet.",
          data: "La requête de recherche rédigée par l'IA. Aucune donnée de compte.",
          location: "États-Unis",
          training:
            "Kagi indique n'enregistrer les requêtes API que temporairement et sans les rattacher à un compte. Sa politique ne traite pas de l'entraînement.",
        },
        scrappey: {
          purpose: "Charge une page web quand l'IA lit un lien.",
          data: "L'adresse de la page. Aucune donnée de compte.",
          location: "UE",
          training:
            "Scrappey traite l'adresse de la page en tant que sous-traitant dans l'UE. Sa politique ne traite pas de l'entraînement.",
        },
      },
    },
    training: {
      title: "Entraînement de l'IA sur vos contenus",
      ours: "Nous n'entraînons ni n'affinons aucun modèle d'IA sur vos conversations, fichiers, enregistrements vocaux ou tout autre contenu, et nous ne vendons ni ne concédons sous licence vos contenus à quiconque à des fins d'entraînement. Vos contenus servent uniquement à répondre à vos demandes.",
      providers:
        "Chaque requête est envoyée au fournisseur du modèle que vous choisissez. Ce que ce fournisseur peut conserver ou utiliser pour l'entraînement relève de ses propres conditions. La liste des prestataires ci-dessus indique, pour chaque fournisseur d'IA et de recherche, ce qu'il publie sur la conservation des requêtes et leur utilisation pour l'entraînement, avec un lien vers sa politique.",
      optOut:
        "Il n'y a rien à refuser de notre côté, car nous n'entraînons aucun modèle. Pour qu'une requête ne parvienne pas à un fournisseur, choisissez un modèle d'un autre fournisseur : le sélecteur de modèles indique qui exploite chaque modèle. N'entrez pas de données que vous ne partageriez pas avec le fournisseur du modèle que vous utilisez.",
    },
    retention: {
      title: "Durées de conservation et suppression",
      description: "Combien de temps nous conservons quoi :",
      items: {
        account:
          "Données de compte, conversations, souvenirs et fichiers : tant que votre compte existe. Vous pouvez supprimer à tout moment des conversations, dossiers et souvenirs individuels.",
        deletion:
          "La suppression du compte dans les paramètres prend effet immédiatement. Votre profil, vos conversations, vos souvenirs, vos adresses, votre abonnement, vos données de parrainage et votre abonnement à la newsletter sont supprimés. Les fichiers que vous avez envoyés ou générés sont supprimés automatiquement dans un délai d'une heure. Les données personnelles figurant dans les enregistrements de visiteur associés et dans les demandes de contact sont effacées. Le registre des crédits est conservé sans aucun lien avec vous. Les factures et les données de paiement sont conservées 8 ans sans lien avec votre compte, comme l'exige le droit fiscal.",
        backups:
          "Sauvegardes : les données supprimées disparaissent de toutes les sauvegardes dans un délai de 35 jours.",
        guestMedia:
          "Médias créés sans compte : supprimés 4 mois après leur création si vous ne créez jamais de compte.",
        leads:
          "Dossiers des visiteurs sans compte (identifiant du navigateur, données de mesure des visites, langue et renseignements fournis si vous avez utilisé le formulaire de contact) : aucun délai de suppression automatique n’a encore été fixé. Écrivez-nous par e-mail pour demander leur suppression.",
        logs: "Journaux d'erreurs, qui peuvent contenir l'identifiant de votre compte : 180 jours. Quand vous supprimez votre compte, votre identifiant y est remplacé par un pseudonyme aléatoire.",
        billing:
          "Factures et données de paiement : conservées par nos prestataires de paiement et dans notre comptabilité pendant la durée imposée par le droit fiscal et commercial. Nous les conservons 8 ans, après la suppression du compte sans aucun lien avec celui-ci.",
        idCheck:
          "Vérification d’identité pour l’API : l’e-mail contenant les images de votre document est supprimé de la boîte de vérification juste après la décision. La décision, ses dates, la preuve de votre consentement et le hachage du fichier sont conservés tant que votre compte existe.",
      },
    },
    legal: {
      title: "Base juridique du traitement",
      description:
        "Nous traitons vos données personnelles sur les bases juridiques suivantes du RGPD :",
      items: {
        contract:
          "Contrat (art. 6, par. 1, point b du RGPD) : votre compte, vos conversations, fichiers et souvenirs, l’utilisation sans compte y compris les crédits d’invité, la transmission de vos requêtes au fournisseur du modèle choisi, les paiements, l’assistance et les demandes liées au contrat, ainsi que la conservation de votre confirmation de majorité pour les modèles non censurés.",
        consent:
          "Consentement (art. 6.1.a RGPD) : la newsletter. Vous pouvez retirer votre consentement à tout moment pour l'avenir.",
        legalObligation:
          "Obligation légale (art. 6.1.c RGPD) : la conservation des factures et justificatifs de paiement exigée par le droit fiscal et commercial, et les communications aux autorités lorsque la loi l'exige.",
        legitimateInterests:
          "Intérêts légitimes (art. 6, par. 1, point f du RGPD) : sécurité de la plateforme, prévention des abus et de la fraude, journaux d’erreurs, amélioration du service à partir de données d’utilisation agrégées et gestion des parrainages si vous indiquez un code lors de l’inscription.",
        idCheck:
          "Consentement explicite (art. 6.1.a, art. 9, par. 2, point a) et art. 22, par. 2, point c) du RGPD) : la vérification d’identité pour l’API, y compris l’examen automatisé par notre assistante IA et la comparaison faciale. Intérêts légitimes (art. 6.1.f RGPD) : la limite de l’API pour les nouveaux paiements par carte et la conservation du résultat, de la preuve du consentement et du hachage du fichier d’une vérification.",
      },
    },
    security: {
      title: "Mesures de sécurité",
      description:
        "Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès, toute modification, toute divulgation ou toute destruction non autorisés. Toutefois, aucune méthode de transmission sur Internet n'est sûre à 100 %.",
      certificates:
        "Nos mesures comprennent notamment : un accès administrateur aux serveurs uniquement par clés SSH, une base de données et un stockage de fichiers inaccessibles depuis internet, HTTPS pour toutes les connexions et des mots de passe stockés uniquement sous forme de hachages Argon2id. Nous ne détenons aucune certification propre, telle que l'ISO 27001. Notre hébergeur indique que Hostinger Operations, UAB est certifiée ISO/IEC 27001:2022.",
    },
    rights: {
      title: "Vos droits en matière de protection des données",
      description:
        "En vertu de la législation sur la protection des données, vous disposez de certains droits concernant vos données personnelles :",
      items: {
        access: "Droit d’accès à vos données personnelles",
        correction:
          "Droit de rectifier les données inexactes et de compléter les données incomplètes",
        deletion:
          "Droit à l'effacement : supprimez votre compte depuis les paramètres et vos données personnelles sont effacées",
        restriction: "Droit à la limitation du traitement",
        portability:
          "Droit à la portabilité des données : exportez vos données au format JSON depuis les paramètres, avec des liens de téléchargement vers vos fichiers envoyés et générés",
        complaint:
          "Droit d'introduire une réclamation auprès d'une autorité de contrôle. L'autorité compétente à notre égard est l'Office bavarois de contrôle de la protection des données (BayLDA), à Ansbach.",
      },
      objectionTitle: "Droit d’opposition",
      objection:
        "Vous pouvez à tout moment vous opposer, pour des raisons tenant à votre situation particulière, à un traitement fondé sur nos intérêts légitimes (art. 21, par. 1 du RGPD). Vous pouvez à tout moment vous opposer sans motif au traitement à des fins de prospection directe (art. 21, par. 2 du RGPD).",
      request:
        "Utilisez les paramètres pour exporter vos données ou supprimer votre compte. Pour toute autre demande, ou si vous préférez l'e-mail, écrivez-nous. Nous répondons dans un délai d'un mois.",
    },
    business: {
      title: "Clients professionnels",
      description:
        "Si vous utilisez {{appName}} à des fins professionnelles et traitez ainsi des données personnelles d'autres personnes, nous concluons avec vous un accord de traitement des données conformément à l'article 28 du RGPD. Il décrit notre hébergement, nos sous-traitants ultérieurs et nos mesures de sécurité.",
      link: "Accord de traitement des données (modèle)",
    },
    cookies: {
      title: "Cookies et codes de parrainage",
      description:
        "Le cookie invité contient un identifiant de navigateur généré au hasard. Il relie vos crédits d’invité et votre confirmation de majorité à votre session de navigation et protège l’accès gratuit contre les abus. Nous le paramétrons pour une durée maximale de 10 ans. Votre navigateur peut le supprimer plus tôt. D’autres cookies nécessaires vous gardent connecté, mémorisent votre langue ou protègent vos requêtes contre la falsification (art. 25, par. 2, point 2 de la loi allemande TDDDG). Pour mesurer les visites, nous utilisons cet identifiant pour rattacher les arrivées à la fiche de visiteur de votre navigateur. À l’inscription, nous utilisons le code figurant dans votre lien ou dans le formulaire pour comptabiliser les récompenses de parrainage.",
    },
    visitMeasurement: {
      title: "Mesure des visites",
      details:
        "Lorsque vous arrivez sur certaines pages publiques sans être connecté, nous enregistrons sur nos serveurs l’heure, le chemin de la page d’arrivée, le nom d’hôte du site qui vous a dirigé vers nous, ainsi que certains paramètres de campagne (UTM) et le code de parrainage s’ils sont présents. De l’adresse du site d’origine, nous gardons uniquement le nom d’hôte, par exemple google.com. Ces informations rejoignent votre fiche de visiteur pour que nous puissions rattacher une inscription ultérieure à cette visite.",
      purpose:
        "Nous avons un intérêt légitime à comprendre quelles pages et quels partenaires nous apportent des visiteurs et des inscriptions (art. 6, par. 1, point f du RGPD). Cette mesure ne fait appel à aucun cookie supplémentaire, à aucune empreinte numérique du navigateur ni à aucun service de mesure tiers. Nous ne transmettons pas ces informations aux sites d’origine ni aux partenaires. Ces données sont supprimées avec votre fiche de visiteur. La rubrique sur la conservation et la suppression explique comment en faire la demande.",
      objection:
        "Vous pouvez à tout moment vous opposer à la mesure des visites pour ce navigateur (art. 21 du RGPD). Nous enregistrons votre choix dans votre fiche de visiteur et cessons d’y noter les nouvelles arrivées. Vous conservez votre accès et vos crédits d’invité. Si votre navigateur supprime le cookie invité, nous ne pourrons plus retrouver cette fiche lors d’une prochaine visite.",
      action: "Ne pas mesurer mes visites",
      saved: "La mesure des visites est désactivée pour ce navigateur.",
      error:
        "Votre opposition n’a pas pu être enregistrée. Rechargez la page et réessayez.",
    },
    apiIdCheck: {
      title: "Vérification d’identité pour l’API",
      details:
        "Pour prévenir la fraude à la carte et les rétrofacturations, les crédits payés par carte sur un nouveau compte ne peuvent être utilisés via l’API (/v1) que jusqu’à une limite quotidienne pendant les 7 premiers jours suivant le premier paiement par carte. Le chat n’est pas concerné, et les crédits payés en cryptomonnaie ou offerts par nous ne sont pas limités. Après un remboursement ou une rétrofacturation, les 7 jours recommencent à votre prochain paiement par carte. Si vous ne souhaitez pas attendre, vous pouvez débloquer l’API plus tôt grâce à une vérification d’identité sur la page des clés API. La vérification est facultative.",
      review:
        "Pour la vérification, vous envoyez une photo de votre passeport, de votre carte d’identité ou de votre permis de conduire, ainsi qu’un selfie sur lequel vous tenez le document à côté d’un code à usage unique que nous affichons à l’écran et que vous recopiez à la main. Le selfie montre que vous tenez vous-même le document à cet instant et que la photo a été prise pour cette vérification. Vous pouvez masquer le numéro du document et toutes les autres mentions, sauf votre nom et votre photo. Nous envoyons les images par e-mail à notre propre boîte de vérification sur notre serveur de messagerie en Suisse, avec votre adresse e-mail, le nom, la date de création et l’identifiant de votre compte, le code affiché, l’indication que le même fichier a déjà été envoyé ou non depuis un autre compte, et les données que notre prestataire de paiement Whop a enregistrées pour vos paiements par carte : date, montant, statut, nom du titulaire, réseau de la carte, quatre derniers chiffres, pays d’émission et de facturation, résultat 3-D Secure et alertes de litige.",
      aiReview:
        "La vérification est effectuée par notre assistante IA Thea, et non par une personne. Thea lit le nom sur le document et le compare au nom du titulaire de vos paiements par carte. Elle vérifie que le fichier montre un passeport, une carte d’identité ou un permis de conduire lisible et en cours de validité, compare le visage du selfie à la photo du document, contrôle le code manuscrit et tient compte des données de paiement citées plus haut. Thea valide ou refuse ensuite la vérification de manière autonome. Un refus indique l’un de ces motifs : le nom ne correspond pas, la photo est illisible, le fichier n’est pas une pièce d’identité, le document a expiré, ou la vérification n’a pas pu être confirmée. Une validation débloque immédiatement l’API complète ; après un refus, la limite quotidienne reste en place. Il s’agit d’une décision fondée exclusivement sur un traitement automatisé au sens de l’article 22 du RGPD. Nous ne faisons appel à aucun service externe de vérification d’identité.",
      provider:
        "Thea fonctionne avec les modèles Claude de notre fournisseur de modèles d’IA, Anthropic, PBC (États-Unis). Pour la vérification, l’e-mail contenant vos images et les données ci-dessus est transmis à Anthropic, directement ou via OpenRouter, Inc. (États-Unis). Anthropic traite ce contenu uniquement pour effectuer la vérification et, selon ses conditions commerciales, ne l’utilise pas pour entraîner des modèles d’IA. Les conditions commerciales d’Anthropic comprennent un accord de traitement des données intégrant les clauses contractuelles types de la Commission européenne (art. 46, par. 2, point c) du RGPD) ; pour OpenRouter, voir la liste des prestataires. Les autorités américaines peuvent accéder aux données en vertu du droit local. Nous ne stockons les images ni dans notre base de données ni dans notre stockage de fichiers.",
      purpose:
        "La base juridique de l’envoi, du transfert à notre fournisseur de modèles d’IA et de l’examen de votre document et de vos données de paiement est votre consentement explicite (art. 6.1.a RGPD). La comparaison du visage du selfie avec la photo du document peut constituer un traitement de données biométriques (art. 9, par. 1 du RGPD) ; nous vous demandons pour cela un consentement explicite distinct (art. 9, par. 2, point a) du RGPD). La décision automatisée est autorisée parce que vous y consentez explicitement (art. 22, par. 2, point c) et par. 4 du RGPD). Vous donnez ces deux consentements en cochant deux cases distinctes, non cochées par défaut ; sans les deux, nous n’acceptons aucun envoi. Nous enregistrons la version du texte de consentement que vous avez acceptée et la date. Si vous ne consentez pas, la seule conséquence est que vous attendez la fin des 7 jours.",
      rights:
        "Vous avez le droit d’obtenir une intervention humaine, d’exprimer votre point de vue et de contester la décision (art. 22, par. 3 du RGPD). Si Thea refuse votre vérification, nous vous en indiquons le motif par e-mail. Vous pouvez alors demander un réexamen sur la page des clés API et nous expliquer pourquoi la décision est erronée : une personne, l’exploitant du service, réexamine la décision lui-même et vous communique le résultat par e-mail. Vous pouvez aussi demander un examen humain par e-mail. Vos autres droits figurent dans la section « Vos droits en matière de protection des données ».",
      withdrawal:
        "Vous pouvez retirer vos consentements à tout moment pour l’avenir, par e-mail ou en supprimant votre compte. Si aucune décision n’a encore été prise, nous supprimons alors l’e-mail contenant vos images sans l’examiner. Si la vérification a déjà débloqué votre API, le déblocage prend fin et les règles normales s’appliquent de nouveau : l’API se débloque 7 jours après votre premier paiement par carte. Le retrait ne remet pas en cause la licéité du traitement effectué auparavant.",
      retention:
        "Juste après la décision, favorable ou non, nous supprimons l’e-mail contenant vos images de tous les dossiers de la boîte de vérification. Anthropic supprime la demande de vérification à l’issue de la durée de conservation prévue par ses conditions commerciales. Nous ne conservons que la décision, son motif en cas de refus, le type de document, la présence ou non d’un selfie, les dates d’envoi, de décision et de suppression, la version et l’heure de vos consentements, ainsi qu’un hachage SHA-256 du fichier du document. Le hachage ne permet pas de reconstituer l’image ; nous l’utilisons uniquement pour repérer le même fichier de document sur plusieurs comptes. Nous conservons ces données tant que votre compte existe et les supprimons avec lui. La base juridique de cette conservation, de la limite quotidienne et de la preuve de votre consentement (art. 7, par. 1 du RGPD) est notre intérêt légitime à prévenir la fraude au paiement et les rétrofacturations (art. 6.1.f RGPD). Vous pouvez vous y opposer en vertu de l’article 21 du RGPD.",
    },
    guestMedia: {
      title: "Médias créés sans compte",
      description:
        "Les images, fichiers audio et vidéos générés sans compte, y compris en mode incognito, sont stockés sur nos serveurs afin de pouvoir être affichés et téléchargés. Si vous ne créez jamais de compte, ces fichiers sont automatiquement supprimés au bout de 4 mois.",
    },
    thirdPartySites: {
      title: "Sites web tiers",
      description:
        "Notre service peut contenir des liens vers des sites web tiers. Nous ne sommes pas responsables des pratiques de ces sites externes en matière de confidentialité. Nous vous invitons à consulter leurs politiques de confidentialité.",
    },
    children: {
      title: "Enfants et adolescents",
      description:
        "Notre service s'adresse aux personnes âgées de 13 ans et plus. Nous ne collectons pas sciemment de données concernant des enfants de moins de 13 ans. Si nous apprenons que cela s'est produit, nous supprimons ces données.",
      consent:
        "Lorsque nous traitons des données sur la base du consentement, par exemple pour la newsletter, le consentement d'une personne de moins de 16 ans n'est valable que s'il est donné ou autorisé par le titulaire de l'autorité parentale (article 8 du RGPD).",
      adult:
        "Les modèles non censurés sont réservés aux adultes. Avant la première utilisation, vous confirmez une seule fois que vous avez au moins 18 ans. Nous enregistrons que vous l'avez confirmé, à quelle date et quelle version du texte de confirmation vous avez acceptée, avec votre compte ou, si vous n'en avez pas, avec la session de votre navigateur. Vous pouvez retirer cette confirmation dans les paramètres.",
    },
    changes: {
      title: "Modifications de la présente politique",
      description:
        "Nous pouvons mettre à jour la présente politique de confidentialité de temps à autre. Nous vous informerons de toute modification importante.",
    },
    controller: {
      description:
        "Le responsable du traitement de vos données au sens du RGPD est {{operator}}, {{address}}.",
    },
    gdpr: {
      title: "Conformité au RGPD",
      description:
        "Pour les utilisateurs situés dans l'Union européenne, nous respectons les droits que vous confère le RGPD. Exportez vos données à tout moment depuis les paramètres. Ce qui se passe lorsque vous supprimez votre compte et la durée de conservation des autres données sont décrits dans la section Durées de conservation et suppression. Les statistiques agrégées anonymes sont conservées. Contactez-nous pour toute demande que les paramètres ne couvrent pas.",
    },
  },
  post: {
    title: "Politique de confidentialité",
    description: "Endpoint de la politique de confidentialité",
    form: {
      title: "Configuration de la politique de confidentialité",
      description:
        "Configurer les paramètres de la politique de confidentialité",
    },
    response: {
      title: "Réponse",
      description: "Données de réponse de la politique de confidentialité",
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
