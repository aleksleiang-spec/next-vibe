import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Lustify v8 : réglages, prix et limites | {{appName}}",
    description:
      "Tout sur Lustify v8 : réglages actifs sur {{appName}}, portrait pas à pas, prix par image et quand préférer Chroma ou Qwen Edit Uncensored.",
    category: "Guide de modèle",
    imageAlt: "{{appName}} : guide du modèle d'image Lustify v8",
    keywords:
      "Lustify v8, Lustify, Lustify SDXL, Lustify v8 Venice, Lustify APEX, modèle d'image non censuré, SDXL non censuré, Lustify vs Chroma, prompt Lustify, réglages Lustify, portrait IA photoréaliste, {{appName}}",
  },
  hero: {
    backToBlog: "Retour au blog",
    category: "Guide de modèle",
    readTime: "7 min de lecture",
    title: "Lustify v8 : ce que c'est et comment bien s'en servir",
    subtitle:
      "Un modèle d'image SDXL non censuré servi par Venice.ai, ici à {{price}} l'image. Les réglages qui comptent, un portrait pas à pas, et quand choisir un autre modèle.",
  },
  intro: {
    lead: "Lustify v8 est la version 8 de LUSTIFY!, un checkpoint SDXL communautaire publié sur Civitai et conçu pour des images adultes photoréalistes non censurées. Sur {{appName}}, il passe par Venice.ai dans notre niveau non censuré : ni flou ni couche de refus de notre part, {{credits}} crédits ({{price}}) par image.",
    p2: "Ce guide ne parle pas de contenu explicite. Il explique ce qu'est le modèle, les réglages dont vous disposez vraiment ici, un portrait propre étape par étape, les limites, et sa place face aux autres modèles d'image non censurés sur le même solde.",
    unavailable:
      "Lustify v8 n'est pas disponible sur cette instance pour le moment. Les faits ci-dessous décrivent le modèle ; le comparatif ne liste que les modèles disponibles.",
  },
  identity: {
    title: "Carte d'identité du modèle",
    intro:
      "Vérifié le 3 décembre 2026 dans la liste des modèles en direct de Venice, sur la page Civitai du modèle et dans notre propre registre de modèles.",
    base: "Base : Stable Diffusion XL 1.0. Civitai publie la v8 sous le nom APEX, en avril 2026. Venice propose aussi Lustify SDXL et Lustify v7 comme modèles distincts ; {{appName}} ne sert que la v8.",
    provider:
      "Fournisseur : Venice.ai. La liste des modèles de Venice marque Lustify v8 comme non censuré et lui attribue le trait most_uncensored.",
    input: "Entrée : texte uniquement. Une image par requête, livrée en WebP.",
    prompt:
      "Prompt : jusqu'à 1 500 caractères. C'est la limite de Venice. Un prompt plus long est refusé avant tout débit.",
    steps:
      "Étapes : Venice en fait 30 par défaut, 50 au maximum. Elles ne sont pas réglables sur {{appName}}.",
    price:
      "Prix : {{credits}} crédits ({{price}}) par image, le prix de Venice plus notre marge de {{markup}} %. 1 crédit = {{creditValue}}.",
    tier: "Niveau : non censuré. Une confirmation unique de votre majorité le débloque.",
    modelPage: "Page du modèle Lustify v8 : fiche et prix",
  },
  controls: {
    title: "Les réglages qui arrivent vraiment au modèle",
    intro:
      "La page du générateur d'images affiche des champs utilisés par d'autres modèles. Pour Lustify v8, voici ce qui passe.",
    colControl: "Réglage",
    colStatus: "Statut",
    colEffect: "Ce qui se passe",
    status: {
      works: "Actif",
      noEffect: "Sans effet",
      notAvailable: "Indisponible",
    },
    rows: {
      prompt: {
        name: "Prompt",
        effect: "Tout ce que le modèle voit. Jusqu'à 1 500 caractères.",
      },
      aspect: {
        name: "Format",
        effect:
          "S'aligne sur la plus proche de cinq tailles : {{sizes}}. Marche aussi dans le chat : dites « portrait » ou « 2:3 ».",
      },
      quality: {
        name: "Qualité",
        effect:
          "Pas transmise à Venice pour ce modèle. Ni l'image ni le prix ne changent.",
      },
      reference: {
        name: "Image de référence",
        effect:
          "Lustify ne prend que du texte. Une image jointe est refusée avec un message clair, jamais ignorée en silence.",
      },
      negative: {
        name: "Prompt négatif",
        effect:
          "Le générateur d'images n'a pas ce champ. Décrivez ce que vous voulez voir, pas ce qui doit disparaître.",
      },
      seed: {
        name: "Seed, étapes, CFG, sampler",
        effect:
          "Fixés par le fournisseur. Le même prompt deux fois donne deux images différentes.",
      },
      upscale: {
        name: "Agrandissement",
        effect:
          "Venice facture des agrandissements 2x et 4x sur sa propre API. {{appName}} ne les propose pas pour ce modèle.",
      },
    },
  },
  workflow: {
    title: "Méthode : un portrait créatif sans contenu explicite",
    intro:
      "Commande d'exemple : un portrait éditorial pour la couverture d'une nouvelle. Rien d'explicite. Ci-dessous, ce que vous écrivez. Le résultat change à chaque essai, jugez-le de vos propres yeux.",
    steps: {
      open: {
        title: "Ouvrez le générateur avec Lustify v8",
        body: "Le lien ci-dessous ouvre le générateur d'images avec Lustify v8 déjà choisi. Dans n'importe quel chat, « utilise Lustify v8 » suffit.",
      },
      prompt: {
        title: "Écrivez le prompt dans un ordre fixe",
        body: "Sujet, vêtements, lieu, lumière, prise de vue. Une idée par groupe de mots, séparés par des virgules. Les checkpoints SDXL lisent mieux de courtes descriptions que de longues phrases.",
      },
      ratio: {
        title: "Du 2:3 pour une couverture",
        body: "2:3 donne 1024×1536 pixels. Fond d'écran de téléphone : 9:16, soit 1024×1792. Bannière : 16:9, soit 1792×1024.",
      },
      iterate: {
        title: "Une seule modification par essai",
        body: "Sans seed, chaque essai est une nouvelle image. Changez un élément à la fois (lumière, objectif, couleurs) pour savoir ce qui a fait bouger le résultat. {{runs}} essais coûtent {{tenRuns}} crédits ({{tenRunsPrice}}).",
      },
      keep: {
        title: "Retouchez la bonne image avec un modèle d'édition",
        body: "Lustify ne peut pas reprendre votre image. Pour changer la tenue ou le décor de l'image retenue, joignez-la dans un chat et demandez Qwen Edit Uncensored ou FireRed Image Edit.",
      },
    },
    exampleLabel: "Prompt d'exemple (votre saisie, pas un résultat du modèle)",
    example:
      "photoreal portrait of a woman in her forties, grey wool fisherman sweater, standing on a harbor wall at dusk, wind in her hair, soft rim light from the left, 85mm lens look, shallow depth of field, muted blue and amber colors",
    exampleNote:
      "Environ 230 caractères, loin de la limite de 1 500. Format 2:3. Le prompt reste en anglais, volontairement.",
    generatorLink: "Ouvrir le générateur d'images avec Lustify v8",
  },
  decide: {
    title: "Quand Lustify v8 convient, et quand il ne convient pas",
    intro: "Choisissez selon le travail, pas selon l'étiquette.",
    useTitle: "Prenez Lustify v8 pour",
    use: {
      people:
        "Des personnes photoréalistes : visages, peau, corps, lumière naturelle. Pour adultes ou non, sans couche de refus ni flou de notre part.",
      volume:
        "Beaucoup de variantes à petit budget : à {{credits}} crédits l'image, {{runs}} essais coûtent {{tenRuns}} crédits.",
    },
    skipTitle: "Prenez un autre modèle pour",
    skip: {
      styles:
        "Illustration, peinture, anime : Chroma couvre plus de styles, et Venice lui accepte des prompts jusqu'à 7 500 caractères.",
      edit: "Modifier une image que vous avez déjà : Qwen Edit Uncensored et FireRed Image Edit prennent une image en entrée.",
      text: "Lettrage, logos, affiches : nos notes sur le modèle jugent Lustify faible pour le texte dans l'image. Les modèles ouverts et grand public font mieux.",
      scenes:
        "Scènes chargées avec beaucoup de monde : nos notes citent aussi les scènes complexes comme point faible. Restez à un ou deux sujets par prompt.",
    },
  },
  compare: {
    title: "Les modèles d'image non censurés sur le même solde",
    intro:
      "En direct depuis notre registre, du moins cher au plus cher. Prix avec notre marge de {{markup}} %. 1 crédit = {{creditValue}}.",
    colModel: "Modèle",
    colInput: "Entrée",
    colCredits: "Crédits par image",
    colBestFor: "Idéal pour",
    inputText: "Texte",
    inputEdit: "Texte ou image",
    bestFor: {
      lustify: "Personnes photoréalistes",
      chroma: "Styles artistiques, longs prompts",
      qwenEdit: "Retouche non censurée de vos images",
      fireRed: "Retouches précises, le reste intact",
      other: "Voir la page du modèle",
    },
    allLink: "Tous les modèles d'image avec niveau de filtre et prix",
  },
  limits: {
    title: "Les limites, sans détour",
    intro: "À connaître avant de dépenser.",
    textOnly:
      "Du texte en entrée, une image en sortie. Pas d'image de référence, pas d'inpainting, pas de visage verrouillé.",
    noSeed:
      "Pas de contrôle du seed. Impossible de reproduire une image à l'identique : gardez celles qui vous plaisent.",
    prompt: "1 500 caractères par prompt. Coupez les adjectifs avant le sujet.",
    weak: "Nos notes sur le modèle le jugent faible pour le texte dans l'image, les scènes complexes et les styles artistiques.",
    commercial:
      "Usage commercial : notre catalogue l'indique comme restreint par une licence communautaire, et la page Civitai porte les conditions de licence de l'auteur. Lisez les deux avant de vendre quoi que ce soit créé avec.",
    law: "Sans censure, la loi reste votre affaire. Les images sexuelles de mineurs sont illégales partout. Dans de nombreux pays, les images sexuelles d'une personne réelle sans son consentement le sont aussi.",
    callout:
      "Sans censure veut dire que nous ne censurons ni vos prompts ni vos images. Pas que le modèle sait tout faire. Utilisez-le là où il excelle.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Qu'est-ce que Lustify v8 ?",
      a: "La version 8 du checkpoint LUSTIFY!, appelée APEX sur Civitai : un fine-tune communautaire de Stable Diffusion XL pour des images adultes photoréalistes. Sur {{appName}}, il passe par Venice.ai pour {{credits}} crédits par image.",
    },
    free: {
      q: "Peut-on essayer Lustify v8 gratuitement ?",
      a: "Oui, dans la limite des crédits gratuits. {{guestCredits}} crédits par mois sans compte couvrent {{freeImages}} images Lustify v8. Ensuite, abonnements dès {{subPrice}} par mois.",
    },
    chroma: {
      q: "Lustify v8 ou Chroma ?",
      a: "Lustify v8 pour des personnes photoréalistes. Chroma pour la variété : illustration, peinture, fantasy et prompts jusqu'à 7 500 caractères. Chroma coûte ici {{chromaCredits}} crédits par image : testez le même prompt sur les deux.",
    },
    reference: {
      q: "Lustify v8 peut-il utiliser une photo de référence ou garder le même visage ?",
      a: "Non. Il ne prend que du texte. Pour travailler à partir de votre image, utilisez Qwen Edit Uncensored ou FireRed Image Edit.",
    },
    negative: {
      q: "Lustify v8 gère-t-il les prompts négatifs ou les seeds ?",
      a: "Pas sur {{appName}}. Seed, étapes, sampler et CFG sont fixés par le fournisseur. Vous contrôlez le prompt et le format.",
    },
    versions: {
      q: "Lustify v8, c'est la même chose que Lustify SDXL ou v7 ?",
      a: "Non. Venice liste Lustify SDXL, Lustify v7 et Lustify v8 comme modèles séparés. {{appName}} ne sert que la v8.",
    },
    commercial: {
      q: "Puis-je vendre des images faites avec Lustify v8 ?",
      a: "Vérifiez deux choses avant : notre catalogue indique un usage restreint par une licence communautaire, et la page Civitai porte les conditions de l'auteur. Dans le doute, ne vendez pas.",
    },
    roleplayLink:
      "Des personnages pour vos histoires : le guide du jeu de rôle non censuré",
    abliteratedLink: "Modèles ablitérés ou non censurés : la différence",
    faqLink: "FAQ sur l'IA non censurée : des réponses claires",
    pricingLink: "Voir les abonnements et packs de crédits",
  },
  sources: {
    title: "Sources",
    intro: "Sources primaires, vérifiées le 3 décembre 2026.",
    items: {
      veniceModels:
        "API Venice, liste en direct des modèles d'image : fiche Lustify v8, limite de prompt, étapes, prix.",
      civitai:
        "Civitai, page du modèle LUSTIFY! : versions, modèle de base, conditions de licence.",
      registry:
        "Notre registre de modèles (open source) : niveau, entrées, prix du fournisseur.",
      integration:
        "Notre intégration Venice (open source) : tailles en pixels, contrôle de la limite de prompt, ce qui est envoyé.",
    },
  },
  cta: {
    title: "Écrivez le prompt. Lancez.",
    subtitle:
      "Lustify v8 s'ouvre déjà sélectionné. {{credits}} crédits par image, sans flou de notre part.",
    generate: "Ouvrir Lustify v8",
    models: "Comparer les modèles d'image",
  },
};
