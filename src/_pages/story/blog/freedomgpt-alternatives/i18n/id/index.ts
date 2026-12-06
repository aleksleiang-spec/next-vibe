import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  meta: {
    title: "Alternatif FreedomGPT Tanpa Sensor (2026): Uji & Harga",
    description:
      "Alternatif FreedomGPT tanpa sensor: {{appName}}, Venice, NanoGPT, LM Studio, dan Ollama. Cloud vs lokal, biaya nyata per pesan, privasi, dan kuota gratis.",
    category: "Perbandingan",
    imageAlt: "Alternatif FreedomGPT, dibandingkan berdampingan",
    keywords:
      "alternatif FreedomGPT, pengganti FreedomGPT, situs seperti FreedomGPT, aplikasi seperti FreedomGPT, FreedomGPT vs Venice, FreedomGPT Liberty, alternatif FreedomGPT desktop, aplikasi AI tanpa sensor, chat AI tanpa sensor, AI bebas sensor, {{appName}}",
  },
  hero: {
    backToBlog: "Kembali ke blog",
    category: "Perbandingan",
    readTime: "9 menit baca",
    title: "Alternatif FreedomGPT untuk AI online dan offline",
    subtitle:
      "{{count}} alternatif plus {{appName}}, dibandingkan berdasarkan isi halaman harga, privasi, dan filter mereka sendiri.",
  },
  intro: {
    lead: "FreedomGPT menawarkan satu langganan untuk ratusan model, termasuk yang tanpa sensor. Idenya bagus. Masalahnya: model tanpa sensor itu tidak pernah disebutkan namanya, kebijakan privasinya tidak menjanjikan privasi, dan aplikasi desktopnya sudah bertahun-tahun tidak diperbarui.",
    p2: "Di bawah ini: apa yang sebenarnya dijanjikan FreedomGPT, apa yang bisa dibeli dengan kreditnya, dan {{count}} alternatif yang dicek di halaman mereka sendiri. Fakta FreedomGPT per {{fgDate}}, yang lain per {{date}}. Kami sebutkan di mana mereka lebih unggul dari kami.",
    relation:
      "Terus terang: kami pelanggan FreedomGPT. {{freedomGptExamples}} berjalan di {{appName}} lewat API milik FreedomGPT sendiri.",
  },
  fg: {
    title: "Yang Anda dapat dari FreedomGPT",
    intro:
      "Dari halaman utama, halaman harga, ketentuan, kebijakan privasi, dan dokumentasi API-nya, dibaca pada {{fgDate}}.",
    models:
      "Model: halaman utamanya mengklaim 400+ model dalam satu langganan dan menyebut ChatGPT, Claude, Gemini, Grok, Kimi, GLM, DeepSeek, Qwen, Llama, dan lainnya. Ada janji opsi tanpa sensor, tapi tidak ada satu pun model tanpa sensor yang disebut namanya. API-nya default ke model bernama Liberty tanpa penjelasan model apa itu.",
    filter:
      "Filter: ketentuannya hanya mengizinkan penggunaan untuk tujuan yang sah dan etis, tanpa rincian lebih lanjut. Tidak ada batas usia minimum yang disebutkan.",
    price:
      "Harga: gratis dicoba tanpa kartu dan tanpa akun. Pro seharga {{proPrice}} per bulan untuk {{proCredits}} kredit. Perkiraan mereka sendiri: sekitar {{replyCost}} kredit per balasan premium, {{imageCost}} per gambar, {{videoCost}} per video lima detik.",
    bonus:
      "Bonus daftar: 100 kredit, tapi hanya untuk akun Google, Apple, atau X baru yang memenuhi syarat. Pendaftaran dengan email dan kata sandi tidak dapat apa-apa.",
    privacy:
      "Privasi: halaman utamanya meminta Anda tidak menganggap ada anonimitas atau nol penyimpanan data. Kebijakan privasinya menyebut FreedomGPT boleh mengumpulkan dan menyimpan informasi apa pun yang Anda berikan, pengguna tidak punya ekspektasi privasi, dan pesan dikirim ke penyedia AI untuk membuat balasan. Tidak ada masa penyimpanan yang disebutkan.",
    apps: "Aplikasi dan API: web, iPhone, dan Android. API-nya punya endpoint chat, gambar, panggilan telepon, dan video, tapi balasannya memakai format FreedomGPT sendiri, bukan skema OpenAI, dan dokumentasinya tidak mencantumkan harga per token. Commit terakhir aplikasi desktop open source-nya bertanggal {{desktopDate}}.",
    why: "Kenapa orang mencari pengganti: mereka ingin tahu apa yang benar-benar didapat dalam sebulan, ingin aplikasi offline yang masih dirawat, atau ingin kebijakan privasi yang menjauhkan chat dari server.",
    sourceHome: "Halaman utama FreedomGPT",
    sourcePricing: "Harga FreedomGPT",
    sourcePrivacy: "Kebijakan privasi FreedomGPT",
    sourceTerms: "Ketentuan layanan FreedomGPT",
    sourceApi: "Dokumentasi API FreedomGPT",
    sourceRepo: "Repo desktop FreedomGPT",
  },
  credits: {
    title: "Apa yang didapat dengan {{proPrice}} per bulan di FreedomGPT",
    intro:
      "{{proCredits}} kredit dibagi perkiraan FreedomGPT sendiri. Pilih salah satu, atau campur.",
    replies:
      "Sekitar {{replies}} balasan premium, masing-masing {{replyCost}} kredit.",
    images:
      "Atau sekitar {{images}} gambar, masing-masing {{imageCost}} kredit.",
    videos:
      "Atau {{videos}} video lima detik, masing-masing {{videoCost}} kredit.",
    us: "Di {{appName}}, setiap halaman model menampilkan harga per pesan secara langsung sebelum Anda mengirim, dan paket mulai {{subPrice}} per bulan untuk {{subCredits}} kredit. Model murah membuat paket bertahan lama, model frontier lebih cepat habis. Anda bisa lihat mana yang mana.",
  },
  criteria: {
    title: "Yang perlu dibandingkan sebelum pindah",
    intro: "Lima pertanyaan yang menentukan.",
    models:
      "Model: berapa yang tanpa sensor, jenis apa (abliterated atau benar-benar tanpa sensor), dan apakah Claude, GPT, dan Gemini ada di tempat yang sama?",
    filter:
      "Filter: apa yang benar-benar dilarang ketentuannya, dan apakah label tanpa sensor berarti modelnya memang menjawab.",
    privacy:
      "Privasi: di mana chat Anda disimpan, siapa lagi yang menerimanya, dan berapa lama disimpan.",
    price:
      "Harga: berapa balasan, gambar, dan video yang didapat dalam sebulan. Bukan sekadar harga di label.",
    offline:
      "Offline: apakah ada opsi lokal yang masih dirawat, atau hanya aplikasi cloud?",
  },
  table: {
    title: "Semua opsi dalam satu tabel",
  },
  us: {
    title: "{{appName}}: model tanpa sensor, dengan nama dan harga jelas",
    intro:
      "{{modelCount}} model dalam satu chat dan satu saldo. Anda memilih model per pesan, dan setiap model punya halamannya sendiri.",
    models:
      "Model: {{uncensored}} tanpa sensor, berdampingan dengan {{mainstream}} mainstream dan {{open}} open. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga menghasilkan model dengan opini politik yang berlawanan.",
    liberty:
      "Liberty milik FreedomGPT juga ada di sini ({{freedomGptExamples}}), berdampingan dengan versi abliterated GLM, DeepSeek, dan Kimi. Bandingkan jawabannya dengan model lain di thread yang sama.",
    libertyOff:
      "Versi abliterated GLM, DeepSeek, dan Kimi berdampingan dengan Claude, GPT, dan Gemini. Bandingkan jawaban di thread yang sama.",
    privacy:
      "Privasi: chat incognito tersimpan di local storage browser Anda, tanpa perlu akun. Chat privat hanya disimpan di akun Anda.",
    price:
      "Harga: {{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter. Paket mulai {{subPrice}} per bulan. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali.",
    open: "Open source: seluruh platform ada di GitHub dan aktif dikembangkan. Self-host jika Anda ingin instance sendiri.",
    weak: "Kelemahan kami: tidak ada paket flat serba termasuk, dan video di sini juga makan kredit sungguhan. Mulai gratis tanpa akun di FreedomGPT semudah di tempat kami.",
    hubLink:
      "AI tanpa sensor: semua model tanpa sensor, dengan konteks dan harga",
    abliteratedLink: "Model abliterated yang bisa diajak chat di browser",
    libertyLink: "Lihat FreedomGPT Liberty di {{appName}}",
    ownLink: "Lihat {{ownModel}}",
  },
  list: {
    title: "{{count}} alternatif, satu per satu",
    intro:
      "Dari halaman mereka sendiri, dicek {{date}}. Apa itu, model apa yang tersedia, apa yang diizinkan filternya, apa yang terjadi pada chat Anda.",
    heading: "{{number}}. {{name}}: {{kind}}",
    models: "Model:",
    filter: "Filter:",
    privacy: "Privasi:",
    price: "Harga:",
    priceValue: "Tier gratis: {{free}}. Berbayar: {{plans}}.",
    pro: "Kelebihan utama:",
    con: "Kekurangan:",
    forWho: "Pilih jika:",
    versusLink: "{{appName}} vs {{name}}: perbandingan lengkap",
    visit: "Kunjungi {{name}}",
  },
  privacy: {
    title: "Privasi: baca kebijakannya, bukan slogannya",
    intro: "Apa yang benar-benar tertulis di masing-masing pihak.",
    fg: "FreedomGPT: kebijakannya menyebut pengguna tidak punya ekspektasi privasi dan mereka boleh menyimpan apa pun yang Anda berikan. Pesan dikirim ke penyedia AI. Tidak ada masa penyimpanan yang disebutkan. Halaman utamanya sendiri meminta Anda tidak menganggap ada anonimitas.",
    us: "{{appName}} incognito: chat tersimpan di local storage browser Anda, bukan di server kami. Hapus data browser dan chat itu hilang.",
    local:
      "LM Studio dan Ollama: model berjalan di perangkat Anda dan prompt tidak pernah keluar. Harganya adalah hardware Anda sendiri.",
    callout:
      "Model yang di-host mana pun melihat prompt yang dijawabnya. Riwayat di perangkat Anda menjauhkan chat dari server perusahaan, bukan dari modelnya.",
  },
  faq: {
    title: "FAQ",
    what: {
      q: "Apa itu FreedomGPT?",
      a: "Layanan chat yang menjual satu langganan untuk, menurut klaimnya, 400+ model, termasuk opsi tanpa sensor, di web, iPhone, dan Android, ditambah API dengan Liberty sebagai model bawaan. Bisa dicoba gratis tanpa kartu atau akun. Pro seharga {{proPrice}} per bulan untuk {{proCredits}} kredit. Kebijakan privasinya menyatakan bahwa pengguna tidak bisa mengharapkan privasi.",
    },
    best: {
      q: "Apa alternatif FreedomGPT terbaik?",
      a: "Tergantung apa yang Anda cari. Riwayat chat di perangkat sendiri dan katalog besar: Venice. Bayar sesuai pemakaian tanpa langganan: NanoGPT. Satu model blak-blakan dengan pandangan dunianya sendiri: uncensored.ai. Sepenuhnya offline: LM Studio atau Ollama. Model tanpa sensor, open, dan mainstream dengan harga per pesan yang terbuka, dalam satu chat: {{appName}}.",
    },
    free: {
      q: "Adakah alternatif FreedomGPT yang gratis?",
      a: "Ada. Ollama gratis dan open source di hardware Anda sendiri, LM Studio gratis dijalankan secara lokal. {{appName}} memberi {{guestCredits}} kredit gratis per bulan tanpa akun dan {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter, termasuk model tanpa sensor setelah konfirmasi 18+ satu kali.",
    },
    liberty: {
      q: "Bisakah saya tetap memakai FreedomGPT Liberty di tempat lain?",
      a: "Bisa. {{appName}} menyajikan {{freedomGptExamples}} lewat API milik FreedomGPT sendiri, jadi Anda bisa menjalankan Liberty berdampingan dengan {{uncensored}} model tanpa sensor lain dan membandingkan jawabannya.",
      aOff: "Liberty adalah model milik FreedomGPT. Di {{appName}} Anda mendapat {{uncensored}} model tanpa sensor lain, abliterated dan benar-benar tanpa sensor, dalam satu chat.",
    },
    desktop: {
      q: "Apakah aplikasi desktop FreedomGPT masih dirawat?",
      a: "Repo GitHub open source-nya menunjukkan commit terakhir pada {{desktopDate}}. Untuk pemakaian offline saat ini, Ollama dan LM Studio adalah opsi yang masih dirawat.",
    },
    private: {
      q: "Alternatif mana yang paling privat?",
      a: "Runner lokal: Ollama atau LM Studio menyimpan setiap prompt di perangkat Anda. Di antara opsi online, Venice dan {{appName}} incognito menyimpan riwayat chat di browser Anda. Kebijakan FreedomGPT membagikan pesan ke penyedia AI pihak ketiga.",
    },
    api: {
      q: "Alternatif mana yang punya API tanpa sensor?",
      a: "Venice, NanoGPT, uncensored.ai, Gab AI, dan {{appName}} semuanya menawarkan API yang kompatibel OpenAI. FreedomGPT juga punya, dengan format respons sendiri dan tanpa harga di dokumentasinya. Untuk bobot abliterated khusus lewat API, OpenUncensored, Refuseless, dan NEAR AI Cloud menjualnya dengan harga provider. Di {{appName}}, paket apa pun mulai {{apiSubPrice}} per bulan membuka akses API.",
    },
    gabLink: "Alternatif Gab AI, dibandingkan",
    nofilterLink: "Alternatif NoFilterGPT, dibandingkan",
    noGpuLink: "Jalankan model tanpa sensor tanpa GPU",
    openRouterLink: "Alternatif OpenRouter tanpa sensor, dibandingkan",
    apiLink: "API LLM tanpa sensor: model id, kode, dan batasan",
  },
  cta: {
    title: "Tahu apa yang Anda bayar. Lalu tanyakan apa saja.",
    subtitle:
      "{{guestCredits}} kredit gratis per bulan, tanpa perlu akun. Mulai incognito dan coba model apa pun.",
    start: "Mulai chat incognito",
    models: "Lihat model tanpa sensor",
  },
};
