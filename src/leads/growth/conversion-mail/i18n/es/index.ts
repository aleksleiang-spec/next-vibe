import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Avisos de operaciones",
  template: {
    signup: {
      name: "Nuevo registro (ops)",
      description:
        "Correo de ops por cada cuenta nueva: origen, página de entrada, flujo de registro y señales de riesgo.",
    },
    subscription: {
      name: "Nueva suscripción (ops)",
      description:
        "Correo de ops para planes nuevos, recurrentes, migrados y cambiados con origen e ingresos.",
    },
    pack: {
      name: "Compra de paquete de créditos (ops)",
      description:
        "Correo de ops por cada venta de paquete con origen e ingresos totales.",
    },
  },
  title: {
    signup: "Nuevo registro",
    subscriptionNew: "Nueva suscripción",
    subscriptionReturning: "Suscriptor que vuelve",
    subscriptionRenewal: "Suscripción renovada",
    subscriptionSwitch: "Plan migrado a otro proveedor",
    subscriptionChange: "Cambio de plan",
    pack: "Paquete de créditos vendido",
  },
  subject: {
    signup:
      "Nuevo registro: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nueva sub: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Sub de vuelta: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Renovación: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Migración: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Cambio de plan: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Paquete: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Quién",
    source: "De dónde viene",
    value: "Valor",
    risk: "Riesgo",
  },
  row: {
    user: "Usuario",
    offer: "Compró",
    payment: "Pago",
    previous: "Antes",
    firstSource: "Primer contacto",
    landing: "Página de entrada",
    referrer: "Referente",
    lastCampaign: "Último contacto de campaña",
    lastPage: "Última página antes de pagar",
    signupPath: "Registro",
    localeCountry: "Idioma / país",
    device: "Dispositivo",
    timeline: "Cronología",
    purchases: "Compras anteriores",
    revenue: "Ingresos totales",
    balance: "Saldo de créditos",
    firstModel: "Primer modelo",
    topModel: "Modelo más usado",
    abuse: "Señales",
    admin: "Admin",
  },
  value: {
    signupAt: "registro {{date}}",
    paymentVia: "{{amount}} vía {{provider}}",
    none: "ninguna",
    unknown: "desconocido",
    noLanding: {
      api: "registro por API o script, sin visita desde navegador",
      noVisit: "ninguna visita de navegador registrada",
      noLead: "ningún lead vinculado",
    },
    direct: "Directo",
    firstVisit: "primera visita {{date}}",
    signup: "registro +{{duration}}",
    payment: "pago +{{duration}}",
    purchases: "{{count}} antes de esta",
    topModel: "{{model}} ({{credits}} créditos)",
    openUser: "Abrir usuario",
    openBilling: "Facturación",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "buscador",
    ai: "asistente de IA",
    referral: "código de referido",
    campaign: "campaña",
    website: "sitio web",
    direct: "directo",
  },
  abuse: {
    disposable: "dominio de correo desechable",
    sharedNetwork: "comparte red con {{count}} cuentas más",
    hosting: "red de hosting / VPN (ASN {{asn}})",
  },
  footer: "Correo interno de ops. Sin direcciones IP, correo enmascarado.",
};
