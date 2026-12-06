import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  breadcrumbs: { home: "Beranda" },
  meta: {
    defaultTitle: "Chat AI Tanpa Sensor | unbottled.ai",
    category: "Platform chat AI",
    description:
      "Chat AI tanpa sensor dengan {{modelCount}} model populer, open source, dan abliterated di unbottled.ai. Anda atur level filter tiap chat. Kredit gratis di awal.",
    imageAlt: "unbottled.ai: platform chat AI tanpa sensor",
    keywords:
      "AI tanpa sensor, chat AI, chat AI bahasa Indonesia, uncensored AI, GPT-4, Claude, Gemini, model AI, AI jujur, percakapan AI",
  },
  structuredData: {
    app: {
      description:
        "Chat AI dengan {{modelCount}} model dari {{providerCount}} lab: populer, open source, dan tanpa sensor. Anda pilih level filter di setiap chat. Bayar sesuai pemakaian dengan kredit. Open source dan bisa di-host sendiri.",
      freeOffer:
        "{{guest}} kredit gratis per bulan tanpa akun, {{signedIn}} dengan akun gratis, {{max}} dengan akun gratis dan newsletter. Tanpa kartu.",
      yearlyName: "{{plan}} tahunan",
      yearlyDescription: "{{subCredits}} kredit per bulan, ditagih tahunan",
      features: {
        models:
          "Model AI populer, abliterated, dan tanpa sensor dalam satu akun",
        filter:
          "Level filter dipilih pengguna di setiap chat; model tanpa sensor setelah konfirmasi 18+ satu kali",
        media:
          "Model gambar, video, musik, suara, dan transkripsi dengan kredit yang sama",
        api: "API yang kompatibel dengan OpenAI dan Anthropic",
        openSource:
          "Open source (aplikasi MIT, inti framework GPL-3.0) dan bisa di-host sendiri",
        privacy:
          "Data disimpan di server kami sendiri di Jerman; chat incognito tetap di browser",
      },
    },
    pricing: {
      name: "Paket dan kredit {{appName}}",
      description:
        "Kredit bulanan gratis, {{planCount}} paket bulanan, dan paket kredit untuk isi ulang. Satu saldo untuk {{modelCount}} model chat plus model gambar, video, musik, dan suara.",
    },
    organization: {
      types: {
        organization: "Organization",
        contactPoint: "ContactPoint",
      },
      contactPoint: {
        contactType: "Layanan pelanggan",
      },
    },
  },
  constants: {
    languages: {
      it: "Italia",
      es: "Spanyol",
      sk: "Slowakia",
      hi: "Hindi",
      pt: "Portugis",
      id: "Bahasa Indonesia",
      en: "Inggris",
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
    },
  },
};
