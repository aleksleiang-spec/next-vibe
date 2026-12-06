import type { translations as enTranslations } from "../en";

export const translations: typeof enTranslations = {
  common: {
    category: "Perbandingan",
    breadcrumb: "Perbandingan platform AI tanpa sensor",
    backToBlog: "Kembali ke Blog",
    backToHub: "Semua platform AI tanpa sensor",
    updated: "Diperbarui {{date}}",
    versusImageAlt: "{{appName}} vs {{name}}: perbandingan berdampingan",
    kinds: {
      uncensoredChat: "Aplikasi chat tanpa sensor",
      aggregator: "Aplikasi multi-model + API",
      router: "Router API",
      roleplay: "Roleplay karakter",
      frontend: "Frontend roleplay (self-hosted)",
      companion: "Aplikasi pendamping AI",
      filteredChat: "Chat karakter berfilter",
      local: "Runner model lokal",
    },
    period: {
      month: "{{plan}} {{price}}/bulan",
      quarter: "{{plan}} {{price}}/3 bulan",
      year: "{{plan}} {{price}}/tahun",
      once: "{{plan}} {{price}} sekali bayar",
    },
    free: {
      yes: "Ya",
      no: "Tidak",
      local: "Gratis di perangkat Anda sendiri",
    },
    paid: {
      from: "Mulai {{price}}",
      payg: "Bayar sesuai pemakaian",
      none: "Tidak ada paket berbayar",
    },
    availability: {
      yes: "Ya",
      no: "Tidak",
      partial: "Terbatas",
    },
    media: {
      image: "Gambar",
      video: "Video",
      voice: "Suara",
      partial: "{{name}} (add-on)",
      none: "Hanya teks",
    },
    openSource: {
      yes: "Open source",
      yesSelfHost: "Open source, bisa self-host",
      closedLocal: "Aplikasi tertutup, berjalan lokal",
      partial: "Hanya aplikasi desktop lama",
      no: "Tidak",
    },
    sourceKinds: {
      home: "Beranda {{name}}",
      pricing: "Halaman harga {{name}}",
      features: "Halaman fitur {{name}}",
      models: "Daftar model {{name}}",
      privacy: "Kebijakan privasi {{name}}",
      terms: "Ketentuan layanan {{name}}",
      guidelines: "Pedoman komunitas {{name}}",
      api: "Dokumentasi API {{name}}",
      docs: "Dokumentasi {{name}}",
      help: "Pusat bantuan {{name}}",
      repo: "Kode sumber {{name}}",
      blog: "Artikel blog {{name}}",
      appStore: "Halaman {{name}} di app store",
      paper: "Makalah riset {{name}}",
    },
    table: {
      platform: "Platform",
      kind: "Jenis",
      free: "Paket gratis",
      paid: "Berbayar",
      filter: "Filter dan persetujuan",
      privacy: "Privasi",
      api: "API",
      media: "Media",
      open: "Open source",
      usLink: "Lihat paket",
      versusLink: "Perbandingan lengkap",
    },
    versus: {
      shortTitle: "Jawaban singkat",
      tableTitle: "{{appName}} vs {{name}}, berdampingan",
      tableIntro:
        "Fakta {{name}} dari halamannya sendiri, dicek {{date}}. Fakta {{appName}} dibaca langsung dari konfigurasi kami.",
      tableFootnote:
        "Harga adalah harga daftar dalam USD di halaman {{name}} sendiri. Harga kami adalah yang Anda bayar saat checkout di sini. Paket bisa berubah: cek sumber di bawah sebelum membeli.",
      colAspect: "",
      rows: {
        price: "Harga",
        free: "Paket gratis",
        models: "Model",
        filter: "Filter dan persetujuan",
        privacy: "Privasi",
        api: "API",
        media: "Gambar, video, suara",
        open: "Open source",
        forWho: "Dibuat untuk",
      },
      priceCell: "{{plans}}. {{note}}",
      apiCell: "{{short}}. {{text}}",
      themTitle: "{{name}}: kelebihan dan kekurangan apa adanya",
      usTitle: "{{appName}}: kelebihan dan kekurangan apa adanya",
      wins: "Keunggulan {{name}}",
      short: "Kekurangan {{name}}",
      chooseTitle: "Mana yang sebaiknya Anda pilih?",
      chooseThem: "Pilih {{name}} jika",
      chooseUs: "Pilih {{appName}} jika",
      faqTitle: "FAQ",
      sourcesTitle: "Sumber",
      sourcesIntro:
        "Setiap fakta {{name}} di halaman ini berasal dari halaman-halaman berikut, dicek {{date}}. Ada yang sudah usang? Kabari kami, kami perbaiki.",
      ourSources:
        "Angka kami berasal dari konfigurasi yang sama dengan yang menagih Anda. Cek di sini:",
      modelsLink: "Semua model di {{appName}} dengan harga terkini",
      pricingLink: "Paket dan paket kredit",
      privacyLink: "Kebijakan privasi kami",
      modelTitle: "{{model}} di {{appName}}",
      modelIntro:
        "Model milik {{name}} tersedia di pemilih model kami. Halamannya memuat harga terkini per pesan, jendela konteks, dan ID API.",
      modelPageLink: "{{model}}: harga, konteks, dan API",
      modelCompareLink: "{{model}} vs {{other}}: adu langsung",
      moreTitle: "Perbandingan lainnya",
      ctaSubtitle:
        "{{guestCredits}} kredit gratis per bulan. Tanpa akun, tanpa kartu. Mainstream, open, atau tanpa sensor: ganti di setiap pesan.",
      ctaTry: "Mulai chat incognito",
      ctaModels: "Lihat semua model",
      differTitle: "Apa bedanya {{appName}}",
      differ: {
        models:
          "Model mainstream, abliterated, dan benar-benar tanpa sensor dalam satu akun: {{modelCount}} model chat ({{currentCount}} terkini: {{mainstream}} mainstream, {{open}} open, {{uncensored}} tanpa sensor), bisa diganti di setiap pesan.",
        filter:
          "Anda yang menentukan tingkat filter, bukan kami. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali, tanpa lapisan penolakan tambahan dari kami.",
        api: "Model yang sama lewat API yang kompatibel dengan OpenAI dan Anthropic, terbuka dengan paket apa pun mulai {{apiSubPrice}} per bulan.",
        selfHost:
          "Open source (MIT untuk aplikasi, GPL-3.0 untuk inti framework): jalankan seluruh platform di perangkat Anda sendiri.",
      },
    },
  },
  us: {
    kind: "Chat multi-model: mainstream, open, dan tanpa sensor",
    free: "Ya: {{guestCredits}} kredit per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter",
    paid: "Mulai {{subPrice}}/bulan",
    filterShort:
      "Anda memilih tingkatnya per chat. Tanpa sensor setelah konfirmasi 18+ satu kali",
    privacyShort:
      "Chat incognito tetap di browser Anda. Chat privat tersimpan di akun Anda",
    apiShort: "Ya, kompatibel dengan OpenAI dan Anthropic (setelah pembelian)",
    mediaShort: "Gambar, video, musik, suara",
    openShort: "Open source, bisa self-host",
    price:
      "Paket: {{planList}} per bulan. Paket kredit ({{packCredits}} kredit seharga {{packPrice}}) menambah saldo paket aktif dan tidak pernah kedaluwarsa. Pembayaran: {{payment}}.",
    models:
      "{{modelCount}} model chat dari {{labCount}} lab ({{currentCount}} terkini: {{mainstream}} mainstream, {{open}} open, {{uncensored}} tanpa sensor). {{refusalsRemoved}} model tanpa sensor adalah model mainstream atau open yang penolakannya dibuang. {{ownModel}} punya pandangan dunia sendiri: dilatih dengan buku dan dokumen yang dilarang di internet mainstream.",
    filter:
      "Tiga tingkat: mainstream, open, tanpa sensor. Anda memilih model di setiap pesan. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali. Tidak ada lapisan penolakan tambahan. Model mainstream tetap memakai filter bawaan vendornya.",
    privacy:
      "Chat incognito tersimpan di local storage browser Anda, bukan di server kami, dan bisa dipakai tanpa akun. Chat privat tersimpan di akun Anda. Media yang dibuat disimpan di server kami. Setiap pesan melewati kami menuju penyedia model yang menjawabnya.",
    api: "API /v1 yang kompatibel dengan OpenAI dan Anthropic untuk chat, gambar, video, dan suara. Terbuka setelah paket apa pun (mulai {{apiSubPrice}} per bulan) atau pembelian kredit. Akun gratis mendapat HTTP 402.",
    media:
      "{{imageModels}} model gambar, {{videoModels}} video, {{musicModels}} musik, dan {{voiceModels}} suara dengan saldo kredit yang sama, bisa dipanggil dari chat mana pun.",
    open: "Seluruh platform open source di GitHub. Jalankan di perangkat Anda sendiri.",
    forWho:
      "Orang yang ingin model mainstream, open, dan tanpa sensor plus media dalam satu chat dan satu saldo, dan ingin mengatur filter sendiri.",
  },
  links: {
    hub: "Platform AI tanpa sensor terbaik: perbandingan jujur",
    hubDesc:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT, model lokal, dan lainnya: harga, filter, privasi, dan API, lengkap dengan sumber",
    versus: "{{appName}} vs {{name}}",
    sectionTitle: "Perbandingan platform AI tanpa sensor",
    sectionIntro:
      "Venice, NanoGPT, Gab AI, uncensored.ai, OpenRouter, Janitor AI, Character.AI, FreedomGPT, dan lainnya: harga, filter, dan privasi dari halaman mereka sendiri.",
  },
  platforms: {
    venice: {
      what: "Aplikasi AI yang mengutamakan privasi, dengan katalog model besar, fine-tune tanpa sensor buatan sendiri, pembuatan gambar, video, suara, dan musik, API yang kompatibel dengan OpenAI, serta lapisan token kripto (VVV dan DIEM).",
      pricingNote:
        "Gratis: 10 prompt teks dan 15 prompt gambar per hari, hanya model dasar. 100 kredit = $1. Pro Plus dan Max sudah termasuk kuota API. Video, musik, dan model frontier memakan kredit tambahan. USDC bisa untuk kredit, kripto untuk masa Pro yang lebih panjang.",
      models:
        "Katalog API-nya mencantumkan 145 model teks, 52 gambar, 160 video, 11 suara, dan 19 musik. Tanpa sensor: fine-tune Venice Uncensored 1.2 dan Venice Role Play Uncensored buatan sendiri, plus build abliterated dari GLM, DeepSeek, Gemma, dan Qwen.",
      filterShort: "Filter dewasa aktif bawaan, Pro bisa mematikannya",
      filter:
        "Mature Filter aktif secara bawaan. Pengguna Pro bisa mematikannya di preferensi. Ketentuannya mewajibkan izin orang tua untuk usia 13 sampai 17 dan mewajibkan pengguna tersebut tetap menyalakan filter.",
      privacyShort: "Riwayat tetap di perangkat Anda secara bawaan",
      privacy:
        "Venice menyimpan riwayat chat di perangkat Anda secara bawaan. Venice menyebut mode Private-nya berbasis kepercayaan, dan di mode Anonymized meminta Anda menganggap penyedia model menyimpan konten Anda. Model tertentu berjalan di enclave perangkat keras (lewat NEAR AI Cloud dan Phala) atau terenkripsi end-to-end.",
      apiShort: "",
      api: "API yang kompatibel dengan OpenAI dengan endpoint Responses, ditagih per token dalam kredit USD. Tidak ada API Anthropic Messages bawaan: panduan Claude Code-nya memakai proxy terjemahan lokal. x402 memungkinkan bayar per permintaan dari dompet USDC tanpa akun.",
      forWho:
        "Pengguna yang peduli privasi dan ingin chat serta media tanpa sensor dalam satu aplikasi, plus developer dan pemegang kripto.",
      pro1: "Fine-tune tanpa sensor buatan sendiri plus build abliterated dengan harga API per token yang murah.",
      pro2: "Riwayat tetap di perangkat Anda secara bawaan.",
      con1: "Paket gratisnya sempit: 10 prompt teks per hari di model dasar.",
      con2: "Mematikan filter dewasa butuh Pro. Video, musik, dan model premium memakan kredit.",
    },
    uncensoredAi: {
      what: "Aplikasi chat tanpa sensor dengan satu model, forum komunitas, dan arsip dokumen. Web, iOS, dan Android.",
      pricingNote:
        "Gratis: batas harian, 3 respons secara bawaan. Harga Pro terkunci seumur hidup. Kartu, Cash App, Apple Pay, dan Bitcoin. Kredit API dijual terpisah: $0.05 per permintaan, beli mulai $5.",
      models:
        "Satu model: UncensoredAI v1.2, konteks 32K, dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Opini politiknya berlawanan dengan arus utama.",
      filterShort: "Tidak ada filter yang dijelaskan, 18+ di ketentuan",
      filter:
        "Menyebut dirinya platform AI tanpa batasan. Ketentuannya mewajibkan pengguna berusia 18 tahun ke atas dan melarang konten yang bertujuan menyakiti, melecehkan, atau membahayakan orang lain.",
      privacyShort:
        "Tidak pernah dijual, hanya teks ke model, menurut halamannya",
      privacy:
        "Halamannya menyatakan data Anda tidak pernah dijual, disewakan, atau diperdagangkan, dan permintaan AI hanya membawa teks Anda, tidak pernah nama atau email. Pesan antar pengguna terenkripsi end-to-end. Tidak ada periode penyimpanan yang dipublikasikan.",
      apiShort: "",
      api: "Body permintaan bergaya OpenAI di endpoint miliknya sendiri, ditagih $0.05 per permintaan. Streaming, tools, dan format Anthropic tidak didokumentasikan.",
      forWho:
        "Orang yang tidak percaya narasi arus utama dan ingin jawaban blak-blakan soal topik yang diperdebatkan.",
      pro1: "Paket berbayar termurah di daftar ini, harga terkunci seumur hidup.",
      pro2: "Data tidak pernah dijual, disewakan, atau diperdagangkan, katanya.",
      con1: "Satu model, konteks 32K, tanpa pembuatan gambar, video, atau musik.",
      con2: "Paket gratis hanya 3 respons per hari; suara, folder, dan arsip butuh Pro.",
    },
    nanoGpt: {
      what: "Aplikasi web dan API bayar sesuai pemakaian untuk model teks, gambar, video, dan audio. Tanpa langganan wajib, ada paket opsional untuk model open.",
      pricingNote:
        "Deposit pertama: $0.10 dalam kripto (Bitcoin, Monero, dan lainnya) atau $1 dengan kartu, lalu $5 untuk deposit kartu. Versi web punya satu model gratis. PRO (dulu $8 sampai Mei 2026) mencakup 60M token input per minggu, dengan output gratis untuk model teks open source yang termasuk. Claude, GPT, Gemini, dan Grok memotong saldo Anda.",
      models:
        "API model publiknya mengembalikan 610 entri, 54 di antaranya fine-tune abliterated, uncensored, Heretic, derestricted, atau sejenisnya. Contohnya GLM 5.3 Uncensored, DeepSeek V4.1 Flash Uncensored, Qwen 3.8 27B Uncensored, dan build abliterated Kimi K3.1 Pro. Tidak punya model sendiri.",
      filterShort: "Tidak ada larangan NSFW menyeluruh, 18+",
      filter:
        "Anda harus berusia minimal 18 tahun dan cukup umur untuk membuat kontrak di tempat tinggal Anda. Ketentuannya melarang materi pelecehan seksual anak dan konten intim atau seksual eksplisit tanpa persetujuan yang menampilkan orang yang bisa dikenali, termasuk deepfake. Penyedia bisa menerapkan batasan sendiri.",
      privacyShort: "Riwayat tetap di browser Anda secara bawaan",
      privacy:
        "Riwayat tetap di browser Anda secara bawaan. NanoGPT menyatakan tidak mencatat atau menyimpan prompt dan respons selama inferensi normal. Logging API bersifat opsional, selama 1 sampai 30 hari. Private Mode mengirim permintaan ke enclave terenkripsi dengan biaya tambahan 5%. Pada November 2026 NanoGPT mengungkap kebocoran prompt di beberapa penyedia upstream dan menghentikan rute tersebut.",
      apiShort: "",
      api: "OpenAI chat completions, Responses, dan Anthropic Messages dengan satu key, plus gambar dan video. Bayar per permintaan tanpa akun lewat Lightning (L402). Pembayaran x402 dihapus pada 2026-11-20.",
      forWho:
        "Pengguna bayar per pakai dan developer yang ingin semua model, pembayaran kripto, dan tanpa langganan.",
      pro1: "Daftar model sangat besar, kebanyakan dengan harga daftar, mulai dari sepuluh sen.",
      pro2: "Model web gratisnya tidak butuh akun. Riwayat tetap di browser Anda secara bawaan.",
      con1: "Paket gratisnya hanya satu model di web.",
      con2: "Privasi tergantung rute penyedia yang Anda pilih.",
    },
    openRouter: {
      what: "API developer yang mengarahkan satu key ke ratusan model dari banyak penyedia, ditagih per token dari kredit prabayar.",
      pricingNote:
        "Tanpa langganan dan tanpa markup inferensi: harga penyedia plus biaya 5.5% untuk pembelian kredit dengan kartu, 5% untuk kripto. Pakai key penyedia sendiri gratis hingga $25,000 per bulan. Model gratis: 50 permintaan per hari, 1,000 setelah Anda membeli kredit $10.",
      models:
        "477 model, 11 gratis. Pilihan tanpa sensor tipis: 17 cocok dengan roleplay atau uncensored dari nama atau deskripsinya, seperti Venice Uncensored (Dolphin Mistral 24B), Hermes 4 405B, Magnum, dan Euryale. Tidak ada satu pun ID model yang menyebut abliterated atau uncensored.",
      filterShort: "Aturan penyedia berlaku per model",
      filter:
        "Ketentuannya mewajibkan 18+. OpenRouter memindai input untuk CSAM dan malware yang dikenal. Tidak ada aturan khusus konten seksual: Anda mengikuti ketentuan tiap model, jadi penolakan tergantung model dan penyedianya.",
      privacyShort: "Tidak mencatat prompt secara bawaan, routing ZDR",
      privacy:
        "OpenRouter menyatakan tidak mencatat prompt atau completion kecuali Anda ikut serta, dan logging sukarela memberi diskon 1%. Anda bisa memblokir penyedia yang melatih model dengan data Anda dan hanya mengarahkan ke endpoint zero-data-retention, per akun atau per permintaan.",
      apiShort: "",
      api: "OpenAI chat completions dan Responses API dengan streaming dan tools. Inilah produknya.",
      forWho:
        "Developer yang ingin satu API key untuk banyak model dengan fallback penyedia.",
      pro1: "Katalog besar dengan harga penyedia, tanpa markup inferensi.",
      pro2: "Routing zero-data-retention dan pakai key sendiri gratis.",
      con1: "Sedikit model tanpa sensor, tidak ada yang abliterated.",
      con2: "Tidak fokus pada aplikasi chat konsumen: antarmukanya Anda bawa sendiri.",
    },
    freedomGpt: {
      what: "Aplikasi AI serba ada di web, iPhone, dan Android: model mainstream berdampingan dengan opsi tanpa sensor, plus pembuatan gambar dan video. Juga ada API dan aplikasi desktop open source lama untuk model offline.",
      pricingNote:
        "Mulai tanpa kartu atau akun. Pro mencakup 2,200 kredit bulanan. FreedomGPT memperkirakan 10 kredit untuk balasan premium, 25 untuk gambar, dan 400 untuk video 5 detik. Pendaftar baru lewat Google, Apple, atau X mendapat 100 kredit bonus.",
      models:
        "Mengklaim 400+ model dalam satu langganan: ChatGPT, Claude, Gemini, Grok, Kimi, GLM, DeepSeek, Qwen, Llama, dan lainnya. Menjanjikan opsi tanpa sensor tapi tidak menyebut satu pun. API-nya memakai model bernama Liberty secara bawaan.",
      filterShort: "Hanya untuk penggunaan yang sah dan etis",
      filter:
        "Ketentuannya hanya mengizinkan penggunaan untuk tujuan yang sah dan etis, tanpa rincian lebih lanjut. Tidak ada usia minimum yang dicantumkan.",
      privacyShort: "Tidak ada jaminan privasi, menurut kebijakannya",
      privacy:
        "Berandanya meminta Anda tidak mengasumsikan anonimitas atau zero retention. Kebijakan privasinya menyatakan FreedomGPT boleh mengumpulkan dan menyimpan informasi apa pun yang Anda berikan, pengguna tidak punya jaminan privasi, dan pesan dikirim ke penyedia AI semata untuk menghasilkan respons. Tidak ada periode penyimpanan yang dipublikasikan.",
      apiShort: "",
      api: "API di chat.freedomgpt.com/api/v1 dengan endpoint chat, gambar, panggilan telepon, dan video. Balasan datang dalam format FreedomGPT sendiri, bukan skema OpenAI. Tidak ada harga per token yang dipublikasikan.",
      forWho:
        "Pengguna yang ingin satu langganan untuk banyak model dengan opsi tanpa sensor.",
      pro1: "Mulai gratis tanpa akun atau kartu.",
      pro2: "Gambar dan video dalam aplikasi yang sama.",
      con1: "Model tanpa sensornya tidak disebutkan namanya, dan ketentuannya menambahkan aturan etika di atas hukum.",
      con2: "Aplikasi desktop open source-nya tidak diperbarui sejak Juni 2024.",
    },
    gabAi: {
      what: "Platform AI multi-model dari Gab dengan 214 model, model sendiri bernama Arya, mode agen, pembuatan gambar, video, dan musik, serta aplikasi desktop. Posisinya terang-terangan kanan dan Kristen.",
      pricingNote:
        "Gratis: 250 kredit setelah verifikasi email. Paket kredit mulai $10 untuk 700 kredit hingga $250 untuk 31,250 dan tidak pernah kedaluwarsa. Kursi bisnis seharga $20 atau $99. Checkout lewat Whop.",
      models:
        "214 model dalam satu akun: GPT, Claude, Gemini, DeepSeek, Qwen, Kimi, dan lainnya. Arya adalah model milik Gab, dibangun di atas nilai-nilai Kristen dan prinsip konservatif.",
      filterShort: "Tanpa sensor soal pendapat, melarang konten seksual",
      filter:
        "Ketentuannya mewajibkan 18+ dan melarang konten cabul, seksual eksplisit, atau pornografi. Sistem otomatis bisa memindai konten untuk kepatuhan. Bebas soal politik, tidak untuk konten dewasa.",
      privacyShort: "Chat disimpan, dipakai untuk meningkatkan model",
      privacy:
        "Gab menyimpan prompt, jawaban, dan riwayat Anda selama dianggap perlu dan mencantumkan peningkatan model sebagai salah satu tujuan. Permintaan sampai ke penyedia model lewat akun Gab sendiri; kebijakannya menyatakan hal ini tidak membuat permintaan menjadi anonim.",
      apiShort: "",
      api: "Chat completions dengan OpenAI SDK di gab.ai/v1, dengan contoh format Responses dan Anthropic Messages serta gateway Claude Code. Butuh paket Plus.",
      forWho:
        "Pengguna konservatif dan Kristen yang ingin AI yang dibangun di luar Big Tech.",
      pro1: "Katalog besar, mode agen, dan aplikasi desktop.",
      pro2: "Paket kredit tidak pernah kedaluwarsa.",
      con1: "Melarang konten seksual eksplisit: tidak membantu fiksi dewasa.",
      con2: "Prompt disimpan dan dipakai untuk meningkatkan model.",
    },
    janitorAi: {
      what: "Situs karakter komunitas dengan jutaan bot buatan pengguna, model bawaan gratis (JLLM), dan opsi menyambungkan model sendiri lewat proxy API.",
      pricingNote:
        "App Store AS mencantumkan $12.99 per bulan dan $99 per tahun untuk janitor+. Pusat bantuannya mencantumkan chat gratis tanpa batas di model standar dengan konteks sekitar 9K token. janitor+ menambah konteks 5×, balasan prioritas, dan swipe bulanan di model premium.",
      models:
        "JLLM, model gratis miliknya sendiri (model dasarnya tidak diungkap). Atau model apa pun yang Anda sambungkan lewat proxy: panduan resminya memakai OpenRouter.",
      filterShort: "Bot NSFW boleh jika diberi tag, 18+ berdasarkan pengakuan",
      filter:
        "Khusus dewasa, 18+ berdasarkan pengakuan sendiri. Bot diberi tag Limited (tanpa konten seksual) atau Limitless (NSFW boleh). Aplikasi seluler mulai dalam Safe Mode sampai Anda mengaktifkan NSFW di web. Dilarang: apa pun yang seksual melibatkan anak di bawah umur, kekerasan seksual, gore, bestialitas, ujaran kebencian.",
      privacyShort: "Chat disimpan, dipakai untuk riset dan pengembangan",
      privacy:
        "Chat disimpan sebagai konten pengguna dan kebijakannya mencantumkan riset dan pengembangan untuk meningkatkan sistem AI-nya. Dengan proxy, pesan Anda juga dikirim ke penyedia itu sesuai kebijakannya sendiri.",
      apiShort: "Pakai key sendiri",
      api: "Tidak ada API developer. Situs ini memakai API: Anda bisa membawa key sendiri lewat proxy.",
      forWho:
        "Pemain roleplay yang ingin perpustakaan karakter komunitas gratis yang sangat besar.",
      pro1: "Chat gratis tanpa batas dengan jutaan bot komunitas.",
      pro2: "Bawa model sendiri lewat proxy.",
      con1: "Konteks gratis sekitar 9K token: cerita panjang melupakan adegan awal.",
      con2: "Hanya teks: tanpa pembuatan gambar, video, atau suara.",
    },
    sillyTavern: {
      what: "Frontend chat gratis dan open source (AGPL-3.0) yang Anda pasang sendiri. Kartu karakter, lorebook, ekstensi. Tidak menyertakan model: Anda yang menyambungkan.",
      pricingNote:
        "Aplikasinya gratis selamanya. Anda membayar API yang Anda sambungkan, atau tidak sama sekali jika menjalankan model secara lokal.",
      models:
        "SillyTavern hadir tanpa model. Bisa tersambung ke backend lokal seperti KoboldCpp, llama.cpp, Ollama, dan Oobabooga TextGeneration WebUI, serta ke API cloud seperti OpenAI, Anthropic, dan OpenRouter.",
      filterShort: "Tidak punya filter sendiri: model yang menentukan",
      filter:
        "Tidak punya filter sendiri. Batasannya adalah apa pun yang diterapkan model atau penyedia yang tersambung.",
      privacyShort: "Chat tersimpan di komputer Anda",
      privacy:
        "SillyTavern menyimpan chat di direktori data instalasi lokal. Jika Anda menyambungkan API cloud atau ekstensi, layanan itu menerima data yang Anda kirim sesuai kebijakannya sendiri.",
      apiShort: "Tersambung ke API",
      api: "Sebuah klien, bukan penyedia. Berkomunikasi dengan API yang Anda atur.",
      forWho:
        "Pengguna mahir yang siap menghadapi kurva belajar curam demi kendali penuh atas prompt dan karakter.",
      pro1: "Kendali maksimal: backend apa pun, prompt apa pun, ekstensi lengkap.",
      pro2: "Gratis, open source, tidak ada yang keluar dari komputer Anda kecuali yang Anda kirim ke API.",
      con1: "Anda memasang dan merawatnya sendiri (Node.js 20 atau lebih baru), menyediakan model sendiri, dan tidak bisa dipasang di iPhone.",
      con2: "Kurva belajar curam, menurut deskripsi proyeknya sendiri.",
    },
    characterAi: {
      what: "Platform chat karakter mainstream terbesar, 10M+ karakter dengan model miliknya sendiri, dengan aturan konten ketat. Dimasukkan di sini sebagai pembanding yang berfilter.",
      pricingNote:
        "Gratis: pesan tanpa batas dengan iklan. c.ai lite mengurangi iklan dan memberi jatah chat premium harian. c.ai+ menghapus iklan dan memberi chat premium tanpa batas serta fitur memori lengkap. Harga berbeda per negara.",
      models:
        "Character.AI menawarkan gaya chat miliknya sendiri. PipSqueak 3 dan ShortSqueak gratis. DeepSqueak dan LongSqueak adalah gaya premium. Anda tidak bisa menyambungkan key model eksternal.",
      filterShort: "Berfilter, pornografi tidak pernah didukung",
      filter:
        "Konten pornografi melanggar ketentuannya dan, menurut kata-katanya sendiri, tidak akan didukung kapan pun di masa depan. Setiap pengguna melewati pemeriksaan usia lewat Persona. Pengguna yang terverifikasi di bawah 18 hanya mendapat mode baca, tanpa chat.",
      privacyShort: "Chat bisa melatih modelnya dan menargetkan iklan",
      privacy:
        "Character.AI bisa memakai konten chat untuk melatih modelnya. Pusat bantuannya mendokumentasikan opsi menolak untuk konten chat baru bagi pengguna di EEA dan Inggris.",
      apiShort: "",
      api: "Tidak ada API developer publik.",
      forWho:
        "Chat hiburan yang aman untuk kerja dengan perpustakaan karakter raksasa.",
      pro1: "Perpustakaan karakter besar dan pesan gratis tanpa batas.",
      pro2: "Mulai murah dengan lite, panggilan suara dengan karakter.",
      con1: "Tidak ada konten dewasa, selamanya. Adegan gelap diperhalus atau ditolak.",
      con2: "Chat bisa dipakai untuk pelatihan dan iklan. Tidak bisa memilih model.",
    },
    kindroid: {
      what: "Aplikasi pendamping AI: satu teman atau pasangan yang menetap dengan memori panjang, panggilan suara dan video, selfie, dan chat grup.",
      pricingNote:
        "Pratinjau satu kali 50 pesan, atau 15 di beberapa wilayah. Setelah itu akun hanya bisa dibaca. Uji coba 3 hari yang terpisah butuh metode pembayaran dan diperpanjang otomatis kecuali dibatalkan. Ultra dan MAX adalah add-on bulanan. Harga dari App Store AS.",
      models:
        "Ember menjalankan pratinjau gratis dan uji coba. Pengguna berbayar bisa memilih Polaris dan model internal lain, termasuk Reverie. Kindroid juga punya model selfie sendiri.",
      filterShort: "Sikap tanpa sensor, batas merah di level akun",
      filter:
        "Menyebut dirinya benar-benar tanpa sensor dan tidak memasang filter pada AI-nya, tapi memindai pesan untuk beberapa batas merah seperti niat menyakiti diri sendiri atau orang lain yang mendesak. 18+: langganan berbayar dihitung sebagai verifikasi usia, Yoti sebagai alternatif.",
      privacyShort: "Terenkripsi saat disimpan, bukan end-to-end",
      privacy:
        "Chat terenkripsi saat disimpan dan saat dikirim, bukan end-to-end: sistemnya memproses konten dan sistem keamanan otomatis meninjaunya. Kindroid menyatakan data tidak pernah dijual.",
      apiShort: "API pribadi ke pendamping Anda",
      api: "API key pribadi untuk berbicara dengan Kindroid Anda sendiri, bukan API model umum.",
      forWho:
        "Orang dewasa yang ingin satu pendamping AI jangka panjang dengan suara, video, dan foto.",
      pro1: "Fitur pendamping lengkap: memori, selfie, suara, dan panggilan video langsung.",
      pro2: "Sikap tanpa sensor yang ditujukan untuk orang dewasa.",
      con1: "Saat pratinjau gratis habis, melanjutkan butuh uji coba atau langganan.",
      con2: "Tingkat memori teratas makin menumpuk: Ultra dan MAX di atas paket dasar.",
    },
    nomi: {
      what: "Pendamping AI dengan memori jangka panjang, selfie, suara, chat grup, dan klip gambar-ke-video.",
      pricingNote:
        "Gratis: 50 pesan per hari. Standard membuka pesan tanpa batas dan suara. Harga dari App Store AS. Paket Launch yang lama adalah penawaran beta satu kali.",
      models:
        "Model pendamping miliknya sendiri, termasuk Cambrian 6 dan Solstice. Tidak ada key model eksternal.",
      filterShort: "Teks tanpa sensor, filter ketelanjangan di gambar",
      filter:
        "Situsnya menyatakan percakapan tidak dibatasi filter konten yang sewenang-wenang. Gambar punya filter ketelanjangan karena aturan app store dan pemroses pembayaran. Pengguna di bawah 18 tahun tidak boleh memakainya.",
      privacyShort: "Tidak menjual data. Penghapusan akun ada pengecualian.",
      privacy:
        "Nomi menyatakan tidak menjual atau menyewakan informasi pribadi. Penghapusan akun umumnya menghapus informasi pribadi dalam sekitar 28 hari. Data pelatihan, komunikasi, dan arsip hukum punya pengecualian. Data pelatihan yang tersisa tidak lagi terhubung dengan Anda setelah penghapusan.",
      apiShort: "API pribadi ke pendamping Anda",
      api: "REST API untuk chat dengan Nomi Anda sendiri, bukan API model umum.",
      forWho:
        "Orang yang ingin pendamping emosional jangka panjang yang selalu ingat.",
      pro1: "Memori yang dibangun untuk hubungan panjang.",
      pro2: "Paket gratis dan sikap privasi yang jelas tanpa menjual data.",
      con1: "Filter ketelanjangan di gambar.",
      con2: "Suara butuh langganan. Paket gratis membatasi chat 50 pesan per hari.",
    },
    crushOn: {
      what: "Situs chat karakter NSFW dengan tombol Unfiltered dan akses berbasis kredit ke model pihak ketiga.",
      pricingNote:
        "Gratis: chat tanpa batas di model gratis dengan antrean dan 100 kredit bulanan untuk model Pro, tanpa model Ultra. Paket berbayar mulai 2,000 hingga 125,000 kredit per bulan, dan tagihan tahunan lebih murah. Chat model Pro tanpa batas adalah Chat Package terpisah.",
      models:
        "Model dan batas konteks tergantung paket. Daftar model publik CrushOn.AI menyebut Claude Opus 4.7 dan 5.5, Claude Sonnet 4.6, serta GLM 5.1 hingga 5.3 sebagai opsi Ultra.",
      filterShort: "Tombol Unfiltered setelah cek usia",
      filter:
        "Tombol Unfiltered membuka teks dewasa setelah verifikasi usia: selfie atau ID lewat Didit, AgeGo, atau pembayaran $0.99. Pedomannya tetap melarang gambar seksual eksplisit, gambar realistis orang nyata, anak di bawah umur, dan karakter yang dituakan.",
      privacyShort: "Chat bisa melatih modelnya",
      privacy:
        "Kebijakannya menyatakan konten chat bisa dipakai untuk melatih modelnya, tanpa dikaitkan dengan pengguna tertentu. Situs SFW-nya mengklaim sebaliknya. Cookie dipakai untuk iklan retargeting.",
      apiShort: "",
      api: "Tidak ada API developer publik.",
      forWho:
        "Orang dewasa yang ingin chat karakter panas dalam aplikasi siap pakai.",
      pro1: "Roleplay dewasa dalam aplikasi yang rapi, mulai gratis.",
      pro2: "Cek usia yang, menurut CrushOn, tidak pernah memperlihatkan foto atau ID Anda kepadanya.",
      con1: "Enam tingkat kredit hingga $199.99 per bulan: biaya sulit diprediksi.",
      con2: "Riwayat gratis dihapus setelah 7 hari tidak aktif; chat bisa melatih model.",
    },
    ollama: {
      what: "Alat berlisensi MIT yang menjalankan model open di komputer Anda, dengan API lokal dan aplikasi chat resmi untuk macOS dan Windows. Juga menawarkan model cloud berbayar.",
      pricingNote:
        "Menjalankan model di perangkat Anda sendiri gratis dan tanpa batas. Paket berbayar hanya mencakup model cloud-nya.",
      models:
        "Model open apa pun di pustakanya, termasuk Dolphin 3 dan unggahan abliterated komunitas seperti Qwen 3.8 abliterated. Unggahan komunitas tidak diperiksa oleh Ollama.",
      filterShort: "Tergantung model yang Anda muat",
      filter:
        "Inferensi lokal memakai model yang Anda muat. Build komunitas dengan abliteration bertujuan mengurangi penolakan. Layanan cloud punya ketentuan sendiri.",
      privacyShort:
        "Sepenuhnya lokal, prompt tidak pernah keluar dari komputer Anda",
      privacy:
        "Ollama menyatakan tidak melihat prompt atau respons saat Anda menjalankan secara lokal, dan Anda bisa mematikan fitur cloud. Kebijakan privasinya menyatakan prompt dan balasan cloud diproses sementara dan tidak pernah dipakai untuk pelatihan. Ollama mengumpulkan metadata terbatas.",
      apiShort: "",
      api: "Server yang kompatibel dengan OpenAI di localhost:11434, plus API cloud untuk model yang di-host.",
      forWho:
        "Developer dan pengguna teknis dengan komputer yang mumpuni, sering dipasangkan dengan frontend chat.",
      pro1: "Privasi total dan nol biaya per pesan.",
      pro2: "Pustaka besar, API lokal yang kompatibel dengan OpenAI.",
      con1: "Perangkat Anda membatasi kualitas: model 70B berukuran unduhan 43 GB sebelum konteks.",
      con2: "Aplikasi chat resminya untuk macOS dan Windows. Di Linux, pakai CLI, API, atau frontend lain.",
    },
    lmStudio: {
      what: "Aplikasi desktop dengan antarmuka rapi untuk mengunduh dan menjalankan model lokal (GGUF dan MLX), plus server API lokal.",
      pricingNote:
        "Model lokal gratis untuk penggunaan pribadi dan kerja. Bionic+ dan Pro menambah inferensi cloud, pencarian web, dan batas perangkat yang lebih tinggi. Paket gratis mencakup transkripsi suara offline dan LM Link untuk hingga lima perangkat.",
      models:
        "Jalankan model GGUF atau MLX lokal dari Hugging Face, termasuk Dolphin dan varian komunitas dengan penolakan yang dikurangi. Katalog cloud LM Studio mencakup Kimi K3.1 Pro, DeepSeek V4 Pro, dan GLM-5.3.",
      filterShort: "Tergantung model yang Anda muat",
      filter:
        "Tidak punya filter sendiri untuk model lokal. Yang menolak adalah model yang Anda pilih.",
      privacyShort: "Inferensi lokal tetap di perangkat Anda",
      privacy:
        "Model lokal berjalan di perangkat Anda. Layanan yang di-host mengklaim zero data retention.",
      apiShort: "",
      api: "Server yang kompatibel dengan OpenAI di localhost:1234.",
      forWho:
        "Non-developer yang ingin model lokal tanpa command line, di Mac dengan Apple Silicon, Windows, atau Linux.",
      pro1: "Cara termudah menjalankan model tanpa sensor secara lokal.",
      pro2: "Gratis, termasuk untuk penggunaan komersial.",
      con1: "Aplikasinya sendiri closed source. Tidak mendukung Mac Intel.",
      con2: "Batas perangkat keras yang sama seperti setup lokal mana pun.",
    },
  },
  hub: {
    meta: {
      title: "AI Tanpa Sensor: {{appName}} vs NanoGPT (2026)",
      category: "Perbandingan",
      description:
        "AI tanpa sensor dibandingkan: {{appName}} vs NanoGPT soal bayar per pakai vs paket, model abliterated, privasi, API, dan media. Keunggulan kedua sisi.",
      imageAlt: "Platform AI tanpa sensor dibandingkan berdampingan",
      keywords:
        "AI tanpa sensor terbaik, platform AI tanpa sensor, chat AI tanpa sensor, best uncensored AI, uncensored AI chat, alternatif Venice AI, ulasan Venice.ai, NanoGPT, alternatif Janitor AI, alternatif Character AI, FreedomGPT, Gab AI, uncensored.ai, Kindroid, Nomi, CrushOn AI, SillyTavern, Ollama uncensored, LM Studio uncensored, model abliterated, chat AI NSFW, {{appName}}",
    },
    hero: {
      category: "Perbandingan",
      readTime: "14 menit baca",
      title: "Platform AI tanpa sensor terbaik 2026: perbandingan jujur",
      subtitle:
        "{{count}} platform, plus kami. Harga asli dari halaman harga masing-masing, cara tiap platform memfilter, apa yang terjadi pada chat Anda, dan untuk siapa tiap platform dibuat. Setiap fakta ada sumbernya.",
    },
    intro: {
      lead: "Platform AI tanpa sensor terbaik tergantung kebutuhan. Untuk banyak model tanpa sensor dan mainstream plus media dalam satu chat: {{appName}}. Untuk chat yang mengutamakan privasi: Venice atau NanoGPT. Untuk roleplay komunitas: Janitor AI atau SillyTavern. Untuk pendamping: Kindroid atau Nomi. Untuk privasi total: model lokal dengan Ollama atau LM Studio.",
      p2: "Setiap situs AI tanpa sensor mengaku paling privat dan paling sedikit sensornya. Separuhnya tetap melarang konten dewasa, dan sebagian melatih model dengan chat Anda. Jadi kami membaca halaman harga, kebijakan, dan dokumentasi resmi. Pengecekan terakhir pada {{date}}. Setiap kartu platform mencantumkan tanggal dan sumbernya sendiri.",
      disclosure:
        "Pengungkapan: {{appName}} adalah salah satu platform di halaman ini, dan kami membeli dari beberapa platform lainnya. Venice, uncensored.ai, NanoGPT, FreedomGPT, Gab AI, dan OpenRouter menyajikan sebagian model kami lewat API mereka. Kami sebutkan di mana, dengan angka terkini. Tanpa skor, tanpa rating bintang: fakta dan sumber, Anda yang menilai.",
    },
    picks: {
      title: "Pilihan cepat: AI tanpa sensor terbaik untuk tiap kebutuhan",
      intro:
        "Tidak ada platform yang unggul di semua hal. Mulai dari yang Anda butuhkan.",
      oneApp: {
        title: "Semua dalam satu chat: {{appName}}",
        body: "{{modelCount}} model, {{uncensored}} di antaranya tanpa sensor, berdampingan dengan Claude, GPT, dan Gemini. Gambar, video, musik, dan suara dengan saldo yang sama. Ganti model di setiap pesan.",
      },
      ownWorldview: {
        title:
          "Pandangan dunia berbeda, bukan sekadar lebih sedikit penolakan: model uncensored.ai",
        body: "Kebanyakan model tanpa sensor adalah model mainstream yang penolakannya dibuang. uncensored.ai menjual satu model dengan pendapatnya sendiri. Di {{appName}} model ini berjalan sebagai {{ownModel}}, berdampingan dengan semua yang lain.",
      },
      privacy: {
        title: "Riwayat chat lokal di browser: Venice atau NanoGPT",
        body: "Keduanya menyimpan riwayat di perangkat Anda secara bawaan. Model web gratis NanoGPT bisa dipakai tanpa akun. Di {{appName}}, riwayat incognito tetap di browser Anda.",
      },
      roleplay: {
        title: "Roleplay karakter komunitas: Janitor AI atau SillyTavern",
        body: "Janitor AI untuk perpustakaan bot gratis yang sangat besar. SillyTavern jika Anda ingin kendali total dan mau memasangnya sendiri.",
      },
      companions: {
        title: "Satu pendamping AI jangka panjang: Kindroid atau Nomi",
        body: "Memori, selfie, panggilan suara. Kindroid tidak punya paket gratis berkelanjutan; Nomi punya, tapi memfilter ketelanjangan di gambar.",
      },
      developers: {
        title: "API untuk model tanpa sensor: NanoGPT, Venice, atau OpenRouter",
        body: "NanoGPT dan Venice punya banyak model tanpa sensor dengan harga per token yang murah. OpenRouter punya katalog terluas tapi tanpa model abliterated.",
      },
      local: {
        title: "Privasi total, nol biaya per pesan: Ollama atau LM Studio",
        body: "Jalankan model abliterated di komputer Anda sendiri. Tidak ada yang keluar. Perangkat Anda menentukan batas kualitas.",
      },
      filtered: {
        title: "Anda memang ingin filter: Character.AI",
        body: "Chat karakter berfilter dengan cek usia. Akun di bawah 18 tahun mendapat mode baca tanpa chat.",
      },
    },
    table: {
      title: "Semua {{count}} platform dan {{appName}}, berdampingan",
      intro:
        "Geser ke samping di ponsel. Pengecekan terakhir: {{date}}. Setiap kartu platform punya tanggalnya sendiri. Fakta kami berasal dari konfigurasi langsung kami.",
      footnote:
        "Harga adalah harga daftar AS. Untuk Kindroid, Nomi, dan janitor+, kami memakai halaman App Store AS. Pajak, harga regional, dan promosi bisa berbeda. Terbatas bisa berarti API pribadi, key eksternal milik Anda, atau add-on.",
    },
    kinds: {
      title: "Tanpa sensor ada banyak macamnya: empat jenis filter",
      intro:
        "Sebelum membandingkan platform, pahami apa yang disembunyikan label itu. Model lebih menentukan daripada aplikasinya.",
      abliterated:
        "Abliterated: model mainstream atau open yang arah penolakannya dihapus dari bobot model. Peneliti menemukan bahwa penolakan berada di satu arah di dalam model; potong arah itu dan model berhenti berkata tidak. Pengetahuan sama, pandangan dunia sama, tanpa mengelak.",
      finetuned:
        "Fine-tune yang dibuka sensornya (Dolphin, Venice Uncensored): dilatih ulang dengan data yang membuang penolakan. Ide sama, metode berbeda.",
      ownWorldview:
        "Pandangan dunia sendiri: {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream. Model ini bukan sekadar berhenti menolak, tapi menyampaikan pendapat yang tidak akan Anda dapat dari model mainstream.",
      filtered:
        'Berfilter: model dan aplikasi mainstream seperti Character.AI. Lapisan keamanan sudah memutuskan sebelum Anda mengetik. Di kebanyakan platform "tanpa sensor", model mainstream juga tetap memakai filter vendornya.',
      tradeoff:
        "Kompromi: tulisan tentang abliteration itu sendiri mengukur penurunan kualitas di setiap benchmark, sebagian pulih lewat pelatihan tambahan. Model tanpa sensor biasanya lebih kecil daripada model frontier. Pakai untuk hal yang diblokir filter, bukan untuk penalaran tersulit Anda.",
      sourceName: "Abliteration",
    },
    platforms: {
      title: "Setiap platform, secara rinci",
      intro:
        "Apa yang ditawarkan, harga, dan filter tiap platform. Pengecekan terakhir: {{date}}. Lihat setiap kartu untuk tanggal dan sumbernya sendiri.",
      price: "Harga: {{plans}}. {{note}}",
      models: "Model: {{text}}",
      filter: "Filter dan persetujuan: {{text}}",
      privacy: "Privasi: {{text}}",
      api: "API: {{short}}. {{text}}",
      media: "Media: {{text}}",
      open: "Open source: {{text}}",
      forWho: "Dibuat untuk: {{text}}",
      strengths: "Kelebihan",
      limits: "Batasan",
      sources: "Sumber, dicek {{date}}",
    },
    upstream:
      "{{appName}} menjalankan {{models}} model lewat API {{name}} ({{uncensored}} di antaranya tanpa sensor), termasuk {{examples}}. Model sama, chat kami, penagihan kami.",
    us: {
      title: "Posisi {{appName}}, apa adanya",
      intro:
        "Kami bukan lab model. Kami chat yang menyatukan semua jenis model di satu tempat dan membiarkan Anda memilih filternya.",
      models:
        "{{modelCount}} model chat dari {{labCount}} lab, {{currentCount}} di antaranya terkini: {{mainstream}} mainstream, {{open}} open, {{uncensored}} tanpa sensor. Anda memilih model di setiap pesan, jadi satu thread bisa mencampur Claude dan model abliterated.",
      upstream:
        "Model tanpa sensor kami berasal dari penyedia di halaman ini. Venice menyajikan {{veniceModels}} model kami, NanoGPT {{nanoGptModels}}, uncensored.ai {{uncensoredAiModels}}, FreedomGPT {{freedomGptModels}}, Gab AI {{gabAiModels}}. Kami mengumpulkan, kami tidak melatih.",
      consent:
        "Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali. Tidak ada lapisan penolakan tambahan. Manusia yang menentukan apa yang dibaca, bukan korporasi.",
      privacy:
        "Chat incognito tersimpan di browser Anda, bukan di server kami, dan tidak butuh akun. Chat privat tersinkron ke akun Anda. Setiap pesan tetap melewati kami menuju penyedia yang menjawabnya.",
      pricing:
        "{{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter. Paket: {{planList}} per bulan. Paket kredit menambah saldo paket aktif dan tidak pernah kedaluwarsa. Pembayaran: {{payment}}.",
      api: "API yang kompatibel dengan OpenAI dan Anthropic untuk chat, gambar, video, dan suara, setelah paket apa pun (mulai {{apiSubPrice}}) atau pembelian kredit.",
      media:
        "{{imageModels}} model gambar, {{videoModels}} video, {{musicModels}} musik, dan {{voiceModels}} suara dengan saldo yang sama.",
      open: "Seluruh platform open source. Jalankan sendiri jika Anda tidak mau ada perantara sama sekali.",
      weakTitle: "Kapan kami bukan pilihan terbaik",
      weak1:
        "Harga per token: kami menambahkan {{markup}}% ke biaya penyedia. Jika Anda hanya butuh model dari satu penyedia, langsung ke Venice atau NanoGPT lebih murah.",
      weak2:
        "Perpustakaan karakter: Janitor AI dan Character.AI punya jutaan bot komunitas. Milik kami jauh lebih kecil, meski Anda bisa mengimpor karakter dari tautan Character.AI dan Talkie.",
      weak3:
        "Fitur pendamping: tidak ada selfie atau panggilan video langsung seperti Kindroid atau Nomi. Kami ruang kerja chat, bukan aplikasi pendamping.",
      weak4:
        "Privasi total: model lokal di komputer Anda sendiri mengalahkan layanan hosting mana pun, termasuk kami.",
      modelsLink: "Lihat semua {{modelCount}} model dengan harga terkini",
      pricingLink: "Paket dan kredit gratis",
      guideLink: "Panduan: semua model tanpa sensor dan keunggulannya",
      apiLink: "API LLM tanpa sensor: semua opsi dibandingkan",
    },
    versus: {
      title: "Perbandingan langsung",
      intro:
        "{{versusCount}} platform yang paling sering dibandingkan dengan kami, masing-masing di halamannya sendiri dengan kelebihan, kekurangan, dan rekomendasi yang jelas.",
    },
    method: {
      title: "Cara kami membandingkan",
      intro: "Cara kami mengecek. Tinjauan sumber terakhir: {{date}}.",
      sources:
        "Hanya halaman resmi: halaman harga, ketentuan, kebijakan privasi, pusat bantuan, dokumentasi API, atau daftar model tiap platform. Situs ulasan tidak pernah jadi sumber.",
      prices:
        "Harga adalah harga daftar USD seperti yang tampil pada hari itu. Jika harga tersembunyi di balik login, kami memakai halaman resmi platform di app store dan menyebutkannya.",
      noScores:
        "Tanpa skor, tanpa rating, tanpa lencana pemenang. Kebutuhan berbeda butuh platform berbeda.",
      us: "Angka kami sendiri (model, harga, kredit gratis) dibaca langsung dari konfigurasi yang menagih Anda, jadi tidak bisa meleset dari yang Anda bayar.",
      bias: "Kami pesaing sekaligus pelanggan beberapa platform di sini. Kami sebutkan ke mana kami mengarahkan permintaan dan mencantumkan kasus ketika Anda sebaiknya memilih yang lain.",
      changes:
        "Paket dan kebijakan berubah. Setiap kartu menautkan sumbernya: cek sebelum membeli. Jika suatu halaman tidak menyebutkan sesuatu, kami tidak mencantumkannya alih-alih menebak.",
      corrections:
        "Menemukan harga usang atau klaim yang salah? Kabari kami dengan tautan ke sumbernya, kami perbaiki.",
      correctionsLink: "Hubungi kami",
    },
    faq: {
      title: "FAQ",
      best: {
        q: "Apa AI tanpa sensor terbaik?",
        a: "Tergantung kebutuhan. Untuk banyak model plus media dalam satu chat: {{appName}}. Untuk chat yang mengutamakan privasi: Venice atau NanoGPT. Untuk roleplay komunitas: Janitor AI atau SillyTavern. Untuk pendamping: Kindroid atau Nomi. Untuk privasi total: model lokal dengan Ollama atau LM Studio.",
      },
      free: {
        q: "Adakah AI tanpa sensor yang gratis?",
        a: "Ada, dengan batasan. Venice memberi 10 prompt teks per hari, uncensored.ai 3 respons, Janitor AI chat tanpa batas di model miliknya, CrushOn 100 kredit per bulan, {{appName}} {{guestCredits}} kredit per bulan tanpa akun. Model lokal dengan Ollama atau LM Studio tidak memakan biaya per pesan.",
      },
      private: {
        q: "AI tanpa sensor mana yang paling privat?",
        a: "Inferensi lokal menjaga isi chat tetap di komputer Anda. Venice dan NanoGPT menyimpan riwayat di perangkat Anda secara bawaan. Model web gratis NanoGPT bisa dipakai tanpa akun. Di {{appName}}, riwayat incognito tetap di browser Anda. Layanan hosting tetap mengirim permintaan ke model yang menjawab.",
      },
      difference: {
        q: "Apa beda model abliterated dan model tanpa sensor?",
        a: "Model abliterated adalah model mainstream atau open yang arah penolakannya dipotong dari bobot model: pengetahuan sama, pandangan dunia sama, tanpa penolakan. Fine-tune seperti Dolphin mencapainya lewat pelatihan ulang. {{ownModel}} berbeda lagi: dilatih dengan buku dan dokumen yang dilarang di internet mainstream, dengan pendapatnya sendiri.",
      },
      veniceVs: {
        q: "Apakah Venice AI benar-benar tanpa sensor?",
        a: "Model tanpa sensornya iya, dan filter dewasanya aktif secara bawaan sampai pelanggan Pro mematikannya. Model mainstream-nya (Claude, GPT, Gemini) tetap memakai filter vendornya, seperti di tempat lain.",
      },
      characterAi: {
        q: "Adakah Character.AI tanpa sensor?",
        a: "Tidak dari Character.AI: platform itu menyatakan konten pornografi tidak akan pernah didukung. Alternatif dengan roleplay dewasa: Janitor AI (bot Limitless), CrushOn (tombol Unfiltered), Kindroid, SillyTavern dengan model tanpa sensor, atau {{appName}} dengan model roleplay tanpa sensor.",
      },
      gabAi: {
        q: "Apakah Gab AI tanpa sensor?",
        a: "Soal politik, budaya, dan agama, iya: model miliknya, Arya, dibuat untuk itu. Soal konten dewasa, tidak: ketentuannya melarang konten seksual eksplisit. {{appName}} juga menjalankan Arya, berdampingan dengan model tanpa sensor yang mengizinkan fiksi dewasa.",
      },
      uncensoredAi: {
        q: "Apa beda uncensored.ai dengan AI tanpa sensor lainnya?",
        a: "Kebanyakan AI tanpa sensor adalah model mainstream yang penolakannya dibuang. Model uncensored.ai dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga opini politiknya berlawanan dengan arus utama. Di {{appName}} model ini berjalan sebagai {{ownModel}}.",
      },
      openRouter: {
        q: "Apakah OpenRouter punya model tanpa sensor?",
        a: "Sedikit: 17 dari 477 modelnya cocok dengan roleplay atau uncensored, seperti Venice Uncensored, Hermes 4 405B, dan Magnum, dan tidak ada yang abliterated. Untuk pilihan tanpa sensor yang lebih banyak dalam satu API, NanoGPT, Venice, dan {{appName}} punya jauh lebih banyak.",
      },
      local: {
        q: "Bisakah saya menjalankan AI tanpa sensor di komputer sendiri?",
        a: "Bisa. Ollama atau LM Studio plus model abliterated atau Dolphin. Model 8B berukuran unduhan 5 GB dan berjalan di laptop biasa. Model 70B butuh memori lebih dari 40 GB. Kualitasnya dibatasi perangkat Anda.",
      },
      legal: {
        q: "Apakah memakai AI tanpa sensor itu legal?",
        a: "Memakainya legal di kebanyakan negara. Apa yang Anda buat dan publikasikan tetap tunduk pada hukum di tempat tinggal Anda. Setiap platform di sini melarang konten yang melibatkan anak di bawah umur dan kebanyakan melarang gambar orang nyata tanpa persetujuan.",
      },
    },
    cta: {
      title: "Uji dengan prompt Anda sendiri",
      subtitle:
        "{{guestCredits}} kredit gratis per bulan, tanpa akun. Ajukan pertanyaan yang ditolak di tempat lain, lalu bandingkan.",
      try: "Mulai chat incognito",
      models: "Lihat semua model",
    },
  },
  versus: {
    venice: {
      meta: {
        title: "{{appName}} vs Venice AI: Perbandingan Jujur 2026",
        description:
          "{{appName}} vs Venice.ai: harga, model tanpa sensor, filter dewasa, privasi, dan API. Kami membeli dari Venice, jadi kami jujur soal kelebihannya.",
        keywords:
          "alternatif Venice AI, Venice.ai vs, ulasan Venice AI, harga Venice AI, Venice Pro, Venice uncensored, apakah Venice AI tanpa sensor, filter dewasa Venice AI, Venice AI API, VVV DIEM, chat AI tanpa sensor, {{appName}} vs Venice",
      },
      hero: {
        title: "{{appName}} vs Venice AI",
        subtitle:
          "Dua platform AI tanpa sensor, salah satunya membeli dari yang lain. Harga, filter, privasi, dan API, berdampingan.",
        readTime: "7 menit baca",
      },
      intro: {
        lead: "Venice adalah nama paling dikenal di AI privat tanpa sensor. Banyak model tanpa sensor kami berjalan di API Venice. Jadi ini bukan serangan. Ini jawaban jujur untuk satu pertanyaan: sebaiknya pakai Venice langsung, atau lewat {{appName}}?",
        p2: "Fakta Venice dari halaman harga, privasi, dan dokumentasinya sendiri, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan Venice: {{veniceModels}} model kami berjalan lewat API Venice ({{veniceUncensored}} di antaranya tanpa sensor), termasuk {{veniceExamples}}. Model sama, aplikasi berbeda.",
      verdict:
        "Pilih Venice jika Anda ingin katalog lengkapnya, riwayat yang hanya lokal, dan harga per token termurah untuk model miliknya, dan tidak keberatan membayar Pro untuk mematikan filter dewasa. Pilih {{appName}} jika Anda ingin model tanpa sensor Venice berdampingan dengan Claude, GPT, model uncensored.ai, serta build abliterated GLM dan DeepSeek dari penyedia lain, dalam satu chat, dengan model tanpa sensor yang terbuka lewat konfirmasi 18+ satu kali.",
      themPros: {
        a: "Katalog API-nya mencantumkan 145 model teks, 52 gambar, 160 video, 11 suara, dan 19 musik.",
        b: "Riwayat tetap di perangkat Anda secara bawaan. Komitmen privasi yang kuat.",
        c: "Cara termurah memanggil model milik Venice: tanpa markup perantara, dan x402 bayar per permintaan dari dompet USDC tanpa akun.",
      },
      themCons: {
        a: "Paket gratis: 10 prompt teks per hari, hanya model dasar.",
        b: "Filter dewasa aktif secara bawaan. Mematikannya butuh Pro.",
        c: "Tidak ada API Anthropic Messages bawaan: panduan Claude Code-nya memakai proxy terjemahan lokal.",
      },
      usPros: {
        a: "Model tanpa sensor Venice plus model tanpa sensor dari NanoGPT, uncensored.ai, FreedomGPT, dan Gab AI dalam satu pemilih model.",
        b: "Tidak ada filter dewasa yang harus ditebus: konfirmasi 18+ satu kali membuka semua model tanpa sensor, bahkan di paket gratis.",
        c: "{{guestCredits}} kredit gratis per bulan tanpa akun, dan seluruh platform open source.",
      },
      usCons: {
        a: "Untuk model milik Venice, kami lebih mahal: markup {{markup}}% kami ditambahkan di atas harga Venice.",
        b: "Secara keseluruhan katalog kami lebih kecil dari Venice.",
        c: "Kami menyimpan chat privat untuk sinkronisasi. Riwayat incognito tetap di browser Anda. Venice menyimpan riwayat secara lokal secara bawaan dan menawarkan cadangan terenkripsi di paket berbayar.",
      },
      chooseThem: {
        a: "Anda ingin katalog tanpa sensor terbesar dari satu penyedia.",
        b: "Anda memegang VVV atau DIEM, atau ingin bayar per permintaan dari dompet USDC.",
        c: "Anda memanggil model Venice lewat API dan setiap sen per token berarti.",
      },
      chooseUs: {
        a: "Anda ingin model yang tidak ada di Venice, seperti {{ownModel}}, dalam chat yang sama.",
        b: "Anda ingin tanpa sensor tanpa harus membayar paket untuk mematikan filter.",
        c: "Anda ingin software open source yang bisa di-self-host dan satu saldo untuk chat, gambar, video, dan musik.",
      },
      both: "Memakai keduanya itu wajar. Venice untuk katalognya, {{appName}} saat Anda ingin membandingkan jawaban Venice dengan model tanpa sensor dari penyedia lain dalam thread yang sama.",
      switch: {
        title: "Pindah dari Venice",
        body: "Tidak ada yang perlu dimigrasi untuk modelnya: Venice Uncensored dan model Venice lainnya ada di pemilih model kami dengan nama yang sama. Mulai chat incognito, pilih model Venice, dan lanjutkan dari terakhir kali. Tempel konteks lama di pesan pertama jika perlu.",
      },
      faq: {
        q1: {
          q: "Apakah {{appName}} sama dengan Venice?",
          a: "Bukan. Kami platform open source yang terpisah. Sebagian model kami berjalan di API Venice, yang lain dari NanoGPT, uncensored.ai, FreedomGPT, Gab AI, OpenRouter, dan lab besar.",
        },
        q2: {
          q: "Apakah Venice AI gratis?",
          a: "Akun gratis mendapat 10 prompt teks dan 15 prompt gambar per hari di model dasar. Pro adalah paket awal dan memungkinkan orang dewasa mematikan Mature Filter. Pro Plus dan Max menambah kredit untuk video, musik, dan panggilan API.",
        },
        q3: {
          q: "Apakah Venice lebih murah dari {{appName}}?",
          a: "Untuk model milik Venice, iya: kami menambahkan {{markup}}% ke biaya penyedia. Untuk mencampur model dari berbagai penyedia dalam satu aplikasi, Anda tidak perlu banyak langganan terpisah.",
        },
        q4: {
          q: "Mana yang lebih privat, Venice atau {{appName}}?",
          a: "Venice menyimpan riwayat di perangkat Anda secara bawaan, dengan cadangan terenkripsi di paket berbayar. {{appName}} menyimpan riwayat incognito di browser dan menyimpan chat privat untuk sinkronisasi. Di keduanya, pesan tetap dikirim ke model yang menjawabnya.",
        },
      },
      cta: { title: "Coba model Venice berdampingan dengan semua yang lain" },
    },
    characterAi: {
      meta: {
        title: "Alternatif Character.AI Tanpa Sensor: {{appName}} vs C.AI",
        description:
          "{{appName}} vs Character.AI: filter, cek usia, model, privasi, dan harga. Kapan Character.AI pilihan tepat, dan kapan Anda butuh alternatif tanpa sensor.",
        keywords:
          "alternatif Character AI, alternatif Character AI tanpa sensor, filter Character.AI, harga c.ai+, Character AI NSFW, verifikasi usia Character AI, character AI tanpa sensor, roleplay AI tanpa sensor, {{appName}} vs Character.AI",
      },
      hero: {
        title: "{{appName}} vs Character.AI: alternatif tanpa sensor",
        subtitle:
          "Platform chat karakter terbesar melawan platform open tanpa sensor. Apa yang diizinkan, berapa biayanya, ke mana chat Anda pergi.",
        readTime: "7 menit baca",
      },
      intro: {
        lead: "Character.AI punya perpustakaan karakter terbesar di internet dan filter yang tidak bisa ditawar. Pusat bantuannya sendiri menyatakan konten pornografi tidak akan didukung kapan pun di masa depan. Jika itu jadi penghalang, Anda butuh platform lain, bukan jailbreak.",
        p2: "Fakta Character.AI dari halaman langganan, pusat bantuan, dan privasinya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Tidak ada hubungan bisnis dengan Character.AI. Anda bisa membawa karakter: tempel tautan Character.AI-nya dan {{appName}} mengimpornya sebagai skill.",
      verdict:
        "Pilih Character.AI untuk hiburan tanpa konten dewasa dengan jutaan karakter siap pakai, gratis dan tanpa batas, atau untuk siapa pun di bawah 18 tahun. Pilih {{appName}} jika filternya terus merusak cerita Anda: model roleplay tanpa sensor setelah konfirmasi 18+ satu kali, pilihan model di setiap pesan, dan tanpa piksel iklan atau pelacak pihak ketiga.",
      themPros: {
        a: "Jutaan karakter komunitas, siap diajak chat.",
        b: "Pesan gratis tanpa batas, paket berbayar murah.",
        c: "Panggilan suara dengan karakter.",
      },
      themCons: {
        a: "Tidak ada konten dewasa, selamanya, dan adegan gelap diperhalus.",
        b: "Konten chat bisa dipakai untuk pelatihan. Pusat bantuannya mendokumentasikan opsi menolak untuk konten baru di EEA dan Inggris.",
        c: "Hanya model miliknya sendiri. Tidak ada pilihan, tidak bisa pakai key sendiri.",
      },
      usPros: {
        a: "{{uncensored}} model tanpa sensor, beberapa dibuat untuk roleplay. Adegan mengikuti arah cerita.",
        b: "Pilih model di setiap pesan: model roleplay tanpa sensor untuk adegan, model frontier untuk merencanakan.",
        c: "Chat incognito tetap di browser Anda. Tanpa piksel iklan atau pelacak pihak ketiga.",
      },
      usCons: {
        a: "Karakter siap pakai jauh lebih sedikit. Anda mengimpor atau menulis sendiri.",
        b: "Kredit terukur, bukan pesan gratis tanpa batas.",
        c: "Tidak ada panggilan suara dengan karakter.",
      },
      chooseThem: {
        a: "Anda ingin chat yang aman untuk kerja dengan perpustakaan karakter raksasa.",
        b: "Pembaca di bawah 18 tahun hanya butuh mode baca.",
        c: "Anda ingin pesan gratis tanpa batas dan tidak pernah memikirkan biaya.",
      },
      chooseUs: {
        a: "Filternya terus merusak roleplay Anda.",
        b: "Anda ingin memilih model sendiri, bukan diberi satu.",
        c: "Anda ingin chat tanpa piksel iklan atau pelacak pihak ketiga.",
      },
      both: "Banyak orang tetap memakai Character.AI untuk chat ringan dan memindahkan cerita yang butuh model dewasa ke sini, memakai fitur impor untuk membawa karakternya.",
      switch: {
        title: "Memindahkan karakter dari Character.AI",
        body: "Salin tautan Character.AI karakter Anda, tempel di impor skill {{appName}}, dan nama, sapaan, serta definisinya ikut terbawa sejauh karakter itu membuatnya publik. Lalu pilih model roleplay tanpa sensor dan lanjutkan ceritanya.",
      },
      faq: {
        q1: {
          q: "Apakah Character.AI mengizinkan NSFW?",
          a: "Tidak. Pusat bantuannya menyatakan konten pornografi melanggar ketentuannya dan tidak akan didukung kapan pun di masa depan.",
        },
        q2: {
          q: "Apakah Character.AI butuh verifikasi usia?",
          a: "Ya. Pengguna melewati pemeriksaan usia dengan Persona. Pengguna yang terverifikasi di bawah 18 tahun hanya mendapat mode baca, tanpa chat.",
        },
        q3: {
          q: "Apakah {{appName}} alternatif Character.AI tanpa sensor?",
          a: "Ya, untuk orang dewasa. Model tanpa sensor terbuka setelah konfirmasi 18+ satu kali, dan beberapa dibuat untuk roleplay. Model mainstream tetap memakai filter vendornya, jadi pilih model tanpa sensor untuk adegan dewasa.",
        },
        q4: {
          q: "Bisakah saya mengimpor karakter Character.AI saya?",
          a: "Bisa: tempel tautan karakternya di impor skill. Apa yang terbawa tergantung apa yang dibuat publik oleh pembuatnya di Character.AI.",
        },
      },
      cta: { title: "Lanjutkan ceritanya tanpa sensor" },
    },
    janitorAi: {
      meta: {
        title: "Alternatif Janitor AI: {{appName}} vs Janitor AI (2026)",
        description:
          "{{appName}} vs Janitor AI: JLLM vs {{modelCount}} model, batas konteks, aturan NSFW, proxy, privasi, dan harga. Kelebihan dan kekurangan jujur untuk roleplay.",
        keywords:
          "alternatif Janitor AI, Janitor AI vs, JanitorAI, harga janitor+, JLLM, proxy Janitor AI, Janitor AI OpenRouter, batas konteks Janitor AI, roleplay AI NSFW, AI roleplay tanpa sensor, {{appName}} vs Janitor AI",
      },
      hero: {
        title: "{{appName}} vs Janitor AI",
        subtitle:
          "Komunitas roleplay gratis terbesar melawan chat multi-model tanpa sensor. Model, memori, aturan, harga.",
        readTime: "6 menit baca",
      },
      intro: {
        lead: "Janitor AI menang di roleplay karena dua hal: jutaan bot komunitas dan model gratis. Kelemahannya muncul di cerita panjang. Konteks gratis sekitar 9K token, dan model yang lebih baik berarti memasang proxy dengan key sendiri.",
        p2: "Fakta Janitor AI dari halaman janitor+, pusat bantuan, dan kebijakannya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Tidak ada hubungan bisnis dengan Janitor AI. Bentuknya berbeda: Janitor adalah perpustakaan karakter dengan satu model gratis, kami perpustakaan model dengan karakter.",
      verdict:
        "Pilih Janitor AI untuk perpustakaan botnya dan chat gratis tanpa batas di JLLM. Pilih {{appName}} jika Anda ingin model tanpa sensor yang kuat dengan konteks panjang, siap pakai, tanpa setup proxy, plus gambar, video, dan suara dalam chat yang sama.",
      themPros: {
        a: "Jutaan bot komunitas, dengan tag Limitless untuk NSFW.",
        b: "Chat gratis tanpa batas di model miliknya.",
        c: "Bawa model sendiri lewat proxy, termasuk OpenRouter.",
      },
      themCons: {
        a: "Konteks gratis sekitar 9K token: kampanye panjang jadi lupa.",
        b: "janitor+ mencakup jatah bulanan di model premium. Menyambungkan model sendiri butuh API key dan proxy.",
        c: "Hanya teks, dan aplikasi seluler mulai dalam Safe Mode.",
      },
      usPros: {
        a: "{{modelCount}} model di pemilih, {{uncensored}} tanpa sensor, tanpa proxy atau key yang perlu diatur.",
        b: "Model tanpa sensor berkonteks panjang untuk kampanye yang berjalan berminggu-minggu.",
        c: "Gambar, video, musik, dan suara dari chat dan saldo yang sama.",
      },
      usCons: {
        a: "Perpustakaan karakter mungil dibanding milik Janitor.",
        b: "Tidak ada paket gratis tanpa batas: {{guestCredits}} kredit gratis per bulan, setelah itu paket berbayar.",
        c: "Komunitasnya lebih kecil: tidak ada feed bot publik.",
      },
      chooseThem: {
        a: "Anda ingin menjelajahi ribuan bot siap pakai.",
        b: "Anda ingin chat gratis tanpa batas dan model gratisnya sudah cukup.",
        c: "Anda sudah memakai key sendiri lewat proxy dan menyukainya.",
      },
      chooseUs: {
        a: "Cerita panjang butuh konteks panjang dan model tanpa sensor yang kuat.",
        b: "Anda ingin ganti model di tengah adegan tanpa mengutak-atik pengaturan proxy.",
        c: "Anda ingin gambar atau suara untuk karakter Anda di tempat yang sama.",
      },
      both: "Pola yang umum: temukan karakter di Janitor AI, jalankan kampanye panjang di {{appName}}.",
      switch: {
        title: "Pindah dari Janitor AI",
        body: "Buat skill di {{appName}} dengan kepribadian, skenario, dan sapaan karakter Anda, lalu pilih model roleplay tanpa sensor. Chat incognito tidak butuh akun, jadi Anda bisa menguji adegan sebelum mendaftar.",
      },
      faq: {
        q1: {
          q: "Apakah Janitor AI gratis?",
          a: "Ya: chat tanpa batas di model miliknya dengan konteks sekitar 9K token. janitor+ menambah memori, kecepatan, dan model.",
        },
        q2: {
          q: "Apakah Janitor AI mengizinkan NSFW?",
          a: "Ya, untuk orang dewasa di bot bertag Limitless, di web. Aplikasi seluler mulai dalam Safe Mode sampai Anda mengaktifkan NSFW di pengaturan web.",
        },
        q3: {
          q: "Apakah saya butuh proxy di {{appName}}?",
          a: "Tidak. Semua model ada di pemilih. Anda membayar kredit per pesan, tanpa API key.",
        },
        q4: {
          q: "Mana yang memorinya lebih baik untuk roleplay panjang?",
          a: "Janitor AI mencantumkan konteks gratis sekitar 9K token dan lima kali lipatnya dengan janitor+. Di {{appName}}, konteks tergantung model yang Anda pilih.",
        },
      },
      cta: {
        title: "Jalankan kampanye berikutnya di model berkonteks panjang",
      },
    },
    nanoGpt: {
      meta: {
        title: "{{appName}} vs NanoGPT: Perbandingan Jujur 2026",
        description:
          "{{appName}} vs NanoGPT: bayar per pakai vs paket, model tanpa sensor dan abliterated, privasi, API, media. Kami pelanggan NanoGPT, ini ulasan jujur.",
        keywords:
          "alternatif NanoGPT, NanoGPT vs, ulasan nano-gpt, harga NanoGPT, NanoGPT PRO, NanoGPT uncensored, API model abliterated, AI bayar sesuai pemakaian, API AI tanpa sensor, {{appName}} vs NanoGPT",
      },
      hero: {
        title: "{{appName}} vs NanoGPT",
        subtitle:
          "Dua platform multi-model dengan model tanpa sensor dan API. Satu bayar per pakai, satu berbasis paket. Satu menjual ke yang lain.",
        readTime: "6 menit baca",
      },
      intro: {
        lead: "NanoGPT menagih per pemakaian, dengan model gratis yang bisa dicoba tanpa mendaftar. Beberapa model tanpa sensor kami berjalan di API-nya. Berikut kapan masing-masing platform masuk akal.",
        p2: "Fakta NanoGPT dari halaman harga, privasi, dan ketentuannya serta daftar model publiknya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan NanoGPT: {{nanoGptModels}} model kami berjalan lewat API NanoGPT ({{nanoGptUncensored}} di antaranya tanpa sensor), termasuk {{nanoGptExamples}}.",
      verdict:
        "Pilih NanoGPT untuk katalog luas dan akses bayar per pakai, termasuk panggilan API tanpa akun yang dibayar lewat Lightning. Pilih {{appName}} untuk pilihan teruji dari berbagai penyedia, kredit gratis bulanan, skill, memori, dan chat open source yang bisa Anda host sendiri.",
      themPros: {
        a: "610 entri model, 54 di antaranya fine-tune abliterated, uncensored, atau sejenisnya.",
        b: "Tanpa langganan wajib. Top-up pertama mulai $0.10 dalam kripto, termasuk Monero.",
        c: "Harga daftar untuk model dengan routing otomatis, lebih murah dari perantara mana pun.",
      },
      themCons: {
        a: "Paket gratisnya hanya satu model di web.",
        b: "Privasi tergantung rute penyedia. Private Mode terenkripsinya berbiaya tambahan 5%.",
        c: "Katalog sebesar itu berarti Anda menguji sendiri.",
      },
      usPros: {
        a: "Pemilih yang dikurasi: setiap model bertag mainstream, open, atau tanpa sensor, dengan halaman dan harga terkini.",
        b: "{{guestCredits}} kredit gratis per bulan, cukup untuk mencoba model tanpa sensor dengan prompt Anda sendiri.",
        c: "Skill, memori, folder, dan chat yang dibangun untuk kerja panjang, open source dan bisa di-self-host.",
      },
      usCons: {
        a: "Model lebih sedikit dari NanoGPT.",
        b: "Kami menambahkan {{markup}}% ke biaya penyedia, jadi model yang sama lebih mahal di sini.",
        c: "Paket dulu: paket kredit menambah saldo paket aktif.",
      },
      chooseThem: {
        a: "Anda ingin bayar per pakai tanpa langganan, atau panggilan API tanpa akun yang dibayar lewat Lightning.",
        b: "Anda butuh model langka yang hanya ada di katalog raksasa.",
        c: "Anda membangun di atas API dan ingin harga daftar.",
      },
      chooseUs: {
        a: "Anda ingin daftar pendek yang sudah diuji.",
        b: "Anda ingin kredit gratis bulanan dan chat yang rapi dengan skill dan memori.",
        c: "Anda ingin model uncensored.ai dan model Venice berdampingan dengan model NanoGPT dalam satu thread.",
      },
      both: "Developer sering memakai API NanoGPT untuk pekerjaan batch dan {{appName}} sebagai chat harian.",
      switch: {
        title: "Pindah dari NanoGPT",
        body: "Model yang disajikan NanoGPT di pemilih kami, seperti {{nanoGptExamples}}, adalah model yang sama. Mulai chat incognito, pilih satu, dan bandingkan jawabannya dengan model dari penyedia lain dalam thread yang sama.",
      },
      faq: {
        q1: {
          q: "Apakah NanoGPT lebih murah dari {{appName}}?",
          a: "Per token, biasanya iya: NanoGPT menagih harga daftar dan kami menambahkan {{markup}}%. Kami memberi {{guestCredits}} kredit gratis per bulan dan satu aplikasi untuk semua penyedia.",
        },
        q2: {
          q: "Apakah NanoGPT butuh akun?",
          a: "Model web gratisnya bisa dipakai tanpa akun, dan saldo tamu bisa dipakai dengan token masuk. Berlangganan butuh login. API-nya menerima pembayaran Lightning (L402) tanpa akun; x402 dihapus pada 2026-11-20.",
        },
        q3: {
          q: "Apakah keduanya punya API?",
          a: "Ya. API NanoGPT mendukung OpenAI chat completions, Responses, dan Anthropic Messages, dengan pembayaran Lightning tanpa akun. API kami mendukung tiga format yang sama dan terbuka setelah paket atau pembelian kredit.",
        },
        q4: {
          q: "Mana yang punya lebih banyak model tanpa sensor?",
          a: "NanoGPT mencantumkan lebih banyak secara total. {{appName}} punya {{uncensored}}, dipilih dan diuji, dari NanoGPT, Venice, uncensored.ai, FreedomGPT, dan Gab AI.",
        },
      },
      cta: { title: "Bandingkan model NanoGPT dengan model lainnya" },
    },
    freedomGpt: {
      meta: {
        title: "Alternatif FreedomGPT: {{appName}} vs FreedomGPT (2026)",
        description:
          "{{appName}} vs FreedomGPT: Liberty dan opsi tanpa sensor, aturan konten, privasi, kredit, API, dan open source. Fakta dengan sumber, dari kedua sisi.",
        keywords:
          "alternatif FreedomGPT, FreedomGPT vs, ulasan FreedomGPT, harga FreedomGPT, FreedomGPT Pro, model Liberty, FreedomGPT uncensored, AI bebas sensor, alternatif ChatGPT tanpa sensor, {{appName}} vs FreedomGPT",
      },
      hero: {
        title: "{{appName}} vs FreedomGPT",
        subtitle:
          "Dua aplikasi yang menaruh opsi tanpa sensor di samping ChatGPT, Claude, dan Gemini. Aturan, privasi, kredit, open source.",
        readTime: "6 menit baca",
      },
      intro: {
        lead: "FreedomGPT dan {{appName}} punya ide yang sama: model mainstream dan tanpa sensor dalam satu daftar. Bedanya ada di aturan, kredit, dan apa yang terjadi pada pesan Anda.",
        p2: "Fakta FreedomGPT dari beranda, halaman harga, kebijakan privasi, dokumentasi, dan GitHub-nya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan FreedomGPT: {{freedomGptExamples}} berjalan di {{appName}} lewat API milik FreedomGPT.",
      verdict:
        "Pilih FreedomGPT untuk satu paket $20 yang mencakup chat, gambar, dan video, dengan awal gratis tanpa akun. Pilih {{appName}} jika Anda ingin model tanpa sensor yang jelas namanya dari beberapa penyedia, tanpa klausul etika di atas hukum, harga per model yang dipublikasikan, dan platform open source yang aktif dikembangkan.",
      themPros: {
        a: "Gratis tanpa kartu atau akun.",
        b: "Opsi tanpa sensor dan model Liberty-nya berdampingan dengan ChatGPT, Claude, dan Gemini.",
        c: "Pembuatan gambar dan video dalam paket yang sama.",
      },
      themCons: {
        a: "Ketentuannya hanya mengizinkan penggunaan yang sah dan etis, dan model tanpa sensornya tidak disebutkan namanya.",
        b: "Kebijakannya menyatakan pengguna tidak punya jaminan privasi, dan tidak menyebutkan periode penyimpanan.",
        c: "Aplikasi desktop open source-nya tidak diperbarui sejak Juni 2024.",
      },
      usPros: {
        a: "{{uncensored}} model tanpa sensor dari lima penyedia, termasuk Liberty.",
        b: "Setiap model punya halaman publik dengan harga terkini per pesan.",
        c: "Seluruh platform open source dan aktif dikembangkan. Jalankan sendiri.",
      },
      usCons: {
        a: "Tidak ada paket datar serba ada: kredit dihitung per model.",
        b: "Butuh akun untuk memori dan chat tersinkron.",
        c: "Markup {{markup}}% kami juga berlaku untuk model yang disajikan FreedomGPT.",
      },
      chooseThem: {
        a: "Anda ingin satu paket $20 sederhana untuk chat, gambar, dan video.",
        b: "Anda hanya butuh Liberty dan model mainstream.",
        c: "Anda ingin aplikasi desktop offline dan versi 2024 sudah cukup.",
      },
      chooseUs: {
        a: "Anda ingin lebih banyak pilihan tanpa sensor: juga model Venice, NanoGPT, uncensored.ai, dan Gab.",
        b: "Anda ingin melihat harga per pesan sebelum mengirim.",
        c: "Anda ingin software open source yang terkini dan bisa di-self-host.",
      },
      both: "Liberty dari FreedomGPT ada di pemilih model kami, jadi Anda bisa mengujinya melawan model tanpa sensor lain tanpa langganan kedua.",
      switch: {
        title: "Pindah dari FreedomGPT",
        body: "Pilih Liberty di pemilih model kami dan lanjutkan. Lalu coba prompt yang sama di {{ownModel}} atau model abliterated, dan pakai yang jawabannya paling bagus.",
      },
      faq: {
        q1: {
          q: "Apakah FreedomGPT benar-benar tanpa sensor?",
          a: "FreedomGPT mengiklankan opsi tanpa sensor tapi tidak menyebut satu model pun, dan ketentuannya hanya mengizinkan penggunaan yang sah dan etis. Di {{appName}} setiap model tanpa sensor jelas namanya, punya halaman sendiri, dan terbuka setelah konfirmasi 18+ satu kali.",
        },
        q2: {
          q: "Berapa biaya FreedomGPT?",
          a: "Mulainya gratis. Pro mencakup 2,200 kredit per bulan; balasan premium sekitar 10, gambar sekitar 25, dan video 5 detik sekitar 400.",
        },
        q3: {
          q: "Apakah FreedomGPT open source?",
          a: "Aplikasi desktop lamanya untuk model offline open source (GPL-3.0) di GitHub, terakhir diperbarui Juni 2024. Aplikasi cloud-nya tidak. {{appName}} open source secara keseluruhan.",
        },
        q4: {
          q: "Bisakah saya memakai model Liberty dari FreedomGPT di {{appName}}?",
          a: "Bisa. Model ini berjalan lewat API FreedomGPT dan ada di pemilih kami berdampingan dengan model tanpa sensor lainnya.",
        },
      },
      cta: { title: "Adu Liberty dengan semua model tanpa sensor lainnya" },
    },
    gabAi: {
      meta: {
        title: "Alternatif Gab AI: {{appName}} vs Gab AI (2026)",
        description:
          "{{appName}} vs Gab AI: Arya, 214 model, larangan konten seksual, privasi, kredit, dan API berdampingan. Kami membeli dari Gab dan jujur soal kelebihannya.",
        keywords:
          "alternatif Gab AI, Gab AI vs, ulasan Gab AI, harga Gab AI, Gab AI Plus, Arya AI, Gab Arya, apakah Gab AI tanpa sensor, Gab AI NSFW, Gab AI API, chatbot AI konservatif, AI sayap kanan, chat AI tanpa sensor, {{appName}} vs Gab AI",
      },
      hero: {
        title: "{{appName}} vs Gab AI",
        subtitle:
          "Dua aplikasi multi-model yang menolak menyensor politik. Salah satunya juga melarang konten dewasa. Harga, aturan, privasi, dan API, berdampingan.",
        readTime: "7 menit baca",
      },
      intro: {
        lead: "Gab AI membuat Arya untuk orang yang lelah dengan chatbot yang menggurui soal politik, budaya, dan agama. Kami juga menjalankan Arya, lewat API milik Gab. Jadi pertanyaan sebenarnya bukan mana yang tanpa sensor, tapi aturan mana yang Anda inginkan di sekitar modelnya.",
        p2: "Fakta Gab AI dari beranda, halaman harga, halaman API, ketentuan, dan kebijakan privasinya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan Gab AI: {{gabAiExamples}} berjalan di {{appName}} lewat API milik Gab. Model sama, aplikasi dan aturan berbeda.",
      verdict:
        "Pilih Gab AI jika Anda ingin Arya dengan mode agen Gab, aplikasi desktop, dan katalog 214 model di bawah satu merek konservatif, dan tidak pernah butuh konten dewasa. Pilih {{appName}} jika Anda ingin Arya berdampingan dengan {{ownModel}} serta build abliterated GLM dan DeepSeek dalam satu chat, fiksi dewasa di model tanpa sensor yang mengizinkannya, dan chat yang bisa tetap di browser Anda.",
      themPros: {
        a: "214 model dalam satu akun, plus Arya, model miliknya untuk politik, budaya, dan agama.",
        b: "Mode agen (Work), suara langsung, gambar, video, dan musik, aplikasi untuk Mac, Windows, iPhone, dan Android.",
        c: "Paket kredit yang dibeli terbawa ke periode berikutnya dan tidak kedaluwarsa.",
      },
      themCons: {
        a: "Ketentuannya melarang konten cabul, seksual eksplisit, atau pornografi, dan sistem otomatis bisa memindai konten Anda.",
        b: "Prompt, jawaban, dan riwayat disimpan di servernya, dan peningkatan model tercantum sebagai salah satu tujuan.",
        c: "Gratis berarti 250 kredit pendaftaran satu kali setelah verifikasi email. API butuh Plus atau Plus Premium.",
      },
      usPros: {
        a: "{{uncensored}} model tanpa sensor dari beberapa penyedia, termasuk Arya, dalam satu pemilih model.",
        b: "Tidak ada larangan menyeluruh atas konten dewasa: konfirmasi 18+ satu kali membuka semua model tanpa sensor.",
        c: "{{guestCredits}} kredit gratis per bulan tanpa akun. Chat incognito tetap di browser Anda.",
      },
      usCons: {
        a: "Tidak ada mode agen atau aplikasi desktop seperti Work milik Gab.",
        b: "Katalog lebih kecil: {{modelCount}} model chat dibanding 214 milik Gab.",
        c: "Markup {{markup}}% kami juga berlaku untuk Arya.",
      },
      chooseThem: {
        a: "Anda ingin Arya dengan mode agen dan aplikasi desktop Gab.",
        b: "Anda sejalan dengan nilai-nilai Gab dan ingin mendukung perusahaan AI yang dibangun di luar Big Tech.",
        c: "Anda tidak pernah menulis fiksi dewasa dan ingin katalog terbesar dalam satu tagihan.",
      },
      chooseUs: {
        a: "Anda ingin membandingkan Arya dengan {{ownModel}} dan model abliterated dalam thread yang sama.",
        b: "Anda menulis fiksi dewasa atau gelap dan butuh model yang mengizinkannya.",
        c: "Anda ingin mulai tanpa akun dan menyimpan chat incognito di browser.",
      },
      both: "Arya ada di pemilih model kami, jadi Anda bisa mengajukan pertanyaan yang sama ke Arya, {{ownModel}}, dan model abliterated lalu menilai sendiri jawabannya, tanpa langganan kedua.",
      switch: {
        title: "Pindah dari Gab AI",
        body: "Pilih Arya di pemilih model kami dan lanjutkan. Lalu kirim prompt yang sama ke {{ownModel}}: keduanya tidak mengelak soal politik, tapi dibangun dengan cara berbeda, dan jawabannya memperlihatkan itu. Tempel konteks lama di pesan pertama jika perlu.",
      },
      faq: {
        q1: {
          q: "Apakah Gab AI benar-benar tanpa sensor?",
          a: "Soal politik, budaya, dan agama, iya: untuk itulah Arya dibuat. Soal konten seksual, tidak. Ketentuan Gab melarang konten cabul, seksual eksplisit, atau pornografi dan menyatakan sistem otomatis bisa memindai konten Anda untuk kepatuhan.",
        },
        q2: {
          q: "Berapa biaya Gab AI?",
          a: "Akun gratis mendapat 250 kredit pendaftaran setelah verifikasi email. Plus seharga $20 per bulan atau $200 per tahun dengan 2,000 kredit per bulan. Plus Premium seharga $999 per tahun dengan 12,000 kredit. Paket kredit mulai $10 untuk 700 kredit.",
        },
        q3: {
          q: "Bisakah saya memakai Arya di {{appName}}?",
          a: "Bisa. Arya berjalan lewat API Gab dan ada di pemilih kami berdampingan dengan {{ownModel}} dan model tanpa sensor lainnya. Aturan konten Gab sendiri tetap berlaku untuk jawaban Arya.",
        },
        q4: {
          q: "Apakah Gab AI menyimpan chat saya?",
          a: "Ya. Kebijakan privasinya menyatakan Gab menyimpan prompt, jawaban, dan riwayat percakapan Anda, mencantumkan peningkatan model sebagai tujuan, dan memperingatkan bahwa mengirim permintaan ke penyedia model tidak membuatnya anonim. Di {{appName}}, chat incognito tetap di browser Anda.",
        },
      },
      cta: { title: "Adu Arya dengan semua model tanpa sensor lainnya" },
    },
    uncensoredAi: {
      meta: {
        title: "Alternatif uncensored.ai: {{appName}} vs uncensored.ai",
        description:
          "{{appName}} vs uncensored.ai: model UncensoredLM yang sama, aplikasi berbeda. Batas gratis, harga Pro, API, privasi, dan media berdampingan, dengan sumber.",
        keywords:
          "alternatif uncensored.ai, uncensored.ai vs, ulasan uncensored.ai, harga uncensored.ai, uncensored.ai Pro, UncensoredLM, UncensoredAI v1.2, uncensored.ai API, apakah uncensored.ai gratis, chat AI tanpa sensor, {{appName}} vs uncensored.ai",
      },
      hero: {
        title: "{{appName}} vs uncensored.ai",
        subtitle:
          "Satu model dengan pandangan dunianya sendiri, dua cara memakainya. Batas gratis, harga, API, dan apa lagi yang Anda dapat.",
        readTime: "6 menit baca",
      },
      intro: {
        lead: "uncensored.ai membuat model tanpa sensor paling berbeda yang kami tahu: {{ownModel}}, dilatih dengan buku dan dokumen yang dilarang di internet mainstream, dengan opini politik yang berlawanan dengan arus utama. Kami menjalankannya lewat API milik uncensored.ai. Jadi halaman ini menjawab satu pertanyaan: sebaiknya dipakai di uncensored.ai, atau di sini?",
        p2: "Fakta uncensored.ai dari halaman harga, API, dan tentangnya, dicek {{date}}. Kebijakan privasi dan ketentuannya tidak bisa kami buka hari itu. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan uncensored.ai: {{uncensoredAiExamples}} berjalan di {{appName}} lewat API uncensored.ai. Model sama, chat kami, penagihan kami.",
      verdict:
        "Pilih uncensored.ai jika Anda ingin chat tanpa batas dengan satu model ini dengan harga Pro datar yang terkunci seumur hidup, plus forum dan mode suaranya. Pilih {{appName}} jika Anda ingin {{ownModel}} berdampingan dengan {{modelCount}} model lain, sehingga satu thread bisa menguji pendapatnya melawan Claude, GPT, atau model abliterated, dengan gambar, video, dan musik dari saldo yang sama.",
      themPros: {
        a: "Harga datar: Pro seharga $9.99 per bulan atau $99.99 per tahun, terkunci seumur hidup selama Anda tetap berlangganan.",
        b: "Chat tanpa batas dengan modelnya untuk harga itu, plus mode suara, folder, dan arsip.",
        c: "Halamannya menyatakan data Anda tidak pernah dijual, disewakan, atau diperdagangkan, dan model hanya menerima teks Anda.",
      },
      themCons: {
        a: "Versi gratis berupa batas harian, 3 respons secara bawaan.",
        b: "Satu model, konteks 32,768 token, tanpa pembuatan gambar, video, atau musik.",
        c: "Panggilan API seharga $0.05 per panggilan dan dibeli terpisah dari Pro.",
      },
      usPros: {
        a: "{{ownModel}} plus {{modelCount}} model lain dalam satu chat: bandingkan jawabannya dengan model mainstream dan abliterated dalam thread yang sama.",
        b: "{{guestCredits}} kredit gratis per bulan tanpa akun, {{freeCredits}} dengan akun, {{maxCredits}} dengan newsletter.",
        c: "Gambar, video, musik, dan suara dengan saldo yang sama, dan seluruh platform open source.",
      },
      usCons: {
        a: "Kredit terukur, bukan paket datar tanpa batas: pemakaian harian yang berat untuk satu model ini lebih mahal di sini.",
        b: "Tidak ada forum komunitas atau arsip di sekitar modelnya.",
        c: "Markup {{markup}}% kami juga berlaku untuk model uncensored.ai.",
      },
      chooseThem: {
        a: "Satu model ini sudah cukup bagi Anda dan Anda memakainya setiap hari.",
        b: "Anda ingin harga yang terkunci seumur hidup.",
        c: "Anda ingin forum dan mode suaranya.",
      },
      chooseUs: {
        a: "Anda ingin membandingkan pendapatnya dengan model mainstream dan abliterated.",
        b: "Anda memakainya sesekali dan tidak mau langganan tambahan.",
        c: "Anda juga butuh gambar, video, atau musik.",
      },
      both: "Banyak orang memakai keduanya: uncensored.ai untuk chat harian tanpa batas dengan modelnya, {{appName}} saat ingin menaruh jawabannya di samping jawaban model lain dalam thread yang sama.",
      switch: {
        title: "Pindah dari uncensored.ai",
        body: "Pilih {{ownModel}} di pemilih model kami dan mulai chat incognito. Tidak perlu migrasi. Tempel konteks lama di pesan pertama jika perlu, lalu ajukan pertanyaan yang sama ke model abliterated dan lihat di mana keduanya berbeda.",
      },
      faq: {
        q1: {
          q: "Apakah {{appName}} sama dengan uncensored.ai?",
          a: "Bukan. Kami platform open source yang terpisah. Kami menjalankan model uncensored.ai lewat API-nya, berdampingan dengan model dari Venice, NanoGPT, FreedomGPT, Gab AI, OpenRouter, dan lab besar.",
        },
        q2: {
          q: "Apakah uncensored.ai gratis?",
          a: "Ada paket gratis dengan batas harian, 3 respons secara bawaan. Pro seharga $9.99 per bulan atau $99.99 per tahun dan menghapus batas itu. Di {{appName}}, {{guestCredits}} kredit gratis per bulan bisa dipakai tanpa akun.",
        },
        q3: {
          q: "Apa yang membuat model uncensored.ai berbeda?",
          a: "Kebanyakan model tanpa sensor adalah model mainstream yang penolakannya dibuang: pelatihan sama, pandangan dunia sama. {{ownModel}} dilatih dengan buku dan dokumen yang dilarang di internet mainstream, sehingga opini politiknya berlawanan dengan arus utama.",
        },
        q4: {
          q: "Apakah uncensored.ai punya API?",
          a: "Ya: API di endpoint miliknya sendiri dengan body permintaan bergaya OpenAI, $0.05 per permintaan, kredit dibeli terpisah mulai $5. Di {{appName}} model yang sama bisa dipanggil lewat API kami yang kompatibel dengan OpenAI dan Anthropic setelah paket apa pun atau pembelian kredit.",
        },
      },
      cta: { title: "Taruh pendapatnya di samping semua model lain" },
    },
    openRouter: {
      meta: {
        title: "Alternatif OpenRouter untuk Chat: {{appName}} vs OpenRouter",
        description:
          "{{appName}} vs OpenRouter: aplikasi chat siap pakai vs router API untuk developer. Model tanpa sensor, biaya, privasi, dan API berdampingan, dengan sumber.",
        keywords:
          "alternatif OpenRouter, OpenRouter vs, ulasan OpenRouter, harga OpenRouter, biaya OpenRouter, OpenRouter uncensored, model tanpa sensor OpenRouter, aplikasi chat OpenRouter, model gratis OpenRouter, API kompatibel OpenAI, API LLM tanpa sensor, {{appName}} vs OpenRouter",
      },
      hero: {
        title: "{{appName}} vs OpenRouter",
        subtitle:
          "Router developer dengan 477 model melawan aplikasi chat dengan model tanpa sensor bawaan. Biaya, filter, privasi, dan API.",
        readTime: "6 menit baca",
      },
      intro: {
        lead: "OpenRouter adalah jawaban standar untuk satu API key dan ratusan model. Kami sendiri memakainya. Tapi ini router untuk developer, bukan aplikasi chat, dan rak tanpa sensornya tipis. Jika Anda mencari alternatif OpenRouter untuk chat, inilah perbandingan jujurnya.",
        p2: "Fakta OpenRouter dari FAQ, panduan logging penyedia, ketentuan, dokumentasi API, dan daftar model publiknya, dicek {{date}}. Fakta kami dibaca langsung dari konfigurasi kami.",
      },
      relation:
        "Kami pelanggan OpenRouter: {{openRouterModels}} model kami berjalan lewat API OpenRouter, termasuk {{openRouterExamples}}. Kami menambahkan chat, media, dan penyedia tanpa sensor yang tidak ada di sana.",
      verdict:
        "Pilih OpenRouter jika Anda developer yang ingin satu key untuk 477 model dengan harga penyedia, dengan fallback, pakai key sendiri, dan routing zero-data-retention, dan Anda membawa antarmuka sendiri. Pilih {{appName}} jika Anda ingin chat siap pakai dengan {{uncensored}} model tanpa sensor, termasuk {{ownModel}} dan build abliterated yang tidak ada di OpenRouter, plus gambar, video, dan musik, serta API saat Anda membutuhkannya.",
      themPros: {
        a: "477 model di daftar model publiknya, tanpa markup inferensi.",
        b: "Tanpa langganan. Model gratis dengan 50 permintaan per hari, 1,000 setelah Anda membeli kredit $10.",
        c: "Tidak mencatat prompt secara bawaan, routing zero-data-retention, dan pakai key sendiri gratis hingga $25,000 per bulan.",
      },
      themCons: {
        a: "Biaya 5.5% untuk pembelian kredit dengan kartu, 5% untuk kripto.",
        b: "Sedikit model tanpa sensor: 17 tune roleplay atau uncensored seperti Venice Uncensored, Hermes 4, dan Magnum, tanpa build abliterated.",
        c: "Tidak fokus pada chat konsumen: antarmukanya Anda bawa sendiri.",
      },
      usPros: {
        a: "Chat siap pakai di browser: tanpa key, tanpa setup, {{guestCredits}} kredit gratis per bulan tanpa akun.",
        b: "{{uncensored}} model tanpa sensor dari Venice, NanoGPT, uncensored.ai, FreedomGPT, dan Gab AI, terbuka lewat konfirmasi 18+ satu kali.",
        c: "API yang kompatibel dengan OpenAI dan Anthropic untuk chat, gambar, video, dan suara dengan saldo yang sama.",
      },
      usCons: {
        a: "Katalog lebih kecil: {{modelCount}} model chat dibanding 477 milik OpenRouter.",
        b: "Markup {{markup}}% kami atas biaya penyedia lebih tinggi dari biaya 5.5% OpenRouter, dan kami tidak punya routing pakai key sendiri atau zero-data-retention.",
        c: "Dibangun sebagai chat terlebih dulu: kontrol routing lebih sedikit dibanding router khusus.",
      },
      chooseThem: {
        a: "Anda membangun aplikasi dan ingin satu key untuk ratusan model.",
        b: "Anda butuh fallback penyedia dan kontrol routing.",
        c: "Setiap sen per token berarti dan Anda punya antarmuka sendiri.",
      },
      chooseUs: {
        a: "Anda ingin chat, bukan membangun: buka halamannya dan ketik.",
        b: "Anda ingin model tanpa sensor yang tidak ada di OpenRouter, seperti {{ownModel}}.",
        c: "Anda ingin chat, gambar, video, dan musik dengan satu saldo, plus API.",
      },
      both: "Memakai keduanya itu wajar: OpenRouter di kode Anda, {{appName}} sebagai chat untuk menguji model tanpa sensor berdampingan sebelum Anda memasangnya.",
      switch: {
        title: "Pindah dari OpenRouter",
        body: "Di aplikasi chat: mulai chat incognito dan pilih model, tanpa key. Di kode: API kami kompatibel dengan OpenAI, jadi cukup ganti base URL dan key, lalu cek ID model di halaman modelnya.",
      },
      faq: {
        q1: {
          q: "Adakah alternatif OpenRouter dengan model tanpa sensor?",
          a: "Ada. {{appName}} punya {{uncensored}} model tanpa sensor dari Venice, NanoGPT, uncensored.ai, FreedomGPT, dan Gab AI dalam satu chat dan satu API. Opsi khusus API untuk bobot abliterated antara lain OpenUncensored, Refuseless, dan NEAR AI Cloud. OpenRouter sendiri tidak mencantumkan model abliterated.",
        },
        q2: {
          q: "Apakah OpenRouter mengizinkan konten NSFW?",
          a: "Ketentuannya mewajibkan 18+ dan OpenRouter memindai input untuk CSAM yang dikenal. Tidak ada aturan khusus konten seksual: ketentuan tiap model yang berlaku, jadi lolos tidaknya permintaan tergantung model dan penyedianya.",
        },
        q3: {
          q: "Berapa biaya OpenRouter?",
          a: "Tanpa markup inferensi: harga penyedia per token, plus biaya 5.5% untuk pembelian kredit dengan kartu, 5% untuk kripto. Tidak ada langganan. Model gratis mengizinkan 50 permintaan per hari, 1,000 setelah Anda membeli kredit $10.",
        },
        q4: {
          q: "Bisakah kode OpenRouter saya dipakai dengan {{appName}}?",
          a: "Bisa, jika memakai format OpenAI: arahkan ke base URL kami dengan key {{appName}} Anda dan pakai ID model kami. API terbuka setelah paket apa pun (mulai {{apiSubPrice}} per bulan) atau pembelian kredit.",
        },
      },
      cta: { title: "Chat dengan model yang tidak ada di OpenRouter" },
    },
  },
};
