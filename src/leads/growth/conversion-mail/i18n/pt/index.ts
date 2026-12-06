import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Notificações operacionais",
  template: {
    signup: {
      name: "Novo cadastro (ops)",
      description:
        "E-mail operacional para cada nova conta: origem, página de entrada, fluxo de cadastro e sinais de risco.",
    },
    subscription: {
      name: "Nova assinatura (ops)",
      description:
        "E-mail operacional para assinaturas novas, recorrentes, migradas e alteradas, com atribuição e receita.",
    },
    pack: {
      name: "Compra de pacote de créditos (ops)",
      description:
        "E-mail operacional para cada venda de pacote de créditos, com atribuição e receita acumulada.",
    },
  },
  title: {
    signup: "Novo cadastro",
    subscriptionNew: "Nova assinatura",
    subscriptionReturning: "Assinante que retornou",
    subscriptionRenewal: "Assinatura renovada",
    subscriptionSwitch: "Plano migrado para outro provedor",
    subscriptionChange: "Plano alterado",
    pack: "Pacote de créditos vendido",
  },
  subject: {
    signup: "Novo cadastro: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Nova assinatura: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Retorno de assinatura: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Renovação: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Migração: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Mudança de plano: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Pacote: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Quem",
    source: "De onde veio",
    value: "Valor",
    risk: "Risco",
  },
  row: {
    user: "Usuário",
    offer: "Comprou",
    payment: "Pagamento",
    previous: "Antes",
    firstSource: "Primeiro contato",
    landing: "Página de entrada",
    referrer: "Referência",
    lastCampaign: "Último contato de campanha",
    lastPage: "Última página antes de pagar",
    signupPath: "Cadastro",
    localeCountry: "Idioma / país",
    device: "Dispositivo",
    timeline: "Linha do tempo",
    purchases: "Compras anteriores",
    revenue: "Receita acumulada",
    balance: "Saldo de créditos",
    firstModel: "Primeiro modelo",
    topModel: "Modelo mais usado",
    abuse: "Sinais",
    admin: "Admin",
  },
  value: {
    signupAt: "cadastro {{date}}",
    paymentVia: "{{amount}} via {{provider}}",
    none: "nenhum",
    unknown: "desconhecido",
    noLanding: {
      api: "cadastro via API ou script, sem visita no navegador",
      noVisit: "nenhuma visita no navegador registrada",
      noLead: "nenhum lead vinculado",
    },
    direct: "Direto",
    firstVisit: "primeira visita {{date}}",
    signup: "cadastro +{{duration}}",
    payment: "pagamento +{{duration}}",
    purchases: "{{count}} antes desta",
    topModel: "{{model}} ({{credits}} créditos)",
    openUser: "Abrir usuário",
    openBilling: "Cobrança",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "busca",
    ai: "assistente de IA",
    referral: "código de indicação",
    campaign: "campanha",
    website: "site",
    direct: "direto",
  },
  abuse: {
    disposable: "domínio de e-mail descartável",
    sharedNetwork: "compartilha rede com mais {{count}} contas",
    hosting: "rede de hospedagem / VPN (ASN {{asn}})",
  },
  footer:
    "E-mail operacional interno. Sem endereços IP e com e-mail mascarado.",
};
