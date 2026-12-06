import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Notifications ops",
  template: {
    signup: {
      name: "Nouvelle inscription (ops)",
      description:
        "Mail ops pour chaque nouveau compte : source, page d'arrivée, parcours d'inscription et signaux de risque.",
    },
    subscription: {
      name: "Nouvel abonnement (ops)",
      description:
        "Mail ops pour les abonnements nouveaux, de retour, migrés ou modifiés, avec source et revenus.",
    },
    pack: {
      name: "Achat de pack de crédits (ops)",
      description:
        "Mail ops pour chaque vente de pack avec source et revenu cumulé.",
    },
  },
  title: {
    signup: "Nouvelle inscription",
    subscriptionNew: "Nouvel abonnement",
    subscriptionReturning: "Abonné de retour",
    subscriptionRenewal: "Abonnement renouvelé",
    subscriptionSwitch: "Abonnement migré vers un autre prestataire",
    subscriptionChange: "Changement de formule",
    pack: "Pack de crédits vendu",
  },
  subject: {
    signup:
      "Nouvelle inscription: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nouvel abo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Retour abo: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Renouvellement: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Migration: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Changement de formule: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Pack: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Qui",
    source: "D'où il vient",
    value: "Valeur",
    risk: "Risque",
  },
  row: {
    user: "Utilisateur",
    offer: "Acheté",
    payment: "Paiement",
    previous: "Avant",
    firstSource: "Premier contact",
    landing: "Page d'arrivée",
    referrer: "Référent",
    lastCampaign: "Dernier contact de campagne",
    lastPage: "Dernière page avant paiement",
    signupPath: "Inscription",
    localeCountry: "Langue / pays",
    device: "Appareil",
    timeline: "Chronologie",
    purchases: "Achats précédents",
    revenue: "Revenu cumulé",
    balance: "Solde de crédits",
    firstModel: "Premier modèle",
    topModel: "Modèle le plus utilisé",
    abuse: "Signaux",
    admin: "Admin",
  },
  value: {
    signupAt: "inscription {{date}}",
    paymentVia: "{{amount}} via {{provider}}",
    none: "aucun",
    unknown: "inconnu",
    noLanding: {
      api: "inscription par API ou script, sans visite navigateur",
      noVisit: "aucune visite navigateur enregistrée",
      noLead: "aucun lead lié",
    },
    direct: "Direct",
    firstVisit: "première visite {{date}}",
    signup: "inscription +{{duration}}",
    payment: "paiement +{{duration}}",
    purchases: "{{count}} avant celui-ci",
    topModel: "{{model}} ({{credits}} crédits)",
    openUser: "Ouvrir l'utilisateur",
    openBilling: "Facturation",
    signupVia: "{{flow}} : {{path}}",
  },
  sourceKind: {
    search: "moteur de recherche",
    ai: "assistant IA",
    referral: "code de parrainage",
    campaign: "campagne",
    website: "site web",
    direct: "direct",
  },
  abuse: {
    disposable: "domaine e-mail jetable",
    sharedNetwork: "partage un réseau avec {{count}} autres comptes",
    hosting: "réseau d'hébergement / VPN (ASN {{asn}})",
  },
  footer: "Mail ops interne. Aucune adresse IP, e-mail masqué.",
};
