import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  summary:
    "Di {{appName}}, tersedia {{modelCountClaim}} model chat dari {{providerCount}} lab, mulai dari model populer dan terbuka hingga yang tanpa sensor. Atur tingkat penyaringan di tiap percakapan dan bayar sesuai pemakaian dengan kredit. Kodenya terbuka dan platformnya bisa Anda jalankan di server sendiri.",
  intro:
    "Model chat, gambar, video, musik, suara, dan transkripsi dalam satu saldo kredit. Pakai di browser, dari command line, sebagai server MCP, atau lewat API yang kompatibel dengan OpenAI dan Anthropic. Dibangun di atas next-vibe, framework TypeScript open source tempat satu definisi endpoint menjadi UI web, perintah CLI, tool AI, dan tool MCP sekaligus.",
  facts: {
    heading: "Detail",
    models:
      "Model: {{modelCount}} model chat ({{currentCount}} terkini: {{mainstream}} mainstream, {{open}} terbuka, {{uncensored}} tanpa sensor; plus {{legacyCount}} lawas) dari {{providerCount}} lab, plus {{mediaCount}} model gambar, video, musik, suara, dan transkripsi.",
    free: "Kredit gratis setiap bulan: {{guest}} tanpa akun, {{signedIn}} dengan akun gratis, {{max}} dengan akun gratis dan langganan newsletter yang sudah dikonfirmasi. Tanpa kartu.",
    paid: "Paket berbayar: {{plans}}. Setiap paket juga bisa ditagih tahunan seharga {{yearMonths}} bulan (Starter: {{subYearPrice}} per tahun). Pelanggan bisa isi ulang dengan paket kredit sekali beli seharga {{packPrice}} untuk {{packCredits}} kredit. Kredit paket tidak pernah kedaluwarsa.",
    planItem: "{{name}} {{price}} per bulan untuk {{credits}} kredit",
    credit:
      "1 kredit = {{creditValue}}. Setiap halaman model mencantumkan harga per pesan.",
    api: "API: format OpenAI chat completions, OpenAI Responses, dan Anthropic Messages di satu base URL ({{apiBaseUrl}}). Kunci yang sama memanggil {{mediaCount}} model media lewat endpoint berformat OpenAI: /v1/images/generations, /v1/images/edits, /v1/audio/speech, /v1/audio/transcriptions, /v1/audio/translations, /v1/videos, /v1/music (video dan musik berjalan sebagai job asinkron). Embedding teks untuk pencarian dan RAG: /v1/embeddings. Butuh akun berbayar: paket apa pun, mulai {{subPrice}} per bulan. Akun gratis menerima HTTP 402. Tanpa rate limit tetap: setiap request ditagih dari kredit Anda, dengan perlindungan penyalahgunaan yang longgar.",
    uncensored:
      "Tingkat tanpa sensor: dua jenis model. Model abliterated adalah model mainstream yang penolakannya dipotong dari bobotnya, jadi mereka menjawab alih-alih mengelak. UncensoredLM dilatih dengan buku dan dokumen yang dilarang di internet arus utama, sehingga menjadi model dengan pandangan politik yang berseberangan. Tingkat tanpa sensor butuh konfirmasi 18+ satu kali.",
    consent:
      "Konfirmasi 18+ dan filter: saat model tanpa sensor pertama dipilih, {{appName}} bertanya sekali apakah pengguna berusia 18 tahun ke atas dan menerima bahwa model ini bisa menulis konten yang menyinggung atau keliru. Jawabannya tersimpan di akun (atau di sesi tamu sampai mendaftar) dan berlaku untuk chat, pembuatan gambar, dan API. Model mainstream dan terbuka tidak memerlukannya. {{appName}} tidak menambahkan lapisan penolakan atau filter konten sendiri di atas model tanpa sensor.",
    uncensoredLineup:
      "Model tanpa sensor yang aktif sekarang ({{count}}, termurah dulu): {{models}}.",
    lineupItem: "{{name}} ({{credits}} kredit per pesan)",
    selfHost:
      "Host sendiri: clone repositori, instal dengan Bun, lalu jalankan. Penyiapan dilakukan di browser. Panduan: {{url}}",
    openSource:
      "Open source: kode aplikasi berlisensi MIT, inti framework next-vibe berlisensi GPL-3.0. Kode sumber: {{repoUrl}}",
    referral:
      "Program referral: komisi berulang {{direct}}% dari pembayaran yang Anda referensikan, plus pool {{upline}}% yang dibagi ke {{levels}} level upline. Dibayar sebagai kredit atau BTC/USDC, pencairan minimum {{minPayout}}.",
    languages:
      "Bahasa situs: Inggris ({{en}}), Jerman ({{de}}), Polandia ({{pl}}), Prancis ({{fr}}), Italia ({{it}}), Spanyol ({{es}}), Slovakia ({{sk}}), Hindi ({{hi}}), Portugis ({{pt}}), dan Indonesia ({{id}}).",
    founded:
      "Didirikan: {{foundedYear}}. Dibangun di atas framework open source next-vibe.",
  },
  languages: {
    heading: "Bahasa dan halaman lokal",
    uncensoredHub: "AI tanpa sensor",
    row: "{{name}} ({{locale}}): [{{homeLabel}}]({{homeUrl}}) | [{{hubLabel}}]({{hubUrl}}) | [llms.txt]({{llmsUrl}})",
    names: {
      en: "Inggris",
      de: "Jerman",
      pl: "Polandia",
      fr: "Prancis",
      it: "Italia",
      es: "Spanyol",
      sk: "Slovakia",
      hi: "Hindi",
      pt: "Portugis",
      id: "Indonesia",
    },
  },
  pages: {
    heading: "Halaman utama",
    home: "Beranda",
    homeDesc:
      "ringkasan chat AI tanpa sensor: model mainstream, terbuka, dan tanpa sensor dalam satu saldo kredit",
    models: "Model",
    modelsDesc:
      "semua model dengan harga per pesan, context window, tingkat konten, dan perbandingan langsung",
    modelsCompare: "Perbandingan model",
    modelsCompareDesc:
      "perbandingan harga, context window, dan tingkat konten untuk dua model chat mana pun",
    modelsChangelog: "Changelog model",
    modelsChangelogDesc:
      "catatan bertanggal tentang model baru, model yang dipensiunkan, perubahan harga, dan perubahan tingkat",
    pricing: "Harga",
    pricingDesc:
      "kredit gratis, {{planCount}} paket, dan isi ulang paket kredit",
    api: "Dokumentasi API",
    apiDesc: "base URL, autentikasi, endpoint chat dan media, contoh kode",
    blog: "Blog",
    blogDesc: "panduan, perbandingan model, dan catatan pengembangan",
    partners: "Partner",
    partnersDesc: "program untuk kreator, newsletter, dan direktori",
    earn: "Program referral",
    earnDesc: "cara kerja komisi dan pencairan",
    selfHost: "Host sendiri",
    selfHostDesc: "jalankan instance Anda sendiri di perangkat keras Anda",
    framework: "Framework next-vibe",
    frameworkDesc: "stack open source di balik {{appName}}",
    refusalIndex: "Indeks penolakan",
    refusalIndexDesc:
      "pertanyaan yang sama ke setiap model, setiap minggu: siapa menjawab, siapa mengelak, siapa menolak",
    skills: "Skill",
    skillsDesc:
      "spesialis dan karakter siap pakai, masing-masing dengan prompt, model, dan tool sendiri",
    help: "Bantuan",
    helpDesc: "FAQ dan kontak",
  },
  answers: {
    heading: "Jawaban singkat",
    intro:
      "Jawaban singkat untuk pertanyaan yang sering diajukan tentang AI tanpa sensor. Masing-masing menautkan ke jawaban lengkap dengan tabel dan sumber.",
    more: "Jawaban lengkap",
  },
  compare: {
    heading: "Perbandingan",
  },
  blog: {
    heading: "Artikel blog",
  },
  optional: {
    heading: "Opsional",
    full: "Versi lengkap",
    fullDesc: "file ini plus daftar model lengkap",
    sitemap: "Sitemap",
    sitemapDesc: "setiap halaman publik dalam setiap bahasa",
    about: "Tentang kami",
    privacy: "Kebijakan privasi",
    terms: "Ketentuan layanan",
    imprint: "Impressum",
  },
  full: {
    chatHeading: "Model chat",
    chatIntro:
      "Model chat saat ini. Harga per pesan berlaku untuk satu giliran chat biasa ({{inputTokens}} token input, {{outputTokens}} token output) di provider termurah.",
    chatLine:
      "{{lab}}, {{tier}}, context {{context}} token, sekitar {{credits}} kredit per pesan",
    legacyHeading: "Model chat lama, masih tersedia",
    legacySuccessor: "digantikan oleh {{successor}}",
    mediaHeading: "Model media",
    mediaLine: "{{lab}}, {{type}}",
    mediaTypes: {
      image: "pembuatan gambar",
      video: "pembuatan video",
      audio: "pembuatan musik",
      tts: "teks ke suara",
      stt: "suara ke teks",
    },
  },
};
