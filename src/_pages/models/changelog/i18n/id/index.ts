import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    category: "Model AI",
    title: "Changelog model AI: baru, legacy, harga | {{appName}}",
    description:
      "Semua perubahan model di {{appName}} beserta tanggalnya: model baru, model pensiun dan penggantinya, harga dan tier. Langsung dari registri, dengan RSS.",
    imageAlt: "Changelog model di {{appName}}",
    keywords:
      "changelog model AI, model AI baru, perubahan harga LLM, model AI usang, update model tanpa sensor, {{appName}}",
  },
  breadcrumb: {
    models: "Model AI",
    changelog: "Changelog",
  },
  hero: {
    eyebrow: "Diperbarui {{date}}",
    title: "Changelog model",
    subtitle:
      "Model mana yang masuk, mana yang jadi legacy, mana yang lebih murah. Setiap entri bertanggal dan diambil langsung dari registri model kami.",
    rss: "Feed RSS",
    allModels: "Semua model",
  },
  stats: {
    added: "Model ditambahkan",
    legacy: "Dipindah ke legacy",
    repriced: "Perubahan harga",
    since: "Dicatat sejak",
  },
  badge: {
    replaces: "Melanjutkan chat",
    added: "Baru",
    legacy: "Legacy",
    restored: "Kembali",
    repriced: "Harga",
    tier: "Tier",
    removed: "Dihapus",
  },
  title: {
    added: "Model baru",
    legacy: "Dipindah ke legacy",
    restored: "Kembali ke katalog",
    repriced: "Perubahan harga",
    tier: "Perubahan tier",
    removed: "Dihapus",
  },
  summary: {
    added: "Model baru di tier {{tier}}.",
    legacy: "Dipindah ke legacy. Disembunyikan dari pemilih model.",
    retiredProvider:
      "Dihentikan: penyedia tidak lagi menyediakannya (dicek {{date}}). Disembunyikan dari pemilih model.",
    replacedBy: "Chat yang memakainya sekarang berlanjut dengan",
    replaces: "Sekarang melanjutkan chat yang memakai",
    restored: "Kembali ke katalog aktif.",
    tier: "Pindah dari tier {{from}} ke {{to}}.",
    removed: "Tidak lagi tersedia.",
    priceUp: "{{metric}} naik {{percent}}",
    priceDown: "{{metric}} turun {{percent}}",
  },
  metric: {
    input: "Harga input",
    output: "Harga output",
    image: "Harga gambar",
    second: "Harga per detik",
    clip: "Harga klip",
    character: "Harga per karakter",
    fixed: "Harga per pesan",
  },
  list: {
    heading: "Semua perubahan",
    empty: "Belum ada perubahan yang tercatat.",
    count: "{{count}} perubahan",
  },
  about: {
    heading: "Sumber data ini",
    body: "Setiap entri dibuat dari riwayat versi registri model kami: file yang sama yang menjalankan pemilih model, harga, dan penagihan. Tidak ada yang mengetik daftar ini secara manual. Tanggal menunjukkan kapan perubahan masuk ke registri.",
    prices:
      "Perubahan harga membandingkan rute penyedia publik termurah sebelum dan sesudahnya. Perubahan bisa terjadi karena penyedia mengubah harga, atau karena rute yang lebih murah ditambahkan atau dihapus.",
    start:
      "Pencatatan dimulai pada {{date}}. Model yang sudah aktif saat itu tidak punya entri Baru.",
  },
  model: {
    heading: "Apa yang berubah",
    intro:
      "Perubahan bertanggal untuk {{model}}, langsung dari registri model kami.",
    none: "Tidak ada perubahan pada {{model}} sejak pencatatan dimulai pada {{date}}.",
    link: "Changelog model lengkap",
  },
  index: {
    link: "Changelog model",
    hint: "Model baru, legacy, dan berubah harga, bertanggal",
  },
  feed: {
    title: "Changelog model {{appName}}",
    description:
      "Model AI baru, legacy, dan berubah harga di {{appName}}, bertanggal, dari registri model kami.",
  },
};
