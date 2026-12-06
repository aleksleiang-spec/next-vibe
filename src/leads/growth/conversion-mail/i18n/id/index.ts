import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  category: "Notifikasi operasional",
  template: {
    signup: {
      name: "Pendaftaran baru (ops)",
      description:
        "Email operasional untuk setiap akun baru: sumber, halaman tujuan, alur pendaftaran, dan sinyal risiko.",
    },
    subscription: {
      name: "Langganan baru (ops)",
      description:
        "Email operasional untuk paket baru, kembali berlangganan, pindah penyedia, dan ganti paket beserta atribusi dan pendapatan.",
    },
    pack: {
      name: "Pembelian paket kredit (ops)",
      description:
        "Email operasional untuk setiap penjualan paket kredit beserta atribusi dan total pendapatan.",
    },
  },
  title: {
    signup: "Pendaftaran baru",
    subscriptionNew: "Langganan baru",
    subscriptionReturning: "Pelanggan kembali",
    subscriptionRenewal: "Langganan diperpanjang",
    subscriptionSwitch: "Paket dipindahkan ke penyedia baru",
    subscriptionChange: "Paket diubah",
    pack: "Paket kredit terjual",
  },
  subject: {
    signup: "Daftar baru: {{flow}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionNew:
      "Langganan baru: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionReturning:
      "Pelanggan kembali: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
    subscriptionRenewal:
      "Perpanjangan: {{offer}} {{amount}} via {{provider}} | {{country}}",
    subscriptionSwitch:
      "Pindah penyedia: {{offer}} {{previous}} -> {{provider}} {{amount}} | {{country}}",
    subscriptionChange:
      "Ganti paket: {{previous}} -> {{offer}} via {{provider}} | {{country}}",
    pack: "Paket: {{offer}} {{amount}} via {{provider}} | {{source}} -> {{landing}} | {{country}}",
  },
  preview: "{{source}} -> {{landing}}",
  section: {
    who: "Siapa",
    source: "Dari mana asalnya",
    value: "Nilai",
    risk: "Risiko",
  },
  row: {
    user: "Pengguna",
    offer: "Dibeli",
    payment: "Pembayaran",
    previous: "Sebelumnya",
    firstSource: "Kunjungan pertama",
    landing: "Halaman tujuan",
    referrer: "Perujuk",
    lastCampaign: "Sentuhan kampanye terakhir",
    lastPage: "Halaman terakhir sebelum bayar",
    signupPath: "Pendaftaran",
    localeCountry: "Lokal / negara",
    device: "Perangkat",
    timeline: "Linimasa",
    purchases: "Pembelian sebelumnya",
    revenue: "Total pendapatan",
    balance: "Saldo kredit",
    firstModel: "Model pertama",
    topModel: "Model paling sering dipakai",
    abuse: "Sinyal",
    admin: "Admin",
  },
  value: {
    signupAt: "daftar {{date}}",
    paymentVia: "{{amount}} via {{provider}}",
    none: "tidak ada",
    unknown: "tidak diketahui",
    noLanding: {
      api: "Pendaftaran via API atau skrip, tanpa kunjungan browser",
      noVisit: "tidak ada kunjungan browser tercatat",
      noLead: "tidak ada prospek tertaut",
    },
    direct: "Langsung",
    firstVisit: "kunjungan pertama {{date}}",
    signup: "daftar +{{duration}}",
    payment: "bayar +{{duration}}",
    purchases: "{{count}} sebelum ini",
    topModel: "{{model}} ({{credits}} kredit)",
    openUser: "Buka pengguna",
    openBilling: "Penagihan",
    signupVia: "{{flow}}: {{path}}",
  },
  sourceKind: {
    search: "pencarian",
    ai: "asisten AI",
    referral: "kode rujukan",
    campaign: "kampanye",
    website: "situs web",
    direct: "langsung",
  },
  abuse: {
    disposable: "domain email sekali pakai",
    sharedNetwork: "berbagi jaringan dengan {{count}} akun lain",
    hosting: "jaringan hosting / VPN (ASN {{asn}})",
  },
  footer: "Email operasional internal. Tanpa alamat IP, email disamarkan.",
};
